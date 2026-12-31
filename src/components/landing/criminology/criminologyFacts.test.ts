import { describe, expect, it } from 'vitest';
import { CRIMINOLOGY_FACTS, criminologyResult, parseScore } from './criminologyFacts';

describe('criminology exam facts', () => {
  it('has six 100-item subjects whose weights add up to 100%', () => {
    expect(CRIMINOLOGY_FACTS).toHaveLength(6);
    expect(CRIMINOLOGY_FACTS.reduce((n, p) => n + p.items, 0)).toBe(600);
    expect(CRIMINOLOGY_FACTS.reduce((n, p) => n + p.weight, 0)).toBe(100);
  });
});

describe('criminologyResult', () => {
  it('weights each subject', () => {
    // 90*.20 + 80*.15 + 70*.20 + 60*.15 + 80*.20 + 70*.10
    expect(criminologyResult([90, 80, 70, 60, 80, 70])).toEqual({ average: 76, outcome: 'pass', below: [] });
  });

  it('passes at exactly 75% and exactly 60% in a subject', () => {
    expect(criminologyResult([75, 75, 75, 75, 75, 75]).outcome).toBe('pass');
    expect(criminologyResult([90, 90, 90, 60, 90, 60]).outcome).toBe('pass');
  });

  it('defers a good average with one or two subjects below 60%', () => {
    expect(criminologyResult([90, 90, 90, 90, 90, 59])).toMatchObject({ outcome: 'deferred', below: ['Correctional Administration'] });
    expect(criminologyResult([90, 90, 90, 59, 90, 59]).outcome).toBe('deferred');
  });

  it('fails a low average, or three subjects below 60%', () => {
    expect(criminologyResult([74.9, 75, 75, 75, 75, 75]).outcome).toBe('fail');
    expect(criminologyResult([100, 59, 100, 59, 100, 59])).toMatchObject({ average: 83.6, outcome: 'fail' });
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
