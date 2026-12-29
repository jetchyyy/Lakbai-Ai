import subjectsData from './subjects.json';
import { STATS } from 'virtual:site-data';
import { TRACKS, tracksFor } from '../lib/tracks';
import type { Features } from '../shared/sync-keys';

/**
 * Counts for the landing and login pages. They are worked out at build time
 * (see siteData() in vite.config.ts), so these pages don't load the question bank.
 */
const subjects = subjectsData as { code: string; name: string; description: string; coverage: string[] }[];
const QUIZ_CODES = Object.fromEntries(Object.keys(import.meta.glob('./quizzes/*.json')).map((f) => [f.slice(10, -5).toUpperCase(), true]));
const CPA_CODES = new Set<string>(TRACKS.find((t) => t.id === 'cpa')?.subjects ?? []);

/** The six CPA board subjects. */
export const SITE_SUBJECTS = subjects.filter((s) => CPA_CODES.has(s.code));

/** Live technician certifications (one subject each), for the landing page. */
export const SITE_CERTS = TRACKS.filter((t) => t.id !== 'cpa').map((t) => ({
  code: t.short,
  name: t.name,
  issuer: t.issuer,
  questions: STATS.questionsBySubject[t.subjects[0]] ?? 0,
}));

export const SITE_STATS = {
  ...STATS,
  subjects: SITE_SUBJECTS.length,
  // subjects.json entries can land before their questions do; those topics aren't counted yet.
  topics: subjects.filter((s) => s.code in QUIZ_CODES).reduce((n, s) => n + s.coverage.length, 0),
};

/** Practice questions and flashcards across every license open to everyone today (general landing page). */
export function openBankCounts(features: Features): { questions: number; flashcards: number } {
  const codes = tracksFor(features).flatMap((t) => t.subjects);
  const sum = (by: Record<string, number>) => codes.reduce((n, c) => n + (by[c] ?? 0), 0);
  return { questions: sum(STATS.allQuestions), flashcards: sum(STATS.allFlashcards) };
}

export const SITE_GAMES = [
  { name: 'Quick Run', blurb: 'Fast quiz, build combos' },
  { name: 'Swipe Cards', blurb: 'Got it or not yet' },
  { name: 'Match', blurb: 'Pair terms and meanings' },
  { name: 'Lightning', blurb: '60s true or false' },
  { name: 'Crossword', blurb: 'Terms, laws and rates' },
  { name: 'Snakes & Ladders', blurb: 'Vs Ody or friends' },
] as const;

export const SITE_RESOURCES = [
  'By topic',
  'Formulas',
  'Tax rates',
  'Audit checklists',
  'Mnemonics',
] as const;
