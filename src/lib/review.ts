import { useEffect, useState } from 'react';
import { SUBJECT_CODES, type SubjectCode } from '../types';
import type { TrackId } from '../shared/sync-keys';
import { dateKey } from '../game/random';
import { SRS_KEY, addDays, dueCardIds, loadSrs, reviewCard, saveSrs, type SrsState } from '../game/srs';

/**
 * Today's Review: one short daily session of what the person is about to forget. Missed
 * questions and flashcards share the `cpa-srs` schedule (boxes 1-5); this module decides what
 * is due, how a session is mixed and what happens after each answer.
 */
export const REVIEW_KEY = 'cpa-review';
const MISTAKES_KEY = 'cpa-mistakes';
const SYNC_EVENT = 'local-storage-sync';

/** Most items in one session; the rest wait behind "Keep going". */
export const SESSION_MAX = 12;
/** Up to this many of them are questions while cards are also due. */
const SESSION_QUESTIONS = 8;
/** The day's first session is topped up to this size with new questions. */
export const SESSION_MIN = 10;

export interface ReviewLog {
  /** Last day (YYYY-MM-DD) each license's review was finished. */
  done: Partial<Record<TrackId, string>>;
  /** Subjects of the active license, so the evening reminder counts only those. */
  subjects: string[];
}

type Store = Pick<Storage, 'getItem' | 'setItem'>;
const defaultStorage = (): Store | null => (typeof localStorage === 'undefined' ? null : localStorage);

function write(storage: Store, key: string, value: unknown) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked
  }
  announce(storage, key, value);
}

function announce(storage: Store, key: string, value: unknown) {
  if (typeof window !== 'undefined' && storage === defaultStorage()) {
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key, value } }));
  }
}

function writeSrs(storage: Store, state: SrsState) {
  saveSrs(storage, state);
  announce(storage, SRS_KEY, state);
}

function readMistakes(storage: Store): { questionId: string }[] {
  try {
    const v = JSON.parse(storage.getItem(MISTAKES_KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((m) => m && typeof m.questionId === 'string') : [];
  } catch {
    return [];
  }
}

export function readReviewLog(storage: Store | null = defaultStorage()): ReviewLog {
  try {
    const v = JSON.parse(storage?.getItem(REVIEW_KEY) ?? 'null');
    return {
      done: v && typeof v.done === 'object' && v.done ? v.done : {},
      subjects: Array.isArray(v?.subjects) ? v.subjects : [],
    };
  } catch {
    return { done: {}, subjects: [] };
  }
}

/** Glossary and flashcard ids; everything else in the schedule is a question. */
export const isCardId = (id: string): boolean => /^(gl|fc)-/.test(id);

/** "far-012", "gl-far-012", "np1-b03-s01-2" -> subject code. Null for ids that don't name one. */
export function itemSubject(id: string): SubjectCode | null {
  const code = id.replace(/^(gl|fc)-/, '').split('-')[0].toUpperCase();
  return (SUBJECT_CODES as string[]).includes(code) ? (code as SubjectCode) : null;
}

/** Items of these subjects due by `day`, oldest first. */
export function dueItems(srs: SrsState, subjects: readonly SubjectCode[], day: string): string[] {
  const ids = Object.keys(srs).filter((id) => {
    const s = itemSubject(id);
    return s !== null && subjects.includes(s);
  });
  return dueCardIds(ids, srs, day);
}

/** One session out of what's due: mostly questions, then cards, filling up from whichever has more. */
export function pickSession(due: readonly string[], max = SESSION_MAX): string[] {
  const questions = due.filter((id) => !isCardId(id));
  const cards = due.filter(isCardId);
  const nQuestions = Math.min(questions.length, Math.max(SESSION_QUESTIONS, max - cards.length));
  return [...questions.slice(0, nQuestions), ...cards.slice(0, max - nQuestions)];
}

/** Puts missed questions on the schedule: back tomorrow, from the first box. */
export function scheduleMistakes(ids: readonly string[], storage: Store | null = defaultStorage(), today = dateKey()): void {
  if (!storage || ids.length === 0) return;
  const srs = loadSrs(storage);
  for (const id of ids) srs[id] = { box: 1, due: addDays(today, 1) };
  writeSrs(storage, srs);
}

/** Takes questions off the schedule (removed from the Mistakes list by hand). */
export function unschedule(ids: readonly string[], storage: Store | null = defaultStorage()): void {
  if (!storage) return;
  const srs = loadSrs(storage);
  for (const id of ids) delete srs[id];
  writeSrs(storage, srs);
}

/** Mistakes logged before the schedule existed are due right away; also notes the license's subjects. */
export function prepareReview(subjects: readonly SubjectCode[], storage: Store | null = defaultStorage(), today = dateKey()): void {
  if (!storage) return;
  const srs = loadSrs(storage);
  const missing = readMistakes(storage).filter((m) => !srs[m.questionId]);
  if (missing.length) {
    for (const m of missing) srs[m.questionId] = { box: 1, due: today };
    writeSrs(storage, srs);
  }
  const log = readReviewLog(storage);
  if (log.subjects.join() !== subjects.join()) write(storage, REVIEW_KEY, { ...log, subjects: [...subjects] });
}

/** Saves one card or question answer to the schedule. */
export function recordReview(id: string, correct: boolean, storage: Store | null = defaultStorage(), today = dateKey()): void {
  if (!storage) return;
  const srs = loadSrs(storage);
  const known = srs[id];
  if (!correct) {
    srs[id] = { box: 1, due: addDays(today, 1) };
    return writeSrs(storage, srs);
  }
  if (isCardId(id)) return writeSrs(storage, reviewCard(srs, id, true, today));
  if (!known) return; // a new question answered right needs no review
  if (known.box < 5) return writeSrs(storage, reviewCard(srs, id, true, today));
  // Right five times over about a month: learned, so it leaves the schedule and the Mistakes list.
  delete srs[id];
  writeSrs(storage, srs);
  write(storage, MISTAKES_KEY, readMistakes(storage).filter((m) => m.questionId !== id));
}

/** Marks today's review as finished. Returns false when it already was. */
export function finishReview(track: TrackId, storage: Store | null = defaultStorage(), today = dateKey()): boolean {
  if (!storage) return false;
  const log = readReviewLog(storage);
  if (log.done[track] === today) return false;
  write(storage, REVIEW_KEY, { ...log, done: { ...log.done, [track]: today } });
  return true;
}

export interface ReviewSummary {
  /** Today's session was already finished. */
  done: boolean;
  /** What the next session holds. */
  questions: number;
  cards: number;
  fresh: number;
  total: number;
  minutes: number;
  /** Due items beyond the next session. */
  waiting: number;
  /** Items that will be due tomorrow, counting any left over today. */
  tomorrow: number;
}

export function reviewSummary(
  track: { id: TrackId; subjects: readonly SubjectCode[] },
  storage: Store | null = defaultStorage(),
  today = dateKey(),
): ReviewSummary {
  const srs = storage ? loadSrs(storage) : {};
  const due = dueItems(srs, track.subjects, today);
  const session = pickSession(due);
  const cards = session.filter(isCardId).length;
  const questions = session.length - cards;
  const done = readReviewLog(storage).done[track.id] === today;
  const fresh = done ? 0 : Math.max(0, SESSION_MIN - session.length);
  return {
    done,
    questions,
    cards,
    fresh,
    total: session.length + fresh,
    minutes: Math.max(1, Math.round((questions + fresh) * 0.6 + cards * 0.2)),
    waiting: due.length - session.length,
    tomorrow: dueItems(srs, track.subjects, addDays(today, 1)).length,
  };
}

/** Live summary for Home; updates when a quiz, card or review changes the schedule. */
export function useReviewSummary(track: { id: TrackId; subjects: readonly SubjectCode[] }): ReviewSummary {
  const [summary, setSummary] = useState(() => reviewSummary(track));
  useEffect(() => {
    prepareReview(track.subjects);
    const update = () => setSummary(reviewSummary(track));
    update();
    const on = (e: Event) => {
      const key = (e as CustomEvent<{ key?: string }>).detail?.key;
      if (key === SRS_KEY || key === REVIEW_KEY) update();
    };
    // A new day can start while the app sits in the background.
    const onShow = () => document.visibilityState === 'visible' && update();
    window.addEventListener(SYNC_EVENT, on);
    document.addEventListener('visibilitychange', onShow);
    return () => {
      window.removeEventListener(SYNC_EVENT, on);
      document.removeEventListener('visibilitychange', onShow);
    };
  }, [track]);
  return summary;
}

/** New questions to top a session up: about two thirds from weak topics, never one already seen. */
export function pickFresh<T extends { id: string; topic: string }>(
  pool: readonly T[],
  count: number,
  weakTopics: readonly string[],
  seen: ReadonlySet<string>,
  shuffle: (items: T[]) => T[],
): T[] {
  if (count <= 0) return [];
  const unseen = pool.filter((q) => !seen.has(q.id));
  const base = shuffle(unseen.length >= count ? unseen : [...pool]);
  const weak = base.filter((q) => weakTopics.includes(q.topic)).slice(0, Math.ceil(count * 0.67));
  const used = new Set(weak.map((q) => q.id));
  return [...weak, ...base.filter((q) => !used.has(q.id))].slice(0, count);
}
