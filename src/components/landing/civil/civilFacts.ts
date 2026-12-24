import { paperFacts, sampleResult } from '../engineering/papers';

export const CIVIL_PAPER_FACTS = paperFacts('civil', [
  { code: 'CSTR', name: 'Structural Analysis and Design', when: 'Day 1' },
  { code: 'CMST', name: 'Mathematics, Surveying, Transportation and Construction', when: 'Day 2 morning' },
  { code: 'CHGE', name: 'Hydraulics and Geotechnical Engineering', when: 'Day 2 afternoon' },
]);

/** Sample scores, shared by the phone screen and the worked example on the page. */
export const CIVIL_SAMPLE = sampleResult(CIVIL_PAPER_FACTS, [54, 60, 34]);
