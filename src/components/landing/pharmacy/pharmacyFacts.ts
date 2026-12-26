import { sampleResult, type PaperFact } from '../engineering/papers';

export type { PaperFact };

/**
 * Official PhLE modules, hours, items and weights:
 * PRC Board of Pharmacy exam program and RA 10918 Sec. 17.
 */
export const PHARMACY_FACTS: PaperFact[] = [
  { code: 'PCHEM', name: 'Pharmaceutical Chemistry', when: 'Day 1 · 8:00–10:00', items: 100, hours: 2, weight: 20 },
  { code: 'PCOG', name: 'Pharmacognosy & Biochemistry', when: 'Day 1 · 11:00–12:30', items: 100, hours: 1.5, weight: 15 },
  { code: 'PPRAC', name: 'Practice of Pharmacy', when: 'Day 1 · 1:30–3:30', items: 100, hours: 2, weight: 17.5 },
  { code: 'PCOL', name: 'Pharmacology & Pharmacokinetics', when: 'Day 2 · 8:00–9:30', items: 100, hours: 1.5, weight: 15 },
  { code: 'PCEUT', name: 'Pharmaceutics', when: 'Day 2 · 10:30–12:30', items: 100, hours: 2, weight: 17.5 },
  { code: 'PQAQC', name: 'Quality Assurance / Quality Control', when: 'Day 2 · 1:30–3:30', items: 100, hours: 2, weight: 15 },
];

export const PHARMACY_PASSING = {
  passing: 75,
  minPaper: 50,
} as const;

export const PHARMACY_SAMPLE = sampleResult(PHARMACY_FACTS, [80, 76, 82, 74, 79, 77]);
