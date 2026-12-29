import { paperFacts, sampleResult, type PaperFact } from '../engineering/papers';
import { ALL_TRACKS } from '../../../lib/tracks';

export type { PaperFact };

/**
 * Official PmLE subjects, items, hours, weights and dates: docs/research/psychometrician/overview.md
 * (Board of Psychology Res. No. 02 s. 2023, the Sept 2026 program, PRC's 2027 schedule, RA 10029).
 * Days and times follow the September 2026 program.
 */
export const PSYCHOMETRICIAN_FACTS: PaperFact[] = paperFacts('pmle', [
  { code: 'DEVP', name: 'Developmental Psychology', when: 'Day 1 · 8:00–11:00' },
  { code: 'ABNP', name: 'Abnormal Psychology', when: 'Day 1 · 1:00–4:00' },
  { code: 'IOPS', name: 'Industrial-Organizational Psychology', when: 'Day 2 · 8:00–11:00' },
  { code: 'PSAS', name: 'Psychological Assessment', when: 'Day 2 · 1:00–4:00' },
]);

export const PSYCHOMETRICIAN_PASSING = {
  passing: ALL_TRACKS.pmle.mock.passing,
  minPaper: ALL_TRACKS.pmle.mock.minPaper!,
};

export const PSYCHOMETRICIAN_DATES = {
  exam: '26-27 August 2027',
  filing: '7 May to 6 July 2027',
} as const;

export const PSYCHOMETRICIAN_SAMPLE = sampleResult(PSYCHOMETRICIAN_FACTS, [80, 78, 76, 101]);
