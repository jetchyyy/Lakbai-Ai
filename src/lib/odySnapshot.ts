import { dateKey } from '../game/random';
import { findQuestion, subjectOf } from '../data/questionBank';
import { isCorrectAnswer } from './sata';
import { ACTIVITY_KEY, liveStreak } from './activity';
import { QUIZ_HISTORY_KEY } from './plan';
import { topicsFor } from './topics';
import { trackTotals } from './trackStats';
import {
  ODY_SNAPSHOT_LIMITS,
  type OdyQuizContext,
  type OdyRecentQuiz,
  type OdySnapshot,
  type OdySubjectStat,
  type OdyTopicStat,
} from '../shared/odyChat';
import type { TrackId } from '../shared/sync-keys';
import { SUBJECT_CODES, type DailyActivity, type Mistake, type Question, type QuizSession, type SubjectCode, type UserStats } from '../types';

const STATS_KEY = 'cpa-user-stats';
const MISTAKES_KEY = 'cpa-mistakes';
const EXAM_MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
const SUBJECT_CODE_SET = new Set<string>(SUBJECT_CODES);

function defaultStorage(): Storage | null {
  return typeof localStorage === 'undefined' ? null : localStorage;
}

function readJson<T>(storage: Storage | null, key: string, fallback: T): T {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function daysBetween(a: string, b: string): number {
  const ta = Date.parse(`${a}T00:00:00Z`);
  const tb = Date.parse(`${b}T00:00:00Z`);
  if (!Number.isFinite(ta) || !Number.isFinite(tb)) return NaN;
  return Math.round((tb - ta) / 86_400_000);
}

function toAccuracy(correct: number, answered: number): number | null {
  if (answered <= 0) return null;
  return Math.min(100, Math.max(0, Math.round((correct / answered) * 100)));
}

export interface BuildOdySnapshotInput {
  track: TrackId;
  subjects: readonly SubjectCode[];
  examMonth?: string | null;
  storage?: Storage | null;
  now?: number;
}

/**
 * Builds a privacy-safe progress snapshot from device storage for Chat with Ody.
 * Never includes names, emails, ids, or question text, and drops unofficial topics
 * and subjects outside the active track.
 */
export function buildOdySnapshot({
  track,
  subjects,
  examMonth,
  storage = defaultStorage(),
  now = Date.now(),
}: BuildOdySnapshotInput): OdySnapshot {
  const today = dateKey(new Date(now));
  const validExamMonth = typeof examMonth === 'string' && EXAM_MONTH_RE.test(examMonth) ? examMonth : null;

  const stats = readJson<UserStats | null>(storage, STATS_KEY, null);
  const rawMistakes = readJson<unknown>(storage, MISTAKES_KEY, []);
  const mistakes: Mistake[] = Array.isArray(rawMistakes) ? rawMistakes : [];
  const rawHistory = readJson<unknown>(storage, QUIZ_HISTORY_KEY, []);
  const history: QuizSession[] = Array.isArray(rawHistory) ? rawHistory : [];
  const rawActivity = readJson<unknown>(storage, ACTIVITY_KEY, []);
  const activity: DailyActivity[] = Array.isArray(rawActivity) ? rawActivity : [];

  const streak = liveStreak(stats, today);

  let minutes7dRaw = 0;
  for (const entry of activity) {
    if (!entry || typeof entry.date !== 'string') continue;
    const gap = daysBetween(entry.date, today);
    if (gap >= 0 && gap < 7) {
      const mins = Number(entry.minutes);
      if (Number.isFinite(mins) && mins > 0) minutes7dRaw += mins;
    }
  }
  const minutes7d = Math.round(minutes7dRaw);

  // Totals for the active license only (shared totals would mix in other licenses).
  const { answered, correct: totalCorrect } = storage
    ? trackTotals({ id: track, subjects }, storage)
    : { answered: 0, correct: 0 };
  const accuracy = toAccuracy(totalCorrect, answered);

  const trackSubjects = subjects.slice(0, ODY_SNAPSHOT_LIMITS.subjects);
  const trackSubjectSet = new Set<SubjectCode>(trackSubjects);
  const officialTopics = new Map<SubjectCode, Set<string>>(
    trackSubjects.map((code) => [code, new Set(topicsFor(code))]),
  );

  const subAcc = new Map<SubjectCode, { answered: number; correct: number; mistakes: number }>(
    trackSubjects.map((code) => [code, { answered: 0, correct: 0, mistakes: 0 }]),
  );
  const topicAcc = new Map<string, { subject: SubjectCode; topic: string; answered: number; correct: number; mistakes: number }>();

  for (const session of history) {
    if (!session || !Array.isArray(session.questions) || !session.userAnswers || typeof session.userAnswers !== 'object') {
      continue;
    }
    const sessionSub = typeof session.subjectId === 'string' ? (session.subjectId.toUpperCase() as SubjectCode) : null;

    for (let i = 0; i < session.questions.length; i++) {
      const q = session.questions[i];
      if (!q || typeof q.id !== 'string') continue;
      const picked = session.userAnswers[i];
      if (typeof picked !== 'number' || !Number.isFinite(picked)) continue;

      const qSub = subjectOf(q.id);
      const sub = trackSubjectSet.has(qSub) ? qSub : sessionSub && trackSubjectSet.has(sessionSub) ? sessionSub : null;
      if (!sub) continue;

      const isCorrect = isCorrectAnswer(q, picked);
      const sEntry = subAcc.get(sub)!;
      sEntry.answered += 1;
      if (isCorrect) sEntry.correct += 1;

      if (typeof q.topic === 'string' && officialTopics.get(sub)?.has(q.topic)) {
        const key = `${sub}::${q.topic}`;
        let tEntry = topicAcc.get(key);
        if (!tEntry) {
          tEntry = { subject: sub, topic: q.topic, answered: 0, correct: 0, mistakes: 0 };
          topicAcc.set(key, tEntry);
        }
        tEntry.answered += 1;
        if (isCorrect) tEntry.correct += 1;
      }
    }
  }

  for (const m of mistakes) {
    if (!m || typeof m.questionId !== 'string') continue;
    const rawSub = (typeof m.subjectCode === 'string' && m.subjectCode ? m.subjectCode : subjectOf(m.questionId)).toUpperCase() as SubjectCode;
    if (!trackSubjectSet.has(rawSub)) continue;

    subAcc.get(rawSub)!.mistakes += 1;

    const found = findQuestion(m.questionId);
    if (found && typeof found.topic === 'string' && officialTopics.get(rawSub)?.has(found.topic)) {
      const key = `${rawSub}::${found.topic}`;
      let tEntry = topicAcc.get(key);
      if (!tEntry) {
        tEntry = { subject: rawSub, topic: found.topic, answered: 0, correct: 0, mistakes: 0 };
        topicAcc.set(key, tEntry);
      }
      tEntry.mistakes += 1;
    }
  }

  const subjectStats: OdySubjectStat[] = trackSubjects.map((code) => {
    const s = subAcc.get(code)!;
    return {
      code,
      answered: s.answered,
      accuracy: toAccuracy(s.correct, s.answered),
      mistakes: s.mistakes,
    };
  });

  const topicStats: OdyTopicStat[] = Array.from(topicAcc.values())
    .map((t) => ({
      subject: t.subject,
      topic: t.topic,
      answered: t.answered,
      accuracy: toAccuracy(t.correct, t.answered),
      mistakes: t.mistakes,
    }))
    .sort((a, b) => {
      if (a.accuracy !== null && b.accuracy !== null) {
        if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
        if (a.mistakes !== b.mistakes) return b.mistakes - a.mistakes;
        return b.answered - a.answered;
      }
      if (a.accuracy !== null) return -1;
      if (b.accuracy !== null) return 1;
      return b.mistakes - a.mistakes;
    })
    .slice(0, ODY_SNAPSHOT_LIMITS.topics);

  const sortedHistory = [...history].sort((a, b) => (Number(b?.timestamp) || 0) - (Number(a?.timestamp) || 0));
  const recentQuizzes: OdyRecentQuiz[] = [];

  for (const session of sortedHistory) {
    if (recentQuizzes.length >= ODY_SNAPSHOT_LIMITS.recentQuizzes) break;
    if (!session || !Array.isArray(session.questions) || session.questions.length === 0) continue;

    const rawSub = typeof session.subjectId === 'string' ? session.subjectId.toUpperCase() : '';
    let subject: SubjectCode | 'ALL' | null = null;
    if (rawSub === 'ALL' || rawSub === 'DAILY') {
      subject = 'ALL';
    } else if (rawSub === 'CUSTOM') {
      const hasTrackQuestion = session.questions.some((q) => q && typeof q.id === 'string' && trackSubjectSet.has(subjectOf(q.id)));
      if (hasTrackQuestion) subject = 'ALL';
    } else if (trackSubjectSet.has(rawSub as SubjectCode)) {
      subject = rawSub as SubjectCode;
    }
    if (!subject) continue;

    const total = session.questions.length;
    const score = Math.max(0, Math.min(total, Math.round(Number(session.score) || 0)));
    const ts = Number(session.timestamp);
    const gap = Number.isFinite(ts) ? daysBetween(dateKey(new Date(ts)), today) : 0;
    const daysAgo = Number.isFinite(gap) && gap > 0 ? gap : 0;

    recentQuizzes.push({
      subject,
      score,
      total,
      mock: Boolean(session.isMock),
      daysAgo,
    });
  }

  return {
    track,
    examMonth: validExamMonth,
    streak,
    minutes7d,
    answered,
    accuracy,
    subjects: subjectStats,
    topics: topicStats,
    recentQuizzes,
  };
}

export interface BuildQuizContextInput {
  subjectId: string;
  questions: readonly Question[];
  userAnswers: Record<number, number>;
  score: number;
  isMock?: boolean;
}

/**
 * Summarizes a finished quiz for "Ask Ody about this quiz".
 * Keeps only official syllabus topic names.
 */
export function buildQuizContext({
  subjectId,
  questions,
  userAnswers,
  score,
  isMock = false,
}: BuildQuizContextInput): OdyQuizContext {
  const upper = subjectId.toUpperCase();
  const subject: SubjectCode | 'ALL' =
    upper !== 'ALL' && upper !== 'DAILY' && SUBJECT_CODE_SET.has(upper)
      ? (upper as SubjectCode)
      : 'ALL';

  const topicMap = new Map<string, { topic: string; correct: number; total: number }>();

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    if (!q || typeof q.topic !== 'string') continue;
    const qSub = typeof q.id === 'string' ? subjectOf(q.id) : subject;
    const subForTopic = SUBJECT_CODE_SET.has(qSub) ? qSub : subject;
    if (!topicsFor(subForTopic).includes(q.topic)) continue;

    let entry = topicMap.get(q.topic);
    if (!entry) {
      entry = { topic: q.topic, correct: 0, total: 0 };
      topicMap.set(q.topic, entry);
    }
    entry.total += 1;
    if (isCorrectAnswer(q, userAnswers[i])) {
      entry.correct += 1;
    }
  }

  const total = questions.length;
  return {
    subject,
    score: Math.max(0, Math.min(total, Math.round(score))),
    total,
    mock: Boolean(isMock),
    topics: Array.from(topicMap.values()),
  };
}
