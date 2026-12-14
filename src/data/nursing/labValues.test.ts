import { describe, expect, it } from 'vitest';
import {
  LAB_GROUPS,
  LAB_VALUES,
  classifyLabValue,
  generateLabChallenge,
  type LabClassification,
} from './labValues';

describe('LAB_VALUES dataset', () => {
  it('contains 30 to 40 adult normal reference ranges', () => {
    expect(LAB_VALUES.length).toBeGreaterThanOrEqual(30);
    expect(LAB_VALUES.length).toBeLessThanOrEqual(40);
  });

  it('has unique ids, non-empty units, ranges, and references, and valid low < high bounds', () => {
    const ids = new Set<string>();
    for (const lab of LAB_VALUES) {
      expect(ids.has(lab.id), `Duplicate id: ${lab.id}`).toBe(false);
      ids.add(lab.id);
      expect(lab.test.trim().length).toBeGreaterThan(0);
      expect(lab.range.trim().length).toBeGreaterThan(0);
      expect(lab.unit.trim().length).toBeGreaterThan(0);
      expect(lab.reference.trim().length).toBeGreaterThan(0);
      if (lab.low !== undefined && lab.high !== undefined) {
        expect(lab.low, `${lab.id} low < high`).toBeLessThan(lab.high);
      }
    }
  });

  it('covers all required lab groups including Therapeutic drug levels', () => {
    const present = new Set(LAB_VALUES.map((l) => l.group));
    for (const group of LAB_GROUPS) {
      expect(present.has(group), `Missing group: ${group}`).toBe(true);
    }
  });
});

describe('generateLabChallenge and classifyLabValue', () => {
  it('always produces values that classify accurately for every lab and target state', () => {
    for (const lab of LAB_VALUES) {
      // Each lab can only be quizzed on the sides it has a limit for.
      const targets: LabClassification[] = [
        ...(lab.low !== undefined ? (['low'] as const) : []),
        'normal',
        ...(lab.high !== undefined ? (['high'] as const) : []),
      ];

      for (const target of targets) {
        for (let i = 0; i < 10; i++) {
          const challenge = generateLabChallenge(lab, Math.random, target);
          expect(challenge.classification).toBe(target);
          expect(classifyLabValue(lab, challenge.value)).toBe(target);
          expect(challenge.value).toBeGreaterThan(0);
          expect(challenge.formattedValue.length).toBeGreaterThan(0);
        }
      }
    }
  });
});
