import { paperFacts, sampleResult } from '../engineering/papers';

/** Papers, hours and weights: PRC program for the September 2026 exams; items: Board Res. No. 40, s. 2024. */
export type ElectricalExam = 'ree' | 'rme';

const ree = paperFacts('ree', [
  { code: 'EMAT', name: 'Mathematics', when: 'Day 1 morning' },
  { code: 'ESAS', name: 'Engineering Sciences and Allied Subjects', when: 'Day 1 afternoon' },
  { code: 'EEPS', name: 'Electrical Engineering Professional Subjects', when: 'Day 2' },
]);
const rme = paperFacts('rme', [
  { code: 'MTEC', name: 'Technical Subjects', when: 'Morning' },
  { code: 'MPEC', name: 'Philippine Electrical Code, Parts 1 and 2', when: 'Afternoon' },
]);

export const ELECTRICAL = {
  ree: { name: 'Electrical Engineer', facts: ree, sample: sampleResult(ree, [72, 78, 74]) },
  rme: { name: 'Master Electrician', facts: rme, sample: sampleResult(rme, [39, 36]) },
} as const;
