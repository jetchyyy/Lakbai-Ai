import { describe, expect, it } from 'vitest';
import { loadSrs } from '../game/srs';
import { logMistakes } from './activity';
import { slimStoredHistory } from './history';
import { dueItems, finishReview, itemSubject, pickFresh, pickSession, prepareReview, recordReview, reviewSummary, SESSION_MAX, SESSION_MIN, unschedule } from './review';

function mem(init: Record<string, unknown> = {}): Storage {
  const m = new Map(Object.entries(init).map(([k, v]) => [k, JSON.stringify(v)]));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) } as unknown as Storage;
}
const T = '2026-12-29';
const cpa = { id: 'cpa' as const, subjects: ['FAR', 'TAX'] as const };

describe('itemSubject', () => {
  it('reads questions, cards and mock board items', () => {
    expect(['far-001', 'gl-tax-002', 'fc-aud-003', 'np1-b03-s01-2', 'fc-003'].map(itemSubject)).toEqual(['FAR', 'TAX', 'AUD', 'NP1', null]);
  });
});

describe('schedule', () => {
  it('brings a missed question back the next day, even when it was missed before', () => {
    const s = mem();
    logMistakes([{ questionId: 'far-001', subjectCode: 'FAR', userAnswer: 1 }], s);
    logMistakes([{ questionId: 'far-001', subjectCode: 'FAR', userAnswer: 2 }], s);
    expect(JSON.parse(s.getItem('cpa-mistakes')!)).toHaveLength(1);
    expect(loadSrs(s)['far-001'].box).toBe(1);
    expect(dueItems(loadSrs(s), ['FAR'], '2999-01-01')).toEqual(['far-001']);
  });

  it('makes mistakes logged before the schedule existed due today', () => {
    const s = mem({ 'cpa-mistakes': [{ questionId: 'tax-009' }] });
    prepareReview(['TAX'], s, T);
    expect(loadSrs(s)).toEqual({ 'tax-009': { box: 1, due: T } });
  });

  it('spaces right answers out and drops the question once learned', () => {
    const s = mem({ 'cpa-mistakes': [{ questionId: 'far-001' }], 'cpa-srs': { 'far-001': { box: 1, due: T } } });
    const dues = [1, 2, 3, 4].map(() => (recordReview('far-001', true, s, T), loadSrs(s)['far-001'].due));
    expect(dues).toEqual(['2026-12-30', '2027-01-01', '2027-01-05', '2027-01-12']);
    recordReview('far-001', true, s, T);
    expect(loadSrs(s)).toEqual({});
    expect(JSON.parse(s.getItem('cpa-mistakes')!)).toEqual([]);
  });

  it('starts over on a wrong answer, and ignores new questions answered right', () => {
    const s = mem({ 'cpa-srs': { 'far-001': { box: 4, due: T } } });
    recordReview('far-001', false, s, T);
    recordReview('far-002', true, s, T);
    recordReview('gl-far-003', true, s, T);
    expect(loadSrs(s)).toEqual({ 'far-001': { box: 1, due: '2026-12-30' }, 'gl-far-003': { box: 2, due: '2026-12-30' } });
    unschedule(['far-001'], s);
    expect(loadSrs(s)['far-001']).toBeUndefined();
  });
});

describe('sessions', () => {
  const q = Array.from({ length: 20 }, (_, i) => `far-${i}`);
  const c = Array.from({ length: 20 }, (_, i) => `gl-far-${i}`);
  it('mixes questions and cards, filling from whichever is left', () => {
    const cards = (ids: string[]) => ids.filter((i) => i.startsWith('gl')).length;
    expect([pickSession([...q, ...c]), pickSession(q), pickSession(c), pickSession([...q, c[0]])].map((x) => [x.length, cards(x)])).toEqual([
      [SESSION_MAX, 4], [SESSION_MAX, 0], [SESSION_MAX, 12], [SESSION_MAX, 1],
    ]);
  });

  it('tops the first session up with new questions, then only offers what is due', () => {
    const s = mem({ 'cpa-srs': { 'far-001': { box: 1, due: T }, 'gl-tax-1': { box: 2, due: '2026-12-30' }, 'aud-001': { box: 1, due: T } } });
    expect(reviewSummary(cpa, s, T)).toMatchObject({ done: false, questions: 1, cards: 0, fresh: SESSION_MIN - 1, total: SESSION_MIN, tomorrow: 2 });
    expect(finishReview('cpa', s, T)).toBe(true);
    expect(finishReview('cpa', s, T)).toBe(false);
    expect(reviewSummary(cpa, s, T)).toMatchObject({ done: true, fresh: 0, total: 1 });
    expect(reviewSummary(cpa, s, '2026-12-30').done).toBe(false);
  });

  it('prefers weak topics and unseen questions', () => {
    const pool = Array.from({ length: 30 }, (_, i) => ({ id: `far-${i}`, topic: i < 10 ? 'Leases' : 'Cash' }));
    const got = pickFresh(pool, 6, ['Leases'], new Set(['far-0', 'far-29']), (x) => x);
    expect(got).toHaveLength(6);
    expect(got.map((x) => x.id)).not.toContain('far-0');
    expect(got.filter((x) => x.topic === 'Leases').length).toBeGreaterThanOrEqual(4);
  });
});

describe('slimStoredHistory', () => {
  it('drops question text but keeps answers, topics and scores', () => {
    const full = { id: 'far-001', topic: 'Cash', answer: 2, question: 'x', options: ['a'], explanation: 'long' };
    const s = mem({ 'cpa-quiz-history': [{ id: 's1', score: 1, userAnswers: { 0: 2 }, questions: [full] }] });
    slimStoredHistory(s);
    expect(JSON.parse(s.getItem('cpa-quiz-history')!)).toEqual([{ id: 's1', score: 1, userAnswers: { 0: 2 }, questions: [{ id: 'far-001', topic: 'Cash', answer: 2 }] }]);
  });
});
