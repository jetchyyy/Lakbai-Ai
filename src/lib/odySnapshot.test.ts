import { beforeAll, describe, expect, it } from 'vitest';
import { loadSubjects } from '../data/content';
import { QUESTIONS_BY_SUBJECT } from '../data/questionBank';
import { ODY_SNAPSHOT_LIMITS } from '../shared/odyChat';
import { SUBJECT_CODES, type Question, type QuizSession, type SubjectCode } from '../types';
import { topicsFor } from './topics';
import { buildOdySnapshot, buildQuizContext } from './odySnapshot';

beforeAll(() => loadSubjects(SUBJECT_CODES));

function memStorage(): Storage {
  const m = new Map<string, string>();
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, String(v)),
    removeItem: (k) => void m.delete(k),
    clear: () => m.clear(),
    key: (i) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
}

function makeQuestion(id: string, topic: string, answer = 0): Question {
  return {
    id,
    question: 'Sample question text that must never leak',
    options: ['A', 'B', 'C', 'D'],
    answer,
    explanation: 'Sample explanation',
    difficulty: 'medium',
    topic,
    reference: 'Ref',
    category: 'theory',
  };
}

describe('buildOdySnapshot', () => {
  it('handles empty or missing storage gracefully', () => {
    const s = memStorage();
    const snap = buildOdySnapshot({
      track: 'cpa',
      subjects: ['FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS'],
      examMonth: 'later',
      storage: s,
      now: Date.parse('2026-12-15T10:00:00'),
    });

    expect(snap.track).toBe('cpa');
    expect(snap.examMonth).toBeNull();
    expect(snap.streak).toBe(0);
    expect(snap.minutes7d).toBe(0);
    expect(snap.answered).toBe(0);
    expect(snap.accuracy).toBeNull();
    expect(snap.subjects).toHaveLength(6);
    expect(snap.subjects[0]).toEqual({ code: 'FAR', answered: 0, accuracy: null, mistakes: 0 });
    expect(snap.topics).toEqual([]);
    expect(snap.recentQuizzes).toEqual([]);
  });

  it('validates examMonth format and computes streak and 7-day minutes', () => {
    const s = memStorage();
    s.setItem(
      'cpa-user-stats',
      JSON.stringify({
        streak: 4,
        lastActiveDate: '2026-12-14',
        totalStudyTime: 120,
        totalQuestionsAttempted: 20,
        totalCorrectQuestions: 15,
      }),
    );
    s.setItem(
      'cpa-daily-activity',
      JSON.stringify([
        { date: '2026-12-15', minutes: 10, questionsSolved: 5 },
        { date: '2026-12-09', minutes: 25, questionsSolved: 10 }, // 6 days ago -> included
        { date: '2026-12-08', minutes: 99, questionsSolved: 30 }, // 7 days ago -> excluded
      ]),
    );

    const snap = buildOdySnapshot({
      track: 'cpa',
      subjects: ['FAR'],
      examMonth: '2027-05',
      storage: s,
      now: Date.parse('2026-12-15T10:00:00'),
    });

    expect(snap.examMonth).toBe('2027-05');
    expect(snap.streak).toBe(4);
    expect(snap.minutes7d).toBe(35);
    expect(snap.answered).toBe(20);
    expect(snap.accuracy).toBe(75);
  });

  it('computes per-subject and per-topic stats, drops unofficial topics and other-track subjects, and sorts weakest first', () => {
    const s = memStorage();
    const farTopics = topicsFor('FAR');
    const taxTopics = topicsFor('TAX');
    const tWeak = farTopics[0];
    const tStrong = farTopics[1];
    const tTax = taxTopics[0];

    const farBankQ = QUESTIONS_BY_SUBJECT.FAR[0];

    const sessions: QuizSession[] = [
      {
        id: 'q1',
        subjectId: 'far',
        isMock: false,
        questions: [
          makeQuestion('far-1', tWeak, 0),
          makeQuestion('far-2', tWeak, 0),
          makeQuestion('far-3', tStrong, 1),
          makeQuestion('far-4', 'Unofficial Made-Up Topic', 0),
        ],
        userAnswers: { 0: 1, 1: 1, 2: 1, 3: 0 }, // tWeak: 0/2 (0%), tStrong: 1/1 (100%)
        score: 2,
        timeSpent: 60,
        totalTime: 0,
        timestamp: Date.parse('2026-12-14T10:00:00'),
        isCompleted: true,
      },
      {
        id: 'q2',
        subjectId: 'NP1', // other track (NLE) -> should be dropped for CPA track
        isMock: false,
        questions: [makeQuestion('np1-1', topicsFor('NP1')[0] ?? 'Other', 0)],
        userAnswers: { 0: 0 },
        score: 1,
        timeSpent: 30,
        totalTime: 0,
        timestamp: Date.parse('2026-12-15T09:00:00'),
        isCompleted: true,
      },
      {
        id: 'q3',
        subjectId: 'tax',
        isMock: true,
        questions: [makeQuestion('tax-1', tTax, 0), makeQuestion('tax-2', tTax, 0)],
        userAnswers: { 0: 0, 1: 1 }, // tTax: 1/2 (50%)
        score: 1,
        timeSpent: 45,
        totalTime: 0,
        timestamp: Date.parse('2026-12-15T10:00:00'),
        isCompleted: true,
      },
    ];

    s.setItem('cpa-quiz-history', JSON.stringify(sessions));
    s.setItem(
      'cpa-mistakes',
      JSON.stringify([
        { questionId: farBankQ.id, subjectCode: 'FAR', userAnswer: 3, timestamp: 1000 },
        { questionId: 'np1-001', subjectCode: 'NP1', userAnswer: 1, timestamp: 1000 }, // other track -> dropped
      ]),
    );

    const snap = buildOdySnapshot({
      track: 'cpa',
      subjects: ['FAR', 'TAX'],
      examMonth: null,
      storage: s,
      now: Date.parse('2026-12-15T12:00:00'),
    });

    expect(snap.subjects).toEqual([
      { code: 'FAR', answered: 4, accuracy: 50, mistakes: 1 },
      { code: 'TAX', answered: 2, accuracy: 50, mistakes: 0 },
    ]);

    // Unofficial topic dropped; NP1 dropped.
    expect(snap.topics.some((t) => t.topic === 'Unofficial Made-Up Topic')).toBe(false);
    expect(snap.topics.some((t) => t.subject === ('NP1' as SubjectCode))).toBe(false);

    // Weakest first: tWeak (0%) -> tTax (50%) -> tStrong (100%), and if farBankQ.topic had 0 answers it's after answered topics.
    const answeredTopics = snap.topics.filter((t) => t.answered > 0);
    expect(answeredTopics.map((t) => t.topic)).toEqual([tWeak, tTax, tStrong]);

    // Recent quizzes: newest first, NP1 dropped
    expect(snap.recentQuizzes).toEqual([
      { subject: 'TAX', score: 1, total: 2, mock: true, daysAgo: 0 },
      { subject: 'FAR', score: 2, total: 4, mock: false, daysAgo: 1 },
    ]);

    // Privacy: no names, emails, ids, or question text
    const serialized = JSON.stringify(snap);
    expect(serialized).not.toContain('Sample question text');
    expect(serialized).not.toContain('q1');
  });

  it('caps subjects, topics, and recentQuizzes to ODY_SNAPSHOT_LIMITS', () => {
    const s = memStorage();
    const manySubjects: SubjectCode[] = [
      'FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS',
      'CTT', 'CTB', 'CB', 'CAT', 'NP1', 'NP2', 'NP3', 'NP4', 'NP5',
    ];

    const farTopics = topicsFor('FAR');
    const farQuestions = farTopics.map((t, i) => makeQuestion(`far-${i}`, t, 0));
    const userAnswers: Record<number, number> = {};
    farQuestions.forEach((_, i) => {
      userAnswers[i] = i % 2;
    });

    // Also add TAX topics so total official topics > 40
    const taxTopics = topicsFor('TAX');
    const taxQuestions = taxTopics.map((t, i) => makeQuestion(`tax-${i}`, t, 0));
    const taxAnswers: Record<number, number> = {};
    taxQuestions.forEach((_, i) => {
      taxAnswers[i] = 0;
    });

    const sessions: QuizSession[] = Array.from({ length: 12 }, (_, idx) => ({
      id: `s-${idx}`,
      subjectId: idx === 0 ? 'tax' : 'far',
      isMock: false,
      questions: idx === 0 ? taxQuestions : farQuestions,
      userAnswers: idx === 0 ? taxAnswers : userAnswers,
      score: 1,
      timeSpent: 10,
      totalTime: 0,
      timestamp: 1_700_000_000_000 + idx * 1000,
      isCompleted: true,
    }));

    s.setItem('cpa-quiz-history', JSON.stringify(sessions));

    const snap = buildOdySnapshot({
      track: 'cpa',
      subjects: manySubjects,
      storage: s,
      now: 1_700_000_050_000,
    });

    expect(snap.subjects.length).toBeLessThanOrEqual(ODY_SNAPSHOT_LIMITS.subjects);
    expect(snap.topics.length).toBeLessThanOrEqual(ODY_SNAPSHOT_LIMITS.topics);
    expect(snap.recentQuizzes).toHaveLength(ODY_SNAPSHOT_LIMITS.recentQuizzes);
  });
});

describe('buildQuizContext', () => {
  it('builds OdyQuizContext with official topic counts only', () => {
    const farTopics = topicsFor('FAR');
    const t1 = farTopics[0];
    const t2 = farTopics[1];

    const ctx = buildQuizContext({
      subjectId: 'far',
      questions: [
        makeQuestion('far-1', t1, 0),
        makeQuestion('far-2', t1, 1),
        makeQuestion('far-3', t2, 2),
        makeQuestion('far-4', 'Bogus Topic', 0),
      ],
      userAnswers: { 0: 0, 1: 0, 2: 2, 3: 0 },
      score: 3,
      isMock: false,
    });

    expect(ctx).toEqual({
      subject: 'FAR',
      score: 3,
      total: 4,
      mock: false,
      topics: [
        { topic: t1, correct: 1, total: 2 },
        { topic: t2, correct: 1, total: 1 },
      ],
    });
  });

  it('maps daily subjectId to ALL', () => {
    const ctx = buildQuizContext({
      subjectId: 'daily',
      questions: [makeQuestion('far-1', topicsFor('FAR')[0], 0)],
      userAnswers: { 0: 0 },
      score: 1,
    });

    expect(ctx.subject).toBe('ALL');
    expect(ctx.mock).toBe(false);
  });
});
