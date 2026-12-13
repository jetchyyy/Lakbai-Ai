import type { Question } from '../types';
import { shuffleArray } from './utils';

/**
 * One mock exam paper: `items` questions drawn at random from `pool` (all of it if smaller),
 * with each question's choices shuffled too. A new paper every time it's called.
 */
export function buildMockPaper(pool: Question[], items: number | 'all'): Question[] {
  const drawn = shuffleArray(pool).slice(0, items === 'all' ? undefined : items);
  return drawn.map((q, idx) => {
    const order = shuffleArray(q.options.map((_, i) => i));
    return {
      ...q,
      id: `mock-${idx}-${q.id}`,
      options: order.map((i) => q.options[i]),
      answer: order.indexOf(q.answer),
    };
  });
}
