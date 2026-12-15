import { describe, expect, it } from 'vitest';
import { DELEGATION_TASKS, type DelegationRole } from '../data/nursing/delegationTasks';
import { buildDelegationRound, isDelegationCorrect } from './delegation';

describe('buildDelegationRound', () => {
  it('returns 8 unique tasks by default', () => {
    const round = buildDelegationRound();
    expect(round).toHaveLength(8);

    const ids = new Set(round.map((t) => t.id));
    expect(ids.size).toBe(8);
  });

  it('respects a custom count and caps at available pool size', () => {
    const smallRound = buildDelegationRound(5);
    expect(smallRound).toHaveLength(5);

    const cappedRound = buildDelegationRound(999, 'Pediatrics');
    const pediatricsCount = DELEGATION_TASKS.filter((t) => t.unit === 'Pediatrics').length;
    expect(cappedRound).toHaveLength(pediatricsCount);
  });

  it('filters tasks by the specified unit', () => {
    const round = buildDelegationRound(10, 'Critical Care');
    expect(round.length).toBeGreaterThan(0);
    for (const task of round) {
      expect(task.unit).toBe('Critical Care');
    }
  });

  it('returns an empty array when count is 0 or negative', () => {
    expect(buildDelegationRound(0)).toEqual([]);
    expect(buildDelegationRound(-3)).toEqual([]);
  });

  it('uses a custom task list without mutating the input array', () => {
    const subset = DELEGATION_TASKS.slice(0, 4);
    const snapshot = [...subset];
    const round = buildDelegationRound(3, 'ALL', subset);

    expect(round).toHaveLength(3);
    expect(subset).toEqual(snapshot);
    for (const item of round) {
      expect(snapshot.some((t) => t.id === item.id)).toBe(true);
    }
  });
});

describe('isDelegationCorrect', () => {
  it('returns true only when chosen role matches task.role', () => {
    const roles: DelegationRole[] = ['RN', 'LPN', 'UAP'];

    for (const role of roles) {
      const sample = DELEGATION_TASKS.find((t) => t.role === role)!;
      expect(sample).toBeDefined();

      for (const guess of roles) {
        expect(isDelegationCorrect(sample, guess)).toBe(guess === role);
      }
    }
  });
});
