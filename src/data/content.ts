import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { getContentLang, localizeFlashcard, localizeLightning, localizeQuestion, subscribeContentLang } from '../lib/contentLang';
import type { Flashcard, GlossaryEntry, LightningItem, Question, Situation, SubjectCode } from '../types';

/**
 * Study content, loaded one subject at a time.
 *
 * Each subject's quizzes, flashcards, glossary and true/false files become their own small
 * chunk (import.meta.glob), so a user downloads only the subjects of their license instead of
 * every question in the app. Loaded subjects are cached for the session.
 *
 * Reading is synchronous (questionsOf, flashcardsOf, ...) and returns [] for subjects that
 * aren't loaded yet. Pages that need content render inside <ContentGate subjects={...}>,
 * or call loadSubjects() first.
 */

export type ContentKind = 'quizzes' | 'flashcards' | 'glossary' | 'lightning' | 'situations';
export const CONTENT_KINDS: ContentKind[] = ['quizzes', 'flashcards', 'glossary', 'lightning', 'situations'];

type Loader = () => Promise<{ default: unknown }>;
const FILES: Record<ContentKind, Record<string, Loader>> = {
  quizzes: import.meta.glob<{ default: unknown }>('./quizzes/*.json'),
  flashcards: import.meta.glob<{ default: unknown }>('./flashcards/*.json'),
  glossary: import.meta.glob<{ default: unknown }>('./glossary/*.json'),
  lightning: import.meta.glob<{ default: unknown }>('./lightning/*.json'),
  situations: import.meta.glob<{ default: unknown }>('./situations/*.json'),
};

const store: Record<ContentKind, Map<SubjectCode, unknown[]>> = {
  quizzes: new Map(),
  flashcards: new Map(),
  glossary: new Map(),
  lightning: new Map(),
  situations: new Map(),
};
const pending = new Map<string, Promise<void>>();
/** Downloads a page is waiting for. Background ones stay silent, so an open page isn't redrawn for them. */
const wanted = new Set<string>();

// Subscribers re-render when more content arrives; `version` changes on every load.
let version = 0;
const listeners = new Set<() => void>();
const notify = () => {
  version += 1;
  listeners.forEach((l) => l());
};
// Choosing English or Filipino redraws every page that reads content (see lib/contentLang.ts).
subscribeContentLang(notify);
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

function loadOne(kind: ContentKind, code: SubjectCode, quiet = false): Promise<void> {
  if (store[kind].has(code)) return Promise.resolve();
  const key = `${kind}:${code}`;
  if (!quiet) wanted.add(key);
  let p = pending.get(key);
  if (!p) {
    const load = FILES[kind][`./${kind}/${code.toLowerCase()}.json`];
    p = (load ? load().then((m) => (Array.isArray(m.default) ? m.default : [])) : Promise.resolve([]))
      .then((items) => {
        store[kind].set(code, items);
        if (wanted.has(key)) notify();
      })
      .finally(() => {
        pending.delete(key);
        wanted.delete(key);
      });
    pending.set(key, p);
  }
  return p;
}

/** Downloads (once) the given subjects' content. Subjects without a file load as empty. `quiet`: ahead of need, see lib/prefetch.ts. */
export function loadSubjects(codes: readonly SubjectCode[], kinds: readonly ContentKind[] = CONTENT_KINDS, quiet = false): Promise<void> {
  return Promise.all(codes.flatMap((c) => kinds.map((k) => loadOne(k, c, quiet)))).then(() => undefined);
}

export function isLoaded(codes: readonly SubjectCode[], kinds: readonly ContentKind[] = CONTENT_KINDS): boolean {
  return codes.every((c) => kinds.every((k) => store[k].has(c)));
}

/** The current content version (see useContentVersion). */
export const getContentVersion = () => version;

/** Changes whenever more content has loaded: use it as a memo dependency. */
export function useContentVersion(): number {
  return useSyncExternalStore(subscribe, () => version, () => version);
}

/** Loads the subjects and reports when they're all in. */
export function useSubjectsLoaded(codes: readonly SubjectCode[], kinds: readonly ContentKind[] = CONTENT_KINDS): boolean {
  useContentVersion();
  const key = `${codes.join(',')}|${kinds.join(',')}`;
  const loaded = isLoaded(codes, kinds);
  const [, redraw] = useState(0);
  useEffect(() => {
    if (loaded) return;
    let live = true;
    // Redraw here too: a background download may have finished between render and this effect.
    void loadSubjects(codes, kinds).then(() => live && redraw((n) => n + 1));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return loaded;
}

/** Renders children once the subjects' content is loaded; `fallback` until then. */
export const ContentGate: React.FC<{
  subjects: readonly SubjectCode[];
  kinds?: readonly ContentKind[];
  fallback?: React.ReactNode;
  children: React.ReactNode;
}> = ({ subjects, kinds = CONTENT_KINDS, fallback = null, children }) =>
  useSubjectsLoaded(subjects, kinds) ? React.createElement(React.Fragment, null, children) : React.createElement(React.Fragment, null, fallback);

const EMPTY: never[] = [];

/** Filipino copies of a loaded array, made once per array (so a subject's array stays stable for React deps). */
const filipino = new WeakMap<object, unknown[]>();
function inChosenLanguage<T>(items: T[], localize?: (item: T) => T): T[] {
  if (!localize || getContentLang() !== 'fil' || !items.some((i) => (i as { fil?: unknown }).fil)) return items;
  let copy = filipino.get(items) as T[] | undefined;
  if (!copy) filipino.set(items, (copy = items.map(localize)));
  return copy;
}

/** One subject returns the cached array itself (stable for React deps); several are combined. */
const read = <T,>(kind: ContentKind, codes: readonly SubjectCode[], localize?: (item: T) => T): T[] =>
  codes.length === 1
    ? inChosenLanguage((store[kind].get(codes[0]) ?? EMPTY) as T[], localize)
    : codes.flatMap((c) => inChosenLanguage((store[kind].get(c) ?? EMPTY) as T[], localize));

const hasFil = new WeakMap<object, boolean>();
/** True when any loaded question, flashcard or true/false item has a Filipino version (of `codes`, default every loaded subject). */
export function hasFilipino(codes?: readonly SubjectCode[]): boolean {
  for (const k of ['quizzes', 'flashcards', 'lightning'] as const) {
    for (const [code, items] of store[k]) {
      if (codes && !codes.includes(code)) continue;
      let found = hasFil.get(items);
      if (found === undefined) hasFil.set(items, (found = items.some((i) => (i as { fil?: unknown }).fil !== undefined)));
      if (found) return true;
    }
  }
  return false;
}

export const questionsOf = (codes: readonly SubjectCode[]) => read<Question>('quizzes', codes, (q) => localizeQuestion(q, 'fil'));
export const flashcardsOf = (codes: readonly SubjectCode[]) => read<Flashcard>('flashcards', codes, (c) => localizeFlashcard(c, 'fil'));
export const glossaryOf = (codes: readonly SubjectCode[]) => read<GlossaryEntry>('glossary', codes);
export const lightningOf = (codes: readonly SubjectCode[]) => read<LightningItem>('lightning', codes, (t) => localizeLightning(t, 'fil'));
/** Board-style situations (case + 5 items); only some subjects (the NLE papers) have them. */
export const situationsOf = (codes: readonly SubjectCode[]) => read<Situation>('situations', codes);

/** Test helper: put content straight into the store. */
export function _setContent(kind: ContentKind, code: SubjectCode, items: unknown[]) {
  store[kind].set(code, items);
  notify();
}
