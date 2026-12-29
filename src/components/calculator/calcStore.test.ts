import { describe, expect, it } from 'vitest';
import { ALL_TRACKS } from '../../lib/tracks';
import { calcModeFor, getCalcStore, pressCalc, setCalcMode, setSci } from './calcStore';

describe('calculator mode', () => {
  it('is basic for every track that does not ask for scientific', () => {
    expect(calcModeFor(ALL_TRACKS.cpa)).toBe('basic');
    for (const t of Object.values(ALL_TRACKS)) {
      if (!t.calculator || t.calculator === 'basic') expect(calcModeFor(t)).toBe('basic');
    }
    expect(calcModeFor({ ...ALL_TRACKS.cpa, calculator: 'scientific' })).toBe('scientific');
  });

  it('clears the entry when the mode changes, keeping memory', () => {
    pressCalc('5');
    pressCalc('M+');
    pressCalc('7');
    setCalcMode('basic'); // same mode: nothing is lost
    expect(getCalcStore().calc.entry).toBe('7');
    setCalcMode('scientific');
    expect(getCalcStore().calc.entry).toBeNull();
    expect(getCalcStore().calc.memory).toBe(5);
    setSci({ ...getCalcStore().sci, tokens: ['1'], result: 1, memory: 2 });
    setCalcMode('basic');
    expect(getCalcStore().sci).toMatchObject({ tokens: [], result: null, memory: 2 });
  });
});
