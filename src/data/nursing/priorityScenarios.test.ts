import { describe, expect, it } from 'vitest';
import { PRIORITY_SCENARIOS, type PriorityPrinciple } from './priorityScenarios';

const PRINCIPLES: PriorityPrinciple[] = [
  'ABC',
  'Maslow',
  'Acute vs chronic',
  'Safety',
  'Triage',
  'ADPIE',
];

describe('PRIORITY_SCENARIOS dataset', () => {
  it('contains 40 scenarios with unique ids', () => {
    expect(PRIORITY_SCENARIOS).toHaveLength(40);
    const ids = new Set(PRIORITY_SCENARIOS.map((s) => s.id));
    expect(ids.size).toBe(40);
  });

  it('has 4 distinct options, valid answer 0-3, and non-empty prompt, rationale, and reference', () => {
    for (const s of PRIORITY_SCENARIOS) {
      expect(s.prompt.trim().length).toBeGreaterThan(0);
      expect(s.options).toHaveLength(4);
      const uniqueOptions = new Set(s.options.map((o) => o.trim()));
      expect(uniqueOptions.size, `${s.id} options must be distinct`).toBe(4);
      for (const opt of s.options) {
        expect(opt.trim().length).toBeGreaterThan(0);
      }
      expect(Number.isInteger(s.answer)).toBe(true);
      expect(s.answer).toBeGreaterThanOrEqual(0);
      expect(s.answer).toBeLessThanOrEqual(3);
      expect(s.rationale.trim().length).toBeGreaterThan(0);
      expect(s.reference.trim().length).toBeGreaterThan(0);
      expect(PRINCIPLES).toContain(s.principle);
    }
  });

  it('has a balanced answer key (<= 35% per letter)', () => {
    const counts = [0, 0, 0, 0];
    for (const s of PRIORITY_SCENARIOS) {
      counts[s.answer] += 1;
    }
    const maxAllowed = Math.floor(PRIORITY_SCENARIOS.length * 0.35);
    for (let i = 0; i < 4; i++) {
      expect(counts[i], `Answer index ${i} count ${counts[i]} exceeds ${maxAllowed}`).toBeLessThanOrEqual(maxAllowed);
    }
  });
});
