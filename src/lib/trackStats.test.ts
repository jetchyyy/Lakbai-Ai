import { describe, expect, it } from 'vitest';
import { trackTotals } from './trackStats';

const store = (data: Record<string, unknown>) => ({
  getItem: (k: string) => (k in data ? JSON.stringify(data[k]) : null),
});

const CPA = { id: 'cpa' as const, subjects: ['FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS'] as const };
const NLE = { id: 'nle' as const, subjects: ['NP1', 'NP2', 'NP3', 'NP4', 'NP5'] as const };

describe('trackTotals', () => {
  const data = {
    // 275 answered overall: 40 counted per subject since game progress existed, 235 before.
    'cpa-user-stats': { streak: 4, totalQuestionsAttempted: 275, totalCorrectQuestions: 124 },
    'cpa-game-progress': { subjectStats: { FAR: { answered: 30, correct: 15 }, NP1: { answered: 10, correct: 9 } } },
    'cpa-mistakes': [
      { questionId: 'far-1', subjectCode: 'FAR', userAnswer: 0, timestamp: 1 },
      { questionId: 'far-2', subjectCode: 'FAR', userAnswer: 1, timestamp: 2 },
      { questionId: 'np1-1', subjectCode: 'NP1', userAnswer: 2, timestamp: 3 },
    ],
  };

  it('shows only Nursing progress on NLE', () => {
    expect(trackTotals(NLE, store(data))).toEqual({ answered: 10, correct: 9, mistakes: 1 });
  });

  it('keeps older accounting totals on CPALE, minus other licenses', () => {
    expect(trackTotals(CPA, store(data))).toEqual({ answered: 265, correct: 115, mistakes: 2 });
  });

  it('is empty for a fresh account', () => {
    expect(trackTotals(NLE, store({}))).toEqual({ answered: 0, correct: 0, mistakes: 0 });
    expect(trackTotals(CPA, store({}))).toEqual({ answered: 0, correct: 0, mistakes: 0 });
  });
});
