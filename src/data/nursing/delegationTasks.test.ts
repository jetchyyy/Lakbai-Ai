import { describe, expect, it } from 'vitest';
import { DELEGATION_TASKS, type DelegationUnit } from './delegationTasks';

describe('DELEGATION_TASKS', () => {
  it('contains at least 48 tasks with unique IDs', () => {
    expect(DELEGATION_TASKS.length).toBeGreaterThanOrEqual(48);
    const ids = DELEGATION_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(DELEGATION_TASKS.length);
  });

  it('has exactly 16 RN, 16 LPN, and 16 UAP tasks', () => {
    const counts = DELEGATION_TASKS.reduce(
      (acc, task) => {
        acc[task.role] += 1;
        return acc;
      },
      { RN: 0, LPN: 0, UAP: 0 },
    );

    expect(counts.RN).toBe(16);
    expect(counts.LPN).toBe(16);
    expect(counts.UAP).toBe(16);
  });

  it('covers all 5 nursing units', () => {
    const expectedUnits: DelegationUnit[] = [
      'Med-Surg',
      'Critical Care',
      'Maternal-Newborn',
      'Pediatrics',
      'Mental Health',
    ];
    const presentUnits = new Set(DELEGATION_TASKS.map((t) => t.unit));
    for (const unit of expectedUnits) {
      expect(presentUnits.has(unit)).toBe(true);
    }
  });

  it('ensures every task has non-empty client, task, rationale, and trap fields', () => {
    for (const item of DELEGATION_TASKS) {
      expect(item.id.trim().length).toBeGreaterThan(0);
      expect(item.client.trim().length).toBeGreaterThan(0);
      expect(item.task.trim().length).toBeGreaterThan(0);
      expect(item.rationale.trim().length).toBeGreaterThan(0);
      expect(item.trap.trim().length).toBeGreaterThan(0);
    }
  });
});
