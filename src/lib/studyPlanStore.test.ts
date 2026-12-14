import { beforeEach, describe, expect, it, vi } from 'vitest';
import { STUDY_PLAN_STORAGE_KEY, type StudyPlan } from '../shared/odyChat';
import {
  clearStudyPlan,
  dayFor,
  isTaskDone,
  loadStudyPlan,
  planProgress,
  STUDY_PLAN_CHANGED_EVENT,
  STUDY_PLAN_DONE_KEY,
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

    it('accepts a valid StudyPlan', () => {
      const plan = makePlan();
      localStorage.setItem(STUDY_PLAN_STORAGE_KEY, JSON.stringify(plan));
      expect(loadStudyPlan()).toEqual(plan);
    });

    it('rejects malformed JSON and invalid shapes', () => {
      const invalidPayloads: unknown[] = [
        'not-json{',
        null,
        [],
        { ...makePlan(), version: 2 },
        { ...makePlan(), createdAt: '' },
        { ...makePlan(), track: 'unknown-track' },
        { ...makePlan(), focus: 123 },
        { ...makePlan(), days: 'not-an-array' },
        { ...makePlan(), days: [{ date: '12-15-2026', tasks: [] }] },
        { ...makePlan(), days: [{ date: '2026-02-30', tasks: [] }] },
        { ...makePlan(), days: [{ date: '2026-12-15', tasks: 'bad' }] },
        { ...makePlan(), days: [{ date: '2026-12-15', tasks: [{ kind: 'unknown' }] }] },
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
});
