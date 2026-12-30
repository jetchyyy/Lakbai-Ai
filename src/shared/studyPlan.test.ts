import { describe, expect, it } from 'vitest';
import {
  buildSelfPlan,
  buildStudyPlan,
  rescheduleMissed,
  summarizeSelfPlan,
  type SelfPlanInput,
} from './studyPlan';
import type { OdySnapshot, StudyPlan } from './odyChat';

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

function makeTopics(count: number): SelfPlanInput['topics'] {
  const subjects = ['FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS'] as const;
  return Array.from({ length: count }, (_, i) => ({
    subject: subjects[i % subjects.length],
    topic: `Topic ${i + 1}`,
  }));
}

function testKeyOf(plan: StudyPlan, date: string, i: number): string {
  const day = plan.days.find((d) => d.date === date);
  const task = day?.tasks[i];
  return task?.id ? `${plan.createdAt}|id:${task.id}` : `${plan.createdAt}|${date}|${i}`;
}

describe('summarizeSelfPlan & buildSelfPlan', () => {
  it('handles Dec 24 2026 -> Jan 17 2027 with 84 topics (24 days: 21 topic, 3 review)', () => {
    const input: SelfPlanInput = {
      track: 'cpa',
      startDate: '2026-12-24',
      examDate: '2027-01-17',
      topics: makeTopics(84),
      createdAt: '2026-12-23T10:00:00.000Z',
    };

    const summary = summarizeSelfPlan(input, '2026-12-23');
    expect(summary).toEqual({
      studyDays: 24,
      topicDays: 21,
      reviewDays: 3,
      topics: 84,
      maxPerDay: 4,
      minPerDay: 4,
      finishDate: '2027-01-13',
      reviewStart: '2027-01-14',
      warning: null,
      error: null,
    });

    const plan = buildSelfPlan(input, '2026-12-23');
    expect(plan).not.toBeNull();
    expect(plan!.version).toBe(2);
    expect(plan!.source).toBe('self');
    expect(plan!.startDate).toBe('2026-12-24');
    expect(plan!.examDate).toBe('2027-01-17');
    expect(plan!.examMonth).toBe('2027-01');
    expect(plan!.track).toBe('cpa');
    expect(plan!.createdAt).toBe('2026-12-23T10:00:00.000Z');
    expect(plan!.focus).toBe('84 topics over 21 days, then 3 review days.');
    expect(plan!.days).toHaveLength(24);
    expect(plan!.days[0].date).toBe('2026-12-24');
    expect(plan!.days[23].date).toBe('2027-01-16');

    for (let i = 0; i < 21; i++) {
      const day = plan!.days[i];
      const topicTasks = day.tasks.filter((t) => t.kind === 'topic');
      const flashcardTasks = day.tasks.filter((t) => t.kind === 'flashcards');
      expect(topicTasks).toHaveLength(4);
      expect(flashcardTasks).toHaveLength(1);
      expect(flashcardTasks[0]).toEqual({
        kind: 'flashcards',
        subject: topicTasks[0].subject,
        count: 15,
      });
      for (const t of topicTasks) {
        expect(t.count).toBe(10);
        expect(t.id).toMatch(/^t-/);
      }
    }

    // Review days: first 2 have mistakes + mock, very last day has mistakes only
    expect(plan!.days[21].tasks).toEqual([{ kind: 'mistakes' }, { kind: 'mock' }]);
    expect(plan!.days[22].tasks).toEqual([{ kind: 'mistakes' }, { kind: 'mock' }]);
    expect(plan!.days[23].tasks).toEqual([{ kind: 'mistakes' }]);
  });

  it('distributes remainder evenly with larger days first (40 topics / 38 topic days)', () => {
    const input: SelfPlanInput = {
      track: 'cpa',
      startDate: '2026-12-24',
      examDate: '2027-02-03', // 41 days -> 38 topic days, 3 review days
      topics: makeTopics(40),
    };
    const summary = summarizeSelfPlan(input, '2026-12-24');
    expect(summary.topicDays).toBe(38);
    expect(summary.maxPerDay).toBe(2);
    expect(summary.minPerDay).toBe(1);

    const plan = buildSelfPlan(input, '2026-12-24')!;
    const topicCounts = plan.days.slice(0, 38).map((d) => d.tasks.filter((t) => t.kind === 'topic').length);
    expect(topicCounts.slice(0, 2)).toEqual([2, 2]);
    expect(topicCounts.slice(2).every((c) => c === 1)).toBe(true);
  });

  it('turns extra days into spaced review (3 and 7 days earlier) or daily, capped at 4 tasks', () => {
    const input: SelfPlanInput = {
      track: 'cpa',
      startDate: '2026-12-24',
      examDate: '2027-01-05', // 12 days -> 3 review, 9 topic days
      topics: makeTopics(4),
      reviewDays: 3,
    };
    const summary = summarizeSelfPlan(input, '2026-12-24');
    expect(summary.topicDays).toBe(9);
    expect(summary.finishDate).toBe('2026-12-27');

    const plan = buildSelfPlan(input, '2026-12-24')!;
    // Day 0..3 (Dec 24..27) have 1 topic + flashcards
    expect(plan.days[0].tasks[0].id).toBe('t-FAR-0');
    // Day 4 (Dec 28): -3d is Dec 25 (Topic 2, id t-AFAR-1)
    expect(plan.days[4].tasks).toEqual([
      { id: 'r-2026-12-28-t-AFAR-1', kind: 'topic', subject: 'AFAR', topic: 'Topic 2', count: 5 },
    ]);
    // Day 7 (Dec 31): -3d is Dec 28 (none), -7d is Dec 24 (Topic 1)
    expect(plan.days[7].tasks).toEqual([
      { id: 'r-2026-12-31-t-FAR-0', kind: 'topic', subject: 'FAR', topic: 'Topic 1', count: 5 },
    ]);
    // Extra day with no -3d or -7d match gets daily
    const emptyReviewInput: SelfPlanInput = {
      track: 'cpa',
      startDate: '2026-12-24',
      examDate: '2026-12-27', // 3 days -> 0 review, 3 topic days
      topics: makeTopics(1),
    };
    const shortPlan = buildSelfPlan(emptyReviewInput, '2026-12-24')!;
    expect(shortPlan.days[1].tasks).toEqual([{ kind: 'daily' }]);
    expect(shortPlan.days[2].tasks).toEqual([{ kind: 'daily' }]);

    // Cap at 4 tasks on extra spaced-review days when >4 candidates exist
    const cappedInput: SelfPlanInput = {
      track: 'cpa',
      startDate: '2026-12-24',
      examDate: '2027-01-01', // 8 days -> 2 review, 6 topic days
      topics: makeTopics(5), // day 0..4 each get 1? No, 5 topics over 6 days -> day 0..4 get 1, day 5 gets 1 review
      reviewDays: 2,
    };
    const cappedPlan = buildSelfPlan(cappedInput, '2026-12-24')!;
    for (const d of cappedPlan.days) {
      expect(d.tasks.length).toBeLessThanOrEqual(4);
    }
  });

  it('warns when maxPerDay > 6 without blocking plan creation', () => {
    const input: SelfPlanInput = {
      track: 'cpa',
      startDate: '2026-12-24',
      examDate: '2026-12-26', // 2 days, 0 review
      topics: makeTopics(15), // 8 on day 1, 7 on day 2
    };
    const summary = summarizeSelfPlan(input, '2026-12-24');
    expect(summary.error).toBeNull();
    expect(summary.maxPerDay).toBe(8);
    expect(summary.warning).toBe("That's 8 topics a day. Pick fewer topics or start earlier.");

    const plan = buildSelfPlan(input, '2026-12-24');
    expect(plan).not.toBeNull();
    expect(plan!.days[0].tasks.filter((t) => t.kind === 'topic')).toHaveLength(8);
  });

  it('excludes restDays and omits them from plan.days', () => {
    // 2026-12-24 is Thu, 25 Fri, 26 Sat, 27 Sun, 28 Mon, 29 Tue, 30 Wed, 31 Thu
    const input: SelfPlanInput = {
      track: 'cpa',
      startDate: '2026-12-24',
      examDate: '2027-01-01', // 8 calendar days, 1 Sunday (Dec 27) -> 7 study days
      topics: makeTopics(6),
      restDays: [0], // Sunday
      reviewDays: 1,
    };
    const summary = summarizeSelfPlan(input, '2026-12-24');
    expect(summary.studyDays).toBe(7);
    expect(summary.reviewDays).toBe(1);
    expect(summary.topicDays).toBe(6);

    const plan = buildSelfPlan(input, '2026-12-24')!;
    expect(plan.days.map((d) => d.date)).not.toContain('2026-12-27');
    expect(plan.days).toHaveLength(7);
    expect(plan.days[6].tasks).toEqual([{ kind: 'mistakes' }, { kind: 'mock' }]);
  });

  it('supports a 1-day plan by shrinking reviewDays to 0', () => {
    const input: SelfPlanInput = {
      track: 'cpa',
      startDate: '2026-12-24',
      examDate: '2026-12-25',
      topics: makeTopics(2),
      reviewDays: 3,
    };
    const summary = summarizeSelfPlan(input, '2026-12-24');
    expect(summary.error).toBeNull();
    expect(summary.studyDays).toBe(1);
    expect(summary.topicDays).toBe(1);
    expect(summary.reviewDays).toBe(0);
    expect(summary.reviewStart).toBeNull();

    const plan = buildSelfPlan(input, '2026-12-24')!;
    expect(plan.days).toHaveLength(1);
    expect(plan.focus).toBe('2 topics over 1 day.');
  });

  it('returns clear English errors for invalid inputs and null from buildSelfPlan', () => {
    const base: SelfPlanInput = {
      track: 'cpa',
      startDate: '2026-12-24',
      examDate: '2026-12-30',
      topics: makeTopics(3),
    };

    const sameDay = summarizeSelfPlan({ ...base, examDate: '2026-12-24' }, '2026-12-24');
    expect(sameDay.error).toBeTruthy();
    expect(buildSelfPlan({ ...base, examDate: '2026-12-24' }, '2026-12-24')).toBeNull();

    const beforeToday = summarizeSelfPlan(base, '2026-12-25');
    expect(beforeToday.error).toBeTruthy();
    expect(buildSelfPlan(base, '2026-12-25')).toBeNull();

    const noTopics = summarizeSelfPlan({ ...base, topics: [] }, '2026-12-24');
    expect(noTopics.error).toBeTruthy();
    expect(buildSelfPlan({ ...base, topics: [] }, '2026-12-24')).toBeNull();

    const allRest = summarizeSelfPlan(
      { ...base, examDate: '2026-12-25', restDays: [4] }, // 2026-12-24 is Thursday (4)
      '2026-12-24',
    );
    expect(allRest.error).toBeTruthy();
    expect(buildSelfPlan({ ...base, examDate: '2026-12-25', restDays: [4] }, '2026-12-24')).toBeNull();
  });

  it('orders topics subject-by-subject by default and round-robin when interleave is true', () => {
    const topics: SelfPlanInput['topics'] = [
      { subject: 'FAR', topic: 'F1' },
      { subject: 'FAR', topic: 'F2' },
      { subject: 'TAX', topic: 'T1' },
      { subject: 'TAX', topic: 'T2' },
      { subject: 'AUD', topic: 'A1' },
    ];
    const seqPlan = buildSelfPlan(
      { track: 'cpa', startDate: '2026-12-24', examDate: '2026-12-29', topics, reviewDays: 0 },
      '2026-12-24',
    )!;
    expect(seqPlan.days.map((d) => d.tasks[0].topic)).toEqual(['F1', 'F2', 'T1', 'T2', 'A1']);

    const interleavedPlan = buildSelfPlan(
      {
        track: 'cpa',
        startDate: '2026-12-24',
        examDate: '2026-12-29',
        topics,
        reviewDays: 0,
        interleave: true,
      },
      '2026-12-24',
    )!;
    expect(interleavedPlan.days.map((d) => d.tasks[0].topic)).toEqual(['F1', 'T1', 'A1', 'F2', 'T2']);
  });
});

describe('rescheduleMissed', () => {
  it('moves unfinished past topics onto remaining topic days, keeps ids, and preserves done ticks', () => {
    const plan = buildSelfPlan(
      {
        track: 'cpa',
        startDate: '2026-12-24',
        examDate: '2026-12-29', // 5 days: 4 topic days (Dec 24..27), 1 review day (Dec 28)
        topics: makeTopics(4),
        reviewDays: 1,
        createdAt: '2026-12-23T00:00:00.000Z',
      },
      '2026-12-24',
    )!;

    // Today is Dec 26. Dec 24 was done, Dec 25 was missed.
    const doneKeys = new Set<string>([testKeyOf(plan, '2026-12-24', 0)]);
    const rescheduled = rescheduleMissed(plan, doneKeys, '2026-12-26', testKeyOf);

    // Dec 24 keeps its done topic; Dec 25 has its unfinished topic removed
    expect(rescheduled.days[0].tasks.filter((t) => t.kind === 'topic')).toHaveLength(1);
    expect(rescheduled.days[1].tasks.filter((t) => t.kind === 'topic')).toHaveLength(0);

    // Remaining topic days (Dec 26, Dec 27) receive 3 unfinished topics (2 + 1), review day (Dec 28) untouched
    const dec26Topics = rescheduled.days[2].tasks.filter((t) => t.kind === 'topic');
    const dec27Topics = rescheduled.days[3].tasks.filter((t) => t.kind === 'topic');
    expect(dec26Topics).toHaveLength(2);
    expect(dec27Topics).toHaveLength(1);
    expect(rescheduled.days[4].tasks).toEqual([{ kind: 'mistakes' }, { kind: 'mock' }]);

    // No lost or duplicated topics, and original ids preserved
    const allTopicIds = rescheduled.days.flatMap((d) =>
      d.tasks.filter((t) => t.kind === 'topic').map((t) => t.id),
    );
    expect(allTopicIds).toEqual(['t-FAR-0', 't-AFAR-1', 't-AUD-2', 't-TAX-3']);
  });

  it('falls back to review days when no topic days remain', () => {
    const plan = buildSelfPlan(
      {
        track: 'cpa',
        startDate: '2026-12-24',
        examDate: '2026-12-28', // 4 days: 3 topic days (24,25,26), 1 review day (27)
        topics: makeTopics(3),
        reviewDays: 1,
        createdAt: '2026-12-23T00:00:00.000Z',
      },
      '2026-12-24',
    )!;

    // Today is Dec 27 (only review day remains); none done
    const rescheduled = rescheduleMissed(plan, new Set(), '2026-12-27', testKeyOf);
    const reviewTopics = rescheduled.days[3].tasks.filter((t) => t.kind === 'topic');
    expect(reviewTopics.map((t) => t.id)).toEqual(['t-FAR-0', 't-AFAR-1', 't-AUD-2']);
  });
});

describe('rescheduleMissed review tasks', () => {
  it('leaves missed spaced-review tasks in place', () => {
    const plan = {
      version: 2 as const, source: 'self' as const, createdAt: 'c', track: 'cpa' as const, examMonth: '2027-01', focus: '',
      startDate: '2027-01-01', examDate: '2027-01-10',
      days: [
        { date: '2027-01-01', tasks: [{ id: 'r-x', kind: 'topic' as const, subject: 'FAR' as const, topic: 'A', count: 5 }] },
        { date: '2027-01-02', tasks: [{ id: 't-FAR-0', kind: 'topic' as const, subject: 'FAR' as const, topic: 'B', count: 10 }] },
        { date: '2027-01-05', tasks: [{ kind: 'flashcards' as const, subject: 'FAR' as const, count: 15 }] },
      ],
    };
    const out = rescheduleMissed(plan, new Set(), '2027-01-05', (_p, d, i) => `${d}|${i}`);
    expect(out.days[0].tasks.map((t) => t.id)).toEqual(['r-x']);
    expect(out.days[2].tasks.map((t) => t.id)).toEqual(['t-FAR-0', undefined]);
  });
});

describe("self plan for a Driver's License exam 1 to 30 days away", () => {
  const today = '2026-12-30';
  const addDays = (_ymd: string, n: number) => new Date(Date.UTC(2026, 11, 30 + n)).toISOString().slice(0, 10);
  const topics = (n: number) => Array.from({ length: n }, (_, i) => ({ subject: (['DSGN', 'DRUL', 'DLAW', 'DSAF'] as const)[i % 4], topic: `Topic ${i + 1}` }));

  it('builds a plan for every length from 1 to 30 days, with at least one topic day and every topic planned', () => {
    for (let days = 1; days <= 30; days++) {
      const input: SelfPlanInput = { track: 'dl', startDate: today, examDate: addDays(today, days), topics: topics(6) };
      const summary = summarizeSelfPlan(input, today);
      expect(summary.error, `${days} days`).toBeNull();
      expect(summary.studyDays, `${days} days`).toBe(days);
      expect(summary.topicDays, `${days} days`).toBeGreaterThanOrEqual(1);
      expect(summary.topicDays + summary.reviewDays, `${days} days`).toBe(days);
      const plan = buildSelfPlan(input, today);
      expect(plan, `${days} days`).not.toBeNull();
      expect(plan!.days).toHaveLength(days);
      const planned = plan!.days.flatMap((d) => d.tasks).filter((t) => t.kind === 'topic' && !t.id?.startsWith('r-'));
      expect(planned.length, `${days} days`).toBe(6);
      expect(plan!.days.every((d) => d.tasks.length > 0), `${days} days`).toBe(true);
    }
  });

  it('a one-day plan is all topics and no review; review days start once there are 4 days', () => {
    expect(summarizeSelfPlan({ track: 'dl', startDate: today, examDate: addDays(today, 1), topics: topics(3) }, today)).toMatchObject({ studyDays: 1, topicDays: 1, reviewDays: 0, maxPerDay: 3 });
    expect(summarizeSelfPlan({ track: 'dl', startDate: today, examDate: addDays(today, 3), topics: topics(3) }, today).reviewDays).toBe(0);
    expect(summarizeSelfPlan({ track: 'dl', startDate: today, examDate: addDays(today, 4), topics: topics(3) }, today).reviewDays).toBe(1);
  });

  it('refuses an exam date that is today or earlier', () => {
    expect(summarizeSelfPlan({ track: 'dl', startDate: today, examDate: today, topics: topics(3) }, today).error).not.toBeNull();
    expect(buildSelfPlan({ track: 'dl', startDate: today, examDate: today, topics: topics(3) }, today)).toBeNull();
  });
});
