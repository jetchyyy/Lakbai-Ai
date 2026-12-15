import { isAccountingTrack } from '../game/catalog';
import { loadProgress } from '../game/progress';
import type { TrackId } from '../shared/sync-keys';
import { SUBJECT_CODES, type Mistake, type SubjectCode } from '../types';

function readJson(storage: Pick<Storage, 'getItem'>, key: string): unknown {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const count = (v: unknown) => Math.max(0, Math.round(Number(v) || 0));

/**
 * Questions answered, correct and mistakes for one license only.
 *
 * Totals in `cpa-user-stats` and the `cpa-mistakes` list are shared by every license,
 * so switching from CPALE to NLE would otherwise show CPALE numbers. Per-subject counts
 * come from game progress. Answers logged before those counts existed (all accounting,
 * since Nursing came later) are credited to accounting licenses only.
 */
export function trackTotals(
  track: { id: TrackId; subjects: readonly SubjectCode[] },
  storage: Pick<Storage, 'getItem'>,
): { answered: number; correct: number; mistakes: number } {
  const { subjectStats } = loadProgress(storage);
  const sum = (codes: readonly SubjectCode[], k: 'answered' | 'correct') =>
    codes.reduce((n, c) => n + count(subjectStats[c]?.[k]), 0);

  let answered = sum(track.subjects, 'answered');
  let correct = sum(track.subjects, 'correct');

  if (isAccountingTrack(track.id)) {
    const stats = readJson(storage, 'cpa-user-stats') as { totalQuestionsAttempted?: unknown; totalCorrectQuestions?: unknown } | null;
    const legacyAnswered = Math.max(0, count(stats?.totalQuestionsAttempted) - sum(SUBJECT_CODES, 'answered'));
    const legacyCorrect = Math.min(legacyAnswered, Math.max(0, count(stats?.totalCorrectQuestions) - sum(SUBJECT_CODES, 'correct')));
    answered += legacyAnswered;
    correct += legacyCorrect;
  }

  const rawMistakes = readJson(storage, 'cpa-mistakes');
  const codes = new Set<string>(track.subjects);
  const mistakes = Array.isArray(rawMistakes)
    ? (rawMistakes as Partial<Mistake>[]).filter((m) => m && codes.has(String(m.subjectCode))).length
    : 0;

  return { answered, correct: Math.min(correct, answered), mistakes };
}
