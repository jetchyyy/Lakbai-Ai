import { beforeAll, describe, it, expect } from 'vitest';
import { loadSubjects } from '../data/content';
import { SUBJECT_CODES } from '../types';
import {
  CUSTOM_QUIZ_MAX,
  availableCount,
  buildCustomQuiz,
  customQuizLabel,
  decodeConfig,
  encodeConfig,
  poolFor,
  type CustomQuizConfig,
} from './customQuiz';
import { isSata } from './sata';
import { topicsFor } from './topics';

beforeAll(() => loadSubjects(SUBJECT_CODES));

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toBase64Url(obj: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

describe('customQuiz', () => {
  it('keeps only the chosen level, round-trips it, and ignores an unknown one', () => {
    const config: CustomQuizConfig = { subjects: ['EMAT'], topics: [], count: 20, type: 'all', level: 'easy' };
    expect(decodeConfig(encodeConfig(config))).toEqual(config);
    const quiz = buildCustomQuiz(config, mulberry32(1));
    expect(quiz).toHaveLength(20);
    expect(quiz.every((q) => q.difficulty === 'easy')).toBe(true);
    expect(decodeConfig(toBase64Url({ ...config, level: 'silly' }))).not.toHaveProperty('level');
  });

  it('round-trips a valid config through encodeConfig and decodeConfig', () => {
    const taxTopics = topicsFor('TAX');
    const config: CustomQuizConfig = {
      subjects: ['FAR', 'TAX'],
      topics: [{ subject: 'TAX', topic: taxTopics[0] }],
      count: 20,
      type: 'theory',
      timer: 15,
    };

    const encoded = encodeConfig(config);
    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(decodeConfig(encoded)).toEqual(config);
  });

  it('returns null for bad or empty input, or when no valid subjects remain', () => {
    expect(decodeConfig(null)).toBeNull();
    expect(decodeConfig('')).toBeNull();
    expect(decodeConfig('not-valid-json-or-base64!!!')).toBeNull();
    expect(decodeConfig(toBase64Url(['FAR']))).toBeNull();
    expect(decodeConfig(toBase64Url({ subjects: ['NOPE'], topics: [], count: 10, type: 'all' }))).toBeNull();
  });

  it('clamps count to 1..CUSTOM_QUIZ_MAX, drops unknown subjects/topics, and sanitizes type/timer', () => {
    const taxTopic = topicsFor('TAX')[0];
    const raw = toBase64Url({
      subjects: ['TAX', 'UNKNOWN', 'TAX'],
      topics: [
        { subject: 'TAX', topic: taxTopic },
        { subject: 'TAX', topic: 'Nonexistent Topic' },
        { subject: 'FAR', topic: topicsFor('FAR')[0] }, // subject FAR not in subjects
      ],
      count: 999,
      type: 'invalid-type',
      timer: -5,
    });

    const decoded = decodeConfig(raw);
    expect(decoded).toEqual({
      subjects: ['TAX'],
      topics: [{ subject: 'TAX', topic: taxTopic }],
      count: CUSTOM_QUIZ_MAX,
      type: 'all',
    });

    const lowCount = decodeConfig(
      toBase64Url({ subjects: ['FAR'], topics: [], count: 0, type: 'problem', timer: Number.POSITIVE_INFINITY }),
    );
    expect(lowCount).toEqual({
      subjects: ['FAR'],
      topics: [],
      count: 1,
      type: 'problem',
    });
  });

  it('spreads questions evenly across topics via round-robin (20 over 4 topics -> 5 each)', () => {
    const farTopics = topicsFor('FAR');
    const chosenTopics: { subject: 'FAR'; topic: string }[] = [];
    for (const topic of farTopics) {
      const n = availableCount({ subjects: ['FAR'], topics: [{ subject: 'FAR', topic }], count: 20, type: 'all' });
      if (n >= 5) chosenTopics.push({ subject: 'FAR', topic });
      if (chosenTopics.length === 4) break;
    }
    expect(chosenTopics).toHaveLength(4);

    const quiz = buildCustomQuiz(
      { subjects: ['FAR'], topics: chosenTopics, count: 20, type: 'all' },
      mulberry32(42),
    );
    expect(quiz).toHaveLength(20);

    const counts = new Map<string, number>();
    for (const q of quiz) {
      counts.set(q.topic, (counts.get(q.topic) ?? 0) + 1);
    }
    for (const { topic } of chosenTopics) {
      expect(counts.get(topic)).toBe(5);
    }
  });

  it('returns the full pool length when count exceeds available questions', () => {
    const oneTopic = topicsFor('TAX')[0];
    const config: CustomQuizConfig = {
      subjects: ['TAX'],
      topics: [{ subject: 'TAX', topic: oneTopic }],
      count: CUSTOM_QUIZ_MAX,
      type: 'all',
    };
    const pool = poolFor(config);
    expect(pool.length).toBeLessThan(CUSTOM_QUIZ_MAX);
    expect(availableCount(config)).toBe(pool.length);

    const quiz = buildCustomQuiz(config, mulberry32(7));
    expect(quiz).toHaveLength(pool.length);
  });

  it('includes SATA questions in the pool', () => {
    const rnPool = poolFor({ subjects: ['RN1'], topics: [], count: 50, type: 'all' });
    expect(rnPool.some((q) => isSata(q))).toBe(true);
  });

  it('is deterministic given a seeded rng', () => {
    const config: CustomQuizConfig = {
      subjects: ['FAR', 'TAX'],
      topics: [],
      count: 25,
      type: 'all',
    };
    const first = buildCustomQuiz(config, mulberry32(12345));
    const second = buildCustomQuiz(config, mulberry32(12345));
    expect(first).toEqual(second);
  });

  it('formats a readable label for quiz history', () => {
    expect(
      customQuizLabel({ subjects: ['FAR', 'TAX'], topics: [], count: 20, type: 'all' }),
    ).toBe('Custom · FAR, TAX · 20 Qs');
    expect(
      customQuizLabel({ subjects: ['AUD'], topics: [], count: 1, type: 'theory' }),
    ).toBe('Custom · AUD · 1 Q');
  });
});
