import { beforeAll, describe, expect, it } from 'vitest';
import { loadSubjects as loadAllSubjects } from '../data/content';
import { SUBJECT_CODES as ALL_SUBJECT_CODES } from '../types';

beforeAll(() => loadAllSubjects(ALL_SUBJECT_CODES));
import { buildCasePaper, buildMockPaper, buildSectionPaper, buildSituationPaper, paperMinutesFor, papersFor, situationQuotas } from './mockExam';
import type { Question, Situation } from '../types';
import { getPool } from '../data/questionBank';
import { ALL_TRACKS, trackOf } from './tracks';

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

describe('NLE papers follow the Table of Specifications', () => {
  it('splits 20 situations by topic weight', () => {
    const q = situationQuotas({ a: 20, b: 20, c: 60 }, 20);
    expect(q).toEqual({ a: 4, b: 4, c: 12 });
    const r = situationQuotas({ a: 4, b: 4, c: 4, d: 4, e: 4, f: 80 }, 20);
    expect(Object.values(r).reduce((x, y) => x + y, 0)).toBe(20);
    expect(r.f).toBe(16);
  });

  it('picks situations per topic and fills short topics from the rest', () => {
    const sits = Array.from({ length: 30 }, (_, i) => ({
      id: `np1-s${String(i + 1).padStart(2, '0')}`,
      topic: i < 4 ? 'small' : 'big',
      text: 'case',
      questions: [1, 2, 3, 4, 5].map((k) => ({ id: `s${i}-${k}`, question: 'q', options: ['w', 'x', 'y', 'z'], answer: 0, explanation: 'e', difficulty: 'easy' as const, topic: 't', reference: 'r', category: 'theory' as const })),
    }));
    const paper = buildSituationPaper(sits, 20, { small: 50, big: 50 });
    expect(paper).toHaveLength(100);
    const small = new Set(paper.filter((q) => Number(q.id.slice(1).split('-')[0]) < 4).map((q) => q.situationNo));
    expect(small.size).toBe(4); // wanted 10, only 4 exist; the rest come from 'big'
  });
});

describe('mixed case-study mock paper (NCLEX-RN)', () => {
  const nclex = ALL_TRACKS.nclex; // hidden by trackOf until its content ships
  const q = (id: string, sata = false): Question => ({
    id,
    question: `Q ${id}`,
    options: ['a', 'b', 'c', 'd', 'e'],
    answer: sata ? 0 : 2,
    ...(sata ? { select: [0, 2, 4] } : {}),
    explanation: 'e',
    difficulty: 'medium',
    topic: 't',
    reference: 'r',
    category: 'theory',
  });
  const subjects = ['rn1', 'rn2', 'rn3', 'rn4'];
  const pool = subjects.flatMap((s) => Array.from({ length: 60 }, (_, i) => q(`${s}-${String(i + 1).padStart(3, '0')}`, i % 4 === 0)));
  const cases: Situation[] = subjects.flatMap((s) =>
    Array.from({ length: 10 }, (_, n) => ({
      id: `${s}-s${String(n + 1).padStart(2, '0')}`,
      topic: 't',
      text: `Case ${s} ${n + 1}`,
      questions: [1, 2, 3, 4, 5, 6].map((k) => q(`${s}-s${String(n + 1).padStart(2, '0')}-${k}`, k === 3)),
    })),
  );

  it('is configured as 85 items with 3 case studies', () => {
    expect(nclex.mock).toMatchObject({ items: 85, caseStudies: 3 });
  });

  it('builds 85 items: 3 cases of 6 kept together in order, 67 standalone', () => {
    const paper = buildCasePaper(cases, pool, 85, 3);
    expect(paper).toHaveLength(85);
    expect(paper.filter((i) => i.situationNo === undefined)).toHaveLength(67);
    for (const no of [1, 2, 3]) {
      const idx = paper.flatMap((i, n) => (i.situationNo === no ? [n] : []));
      expect(idx).toHaveLength(6);
      expect(idx[5] - idx[0]).toBe(5); // consecutive
      expect(idx.map((n) => paper[n].id.slice(-1))).toEqual(['1', '2', '3', '4', '5', '6']);
      expect(new Set(idx.map((n) => paper[n].situation)).size).toBe(1);
    }
    expect(new Set(paper.map((i) => i.id)).size).toBe(85);
  });

  it('spreads the case studies out instead of grouping them', () => {
    for (let n = 0; n < 20; n++) {
      const paper = buildCasePaper(cases, pool, 85, 3);
      const starts = [1, 2, 3].map((no) => paper.findIndex((i) => i.situationNo === no));
      expect(starts[0]).toBeGreaterThan(5);
      expect(starts[1] - starts[0]).toBeGreaterThan(15);
      expect(starts[2] - starts[1]).toBeGreaterThan(15);
      expect(starts[2]).toBeLessThan(85 - 6 - 5);
    }
  });

  it('draws standalone items across all four subjects, SATA included, with select following the shuffle', () => {
    const paper = buildCasePaper(cases, pool, 85, 3);
    const standalone = paper.filter((i) => i.situationNo === undefined);
    expect(new Set(standalone.map((i) => i.id.split('-')[0]))).toEqual(new Set(subjects));
    expect(standalone.some((i) => i.select)).toBe(true);
    for (const i of paper.filter((x) => x.select)) {
      expect(i.answer).toBe(i.select![0]);
      expect(i.select!.map((n) => i.options[n]).sort()).toEqual(['a', 'c', 'e']);
    }
  });

  it('takes the cases from different subjects when it can', () => {
    for (let n = 0; n < 20; n++) {
      const paper = buildCasePaper(cases, pool, 85, 3);
      const subs = [1, 2, 3].map((no) => paper.find((i) => i.situationNo === no)!.id.split('-')[0]);
      expect(new Set(subs).size).toBe(3);
    }
  });

  it('fills with standalone items when there are not enough cases', () => {
    const paper = buildCasePaper(cases.slice(0, 1), pool, 85, 3);
    expect(paper).toHaveLength(85);
    expect(paper.filter((i) => i.situationNo === 1)).toHaveLength(6);
    expect(buildCasePaper([], pool, 85, 3)).toHaveLength(85);
  });
});

describe('LET mock exam config and per-paper timing', () => {
  const letTrack = ALL_TRACKS.let;

  it('configures per-paper minutes and 50% minimum per paper', () => {
    expect(letTrack.mock.passing).toBe(75);
    expect(letTrack.mock.minPaper).toBe(50);
    expect(paperMinutesFor(letTrack.mock, 'LGE')).toBe(120);
    expect(paperMinutesFor(letTrack.mock, 'LPE')).toBe(180);
    expect(paperMinutesFor(letTrack.mock, 'LMAT')).toBe(210);
    expect(paperMinutesFor(letTrack.mock, 'LTVT')).toBe(210);
    expect(paperMinutesFor(ALL_TRACKS.nle.mock, 'NP1')).toBe(120);
  });

  it('derives LET papers from the active track subjects (Elementary vs Secondary)', () => {
    expect(papersFor({ subjects: ['LGE', 'LPE'], mock: letTrack.mock })).toEqual({ LGE: 150, LPE: 150 });
    expect(papersFor({ subjects: ['LGE', 'LPE', 'LMAT'], mock: letTrack.mock })).toEqual({
      LGE: 150,
      LPE: 150,
      LMAT: 120,
    });
    expect(papersFor({ subjects: ['LGE', 'LPE', 'LTVT'], mock: letTrack.mock })).toEqual({
      LGE: 150,
      LPE: 150,
      LTVT: 100,
    });
  });
});

describe('mixed mock paper (Civil Service)', () => {
  const pool = (code: string, n: number): Question[] =>
    Array.from({ length: n }, (_, i) => ({
      id: `${code}-${i}`,
      question: 'q',
      options: ['a', 'b', 'c', 'd'],
      answer: 0,
      explanation: 'e',
      difficulty: 'easy',
      topic: 't',
      reference: 'r',
      category: 'theory',
    }));

  it('keeps the subtests in order, with their counts', () => {
    const paper = buildSectionPaper([{ pool: pool('verb', 60), items: 45 }, { pool: pool('numa', 40), items: 30 }]);
    expect(paper).toHaveLength(75);
    expect(paper.slice(0, 45).every((q) => q.id.startsWith('verb-'))).toBe(true);
    expect(paper.slice(45).every((q) => q.id.startsWith('numa-'))).toBe(true);
    expect(new Set(paper.map((q) => q.id)).size).toBe(75);
  });

  it('gives a shorter paper from a short bank', () => {
    expect(buildSectionPaper([{ pool: pool('verb', 3), items: 45 }, { pool: [], items: 30 }])).toHaveLength(3);
  });
});
