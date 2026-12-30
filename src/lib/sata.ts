import type { Question } from '../types';
import { shuffleArray } from './utils';

/**
 * Select-all-that-apply (NCLEX-RN) items: `Question.select` lists every correct option.
 *
 * A pick on a SATA item is stored as a bitmask in the same number slot a multiple-choice item
 * uses for its option index (option i = bit i), so quiz history, mistakes and synced state keep
 * their shape. Whether a stored number is an index or a mask is told by the question.
 */
export const isSata = (q: Pick<Question, 'select'>): boolean => Array.isArray(q.select) && q.select.length > 1;

/** Option letters, enough for SATA's six options. */
export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export const maskOf = (indexes: readonly number[]): number => indexes.reduce((m, i) => m | (1 << i), 0);

/** The option indexes in a mask, ascending. */
export const indexesOf = (mask: number): number[] => {
  const out: number[] = [];
  for (let i = 0; mask >> i > 0; i++) if ((mask >> i) & 1) out.push(i);
  return out;
};

/** Flips one option in a SATA pick; returns undefined when nothing is left selected. */
export const toggleOption = (mask: number | undefined, optionIdx: number): number | undefined => {
  const next = (mask ?? 0) ^ (1 << optionIdx);
  return next === 0 ? undefined : next;
};

/** The indexes of the correct options: `select` for SATA, `[answer]` otherwise. */
export const correctIndexes = (q: Question): number[] => (isSata(q) ? [...q.select!].sort((a, b) => a - b) : [q.answer]);

/** Whether the stored pick is a fully correct answer (SATA is all-or-nothing). */
export function isCorrectAnswer(q: Pick<Question, 'answer' | 'select'>, chosen: number | undefined): boolean {
  if (chosen === undefined) return false;
  return isSata(q) ? chosen === maskOf(q.select!) : chosen === q.answer;
}

/** Whether option `idx` is part of the stored pick. */
export const isPicked = (q: Question, chosen: number | undefined, idx: number): boolean =>
  chosen !== undefined && (isSata(q) ? ((chosen >> idx) & 1) === 1 : chosen === idx);

/** Hides SATA items from places that can only ask a single-answer question (games, daily, live rooms). */
export const singleAnswerOnly = (qs: Question[]): Question[] => qs.filter((q) => !isSata(q));

/** Error items list the marked parts in sentence order, with this choice last. */
const NO_ERROR = /^(no error|walang mali)\.?$/i;
const FIXED_FIGURE_OPTIONS = ['Figure A', 'Figure B', 'Figure C', 'Figure D'];

/** The same question with its choices in a fresh random order (answer and select follow). */
export function shuffleChoices(q: Question): Question {
  if (q.options.length === 4 && q.options.every((opt, i) => opt.trim() === FIXED_FIGURE_OPTIONS[i])) {
    return q;
  }
  if (NO_ERROR.test(q.options[q.options.length - 1]?.trim() ?? '')) return q;
  const order = shuffleArray(q.options.map((_, i) => i));
  const moved = (old: number) => order.indexOf(old);
  const select = isSata(q) ? q.select!.map(moved).sort((a, b) => a - b) : undefined;
  return {
    ...q,
    options: order.map((i) => q.options[i]),
    ...(q.fil?.options.length === q.options.length ? { fil: { ...q.fil, options: order.map((i) => q.fil!.options[i]) } } : {}),
    answer: select ? select[0] : moved(q.answer),
    ...(select ? { select } : {}),
  };
}
