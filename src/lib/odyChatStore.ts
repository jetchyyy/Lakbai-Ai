import { STUDY_PLAN_CHANGED_EVENT } from './studyPlanStore';
import { ODY_CHAT_STORAGE_KEY, STUDY_PLAN_STORAGE_KEY, type OdyTurn, type StudyPlan } from '../shared/odyChat';

export const MAX_ODY_CONVERSATIONS = 5;

export interface OdyConversation {
  id: string;
  createdAt: number;
  turns: OdyTurn[];
}

function defaultStorage(): Storage | null {
  // Reading localStorage itself can throw (blocked site data, some private modes).
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

function makeUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function readConversations(storage: Storage | null): OdyConversation[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(ODY_CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (c): c is OdyConversation =>
          Boolean(c) && typeof c.id === 'string' && Array.isArray(c.turns),
      )
      .slice(0, MAX_ODY_CONVERSATIONS);
  } catch {
    return [];
  }
}

function writeConversations(storage: Storage | null, list: OdyConversation[]): void {
  if (!storage) return;
  try {
    storage.setItem(ODY_CHAT_STORAGE_KEY, JSON.stringify(list.slice(0, MAX_ODY_CONVERSATIONS)));
  } catch {
    // storage blocked or full
  }
}

/** Lists stored conversations, newest first (at most 5). */
export function listConversations(storage: Storage | null = defaultStorage()): OdyConversation[] {
  return readConversations(storage);
}

/** Returns the newest conversation, or creates and stores a fresh one if none exist. */
export function getCurrentConversation(storage: Storage | null = defaultStorage()): OdyConversation {
  const existing = readConversations(storage);
  if (existing.length > 0) return existing[0];
  return startNewConversation(storage);
}

/** Starts a new empty conversation, prepends it (capping at 5), and returns it. */
export function startNewConversation(storage: Storage | null = defaultStorage()): OdyConversation {
  const fresh: OdyConversation = {
    id: makeUuid(),
    createdAt: Date.now(),
    turns: [],
  };
  const existing = readConversations(storage);
  // Avoid stacking multiple empty conversations when the user clicks "New chat" repeatedly.
  const trimmed = existing.length > 0 && existing[0].turns.length === 0 ? existing.slice(1) : existing;
  const next = [fresh, ...trimmed].slice(0, MAX_ODY_CONVERSATIONS);
  writeConversations(storage, next);
  return fresh;
}

/** Appends turns to a conversation (creating it if missing) and persists up to 5 conversations. */
export function appendTurns(
  conversationId: string,
  newTurns: readonly OdyTurn[],
  storage: Storage | null = defaultStorage(),
): OdyConversation {
  const existing = readConversations(storage);
  const idx = existing.findIndex((c) => c.id === conversationId);
  let updated: OdyConversation;
  let nextList: OdyConversation[];

  if (idx >= 0) {
    const current = existing[idx];
    updated = { ...current, turns: [...current.turns, ...newTurns] };
    nextList = [updated, ...existing.filter((_, i) => i !== idx)];
  } else {
    updated = { id: conversationId, createdAt: Date.now(), turns: [...newTurns] };
    nextList = [updated, ...existing];
  }

  nextList = nextList.slice(0, MAX_ODY_CONVERSATIONS);
  writeConversations(storage, nextList);
  return updated;
}

/** Saves the generated study plan to device-only localStorage. */
export function saveStudyPlan(plan: StudyPlan, storage: Storage | null = defaultStorage()): void {
  if (!storage) return;
  try {
    storage.setItem(STUDY_PLAN_STORAGE_KEY, JSON.stringify(plan));
  } catch {
    // storage blocked or full
    return;
  }
  // Refresh the study plan card and page in this tab (see studyPlanStore).
  try {
    window.dispatchEvent(new Event(STUDY_PLAN_CHANGED_EVENT));
  } catch {
    // no window (tests) or restricted environment
  }
}
