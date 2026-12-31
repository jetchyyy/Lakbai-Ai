import { describe, expect, it } from 'vitest';
import { MEDTECH_FACTS, medtechResult, parseScore } from './medtechFacts';

describe('medtech exam facts', () => {
  it('has six 100-item subjects whose weights add up to 100%', () => {
    expect(MEDTECH_FACTS).toHaveLength(6);
    expect(MEDTECH_FACTS.reduce((n, p) => n + p.items, 0)).toBe(600);
    expect(MEDTECH_FACTS.reduce((n, p) => n + p.weight, 0)).toBe(100);
  });
});

describe('medtechResult', () => {
  it('weights each subject (20/20/10/20/20/10)', () => {
    // 80*.20 + 80*.20 + 70*.10 + 75*.20 + 75*.20 + 70*.10 = 16+16+7+15+15+7 = 76
    expect(medtechResult([80, 80, 70, 75, 75, 70])).toEqual({
      average: 76,
      outcome: 'pass',
      belowFloor: [],
      below75Weight: 20,
      mltEligible: false,
    });
  });

  it('passes at exactly 75% and 50% in one 10% subject', () => {
    expect(medtechResult([75, 75, 75, 75, 75, 75]).outcome).toBe('pass');
    expect(medtechResult([80, 80, 50, 80, 80, 70]).outcome).toBe('pass');
  });

  it('shows a caution (never a sure fail) when >= 60% of weights are below 75%', () => {
    // Three 20% subjects at 70% (60% weight < 75%), others at 95% -> avg = 80% >= 75%, none < 50%
    expect(medtechResult([70, 70, 95, 70, 95, 95])).toEqual({
      average: 80,
      outcome: 'caution',
      belowFloor: [],
      below75Weight: 60,
      mltEligible: false,
    });
  });

  it('fails if average < 75% or any subject is below 50%, and flags 70% MLT eligibility', () => {
    expect(medtechResult([74.9, 75, 75, 75, 75, 75])).toMatchObject({
      outcome: 'fail',
      belowFloor: [],
      mltEligible: true,
    });
    expect(medtechResult([100, 100, 49, 100, 100, 100])).toMatchObject({
      average: 94.9,
      outcome: 'fail',
      belowFloor: ['Clinical Microscopy'],
      mltEligible: true,
    });
    expect(medtechResult([69, 69, 69, 69, 69, 69])).toMatchObject({
      outcome: 'fail',
      mltEligible: false,
    });
  });
});

describe('parseScore', () => {
  it('takes 0 to 100 and rejects anything else', () => {
    expect(parseScore(' 82.5 ')).toBe(82.5);
    expect(parseScore('0')).toBe(0);
    expect(parseScore('100')).toBe(100);
    for (const bad of ['', '101', '-1', 'abc', '1e2']) expect(parseScore(bad)).toBeNull();
  });
});
