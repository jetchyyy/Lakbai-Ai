import { beforeAll, describe, it, expect } from 'vitest';
import { _setContent, loadSubjects } from './content';
import { getPool, quickGameItems, subjectOf, QUESTIONS_BY_SUBJECT } from './questionBank';
import { SUBJECT_CODES } from '../types';
import { topicsFor } from '../lib/topics';
import { ALL_TRACKS } from '../lib/tracks';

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
  it('gives every Civil Service topic items to play, practice and quiz', () => {
    for (const code of ALL_TRACKS.cse.subjects) {
      expect(getPool(code, 'all').length, code).toBeGreaterThan(0);
      for (const topic of topicsFor(code)) {
        expect(getPool(code, 'all', topic).length, `${code} ${topic}`).toBeGreaterThanOrEqual(20);
      }
    }
    // Mixed games still leave the slow items out.
    expect(getPool('ALL', 'all', null, ALL_TRACKS.cse.subjects).some((q) => q.figure || q.category === 'problem')).toBe(false);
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

describe('quick games', () => {
  const item = (id: string, category: 'theory' | 'problem', extra: object = {}) => ({
    id, question: id, options: ['a', 'b', 'c', 'd'], answer: 0, explanation: '', difficulty: 'easy', topic: 't', reference: '', category, ...extra,
  });
  const items = (code: string) => [
    item(`${code}-001`, 'theory'),
    item(`${code}-002`, 'problem'),
    item(`${code}-003`, 'theory', { figure: { type: 'plot' } }),
  ];

  it('ask only theory items without a figure for Civil, and leave other tracks alone', () => {
    _setContent('quizzes', 'CSTR', items('cstr'));
    _setContent('quizzes', 'FAR', items('far'));
    expect(getPool('CSTR', 'all').map((q) => q.id)).toEqual(['cstr-001']);
    expect(getPool('ALL', 'all', null, ['CSTR', 'FAR']).map((q) => q.id)).toEqual(['cstr-001', 'far-001', 'far-002', 'far-003']);
  });

  it('keeps every Civil item for mock papers', () => {
    _setContent('quizzes', 'CSTR', items('cstr'));
    expect(getPool('CSTR', 'all', null, undefined, true)).toHaveLength(3);
  });
  it('driving games keep sign and signal drawings and skip road scenes', () => {
    const base = { options: ['a', 'b', 'c', 'd'], answer: 0, explanation: 'x', difficulty: 'easy', topic: 't', reference: 'r', category: 'theory' } as const;
    const pool = [
      { ...base, id: 'dsgn-001', question: 'plain' },
      { ...base, id: 'dsgn-002', question: 'sign', figure: { type: 'picture', src: '/signs/r1-1.png', alt: 'A red octagon with white letters' } },
      { ...base, id: 'dsgn-003', question: 'light', figure: { type: 'signal', shown: { kind: 'light', color: 'red' } } },
      { ...base, id: 'drul-001', question: 'scene', figure: { type: 'road', layout: 'cross' } },
    ];
    expect(quickGameItems(pool as never).map((q) => q.id)).toEqual(['dsgn-001', 'dsgn-002', 'dsgn-003']);
  });
});
