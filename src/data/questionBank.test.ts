import { beforeAll, describe, it, expect } from 'vitest';
import { loadSubjects } from './content';
import { getPool, subjectOf, QUESTIONS_BY_SUBJECT } from './questionBank';
import { SUBJECT_CODES } from '../types';

describe('questionBank', () => {
  beforeAll(() => loadSubjects(SUBJECT_CODES));
  it('holds at least 600 questions, one pool per subject code', () => {
    const perSubject = Object.values(QUESTIONS_BY_SUBJECT).reduce((n, qs) => n + qs.length, 0);
    expect(getPool('ALL', 'all', null, undefined, true)).toHaveLength(perSubject);
    expect(perSubject).toBeGreaterThanOrEqual(600);
    expect(Object.keys(QUESTIONS_BY_SUBJECT).sort()).toEqual([...SUBJECT_CODES].sort());
  });
  it('limits "all subjects" to the given track scope', () => {
    const cpa = ['FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS'] as const;
    const n = cpa.reduce((sum, s) => sum + QUESTIONS_BY_SUBJECT[s].length, 0);
    expect(getPool('ALL', 'all', null, [...cpa])).toHaveLength(n);
  });
  it('filters by subject and type', () => {
    const pool = getPool('RFBT', 'problem');
    expect(pool.length).toBeGreaterThan(0);
    expect(pool.every((q) => q.category === 'problem' && q.id.startsWith('rfbt-'))).toBe(true);
  });
  // The public "Our sources" page promises both of these.
  it('gives every question a valid answer key, an explanation and a reference', () => {
    const all = getPool('ALL', 'all', null, undefined, true);
    expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
    for (const q of all) {
      expect(q.options[q.answer], q.id).toBeTruthy();
      expect(new Set(q.options).size, q.id).toBe(q.options.length);
      if (q.select) {
        // select-all-that-apply: 5-6 options, 2+ sorted unique correct indexes, answer = select[0]
        expect(q.options.length, q.id).toBeGreaterThanOrEqual(5);
        expect(q.options.length, q.id).toBeLessThanOrEqual(6);
        expect(q.select.length, q.id).toBeGreaterThanOrEqual(2);
        expect(q.select, q.id).toEqual([...new Set(q.select)].sort((a, b) => a - b));
        expect(q.select.every((i) => i >= 0 && i < q.options.length), q.id).toBe(true);
        expect(q.answer, q.id).toBe(q.select[0]);
      }
      expect(q.explanation?.trim(), q.id).toBeTruthy();
      expect(q.reference?.trim(), q.id).toBeTruthy();
    }
  });
  it('maps a question id to its subject', () => {
    expect(subjectOf('afar-012')).toBe('AFAR');
  });
});
