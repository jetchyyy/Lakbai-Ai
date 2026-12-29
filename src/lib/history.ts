import type { Question, SessionQuestion } from '../types';

const HISTORY_KEY = 'cpa-quiz-history';

/** What a finished quiz needs to keep about a question: enough for scores and topics, not its text. */
export const slimQuestion = (q: Question | SessionQuestion): SessionQuestion => ({
  id: q.id,
  topic: q.topic,
  answer: q.answer,
  ...(q.select ? { select: q.select } : {}),
});

/**
 * Older sessions stored every question in full (about 1 KB each), which slowed each read, filled
 * the device's storage and could pass the account's 1 MB limit. Trims them in place, once.
 */
export function slimStoredHistory(storage: Pick<Storage, 'getItem' | 'setItem'>): void {
  try {
    const raw = storage.getItem(HISTORY_KEY);
    if (!raw || !raw.includes('"explanation"')) return;
    const list = JSON.parse(raw) as { questions?: Question[] }[];
    if (!Array.isArray(list)) return;
    storage.setItem(
      HISTORY_KEY,
      JSON.stringify(list.map((s) => (Array.isArray(s?.questions) ? { ...s, questions: s.questions.filter(Boolean).map(slimQuestion) } : s))),
    );
  } catch {
    // unreadable or full: leave it as it is
  }
}
