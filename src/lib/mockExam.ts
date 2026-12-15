import type { Question, Situation } from '../types';
import { shuffleArray } from './utils';

/** The same question with its choices in a fresh random order (answer index follows). */
function shuffleChoices(q: Question): Question {
  const order = shuffleArray(q.options.map((_, i) => i));
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
}

/**
 * One mock exam paper: `items` questions drawn at random from `pool` (all of it if smaller),
 * with each question's choices shuffled too. A new paper every time it's called.
 * Ids stay the bank's ids, so mistakes, bookmarks and stats map back to the question.
 */
export function buildMockPaper(pool: Question[], items: number | 'all'): Question[] {
  return shuffleArray(pool)
    .slice(0, items === 'all' ? undefined : items)
    .map(shuffleChoices);
}

/** A board-style paper item: the question plus which situation it sits under (1-based). */
export type SituationItem = Question & { situation: string; situationNo: number };

/**
 * A board-style situational paper (NLE): `count` situations picked at random, each keeping its
 * items together and in order (items 1-5 under situation 1, 6-10 under situation 2, ...).
 * Choices are reshuffled per item.
 */
export function buildSituationPaper(situations: Situation[], count: number): SituationItem[] {
  return shuffleArray(situations)
    .slice(0, count)
    .flatMap((s, i) => s.questions.map((q) => ({ ...shuffleChoices(q), situation: s.text, situationNo: i + 1 })));
}
