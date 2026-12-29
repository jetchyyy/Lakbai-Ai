export interface CseLevelFact {
  id: 'prof' | 'sub';
  title: string;
  items: number;
  duration: string;
  subtests: readonly { code: string; name: string; note: string }[];
}

/**
 * Reported Civil Service Exam (CSE-PPT) format by level.
 * Note: the CSC does not publish how many items each subtest has.
 */
export const CSE_LEVELS: readonly CseLevelFact[] = [
  {
    id: 'prof',
    title: 'Professional',
    items: 170,
    duration: '3 h 10 min',
    subtests: [
      { code: 'VERB', name: 'Verbal', note: 'English & Filipino' },
      { code: 'NUMA', name: 'Numerical', note: 'No calculator' },
      { code: 'ANLY', name: 'Analytical', note: 'Logic & data' },
      { code: 'GINF', name: 'General Information', note: 'Laws & values' },
    ],
  },
  {
    id: 'sub',
    title: 'Subprofessional',
    items: 165,
    duration: '2 h 40 min',
    subtests: [
      { code: 'VERB', name: 'Verbal', note: 'English & Filipino' },
      { code: 'NUMA', name: 'Numerical', note: 'No calculator' },
      { code: 'CLER', name: 'Clerical', note: 'Filing & spelling' },
      { code: 'GINF', name: 'General Information', note: 'Laws & values' },
    ],
  },
];

export const CSE_PASSING = 80;

/**
 * Sample 150-item Professional paper result using our estimated subtest split
 * (the CSC does not publish official item counts per subtest).
 */
export const CSE_SAMPLE_RESULT = {
  totalItems: 150,
  totalCorrect: 124,
  overallPercent: 82.7,
  subtests: [
    { code: 'VERB', name: 'Verbal', items: 45, correct: 38, percent: 84 },
    { code: 'NUMA', name: 'Numerical', items: 30, correct: 24, percent: 80 },
    { code: 'ANLY', name: 'Analytical', items: 45, correct: 37, percent: 82 },
    { code: 'GINF', name: 'General Info', items: 30, correct: 25, percent: 83 },
  ],
} as const;
