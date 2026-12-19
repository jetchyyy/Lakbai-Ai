import { describe, expect, it } from 'vitest';
import { wrappedStats } from './wrapped';

const today = new Date(2026, 11, 18, 12); // Friday

describe('wrappedStats', () => {
  const activity = [
    { date: '2026-08-03', minutes: 30, questionsSolved: 50 }, // Mon
    { date: '2026-08-04', minutes: 30, questionsSolved: 10 },
    { date: '2026-08-05', minutes: 30, questionsSolved: 10 },
    { date: '2026-03-09', minutes: 10, questionsSolved: 40 }, // Mon
    { date: '2026-12-17', minutes: 5, questionsSolved: 5 },
    { date: '2026-12-18', minutes: 5, questionsSolved: 5 },
    { date: '2025-12-31', minutes: 99, questionsSolved: 999 }, // last year, ignored
  ];
  const s = wrappedStats(activity, [
    { code: 'FAR', name: 'Financial Accounting', answered: 75 },
    { code: 'TAX', name: 'Taxation', answered: 25 },
    { code: 'AUD', name: 'Auditing', answered: 0 },
  ], today);

  it('totals this year only', () => {
    expect(s.year).toBe(2026);
    expect(s.questions).toBe(120);
    expect(s.activeDays).toBe(6);
    expect(s.months[7]).toBe(70);
  });

  it('finds the best month, best weekday and longest streak', () => {
    expect(s.bestMonth).toBe('August');
    expect(s.bestDay).toBe('Mon');
    expect(s.longestStreak).toBe(3);
    expect(s.lastWeek).toEqual([false, false, false, false, false, true, true]);
  });

  it('splits subjects by share, dropping empty ones', () => {
    expect(s.subjects).toEqual([
      { code: 'FAR', name: 'Financial Accounting', share: 0.75 },
      { code: 'TAX', name: 'Taxation', share: 0.25 },
    ]);
  });

  it('builds a week-by-week grid with future days blank', () => {
    expect(s.heatmap.length).toBeGreaterThanOrEqual(52);
    expect(s.heatmap.every((w) => w.length <= 7)).toBe(true);
    // 1 Jan 2026 is a Thursday: four blank cells before it.
    expect(s.heatmap[0].slice(0, 4)).toEqual([-1, -1, -1, -1]);
    expect(s.heatmap.flat().filter((v) => v === 4)).toHaveLength(2); // the 50- and 40-question days
    expect(s.heatmap.at(-1)!.every((v) => v === -1)).toBe(true); // last week of Dec is in the future
  });

  it('handles a brand-new account', () => {
    const empty = wrappedStats([], [], today);
    expect(empty).toMatchObject({ questions: 0, bestMonth: null, bestDay: null, activeDays: 0, longestStreak: 0, subjects: [] });
  });
});
