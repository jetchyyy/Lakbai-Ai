import { beforeEach, describe, expect, it, vi } from 'vitest';
import { STUDY_PLAN_STORAGE_KEY, studyTaskAction, type StudyPlan } from '../shared/odyChat';
import {
  clearStudyPlan,
  dayFor,
  isTaskDone,
  loadDoneKeys,
  loadStudyPlan,
  markTopicPracticed,
  migrateLegacyStudyPlan,
  moveTaskToDay,
  planProgress,
  saveStudyPlan,
  STUDY_PLAN_CHANGED_EVENT,
  STUDY_PLAN_DONE_KEY,
  STUDY_PLAN_PROGRESS_KEY,
  taskKey,
  todayManila,
  toggleTaskDone,
} from './studyPlanStore';

function makePlan(overrides: Partial<StudyPlan> = {}): StudyPlan {
  return {
    version: 1,
    createdAt: '2026-12-15T01:00:00.000Z',
    track: 'cpa',
    examMonth: '2027-05',
    focus: 'Focus on Leases and Deferred Tax this week.',
    days: [
      {
        date: '2026-12-15',
        tasks: [
          { kind: 'practice', subject: 'FAR', topic: 'Leases', count: 10 },
          { kind: 'mistakes' },
        ],
      },
      {
        date: '2026-12-16',
        tasks: [{ kind: 'flashcards', subject: 'TAX', count: 20 }],
      },
    ],
    ...overrides,
  };
}

describe('studyPlanStore', () => {
  const store = new Map<string, string>();

  beforeEach(() => {
    store.clear();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
      clear: () => {
        store.clear();
      },
    });
  });

  describe('loadStudyPlan', () => {
    it('returns null when nothing is stored', () => {
      expect(loadStudyPlan()).toBeNull();
    });

    it('accepts a valid v1 StudyPlan and a valid v2 StudyPlan', () => {
      const v1 = makePlan();
      localStorage.setItem(STUDY_PLAN_STORAGE_KEY, JSON.stringify(v1));
      expect(loadStudyPlan()).toEqual(v1);

      const v2 = makePlan({
        version: 2,
        source: 'self',
        startDate: '2026-12-24',
        examDate: '2027-01-17',
        days: [
          {
            date: '2026-12-24',
            tasks: [{ id: 't-1', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 10 }],
          },
        ],
      });
      localStorage.setItem(STUDY_PLAN_STORAGE_KEY, JSON.stringify(v2));
      expect(loadStudyPlan()).toEqual(v2);
    });

    it('rejects malformed JSON and invalid shapes', () => {
      const invalidPayloads: unknown[] = [
        'not-json{',
        null,
        [],
        { ...makePlan(), version: 3 },
        { ...makePlan(), source: 'other' },
        { ...makePlan(), startDate: '2026-02-30' },
        { ...makePlan(), examDate: '12-25-2026' },
        { ...makePlan(), createdAt: '' },
        { ...makePlan(), track: 'unknown-track' },
        { ...makePlan(), focus: 123 },
        { ...makePlan(), days: 'not-an-array' },
        { ...makePlan(), days: [{ date: '12-15-2026', tasks: [] }] },
        { ...makePlan(), days: [{ date: '2026-02-30', tasks: [] }] },
        { ...makePlan(), days: [{ date: '2026-12-15', tasks: 'bad' }] },
        { ...makePlan(), days: [{ date: '2026-12-15', tasks: [{ kind: 'unknown' }] }] },
        { ...makePlan(), days: [{ date: '2026-12-15', tasks: [{ kind: 'topic', id: '' }] }] },
        { ...makePlan(), days: [{ date: '2026-12-15', tasks: [{ kind: 'practice', count: -5 }] }] },
      ];

      for (const payload of invalidPayloads) {
        const raw = typeof payload === 'string' ? payload : JSON.stringify(payload);
        localStorage.setItem(STUDY_PLAN_STORAGE_KEY, raw);
        expect(loadStudyPlan()).toBeNull();
      }
    });
  });

  describe('done toggling and progress', () => {
    it('toggles task done state and computes planProgress', () => {
      const plan = makePlan();
      expect(planProgress(plan)).toEqual({ done: 0, total: 3 });
      expect(isTaskDone(plan, '2026-12-15', 0)).toBe(false);

      expect(toggleTaskDone(plan, '2026-12-15', 0)).toBe(true);
      expect(isTaskDone(plan, '2026-12-15', 0)).toBe(true);
      expect(planProgress(plan)).toEqual({ done: 1, total: 3 });

      expect(toggleTaskDone(plan, '2026-12-16', 0)).toBe(true);
      expect(planProgress(plan)).toEqual({ done: 2, total: 3 });

      expect(toggleTaskDone(plan, '2026-12-15', 0)).toBe(false);
      expect(isTaskDone(plan, '2026-12-15', 0)).toBe(false);
      expect(planProgress(plan)).toEqual({ done: 1, total: 3 });
    });

    it('scopes done state to createdAt so a newer plan starts fresh', () => {
      const oldPlan = makePlan({ createdAt: '2026-12-15T01:00:00.000Z' });
      const newPlan = makePlan({ createdAt: '2026-12-15T02:00:00.000Z' });

      toggleTaskDone(oldPlan, '2026-12-15', 0);
      expect(isTaskDone(oldPlan, '2026-12-15', 0)).toBe(true);
      expect(isTaskDone(newPlan, '2026-12-15', 0)).toBe(false);
      expect(planProgress(newPlan)).toEqual({ done: 0, total: 3 });
    });

    it('clearStudyPlan removes both the plan and done keys', () => {
      const plan = makePlan();
      localStorage.setItem(STUDY_PLAN_STORAGE_KEY, JSON.stringify(plan));
      toggleTaskDone(plan, '2026-12-15', 0);
      expect(localStorage.getItem(STUDY_PLAN_DONE_KEY)).not.toBeNull();

      clearStudyPlan();
      expect(loadStudyPlan()).toBeNull();
      expect(localStorage.getItem(STUDY_PLAN_DONE_KEY)).toBeNull();
    });

    it('dispatches custom change event when window is available', () => {
      const dispatchEvent = vi.fn();
      vi.stubGlobal('window', { dispatchEvent });
      const plan = makePlan();

      toggleTaskDone(plan, '2026-12-15', 0);
      clearStudyPlan();

      expect(dispatchEvent).toHaveBeenCalledTimes(2);
      expect((dispatchEvent.mock.calls[0][0] as Event).type).toBe(STUDY_PLAN_CHANGED_EVENT);
      expect((dispatchEvent.mock.calls[1][0] as Event).type).toBe(STUDY_PLAN_CHANGED_EVENT);
      vi.unstubAllGlobals();
    });
  });

  describe('todayManila and dayFor', () => {
    it('formats YYYY-MM-DD in Asia/Manila timezone', () => {
      expect(todayManila()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      // 2026-12-15 16:30 UTC is 2026-12-16 00:30 in Asia/Manila (UTC+8).
      expect(todayManila(new Date('2026-12-15T16:30:00.000Z'))).toBe('2026-12-16');
      // 2026-12-15 15:30 UTC is still 2026-12-15 23:30 in Asia/Manila.
      expect(todayManila(new Date('2026-12-15T15:30:00.000Z'))).toBe('2026-12-15');
    });

    it('dayFor returns the matching StudyDay or null', () => {
      const plan = makePlan();
      expect(dayFor(plan, '2026-12-15')).toEqual(plan.days[0]);
      expect(dayFor(plan, '2026-12-20')).toBeNull();
    });
  });

  describe('storage resilience', () => {
    it('does not crash when localStorage throws', () => {
      vi.stubGlobal('localStorage', {
        getItem: () => {
          throw new Error('SecurityError');
        },
        setItem: () => {
          throw new Error('QuotaExceededError');
        },
        removeItem: () => {
          throw new Error('SecurityError');
        },
      });

      const plan = makePlan();
      expect(loadStudyPlan()).toBeNull();
      expect(isTaskDone(plan, '2026-12-15', 0)).toBe(false);
      expect(toggleTaskDone(plan, '2026-12-15', 0)).toBe(true);
      expect(planProgress(plan)).toEqual({ done: 0, total: 3 });
      expect(() => clearStudyPlan()).not.toThrow();
    });
  });

  describe('taskKey and id-based done ticks', () => {
    it('uses task id when present and falls back to date+index when absent', () => {
      const plan = makePlan({
        version: 2,
        days: [
          {
            date: '2026-12-24',
            tasks: [
              { id: 'topic-far-leases', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 10 },
              { kind: 'mistakes' },
            ],
          },
        ],
      });

      expect(taskKey(plan, '2026-12-24', 0)).toBe(`${plan.createdAt}|id:topic-far-leases`);
      expect(taskKey(plan, '2026-12-24', 1)).toBe(`${plan.createdAt}|2026-12-24|1`);
    });

    it('preserves done tick when a task with an id is moved to another day', () => {
      const planBefore = makePlan({
        version: 2,
        days: [
          {
            date: '2026-12-24',
            tasks: [{ id: 'task-1', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 10 }],
          },
          {
            date: '2026-12-25',
            tasks: [{ id: 'task-2', kind: 'topic', subject: 'TAX', topic: 'VAT', count: 10 }],
          },
        ],
      });

      expect(toggleTaskDone(planBefore, '2026-12-24', 0)).toBe(true);
      expect(isTaskDone(planBefore, '2026-12-24', 0)).toBe(true);

      // Move task-1 to 2026-12-25 at index 1
      const planAfter: StudyPlan = {
        ...planBefore,
        days: [
          { date: '2026-12-24', tasks: [] },
          {
            date: '2026-12-25',
            tasks: [
              { id: 'task-2', kind: 'topic', subject: 'TAX', topic: 'VAT', count: 10 },
              { id: 'task-1', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 10 },
            ],
          },
        ],
      };

      expect(isTaskDone(planAfter, '2026-12-25', 1)).toBe(true);
      expect(isTaskDone(planAfter, '2026-12-25', 0)).toBe(false);
      expect(planProgress(planAfter)).toEqual({ done: 1, total: 2 });
    });

    it('maps topic tasks to practice action with subject and topic', () => {
      expect(
        studyTaskAction({ id: 't1', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 10 }),
      ).toEqual({ type: 'practice', subject: 'FAR', topic: 'Leases' });
    });
  });

  describe('migrateLegacyStudyPlan', () => {
    it('migrates legacy keys to synced keys, removes old keys, and is idempotent', () => {
      const legacyPlan = makePlan();
      const legacyDone = [`${legacyPlan.createdAt}|2026-12-15|0`];
      localStorage.setItem('lakbai-study-plan', JSON.stringify(legacyPlan));
      localStorage.setItem('lakbai-study-plan-done', JSON.stringify(legacyDone));

      expect(loadStudyPlan()).toEqual(legacyPlan);
      expect(localStorage.getItem(STUDY_PLAN_STORAGE_KEY)).toBe(JSON.stringify(legacyPlan));
      expect(localStorage.getItem(STUDY_PLAN_DONE_KEY)).toBe(JSON.stringify(legacyDone));
      expect(localStorage.getItem('lakbai-study-plan')).toBeNull();
      expect(localStorage.getItem('lakbai-study-plan-done')).toBeNull();

      // Calling again is a safe no-op.
      migrateLegacyStudyPlan();
      expect(loadStudyPlan()).toEqual(legacyPlan);
      expect(isTaskDone(legacyPlan, '2026-12-15', 0)).toBe(true);
    });

    it('does not overwrite existing new keys during migration', () => {
      const oldPlan = makePlan({ focus: 'Old plan' });
      const newPlan = makePlan({ focus: 'New synced plan' });
      const oldDone = [`${oldPlan.createdAt}|2026-12-15|0`];
      const newDone = [`${newPlan.createdAt}|2026-12-16|0`];

      localStorage.setItem('lakbai-study-plan', JSON.stringify(oldPlan));
      localStorage.setItem('lakbai-study-plan-done', JSON.stringify(oldDone));
      localStorage.setItem(STUDY_PLAN_STORAGE_KEY, JSON.stringify(newPlan));
      localStorage.setItem(STUDY_PLAN_DONE_KEY, JSON.stringify(newDone));

      migrateLegacyStudyPlan();

      expect(loadStudyPlan()).toEqual(newPlan);
      expect(localStorage.getItem(STUDY_PLAN_DONE_KEY)).toBe(JSON.stringify(newDone));
      expect(localStorage.getItem('lakbai-study-plan')).toBeNull();
      expect(localStorage.getItem('lakbai-study-plan-done')).toBeNull();
    });
  });

  describe('saveStudyPlan', () => {
    it('writes valid plan, clears ticks from other createdAt, and emits change event', () => {
      const dispatchEvent = vi.fn();
      vi.stubGlobal('window', { dispatchEvent });

      const oldPlan = makePlan({ createdAt: '2026-12-15T01:00:00.000Z' });
      const newPlan = makePlan({ createdAt: '2026-12-16T01:00:00.000Z' });

      localStorage.setItem(
        STUDY_PLAN_DONE_KEY,
        JSON.stringify([`${oldPlan.createdAt}|2026-12-15|0`, `${newPlan.createdAt}|2026-12-15|1`]),
      );

      saveStudyPlan(newPlan);

      expect(loadStudyPlan()).toEqual(newPlan);
      expect(JSON.parse(localStorage.getItem(STUDY_PLAN_DONE_KEY)!)).toEqual([
        `${newPlan.createdAt}|2026-12-15|1`,
      ]);
      expect(dispatchEvent).toHaveBeenCalledTimes(1);
      expect((dispatchEvent.mock.calls[0][0] as Event).type).toBe(STUDY_PLAN_CHANGED_EVENT);
      vi.unstubAllGlobals();
    });

    it('does not write invalid plans', () => {
      saveStudyPlan({ ...makePlan(), version: 99 as 1 });
      expect(localStorage.getItem(STUDY_PLAN_STORAGE_KEY)).toBeNull();
    });
  });

  describe('one plan per license', () => {
    const reviewFor = (track?: string) => store.set('cpa-profile', JSON.stringify(track ? { track } : { status: 'student' }));
    const letPlan = makePlan({ track: 'let', createdAt: 'let-1' });
    const civilPlan = makePlan({ track: 'civil', createdAt: 'civil-1' });

    it('hides a plan after switching license and shows it again with its ticks after switching back', () => {
      reviewFor('let');
      saveStudyPlan(letPlan);
      toggleTaskDone(letPlan, '2026-12-15', 0);
      reviewFor('civil');
      expect(loadStudyPlan()).toBeNull();
      saveStudyPlan(civilPlan);
      toggleTaskDone(civilPlan, '2026-12-15', 1);
      expect(loadStudyPlan()).toEqual(civilPlan);

      reviewFor('let');
      expect(loadStudyPlan()).toEqual(letPlan);
      expect(isTaskDone(letPlan, '2026-12-15', 0)).toBe(true);
      expect(planProgress(letPlan).done).toBe(1);
      expect(isTaskDone(civilPlan, '2026-12-15', 1)).toBe(true);
    });

    it('replaces and clears only the plan of the current license', () => {
      reviewFor('let');
      saveStudyPlan(letPlan);
      saveStudyPlan(civilPlan); // Ody's reply for another license lands late
      const newer = makePlan({ track: 'let', createdAt: 'let-2' });
      toggleTaskDone(letPlan, '2026-12-15', 0);
      saveStudyPlan(newer);
      expect(loadStudyPlan()).toEqual(newer);
      expect(loadDoneKeys().size).toBe(0);
      clearStudyPlan();
      expect(loadStudyPlan()).toBeNull();
      reviewFor('civil');
      expect(loadStudyPlan()).toEqual(civilPlan);
      clearStudyPlan();
      expect([...store.keys()]).toEqual(['cpa-profile']);
    });

    it('does not tick a hidden plan, and reads profiles without a track as CPA', () => {
      reviewFor('let');
      saveStudyPlan(makePlan());
      markTopicPracticed('FAR', 'Leases', 50);
      expect(loadDoneKeys().size).toBe(0);
      reviewFor();
      expect(loadStudyPlan()?.track).toBe('cpa');
    });

    it('survives a damaged store of other plans', () => {
      reviewFor('let');
      store.set('cpa-study-plan-others', '{"let":{"track":"let"},"civil":5}');
      expect(loadStudyPlan()).toBeNull();
      saveStudyPlan(letPlan);
      expect(loadStudyPlan()).toEqual(letPlan);
    });
  });

  describe('moveTaskToDay', () => {
    it('moves a task to another day and keeps its done tick via stable id', () => {
      const plan = makePlan({
        version: 2,
        source: 'self',
        startDate: '2026-12-23',
        examDate: '2027-01-17',
        days: [
          {
            date: '2026-12-23',
            tasks: [{ id: 't-FAR-0', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 10 }],
          },
          {
            date: '2026-12-24',
            tasks: [{ id: 't-TAX-0', kind: 'topic', subject: 'TAX', topic: 'VAT', count: 10 }],
          },
        ],
      });
      saveStudyPlan(plan);
      toggleTaskDone(plan, '2026-12-23', 0);
      expect(isTaskDone(plan, '2026-12-23', 0)).toBe(true);

      const moved = moveTaskToDay(plan, '2026-12-23', 0, '2026-12-24');
      saveStudyPlan(moved);

      const loaded = loadStudyPlan()!;
      expect(loaded.days[0].tasks).toHaveLength(0);
      expect(loaded.days[1].tasks).toHaveLength(2);
      expect(loaded.days[1].tasks[1].id).toBe('t-FAR-0');
      expect(isTaskDone(loaded, '2026-12-24', 1)).toBe(true);
      expect(isTaskDone(loaded, '2026-12-24', 0)).toBe(false);
    });
  });

  describe('markTopicPracticed', () => {
    it('is a no-op when there is no plan', () => {
      markTopicPracticed('FAR', 'Leases', 10);
      expect(localStorage.getItem(STUDY_PLAN_DONE_KEY)).toBeNull();
      expect(localStorage.getItem(STUDY_PLAN_PROGRESS_KEY)).toBeNull();
    });

    it('ticks the earliest undone due task when answered >= count in one go', () => {
      const today = todayManila();
      const plan = makePlan({
        version: 2,
        source: 'self',
        days: [
          {
            date: '2020-01-01',
            tasks: [{ id: 't-early', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 10 }],
          },
          {
            date: today,
            tasks: [{ id: 't-today', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 10 }],
          },
        ],
      });
      saveStudyPlan(plan);

      markTopicPracticed('FAR', 'Leases', 10);

      expect(isTaskDone(plan, '2020-01-01', 0)).toBe(true);
      expect(isTaskDone(plan, today, 0)).toBe(false);
      expect(loadDoneKeys().has(taskKey(plan, '2020-01-01', 0))).toBe(true);
    });

    it('ignores future days', () => {
      const plan = makePlan({
        version: 2,
        source: 'self',
        days: [
          {
            date: '2099-12-31',
            tasks: [{ id: 't-future', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 5 }],
          },
        ],
      });
      saveStudyPlan(plan);

      markTopicPracticed('FAR', 'Leases', 10);

      expect(isTaskDone(plan, '2099-12-31', 0)).toBe(false);
      expect(localStorage.getItem(STUDY_PLAN_PROGRESS_KEY)).toBeNull();
    });

    it('accumulates partial answers and ticks when total reaches count', () => {
      const today = todayManila();
      const plan = makePlan({
        version: 2,
        source: 'self',
        days: [
          {
            date: today,
            tasks: [{ id: 't-today', kind: 'topic', subject: 'FAR', topic: 'Leases', count: 3 }],
          },
        ],
      });
      saveStudyPlan(plan);

      markTopicPracticed('FAR', 'Leases', 1);
      expect(isTaskDone(plan, today, 0)).toBe(false);

      markTopicPracticed('FAR', 'Leases', 1);
      expect(isTaskDone(plan, today, 0)).toBe(false);

      markTopicPracticed('FAR', 'Leases', 1);
      expect(isTaskDone(plan, today, 0)).toBe(true);
      expect(localStorage.getItem(STUDY_PLAN_PROGRESS_KEY)).toBeNull();
    });
  });
});
