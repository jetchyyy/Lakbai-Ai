import { beforeAll, describe, expect, it } from 'vitest';
import { loadSubjects, questionsOf, situationsOf } from './content';
import { SUBJECT_CODES, type Question } from '../types';

/**
 * Users noticed the right answer was usually the longest choice. Keep it from coming back
 * (same thresholds as scripts/check-choice-bias.py; see docs/content/choice-writing.md).
 */
function bias(qs: Question[]) {
  let longest = 0;
  let giveaway = 0;
  for (const q of qs) {
    const lens = q.options.map((o) => o.length);
    const key = lens[q.answer];
    const other = Math.max(...lens.filter((_, i) => i !== q.answer));
    if (key > other) {
      longest += 1;
      if (key > 1.25 * other && key - other >= 10) giveaway += 1;
    }
  }
  return { longest: longest / qs.length, giveaway: giveaway / qs.length };
}

describe('answer choices are not guessable by length', () => {
  beforeAll(() => loadSubjects(SUBJECT_CODES, ['quizzes', 'situations']));

  it.each(SUBJECT_CODES)('%s question bank', (code) => {
    const b = bias(questionsOf([code]));
    expect(b.longest).toBeLessThanOrEqual(0.3);
    expect(b.giveaway).toBeLessThanOrEqual(0.05);
  });

  it.each(['NP1', 'NP2', 'NP3', 'NP4', 'NP5'] as const)('%s situations (20+ for a full board paper)', (code) => {
    const sits = situationsOf([code]);
    expect(sits.length).toBeGreaterThanOrEqual(20);
    expect(sits.every((s) => s.questions.length === 5)).toBe(true);
    const b = bias(sits.flatMap((s) => s.questions));
    expect(b.longest).toBeLessThanOrEqual(0.3);
    expect(b.giveaway).toBeLessThanOrEqual(0.05);
  });
});
