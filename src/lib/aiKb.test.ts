import { describe, expect, it } from 'vitest';
import { aiKbQuestion, type AiKbSource } from './aiKb';

const base = { id: 'x-1', options: ['a', 'b', 'c', 'd'], answer: 0, explanation: 'e' };
const civil = import.meta.glob<AiKbSource[]>('../data/quizzes/{cstr,cmst,chge}.json', { eager: true, import: 'default' });

describe('aiKbQuestion', () => {
  it('leaves items without formulas as they are, money included', () => {
    const q = { ...base, question: 'Paid $5,000 and $6,000.' };
    expect(aiKbQuestion(q)).toMatchObject(q);
  });
  it('describes the drawing in words', () => {
    const q = aiKbQuestion({ ...base, question: 'Find R.', figure: { type: 'beam', length: 6, supports: [{ at: 0, kind: 'pin' }, { at: 6, kind: 'roller' }], loads: [] } as never });
    expect(q.question).toMatch(/^Find R\.\n\nDrawing shown with the question: ./);
  });
  it('gives Ody no raw LaTeX for any Civil item', () => {
    const all = Object.values(civil).flat();
    expect(all.length).toBeGreaterThan(1000);
    const raw = all.map(aiKbQuestion).filter((q) => /\\[A-Za-z]|\$[^$]*\$/.test([q.question, ...q.options, q.explanation].join('\n')));
    expect(raw.map((q) => q.id)).toEqual([]);
  });
});
