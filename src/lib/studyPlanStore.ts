import { useCallback, useEffect, useState } from 'react';
import {
  STUDY_PLAN_STORAGE_KEY,
  type StudyDay,
  type StudyPlan,
  type StudyTask,
  type StudyTaskKind,
} from '../shared/odyChat';
import { TRACKS } from '../shared/sync-keys';

export const STUDY_PLAN_DONE_KEY = 'cpa-study-plan-done';
export const STUDY_PLAN_CHANGED_EVENT = 'lakbai-study-plan-changed';

const LEGACY_STUDY_PLAN_KEY = 'lakbai-study-plan';
const LEGACY_STUDY_PLAN_DONE_KEY = 'lakbai-study-plan-done';

const VALID_KINDS: ReadonlySet<string> = new Set<StudyTaskKind>([
  'practice',
  'topic',
  'mistakes',
  'flashcards',
  'mock',
  'daily',
]);
const VALID_TRACKS: ReadonlySet<string> = new Set(TRACKS);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isValidDateString(v: unknown): v is string {
  if (typeof v !== 'string' || !DATE_RE.test(v)) return false;
  const [y, m, d] = v.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function isValidTask(v: unknown): v is StudyTask {
  if (!isRecord(v)) return false;
  if (typeof v.kind !== 'string' || !VALID_KINDS.has(v.kind)) return false;
  if (v.id !== undefined && (typeof v.id !== 'string' || v.id.length === 0)) return false;
  if (v.subject !== undefined && typeof v.subject !== 'string') return false;
  if (v.topic !== undefined && typeof v.topic !== 'string') return false;
  if (
    v.count !== undefined &&
    (typeof v.count !== 'number' || !Number.isFinite(v.count) || v.count < 0)
  ) {
    return false;
  }
  return true;
}

function isValidDay(v: unknown): v is StudyDay {
  if (!isRecord(v)) return false;
  if (!isValidDateString(v.date)) return false;
  if (!Array.isArray(v.tasks)) return false;
  return v.tasks.every(isValidTask);
}

function isValidStudyPlan(v: unknown): v is StudyPlan {
  if (!isRecord(v)) return false;
  if (v.version !== 1 && v.version !== 2) return false;
  if (v.source !== undefined && v.source !== 'ody' && v.source !== 'self') return false;
  if (v.startDate !== undefined && !isValidDateString(v.startDate)) return false;
  if (v.examDate !== undefined && !isValidDateString(v.examDate)) return false;
  if (typeof v.createdAt !== 'string' || v.createdAt.length === 0) return false;
  if (typeof v.track !== 'string' || !VALID_TRACKS.has(v.track)) return false;
  if (v.examMonth !== null && typeof v.examMonth !== 'string') return false;
  if (typeof v.focus !== 'string') return false;
  if (!Array.isArray(v.days)) return false;
  return v.days.every(isValidDay);
}

function getStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

function emitPlanChanged(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new Event(STUDY_PLAN_CHANGED_EVENT));
  } catch {
    // Ignore dispatch errors in restricted environments.
  }
}

/**
 * Copies legacy device-only study plan keys to the synced keys if the new keys
 * are absent, then removes the legacy keys. Safe to call repeatedly.
 */
export function migrateLegacyStudyPlan(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    const legacyPlan = storage.getItem(LEGACY_STUDY_PLAN_KEY);
    if (legacyPlan !== null) {
      if (storage.getItem(STUDY_PLAN_STORAGE_KEY) === null) {
        storage.setItem(STUDY_PLAN_STORAGE_KEY, legacyPlan);
      }
      storage.removeItem(LEGACY_STUDY_PLAN_KEY);
    }
    const legacyDone = storage.getItem(LEGACY_STUDY_PLAN_DONE_KEY);
    if (legacyDone !== null) {
      if (storage.getItem(STUDY_PLAN_DONE_KEY) === null) {
        storage.setItem(STUDY_PLAN_DONE_KEY, legacyDone);
      }
      storage.removeItem(LEGACY_STUDY_PLAN_DONE_KEY);
    }
  } catch {
    // Ignore storage access or quota errors.
  }
}

/** Loads and validates the study plan from localStorage, or returns null. */
export function loadStudyPlan(): StudyPlan | null {
  migrateLegacyStudyPlan();
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(STUDY_PLAN_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidStudyPlan(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Validates and saves a study plan to localStorage, clears any done ticks that
 * belong to a different `createdAt`, and emits the change event.
 */
export function saveStudyPlan(plan: StudyPlan, storage: Storage | null = getStorage()): void {
  if (!isValidStudyPlan(plan)) return;
  if (!storage) return;
  try {
    storage.setItem(STUDY_PLAN_STORAGE_KEY, JSON.stringify(plan));
    const rawDone = storage.getItem(STUDY_PLAN_DONE_KEY);
    if (rawDone !== null) {
      try {
        const parsed: unknown = JSON.parse(rawDone);
        if (Array.isArray(parsed)) {
          const prefix = `${plan.createdAt}|`;
          const kept = parsed.filter(
            (item): item is string => typeof item === 'string' && item.startsWith(prefix),
          );
          if (kept.length !== parsed.length) {
            if (kept.length === 0) storage.removeItem(STUDY_PLAN_DONE_KEY);
            else storage.setItem(STUDY_PLAN_DONE_KEY, JSON.stringify(kept));
          }
        } else {
          storage.removeItem(STUDY_PLAN_DONE_KEY);
        }
      } catch {
        storage.removeItem(STUDY_PLAN_DONE_KEY);
      }
    }
  } catch {
    return;
  }
  emitPlanChanged();
}

/** Removes the saved study plan and its task completion state from this device. */
export function clearStudyPlan(): void {
  const storage = getStorage();
  if (storage) {
    try {
      storage.removeItem(STUDY_PLAN_STORAGE_KEY);
      storage.removeItem(STUDY_PLAN_DONE_KEY);
    } catch {
      // Ignore storage errors.
    }
  }
  emitPlanChanged();
}

/** Returns the done-state key for a task, preferring its stable `id` when present. */
export function taskKey(plan: StudyPlan, date: string, taskIndex: number): string {
  const task = dayFor(plan, date)?.tasks[taskIndex];
  if (task?.id) {
    return `${plan.createdAt}|id:${task.id}`;
  }
  return `${plan.createdAt}|${date}|${taskIndex}`;
}

function loadDoneSet(): Set<string> {
  migrateLegacyStudyPlan();
  const storage = getStorage();
  if (!storage) return new Set();
  try {
    const raw = storage.getItem(STUDY_PLAN_DONE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((item): item is string => typeof item === 'string'));
  } catch {
    return new Set();
  }
}

function saveDoneSet(done: Set<string>): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(STUDY_PLAN_DONE_KEY, JSON.stringify([...done]));
  } catch {
    // Ignore storage quota/access errors.
  }
}

/** Returns whether a specific task in the given plan is marked done on this device. */
export function isTaskDone(plan: StudyPlan, date: string, taskIndex: number): boolean {
  return loadDoneSet().has(taskKey(plan, date, taskIndex));
}

/** Toggles a task's done state on this device, returning the new boolean state. */
export function toggleTaskDone(plan: StudyPlan, date: string, taskIndex: number): boolean {
  const key = taskKey(plan, date, taskIndex);
  const done = loadDoneSet();
  const next = !done.has(key);
  if (next) done.add(key);
  else done.delete(key);
  saveDoneSet(done);
  emitPlanChanged();
  return next;
}

const manilaDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Manila',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** Current calendar date in Asia/Manila as YYYY-MM-DD. */
export function todayManila(now: Date = new Date()): string {
  const parts = manilaDateFormatter.formatToParts(now);
  const year = parts.find((p) => p.type === 'year')?.value ?? '';
  const month = parts.find((p) => p.type === 'month')?.value ?? '';
  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  return `${year}-${month}-${day}`;
}

/** Counts completed and total tasks across all days in the plan. */
export function planProgress(plan: StudyPlan): { done: number; total: number } {
  const doneSet = loadDoneSet();
  let done = 0;
  let total = 0;
  for (const day of plan.days) {
    for (let i = 0; i < day.tasks.length; i += 1) {
      total += 1;
      if (doneSet.has(taskKey(plan, day.date, i))) {
        done += 1;
      }
    }
  }
  return { done, total };
}

/** Finds the StudyDay matching a YYYY-MM-DD date, or null if absent. */
export function dayFor(plan: StudyPlan, date: string): StudyDay | null {
  return plan.days.find((d) => d.date === date) ?? null;
}

export interface UseStudyPlanResult {
  plan: StudyPlan | null;
  progress: { done: number; total: number };
  today: string;
  isDone: (date: string, taskIndex: number) => boolean;
  toggleDone: (date: string, taskIndex: number) => void;
  clear: () => void;
}

/** Subscribes to the device's study plan and done-state across storage and custom events. */
export function useStudyPlan(): UseStudyPlanResult {
  const [, setRevision] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const refresh = () => setRevision((r) => r + 1);
    const onStorage = (e: StorageEvent) => {
      if (
        e.key === null ||
        e.key === STUDY_PLAN_STORAGE_KEY ||
        e.key === STUDY_PLAN_DONE_KEY
      ) {
        refresh();
      }
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener(STUDY_PLAN_CHANGED_EVENT, refresh);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(STUDY_PLAN_CHANGED_EVENT, refresh);
    };
  }, []);

  const plan = loadStudyPlan();
  const progress = plan ? planProgress(plan) : { done: 0, total: 0 };
  const today = todayManila();

  const isDone = useCallback(
    (date: string, taskIndex: number) => (plan ? isTaskDone(plan, date, taskIndex) : false),
    [plan],
  );

  const toggleDone = useCallback(
    (date: string, taskIndex: number) => {
      if (!plan) return;
      toggleTaskDone(plan, date, taskIndex);
    },
    [plan],
  );

  const clear = useCallback(() => {
    clearStudyPlan();
  }, []);

  return { plan, progress, today, isDone, toggleDone, clear };
}
