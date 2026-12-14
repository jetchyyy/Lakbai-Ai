import { describe, expect, it } from 'vitest';
import { buildStudyPlan } from './studyPlan';
import type { OdySnapshot } from './odyChat';

const sampleSnapshot: OdySnapshot = {
  track: 'cpa',
  examMonth: '2026-10',
  streak: 4,
  minutes7d: 180,
  answered: 120,
  accuracy: 62,
  subjects: [
    { code: 'FAR', answered: 60, accuracy: 45, mistakes: 12 },
    { code: 'TAX', answered: 40, accuracy: 75, mistakes: 4 },
    { code: 'AUD', answered: 20, accuracy: 85, mistakes: 0 },
  ],
  topics: [
    { subject: 'FAR', topic: 'Leases & Share-Based Payments (PFRS 16, PFRS 2)', answered: 25, accuracy: 40, mistakes: 8 },
    { subject: 'TAX', topic: 'Income Taxation', answered: 30, accuracy: 65, mistakes: 5 },
    { subject: 'FAR', topic: 'Inventories & Cost of Goods Sold (PAS 2)', answered: 20, accuracy: 55, mistakes: 3 },
  ],
  recentQuizzes: [],
};

describe('buildStudyPlan', () => {
  it('is deterministic and copies track and examMonth', () => {
    const a = buildStudyPlan(sampleSnapshot, '2026-05-01', 5);
    const b = buildStudyPlan(sampleSnapshot, '2026-05-01', 5);
    expect(a).toEqual(b);
    expect(a.version).toBe(1);
    expect(a.track).toBe('cpa');
    expect(a.examMonth).toBe('2026-10');
    expect(a.days).toHaveLength(5);
  });

  it('computes consecutive dates across month boundaries without timezone drift', () => {
    const plan = buildStudyPlan(sampleSnapshot, '2026-02-27', 5);
    expect(plan.days.map((d) => d.date)).toEqual([
      '2026-02-27',
      '2026-02-28',
      '2026-03-01',
      '2026-03-02',
      '2026-03-03',
    ]);
  });

  it('puts weakest topics first with 20 questions under 50% and 10 at 50%+', () => {
    const plan = buildStudyPlan(sampleSnapshot, '2026-06-01', 6);
    expect(plan.focus).toContain('Leases & Share-Based Payments (PFRS 16, PFRS 2)');
    expect(plan.focus).toContain('Inventories & Cost of Goods Sold (PAS 2)');

    expect(plan.days[0].tasks[0]).toEqual({
      kind: 'practice',
      subject: 'FAR',
      topic: 'Leases & Share-Based Payments (PFRS 16, PFRS 2)',
      count: 20,
    });
    expect(plan.days[1].tasks[0]).toEqual({
      kind: 'practice',
      subject: 'FAR',
      topic: 'Inventories & Cost of Goods Sold (PAS 2)',
      count: 10,
    });
    expect(plan.days[2].tasks[0]).toEqual({
      kind: 'practice',
      subject: 'TAX',
      topic: 'Income Taxation',
      count: 10,
    });
  });

  it('schedules mistakes every 3rd day, flashcards on alternate days, and mock on the last day', () => {
    const plan = buildStudyPlan(sampleSnapshot, '2026-06-01', 6);
    for (const day of plan.days) {
      expect(day.tasks.length).toBeGreaterThanOrEqual(2);
      expect(day.tasks.length).toBeLessThanOrEqual(3);
    }
    expect(plan.days[2].tasks.some((t) => t.kind === 'mistakes')).toBe(true);
    expect(plan.days[5].tasks.some((t) => t.kind === 'mistakes')).toBe(true);
    expect(plan.days[0].tasks.some((t) => t.kind === 'flashcards' && t.subject === 'FAR')).toBe(true);
    expect(plan.days[5].tasks.some((t) => t.kind === 'mock' && t.subject === 'FAR')).toBe(true);
    expect(plan.days[4].tasks.some((t) => t.kind === 'mock')).toBe(false);
  });

  it('builds a no-data plan with daily task and practice spread across track subjects', () => {
    const empty: OdySnapshot = {
      track: 'nle',
      examMonth: null,
      streak: 0,
      minutes7d: 0,
      answered: 0,
      accuracy: null,
      subjects: [],
      topics: [],
      recentQuizzes: [],
    };
    const plan = buildStudyPlan(empty, '2026-07-01', 5);
    expect(plan.focus).toBe('Build a daily habit across your subjects.');
    expect(plan.days.map((d) => d.tasks[0].kind)).toEqual(['daily', 'daily', 'daily', 'daily', 'daily']);
    const practiceSubjects = plan.days.map((d) => d.tasks[1].subject);
    expect(practiceSubjects).toEqual(['NP1', 'NP2', 'NP3', 'NP4', 'NP5']);
    expect(plan.days[4].tasks.some((t) => t.kind === 'mock' && t.subject === 'NP1')).toBe(true);
  });

  it('respects focusSubjects when matching snapshot topics exist', () => {
    const plan = buildStudyPlan(sampleSnapshot, '2026-06-01', 3, ['TAX']);
    expect(plan.days[0].tasks[0].subject).toBe('TAX');
    expect(plan.days[2].tasks.some((t) => t.kind === 'mock' && t.subject === 'TAX')).toBe(true);
  });
});
