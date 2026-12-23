import { describe, expect, it } from 'vitest';
import { activityItems, monthDays, relativeDay, weekStart, weeklyTotals } from './profileStats';
import type { QuizSession } from '../types';

// Friday, 18 Dec 2026
const today = new Date(2026, 11, 18, 15);

describe('weekStart', () => {
  it('returns the Monday', () => {
    expect(weekStart(today)).toBe('2026-12-14');
    expect(weekStart(new Date(2026, 11, 20))).toBe('2026-12-14'); // Sunday
    expect(weekStart(new Date(2026, 11, 14))).toBe('2026-12-14');
  });
});

describe('weeklyTotals', () => {
  it('sums each week and ignores older days', () => {
    const weeks = weeklyTotals(
      [
        { date: '2026-12-14', minutes: 10, questionsSolved: 20 },
        { date: '2026-12-18', minutes: 5, questionsSolved: 10 },
        { date: '2026-12-07', minutes: 3, questionsSolved: 4 },
        { date: '2025-01-01', minutes: 99, questionsSolved: 99 },
      ],
      today,
      12,
    );
    expect(weeks).toHaveLength(12);
    expect(weeks[11]).toEqual({ start: '2026-12-14', questions: 30, minutes: 15, activeDays: 2 });
    expect(weeks[10]).toMatchObject({ start: '2026-12-07', questions: 4 });
    expect(weeks[0].start).toBe('2026-09-28');
    expect(weeks.reduce((n, w) => n + w.questions, 0)).toBe(34);
  });
});

describe('monthDays', () => {
  it('marks studied days and future days', () => {
    const days = monthDays([{ date: '2026-12-02', minutes: 1, questionsSolved: 0 }], today);
    expect(days).toHaveLength(31);
    expect(days[1]).toMatchObject({ day: 2, active: true, future: false });
    expect(days[17].future).toBe(false);
    expect(days[18].future).toBe(true);
  });
});

describe('activityItems', () => {
  const q = (id: string) => ({ id }) as QuizSession['questions'][number];
  const session = (over: Partial<QuizSession>): QuizSession => ({
    id: 's',
    subjectId: 'FAR',
    isMock: false,
    questions: [q('far-001'), q('far-002')],
    userAnswers: {},
    score: 1,
    timeSpent: 60,
    totalTime: 0,
    timestamp: 1,
    isCompleted: true,
    ...over,
  });

  it('keeps this license only, newest first, and reads mock subjects from ids', () => {
    const items = activityItems(
      [
        session({ id: 'old', timestamp: 1 }),
        session({ id: 'mock', subjectId: 'MOCK_EXAM', isMock: true, questions: [q('aud-001')], timestamp: 3 }),
        session({ id: 'nurse', subjectId: 'NP1', questions: [q('np1-001')], timestamp: 2 }),
        session({ id: 'mixed', subjectId: 'MOCK_EXAM', isMock: true, questions: [q('far-001'), q('aud-001')], timestamp: 4 }),
      ],
      ['FAR', 'AUD'],
    );
    expect(items.map((i) => i.id)).toEqual(['mixed', 'mock', 'old']);
    expect(items[0].subject).toBeNull();
    expect(items[1].subject).toBe('AUD');
    expect(items[2]).toMatchObject({ correct: 1, total: 2, seconds: 60 });
  });

  it('survives bad data', () => {
    expect(activityItems(null as unknown as QuizSession[], ['FAR'])).toEqual([]);
  });

  it('keeps custom quizzes for this track and preserves custom labels', () => {
    const items = activityItems(
      [
        session({ id: 'c1', subjectId: 'CUSTOM', label: 'Custom · FAR, AUD · 2 Qs', questions: [q('far-001'), q('aud-001')], timestamp: 2 }),
        session({ id: 'c2', subjectId: 'CUSTOM', questions: [q('far-001')], timestamp: 1 }),
        session({ id: 'c3', subjectId: 'CUSTOM', label: 'Custom · NP1 · 1 Q', questions: [q('np1-001')], timestamp: 3 }),
      ],
      ['FAR', 'AUD'],
    );
    expect(items.map((i) => i.id)).toEqual(['c1', 'c2']);
    expect(items[0].label).toBe('Custom · FAR, AUD · 2 Qs');
    expect(items[1].label).toBe('Custom quiz');
  });
});

describe('relativeDay', () => {
  it('says today and yesterday', () => {
    const now = today.getTime();
    expect(relativeDay(now - 60_000, now)).toBe('Today');
    expect(relativeDay(new Date(2026, 11, 17, 23).getTime(), now)).toBe('Yesterday');
  });
});
