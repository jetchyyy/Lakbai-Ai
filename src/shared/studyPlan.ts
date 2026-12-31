import type { SubjectCode } from '../types';
import type { OdySnapshot, OdySubjectStat, OdyTopicStat, StudyDay, StudyPlan, StudyTask } from './odyChat';
import type { TrackId } from './sync-keys';

const TRACK_SUBJECTS: Record<TrackId, readonly SubjectCode[]> = {
  cpa: ['FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS'],
  ctt: ['CTT'],
  ctb: ['CTB'],
  cb: ['CB'],
  cat: ['CAT'],
  nle: ['NP1', 'NP2', 'NP3', 'NP4', 'NP5'],
  nclex: ['RN1', 'RN2', 'RN3', 'RN4'],
  let: ['LGE', 'LPE', 'LENG', 'LFIL', 'LMAT', 'LSCI', 'LSOC', 'LVAL', 'LPED', 'LCAR', 'LAFA', 'LHE', 'LIA', 'LICT', 'LTVT'],
  civil: ['CSTR', 'CMST', 'CHGE'],
  ree: ['EMAT', 'ESAS', 'EEPS'],
  rme: ['MTEC', 'MPEC'],
  mech: ['IPPE', 'MEMA', 'MDSP'],
  phle: ['PCHEM', 'PCOG', 'PPRAC', 'PCOL', 'PCEUT', 'PQAQC'],
  pmle: ['DEVP', 'ABNP', 'IOPS', 'PSAS'],
  mtle: ['CCHE', 'MICP', 'CMIC', 'HEMA', 'BBSR', 'HIST'],
  crim: ['CLAJ', 'LEAD', 'CDIN', 'FSCI', 'CRIM', 'CORA'],
  cse: ['VERB', 'NUMA', 'ANLY', 'CLER', 'GINF'],
  dl: ['DSGN', 'DRUL', 'DLAW', 'DSAF', 'DPRO'],
};

/** Adds `offset` calendar days to a YYYY-MM-DD string using UTC parts (no local-timezone drift). */
function addDaysUtc(ymd: string, offset: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + offset)).toISOString().slice(0, 10);
}

function sortWeakestTopics(topics: readonly OdyTopicStat[]): OdyTopicStat[] {
  return [...topics].sort((a, b) => {
    const aAcc = a.accuracy ?? 101;
    const bAcc = b.accuracy ?? 101;
    if (aAcc !== bAcc) return aAcc - bAcc;
    if (a.mistakes !== b.mistakes) return b.mistakes - a.mistakes;
    return a.topic.localeCompare(b.topic);
  });
}

function sortWeakestSubjects(subjects: readonly OdySubjectStat[]): OdySubjectStat[] {
  return [...subjects].sort((a, b) => {
    const aAcc = a.accuracy ?? 101;
    const bAcc = b.accuracy ?? 101;
    if (aAcc !== bAcc) return aAcc - bAcc;
    if (a.mistakes !== b.mistakes) return b.mistakes - a.mistakes;
    return a.code.localeCompare(b.code);
  });
}

/**
 * Builds a deterministic multi-day study plan from the student's validated snapshot.
 */
export function buildStudyPlan(
  snapshot: OdySnapshot,
  startDate: string,
  days: number,
  focusSubjects?: SubjectCode[],
): StudyPlan {
  const totalDays = Math.max(1, Math.min(14, Math.floor(days) || 7));
  const trackSubs = TRACK_SUBJECTS[snapshot.track] ?? TRACK_SUBJECTS.cpa;
  const focusSet = focusSubjects && focusSubjects.length > 0
    ? new Set(focusSubjects.filter((s) => trackSubs.includes(s)))
    : null;

  const filteredTopics = focusSet && focusSet.size > 0
    ? snapshot.topics.filter((t) => focusSet.has(t.subject))
    : snapshot.topics;
  const effectiveTopics = sortWeakestTopics(filteredTopics.length > 0 ? filteredTopics : snapshot.topics);

  const filteredSubjects = focusSet && focusSet.size > 0
    ? snapshot.subjects.filter((s) => focusSet.has(s.code))
    : snapshot.subjects;
  const effectiveSubjects = sortWeakestSubjects(filteredSubjects.length > 0 ? filteredSubjects : snapshot.subjects);

  const hasData =
    snapshot.answered > 0 ||
    effectiveTopics.length > 0 ||
    snapshot.subjects.some((s) => s.answered > 0 || s.mistakes > 0);
  const anyMistakes =
    snapshot.subjects.some((s) => s.mistakes > 0) || snapshot.topics.some((t) => t.mistakes > 0);

  const spreadSubjects: readonly SubjectCode[] =
    focusSet && focusSet.size > 0
      ? [...focusSet]
      : effectiveSubjects.length > 0
        ? effectiveSubjects.map((s) => s.code)
        : trackSubs;
  const weakestSubject: SubjectCode = effectiveSubjects[0]?.code ?? spreadSubjects[0];

  const studyDays: StudyDay[] = [];

  for (let i = 0; i < totalDays; i++) {
    const date = addDaysUtc(startDate, i);
    const isLastDay = i === totalDays - 1;
    const tasks: StudyTask[] = [];

    if (!hasData) {
      tasks.push({ kind: 'daily' });
      tasks.push({
        kind: 'practice',
        subject: spreadSubjects[i % spreadSubjects.length],
        count: 10,
      });
      if (isLastDay) {
        tasks.push({ kind: 'mock', subject: weakestSubject });
      }
    } else {
      if (effectiveTopics.length > 0) {
        const topicStat = effectiveTopics[i % effectiveTopics.length];
        tasks.push({
          kind: 'practice',
          subject: topicStat.subject,
          topic: topicStat.topic,
          count: topicStat.accuracy !== null && topicStat.accuracy < 50 ? 20 : 10,
        });
      } else {
        const sub = effectiveSubjects[i % effectiveSubjects.length];
        tasks.push({
          kind: 'practice',
          subject: sub?.code ?? weakestSubject,
          count: sub && sub.accuracy !== null && sub.accuracy < 50 ? 20 : 10,
        });
      }

      if (anyMistakes && (i + 1) % 3 === 0) {
        tasks.push({ kind: 'mistakes' });
      }

      if (i % 2 === 0 && tasks.length < 2 + (isLastDay ? 0 : 1)) {
        tasks.push({ kind: 'flashcards', subject: weakestSubject, count: 15 });
      }

      if (isLastDay) {
        tasks.push({ kind: 'mock', subject: weakestSubject });
      }

      if (tasks.length < 2) {
        if (effectiveTopics.length > 1) {
          const nextTopic = effectiveTopics[(i + 1) % effectiveTopics.length];
          tasks.push({
            kind: 'practice',
            subject: nextTopic.subject,
            topic: nextTopic.topic,
            count: nextTopic.accuracy !== null && nextTopic.accuracy < 50 ? 20 : 10,
          });
        } else {
          tasks.push({ kind: 'daily' });
        }
      }
    }

    studyDays.push({ date, tasks: tasks.slice(0, 3) });
  }

  let focus: string;
  if (!hasData) {
    focus = 'Build a daily habit across your subjects.';
  } else if (effectiveTopics.length >= 2) {
    focus = `Focus on ${effectiveTopics[0].topic} and ${effectiveTopics[1].topic} this week.`;
  } else if (effectiveTopics.length === 1) {
    focus = `Focus on ${effectiveTopics[0].topic} this week.`;
  } else {
    focus = `Focus on ${weakestSubject} this week.`;
  }

  return {
    version: 1,
    createdAt: `${startDate}T00:00:00.000Z`,
    track: snapshot.track,
    examMonth: snapshot.examMonth,
    focus,
    days: studyDays,
  };
}

// ---------------------------------------------------------------------------
// Self-built study plan (v2)
// ---------------------------------------------------------------------------

export interface SelfPlanInput {
  track: TrackId;
  startDate: string;
  examDate: string;
  topics: { subject: SubjectCode; topic: string }[];
  restDays?: number[];
  reviewDays?: number;
  questionsPerTopic?: number;
  interleave?: boolean;
  createdAt?: string;
}

export interface SelfPlanSummary {
  studyDays: number;
  topicDays: number;
  reviewDays: number;
  topics: number;
  maxPerDay: number;
  minPerDay: number;
  finishDate: string | null;
  reviewStart: string | null;
  warning: string | null;
  error: string | null;
}

const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidYmd(ymd: string): boolean {
  if (!YMD_RE.test(ymd)) return false;
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function utcWeekday(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function spreadCounts(totalItems: number, buckets: number): number[] {
  if (buckets <= 0) return [];
  const base = Math.floor(totalItems / buckets);
  const rem = totalItems % buckets;
  return Array.from({ length: buckets }, (_, i) => base + (i < rem ? 1 : 0));
}

function orderTopics(
  topics: readonly { subject: SubjectCode; topic: string }[],
  interleave: boolean,
): { subject: SubjectCode; topic: string }[] {
  if (!interleave) return [...topics];
  const bySubject = new Map<SubjectCode, { subject: SubjectCode; topic: string }[]>();
  for (const item of topics) {
    const list = bySubject.get(item.subject);
    if (list) list.push(item);
    else bySubject.set(item.subject, [item]);
  }
  const queues = [...bySubject.values()];
  const result: { subject: SubjectCode; topic: string }[] = [];
  let idx = 0;
  while (result.length < topics.length) {
    for (const q of queues) {
      if (idx < q.length) result.push(q[idx]);
    }
    idx += 1;
  }
  return result;
}

interface ComputedSelfPlanLayout {
  summary: SelfPlanSummary;
  topicDates: string[];
  reviewDates: string[];
  counts: number[];
}

function computeSelfPlanLayout(input: SelfPlanInput, today: string): ComputedSelfPlanLayout {
  const topicCount = input.topics.length;
  const emptySummary = (error: string): ComputedSelfPlanLayout => ({
    summary: {
      studyDays: 0,
      topicDays: 0,
      reviewDays: 0,
      topics: topicCount,
      maxPerDay: 0,
      minPerDay: 0,
      finishDate: null,
      reviewStart: null,
      warning: null,
      error,
    },
    topicDates: [],
    reviewDates: [],
    counts: [],
  });

  if (!isValidYmd(input.startDate) || !isValidYmd(input.examDate) || input.examDate <= input.startDate) {
    return emptySummary('Exam date must be after start date.');
  }
  if (input.startDate < today) {
    return emptySummary('Start date cannot be before today.');
  }
  if (topicCount === 0) {
    return emptySummary('Pick at least one topic.');
  }

  const restSet = new Set(input.restDays ?? []);
  const studyDates: string[] = [];
  for (let d = input.startDate; d < input.examDate; d = addDaysUtc(d, 1)) {
    if (!restSet.has(utcWeekday(d))) {
      studyDates.push(d);
    }
  }

  const totalDays = studyDates.length;
  if (totalDays === 0) {
    return emptySummary('No study days available before the exam.');
  }

  const requestedReview = Math.max(0, Math.min(7, Math.floor(input.reviewDays ?? 3)));
  const effectiveReviewDays = Math.min(requestedReview, Math.floor(totalDays / 4));
  const topicDays = totalDays - effectiveReviewDays;

  if (topicDays <= 0) {
    return emptySummary('No study days available for topics.');
  }

  const topicDates = studyDates.slice(0, topicDays);
  const reviewDates = studyDates.slice(topicDays);
  const counts = spreadCounts(topicCount, topicDays);
  const maxPerDay = Math.max(...counts);
  const minPerDay = Math.min(...counts);
  const finishDate = topicDates[Math.min(topicCount, topicDays) - 1] ?? null;
  const reviewStart = reviewDates[0] ?? null;
  const warning =
    maxPerDay > 6
      ? `That's ${maxPerDay} topics a day. Pick fewer topics or start earlier.`
      : null;

  return {
    summary: {
      studyDays: totalDays,
      topicDays,
      reviewDays: effectiveReviewDays,
      topics: topicCount,
      maxPerDay,
      minPerDay,
      finishDate,
      reviewStart,
      warning,
      error: null,
    },
    topicDates,
    reviewDates,
    counts,
  };
}

/**
 * Computes validation, day counts, and pacing summary for a self-built study plan.
 */
export function summarizeSelfPlan(input: SelfPlanInput, today: string): SelfPlanSummary {
  return computeSelfPlanLayout(input, today).summary;
}

/**
 * Builds a v2 self-directed study plan, or returns null when validation fails.
 */
export function buildSelfPlan(input: SelfPlanInput, today: string): StudyPlan | null {
  const { summary, topicDates, reviewDates, counts } = computeSelfPlanLayout(input, today);
  if (summary.error) return null;

  const questionsPerTopic = Math.max(1, Math.floor(input.questionsPerTopic ?? 10));
  const ordered = orderTopics(input.topics, input.interleave ?? false);
  const days: StudyDay[] = [];
  const placedByDate = new Map<string, StudyTask[]>();
  let cursor = 0;

  for (let i = 0; i < topicDates.length; i++) {
    const date = topicDates[i];
    const n = counts[i];

    if (n > 0) {
      const slice = ordered.slice(cursor, cursor + n);
      const tasks: StudyTask[] = slice.map((item, offset) => ({
        id: `t-${item.subject}-${cursor + offset}`,
        kind: 'topic',
        subject: item.subject,
        topic: item.topic,
        count: questionsPerTopic,
      }));
      placedByDate.set(date, tasks);
      cursor += n;
      days.push({
        date,
        tasks: [...tasks, { kind: 'flashcards', subject: slice[0].subject, count: 15 }],
      });
    } else {
      const candidates = [
        ...(placedByDate.get(addDaysUtc(date, -3)) ?? []),
        ...(placedByDate.get(addDaysUtc(date, -7)) ?? []),
      ];
      const tasks: StudyTask[] = [];
      for (const t of candidates) {
        if (tasks.length >= 4) break;
        tasks.push({
          id: `r-${date}-${t.id ?? tasks.length}`,
          kind: 'topic',
          subject: t.subject,
          topic: t.topic,
          count: 5,
        });
      }
      if (tasks.length === 0) {
        tasks.push({ kind: 'daily' });
      }
      days.push({ date, tasks });
    }
  }

  for (let i = 0; i < reviewDates.length; i++) {
    const isLightLastDay = reviewDates.length >= 2 && i === reviewDates.length - 1;
    days.push({
      date: reviewDates[i],
      tasks: isLightLastDay ? [{ kind: 'mistakes' }] : [{ kind: 'mistakes' }, { kind: 'mock' }],
    });
  }

  const topicWord = ordered.length === 1 ? 'topic' : 'topics';
  const dayWord = summary.topicDays === 1 ? 'day' : 'days';
  const reviewPart =
    summary.reviewDays > 0
      ? `, then ${summary.reviewDays} ${summary.reviewDays === 1 ? 'review day' : 'review days'}`
      : '';

  return {
    version: 2,
    source: 'self',
    startDate: input.startDate,
    examDate: input.examDate,
    examMonth: input.examDate.slice(0, 7),
    track: input.track,
    createdAt: input.createdAt ?? new Date().toISOString(),
    focus: `${ordered.length} ${topicWord} over ${summary.topicDays} ${dayWord}${reviewPart}.`,
    days,
  };
}

function isReviewOnlyDay(day: StudyDay): boolean {
  return day.tasks.length > 0 && day.tasks.every((t) => t.kind === 'mistakes' || t.kind === 'mock');
}

/**
 * Collects unfinished 'topic' tasks from days before `today` and from `today` onward,
 * removes them from past days, and spreads them evenly across remaining topic days
 * (or review days if no topic days remain), preserving task ids.
 */
export function rescheduleMissed(
  plan: StudyPlan,
  doneKeys: Set<string>,
  today: string,
  keyOf: (plan: StudyPlan, date: string, i: number) => string,
): StudyPlan {
  const unfinished: StudyTask[] = [];
  const nextDays: StudyDay[] = plan.days.map((day) => {
    const kept: StudyTask[] = [];
    for (let i = 0; i < day.tasks.length; i++) {
      const task = day.tasks[i];
      const isReview = task.id?.startsWith('r-') ?? false;
      if (task.kind === 'topic' && !isReview && !doneKeys.has(keyOf(plan, day.date, i))) {
        unfinished.push(task);
      } else {
        kept.push(task);
      }
    }
    return { date: day.date, tasks: kept };
  });

  if (unfinished.length === 0) {
    return { ...plan, days: plan.days.map((d) => ({ ...d, tasks: [...d.tasks] })) };
  }

  const remaining = nextDays.filter((d) => d.date >= today);
  const topicTargets = remaining.filter((d) => !isReviewOnlyDay(d));
  const targets = topicTargets.length > 0 ? topicTargets : remaining;

  if (targets.length === 0) {
    return plan;
  }

  const counts = spreadCounts(unfinished.length, targets.length);
  let cursor = 0;
  for (let i = 0; i < targets.length; i++) {
    const n = counts[i];
    if (n > 0) {
      const slice = unfinished.slice(cursor, cursor + n);
      cursor += n;
      targets[i].tasks = [...slice, ...targets[i].tasks];
    }
  }

  return { ...plan, days: nextDays };
}
