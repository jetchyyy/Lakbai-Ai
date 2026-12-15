import { beforeAll, describe, expect, it } from 'vitest';
import { loadSubjects as loadAllSubjects } from '../data/content';
import { SUBJECT_CODES as ALL_SUBJECT_CODES } from '../types';

beforeAll(() => loadAllSubjects(ALL_SUBJECT_CODES));
import { buildMockPaper, buildSituationPaper } from './mockExam';
import type { Situation } from '../types';
import { getPool } from '../data/questionBank';
import { trackOf } from './tracks';

describe('board-style mock papers', () => {
  const cpa = trackOf('cpa');

  it('has 70 items per subject and 100 for RFBT', () => {
    expect(cpa.mock.papers).toEqual({ FAR: 70, AFAR: 70, AUD: 70, TAX: 70, MAS: 70, RFBT: 100 });
    expect(cpa.mock.minutes).toBe(180);
  });

  it('draws a full paper of unique questions from that subject only', () => {
    for (const [subject, items] of Object.entries(cpa.mock.papers!)) {
      const paper = buildMockPaper(getPool(subject as never, 'all'), items!);
      expect(paper).toHaveLength(items!);
      expect(new Set(paper.map((q) => q.id)).size).toBe(items);
      expect(paper.every((q) => q.id.split('-')[0].toUpperCase() === subject)).toBe(true);
    }
  });

  it('keeps the right answer after shuffling the choices', () => {
    const pool = getPool('RFBT', 'all');
    const byId = new Map(pool.map((q) => [q.id, q]));
    for (const q of buildMockPaper(pool, 100)) {
      const original = byId.get(q.id)!;
      expect(q.options[q.answer]).toBe(original.options[original.answer]);
    }
  });

  it('reshuffles: two papers are not the same order', () => {
    const pool = getPool('FAR', 'all');
    const a = buildMockPaper(pool, 70).map((q) => q.id);
    const b = buildMockPaper(pool, 70).map((q) => q.id);
    expect(a).not.toEqual(b);
  });
});

describe('situational mock papers (NLE)', () => {
  const nle = trackOf('nle');
  const situation = (n: number): Situation => ({
    id: `np1-s${String(n).padStart(2, '0')}`,
    topic: 't',
    text: `Case ${n}`,
    questions: [1, 2, 3, 4, 5].map((k) => ({
      id: `np1-s${String(n).padStart(2, '0')}-${k}`,
      question: `Q${n}.${k}`,
      options: ['w', 'x', 'y', 'z'],
      answer: k % 4,
      explanation: 'e',
      difficulty: 'medium',
      topic: 't',
      reference: 'r',
      category: 'theory',
    })),
  });

  it('is 20 situations of 5 items per paper', () => {
    expect(nle.mock.situations).toBe(20);
  });

  it('keeps each situation\'s items together, in order, under one number', () => {
    const paper = buildSituationPaper(Array.from({ length: 25 }, (_, i) => situation(i + 1)), 20);
    expect(paper).toHaveLength(100);
    for (let s = 0; s < 20; s++) {
      const block = paper.slice(s * 5, s * 5 + 5);
      expect(new Set(block.map((q) => q.situationNo))).toEqual(new Set([s + 1]));
      expect(new Set(block.map((q) => q.situation)).size).toBe(1);
      expect(block.map((q) => q.id.slice(-1))).toEqual(['1', '2', '3', '4', '5']);
    }
    for (const q of paper) expect(q.options[q.answer]).toBe(['w', 'x', 'y', 'z'][Number(q.id.slice(-1)) % 4]);
  });
});
