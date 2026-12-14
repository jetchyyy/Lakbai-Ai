import { beforeAll, describe, expect, it } from 'vitest';
import { loadSubjects as loadAllSubjects } from '../data/content';
import { SUBJECT_CODES as ALL_SUBJECT_CODES } from '../types';

beforeAll(() => loadAllSubjects(ALL_SUBJECT_CODES));
import { buildMockPaper } from './mockExam';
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
      expect(paper.every((q) => q.id.split('-')[2].toUpperCase() === subject)).toBe(true);
    }
  });

  it('keeps the right answer after shuffling the choices', () => {
    const pool = getPool('RFBT', 'all');
    const byId = new Map(pool.map((q) => [q.id, q]));
    for (const q of buildMockPaper(pool, 100)) {
      const original = byId.get(q.id.split('-').slice(2).join('-'))!;
      expect(q.options[q.answer]).toBe(original.options[original.answer]);
    }
  });

  it('reshuffles: two papers are not the same order', () => {
    const pool = getPool('FAR', 'all');
    const a = buildMockPaper(pool, 70).map((q) => q.id.split('-').slice(2).join('-'));
    const b = buildMockPaper(pool, 70).map((q) => q.id.split('-').slice(2).join('-'));
    expect(a).not.toEqual(b);
  });
});
