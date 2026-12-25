import { paperFacts, sampleResult } from '../engineering/papers';

/** Papers, hours and weights: PRC program for the August 2026 exam; items: Board Res. No. 57, s. 2013 (Mathematics assumed equal). */
export const MECHANICAL_FACTS = paperFacts('mech', [
  { code: 'IPPE', name: 'Industrial and Power Plant Engineering', when: 'Day 1' },
  { code: 'MEMA', name: 'Mathematics, Economics and Basic Engineering Sciences', when: 'Day 2' },
  { code: 'MDSP', name: 'Machine Design, Materials and Shop Practice', when: 'Day 3' },
]);

export const MECHANICAL_SAMPLE = sampleResult(MECHANICAL_FACTS, [74, 70, 78]);
