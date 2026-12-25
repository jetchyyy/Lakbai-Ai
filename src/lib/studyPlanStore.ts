import { useCallback, useEffect, useState } from 'react';
import {
  STUDY_PLAN_STORAGE_KEY,
  type StudyDay,
  type StudyPlan,
  type StudyTask,
  type StudyTaskKind,
} from '../shared/odyChat';
import { TRACKS, type TrackId } from '../shared/sync-keys';

/** Plans of the other licenses, by track. The last saved plan stays under STUDY_PLAN_STORAGE_KEY. */
export const STUDY_PLAN_OTHERS_KEY = 'cpa-study-plan-others';
export const STUDY_PLAN_DONE_KEY = 'cpa-study-plan-done';
export const STUDY_PLAN_PROGRESS_KEY = 'cpa-study-plan-progress';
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

/** The license on this device's profile (profiles saved before tracks are CPA). */
function currentTrack(storage: Storage): TrackId {
  try {
    const track = (JSON.parse(storage.getItem('cpa-profile') ?? 'null') as { track?: unknown } | null)?.track;
    return typeof track === 'string' && VALID_TRACKS.has(track) ? (track as TrackId) : 'cpa';
  } catch {
    return 'cpa';
  }
}

function readPlan(storage: Storage): StudyPlan | null {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(STUDY_PLAN_STORAGE_KEY) ?? 'null');
    return isValidStudyPlan(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function readOthers(storage: Storage): Partial<Record<TrackId, StudyPlan>> {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(STUDY_PLAN_OTHERS_KEY) ?? 'null');
    if (!isRecord(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([track, p]) => isValidStudyPlan(p) && p.track === track));
  } catch {
    return {};
  }
}

/** Stores the plans, then drops ticks and progress that belong to none of them. */
function writePlans(storage: Storage, plan: StudyPlan | null, others: Partial<Record<TrackId, StudyPlan>>): void {
  // The other plans go first: if storage is full, the old plan is still in its place.
  if (Object.keys(others).length) storage.setItem(STUDY_PLAN_OTHERS_KEY, JSON.stringify(others));
  else storage.removeItem(STUDY_PLAN_OTHERS_KEY);
  if (plan) storage.setItem(STUDY_PLAN_STORAGE_KEY, JSON.stringify(plan));
  else storage.removeItem(STUDY_PLAN_STORAGE_KEY);

  const prefixes = [plan, ...Object.values(others)].flatMap((p) => (p ? [`${p.createdAt}|`] : []));
  const belongs = (key: string) => prefixes.some((prefix) => key.startsWith(prefix));

  const done = [...loadDoneKeys(storage)].filter(belongs);
  if (done.length) storage.setItem(STUDY_PLAN_DONE_KEY, JSON.stringify(done));
  else storage.removeItem(STUDY_PLAN_DONE_KEY);
  const progress = Object.entries(loadProgressMap(storage)).filter(([key]) => belongs(key));
  if (progress.length) storage.setItem(STUDY_PLAN_PROGRESS_KEY, JSON.stringify(Object.fromEntries(progress)));
  else storage.removeItem(STUDY_PLAN_PROGRESS_KEY);
}

/** The study plan of the license being reviewed now, or null. Plans of other licenses stay saved but hidden. */
export function loadStudyPlan(): StudyPlan | null {
  migrateLegacyStudyPlan();
  const storage = getStorage();
  if (!storage) return null;
  try {
    const track = currentTrack(storage);
    const plan = readPlan(storage);
    return plan?.track === track ? plan : (readOthers(storage)[track] ?? null);
  } catch {
    return null;
  }
}

/**
 * Validates and saves a study plan as the one plan of its license, keeping the plans of
 * other licenses. Clears ticks of the plan it replaces and emits the change event.
 */
export function saveStudyPlan(plan: StudyPlan, storage: Storage | null = getStorage()): void {
  if (!isValidStudyPlan(plan)) return;
  if (!storage) return;
  try {
    const others = readOthers(storage);
    const previous = readPlan(storage);
    if (previous) others[previous.track] = previous;
    delete others[plan.track];
    writePlans(storage, plan, others);
  } catch {
    return;
  }
  emitPlanChanged();
}

/** Removes the current license's study plan and its task completion state. */
export function clearStudyPlan(): void {
  const storage = getStorage();
  if (storage) {
    try {
      const track = currentTrack(storage);
      const plan = readPlan(storage);
      const others = readOthers(storage);
      delete others[track];
      writePlans(storage, plan?.track === track ? null : plan, others);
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

/** Loads the set of completed task keys from localStorage. */
export function loadDoneKeys(storage: Storage | null = getStorage()): Set<string> {
  migrateLegacyStudyPlan();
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

function loadProgressMap(storage: Storage | null = getStorage()): Record<string, number> {
  if (!storage) return {};
  try {
    const raw = storage.getItem(STUDY_PLAN_PROGRESS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return {};
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
        out[k] = v;
      }
    }
    return out;
  } catch {
    return {};
  }
}

function saveProgressMap(progress: Record<string, number>): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    if (Object.keys(progress).length === 0) {
      storage.removeItem(STUDY_PLAN_PROGRESS_KEY);
    } else {
      storage.setItem(STUDY_PLAN_PROGRESS_KEY, JSON.stringify(progress));
    }
  } catch {
    // Ignore storage quota/access errors.
  }
}

/** Returns whether a specific task in the given plan is marked done on this device. */
export function isTaskDone(plan: StudyPlan, date: string, taskIndex: number): boolean {
  return loadDoneKeys().has(taskKey(plan, date, taskIndex));
}

/** Toggles a task's done state on this device, returning the new boolean state. */
export function toggleTaskDone(plan: StudyPlan, date: string, taskIndex: number): boolean {
  const key = taskKey(plan, date, taskIndex);
  const done = loadDoneKeys();
  const next = !done.has(key);
  if (next) done.add(key);
  else done.delete(key);
  saveDoneSet(done);
  emitPlanChanged();
  return next;
}

/**
 * Records `answered` questions for `subject` + `topic` and automatically ticks
 * the earliest undone 'topic' task due on or before today (Manila) once its
 * accumulated answered count reaches the task's `count`. No-op when no plan exists.
 */
export function markTopicPracticed(subject: string, topic: string, answered: number): void {
  if (!topic || !Number.isFinite(answered) || answered <= 0) return;
  const targetSubject = subject.trim().toUpperCase();
  if (!targetSubject) return;

  const plan = loadStudyPlan();
  if (!plan) return;

  const today = todayManila();
  const done = loadDoneKeys();
  const dueDays = [...plan.days]
    .filter((d) => d.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  for (const day of dueDays) {
    for (let i = 0; i < day.tasks.length; i += 1) {
      const task = day.tasks[i];
      if (
        task.kind === 'topic' &&
        task.subject?.toUpperCase() === targetSubject &&
        task.topic === topic
      ) {
        const key = taskKey(plan, day.date, i);
        if (done.has(key)) continue;

        const targetCount = typeof task.count === 'number' && task.count > 0 ? task.count : 1;
        const progress = loadProgressMap();
        const nextTotal = (progress[key] ?? 0) + answered;
        if (nextTotal >= targetCount) {
          done.add(key);
          saveDoneSet(done);
          delete progress[key];
          saveProgressMap(progress);
          emitPlanChanged();
        } else {
          progress[key] = nextTotal;
          saveProgressMap(progress);
        }
        return;
      }
    }
  }
}

/**
 * Returns a new StudyPlan with the task at `(fromDate, taskIndex)` moved to `toDate`
 * (preserving its `id` so done ticks survive).
 */
export function moveTaskToDay(
  plan: StudyPlan,
  fromDate: string,
  taskIndex: number,
  toDate: string,
): StudyPlan {
  if (fromDate === toDate) return plan;
  const fromDay = plan.days.find((d) => d.date === fromDate);
  const toDay = plan.days.find((d) => d.date === toDate);
  if (!fromDay || !toDay) return plan;
  const task = fromDay.tasks[taskIndex];
  if (!task) return plan;

  return {
    ...plan,
    days: plan.days.map((d) => {
      if (d.date === fromDate) {
        return { ...d, tasks: d.tasks.filter((_, idx) => idx !== taskIndex) };
      }
      if (d.date === toDate) {
        return { ...d, tasks: [...d.tasks, task] };
      }
      return d;
    }),
  };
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
  const doneSet = loadDoneKeys();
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
        e.key === STUDY_PLAN_OTHERS_KEY ||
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
