import { useSyncExternalStore } from 'react';
import type { Flashcard, LightningItem, Question } from '../types';

/**
 * English or Filipino for study content (driver's license items carry a `fil` version).
 * The choice is remembered per device. Items without `fil` stay in English.
 *
 * Swapping is symmetric: the item's own fields take the other language's text and `fil` takes the
 * old text, with `_fil` marking which one is showing. So a copy held by a page (a quiz in progress,
 * its choices already shuffled) can be switched either way, keeps its ids and answer index, and keeps
 * its option order as long as `shuffleChoices` reorders `fil.options` in step (it does).
 */
export type ContentLang = 'en' | 'fil';

const KEY = 'cplace-content-lang';
const read = (): ContentLang => {
  try {
    return localStorage.getItem(KEY) === 'fil' ? 'fil' : 'en';
  } catch {
    return 'en';
  }
};

let current: ContentLang = read();
const listeners = new Set<() => void>();

export const getContentLang = (): ContentLang => current;

export function setContentLang(lang: ContentLang) {
  if (lang === current) return;
  current = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Private mode or blocked storage: the choice lasts until the page closes.
  }
  listeners.forEach((l) => l());
}

export const subscribeContentLang = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** The chosen language; the page redraws when it changes. */
export const useContentLang = (): ContentLang => useSyncExternalStore(subscribeContentLang, getContentLang, () => 'en');

/** Marks a copy whose own fields are Filipino. */
type Marked = { _fil?: true };
const isFil = (item: object) => (item as Marked)._fil === true;

function swapped<T extends { fil?: unknown }>(item: T, lang: ContentLang, patch: (item: T) => T): T {
  if (!item.fil || isFil(item) === (lang === 'fil')) return item;
  const next = patch(item) as T & Marked;
  if (lang === 'fil') next._fil = true;
  else delete next._fil;
  return next;
}

export const localizeQuestion = <Q extends Question>(q: Q, lang: ContentLang = current): Q => {
  const f = q.fil;
  if (!f || f.options?.length !== q.options.length) return q;
  return swapped<Q>(q, lang, (x) => ({ ...x, question: f.question, options: f.options, explanation: f.explanation, fil: { question: x.question, options: x.options, explanation: x.explanation } }));
};

export const localizeFlashcard = (c: Flashcard, lang: ContentLang = current): Flashcard => {
  const f = c.fil;
  return f ? swapped<Flashcard>(c, lang, (x) => ({ ...x, question: f.question, answer: f.answer, fil: { question: x.question, answer: x.answer } })) : c;
};

export const localizeLightning = (t: LightningItem, lang: ContentLang = current): LightningItem => {
  const f = t.fil;
  return f ? swapped<LightningItem>(t, lang, (x) => ({ ...x, statement: f.statement, correction: f.correction, fil: { statement: x.statement, correction: x.correction } })) : t;
};
