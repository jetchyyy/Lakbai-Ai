import type { PaperFact } from '../engineering/papers';

/**
 * Official MTLE subjects, items, hours, weights, dates and pass rule: docs/research/medtech/overview.md
 * (PRB of Medical Technology Res. No. 13 s. 2023, 2026 Programs, PRC 2027 schedule, RA 5527 Sec. 19 & 21).
 */
export const MEDTECH_FACTS: PaperFact[] = [
  { code: 'CCHE', name: 'Clinical Chemistry', weight: 20, items: 100, hours: 2, when: 'Day 1 · 8:00–10:00' },
  { code: 'MICP', name: 'Microbiology and Parasitology', weight: 20, items: 100, hours: 2, when: 'Day 1 · 11:00–1:00' },
  { code: 'CMIC', name: 'Clinical Microscopy', weight: 10, items: 100, hours: 2, when: 'Day 1 · 2:00–4:00' },
  { code: 'HEMA', name: 'Hematology', weight: 20, items: 100, hours: 2, when: 'Day 2 · 8:00–10:00' },
  { code: 'BBSR', name: 'Blood Banking and Serology', weight: 20, items: 100, hours: 2, when: 'Day 2 · 11:00–1:00' },
  { code: 'HIST', name: 'Histopathologic Techniques, Medical Technology Laws and Ethics', weight: 10, items: 100, hours: 2, when: 'Day 2 · 2:00–4:00' },
];

/** RA 5527 Sec. 19 & Sec. 21 (as amended by PD 498). */
export const MEDTECH_PASSING = { average: 75, floor: 50, mltFloor: 70, weightBar: 60 } as const;

export const MEDTECH_DATES = {
  exam: '7-8 August 2027',
  filing: '7 May to 8 July 2027',
} as const;

export type MedtechOutcome = 'pass' | 'caution' | 'fail';

export interface MedtechResult {
  average: number;
  outcome: MedtechOutcome;
  /** Names of the subjects below the 50% floor. */
  belowFloor: string[];
  /** Relative weight sum (%) of subjects below 75%. */
  below75Weight: number;
  /** True when average >= 70% on a failed exam (RA 5527 Sec. 21 MLT eligibility). */
  mltEligible: boolean;
}

/** A typed score as a number from 0 to 100, or null when it is blank or out of range. */
export function parseScore(raw: string): number | null {
  const text = raw.trim();
  if (!/^\d{1,3}(\.\d+)?$/.test(text)) return null;
  const n = Number(text);
  return n <= 100 ? n : null;
}

/**
 * Evaluates six scores in MEDTECH_FACTS order against RA 5527 Sec. 19 & 21.
 * "Failed" in the 60%-by-weight clause is not defined in RA 5527, so when >= 60% of
 * weights are below 75% (with average >= 75% and no subject below 50%), it returns
 * 'caution' rather than a sure fail.
 */
export function medtechResult(scores: number[]): MedtechResult {
  const { average: passing, floor, mltFloor, weightBar } = MEDTECH_PASSING;
  const average = Number((MEDTECH_FACTS.reduce((sum, p, i) => sum + scores[i] * p.weight, 0) / 100).toFixed(4));
  const belowFloor = MEDTECH_FACTS.filter((_, i) => scores[i] < floor).map((p) => p.name);
  const below75Weight = MEDTECH_FACTS.reduce((sum, p, i) => (scores[i] < passing ? sum + p.weight : sum), 0);
  const failed = average < passing || belowFloor.length > 0;
  const outcome: MedtechOutcome = failed ? 'fail' : below75Weight >= weightBar ? 'caution' : 'pass';
  const mltEligible = failed && average >= mltFloor;
  return { average, outcome, belowFloor, below75Weight, mltEligible };
}
