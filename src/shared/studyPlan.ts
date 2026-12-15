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
