import type { PaperFact } from '../engineering/papers';

/**
 * Official CLE subjects, items, hours, weights, dates and pass rule: docs/research/criminology/overview.md
 * (Board of Criminology Res. No. 02 s. 2024, the August 2026 program, PRC's 2027 schedule, IRR of RA 11131).
 */
export const CRIMINOLOGY_FACTS: PaperFact[] = [
  { code: 'CLAJ', name: 'Criminal Law and Jurisprudence', when: 'Day 1 · 8:00–11:30', items: 100, hours: 3.5, weight: 20 },
  { code: 'LEAD', name: 'Law Enforcement Administration', when: 'Day 1 · 1:30–4:00', items: 100, hours: 2.5, weight: 15 },
  { code: 'CDIN', name: 'Crime Detection and Investigation', when: 'Day 2 · 8:00–11:30', items: 100, hours: 3.5, weight: 20 },
  { code: 'FSCI', name: 'Forensic Science', when: 'Day 2 · 1:30–4:00', items: 100, hours: 2.5, weight: 15 },
  { code: 'CRIM', name: 'Criminology', when: 'Day 3 · 8:00–11:30', items: 100, hours: 3.5, weight: 20 },
  { code: 'CORA', name: 'Correctional Administration', when: 'Day 3 · 1:30–4:00', items: 100, hours: 2.5, weight: 10 },
];

/** IRR of RA 11131, Sec. 17. */
export const CRIMINOLOGY_PASSING = { average: 75, floor: 60, retake: 80 } as const;

export const CRIMINOLOGY_DATES = {
  exam: '2-4 August 2027',
  filing: '19 April to 18 June 2027',
} as const;

export type CriminologyOutcome = 'pass' | 'deferred' | 'fail';

export interface CriminologyResult {
  average: number;
  outcome: CriminologyOutcome;
  /** Names of the subjects under the floor. */
  below: string[];
}

/** A typed score as a number from 0 to 100, or null when it is blank or out of range. */
export function parseScore(raw: string): number | null {
  const text = raw.trim();
  if (!/^\d{1,3}(\.\d+)?$/.test(text)) return null;
  const n = Number(text);
  return n <= 100 ? n : null;
}

/**
 * The Sec. 17 rule for six scores in CRIMINOLOGY_FACTS order. The rule says failing three or more
 * subjects fails the exam without defining "failing"; we read it as below the 60% floor.
 */
export function criminologyResult(scores: number[]): CriminologyResult {
  const { average: passing, floor } = CRIMINOLOGY_PASSING;
  // Rounded to 4 places so decimals like 74.99 don't pick up floating-point noise.
  const average = Number((CRIMINOLOGY_FACTS.reduce((sum, p, i) => sum + scores[i] * p.weight, 0) / 100).toFixed(4));
  const below = CRIMINOLOGY_FACTS.filter((_, i) => scores[i] < floor).map((p) => p.name);
  const outcome = average < passing || below.length >= 3 ? 'fail' : below.length > 0 ? 'deferred' : 'pass';
  return { average, outcome, below };
}
