import { describe, expect, it } from 'vitest';
import {
  checkDosageAnswer,
  DIFFICULTY_KINDS,
  generateDosageProblem,
  generateDosageRound,
  type DosageKind,
} from './dosage';
import { seededRandom } from './random';

describe('dosage problem generator', () => {
  const ALL_KINDS: DosageKind[] = [
    'tablets',
    'oral-liquid',
    'iv-drip',
    'infusion-rate',
    'weight-based',
    'conversion',
  ];

  it('generates every problem kind with required fields and working steps', () => {
    const rng = seededRandom('all-kinds-test');
    for (const kind of ALL_KINDS) {
      const p = generateDosageProblem(kind, rng);
      expect(p.kind).toBe(kind);
      expect(p.prompt.length).toBeGreaterThan(10);
      expect(p.unit.length).toBeGreaterThan(0);
      expect(p.answer).toBeGreaterThan(0);
      expect(p.working.length).toBeGreaterThanOrEqual(2);
      expect(Object.keys(p.given).length).toBeGreaterThan(0);
    }
  });

  it('is deterministic for the same difficulty and seed', () => {
    const a = generateDosageRound('hard', 'seed-123');
    const b = generateDosageRound('hard', 'seed-123');
    const c = generateDosageRound('hard', 'seed-456');

    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
    expect(a).toHaveLength(10);
  });

  it('respects difficulty kind pools', () => {
    for (const difficulty of ['easy', 'medium', 'hard'] as const) {
      const round = generateDosageRound(difficulty, 'pool-check', 10);
      const allowed = new Set(DIFFICULTY_KINDS[difficulty]);
      for (const p of round) {
        expect(allowed.has(p.kind)).toBe(true);
      }
    }
  });

  it('never generates absurd values across 300 problems per kind', () => {
    for (const kind of ALL_KINDS) {
      const rng = seededRandom(`bounds-${kind}`);
      for (let i = 0; i < 300; i++) {
        const p = generateDosageProblem(kind, rng, `${kind}-${i}`);
        expect(Number.isFinite(p.answer)).toBe(true);
        expect(p.answer).toBeGreaterThan(0);

        if (kind === 'tablets') {
          expect(p.answer).toBeLessThanOrEqual(10);
          // Whole or half tablets only
          expect(p.answer * 2).toBe(Math.round(p.answer * 2));
          expect(p.tolerance).toBe(0);
        }

        if (kind === 'oral-liquid') {
          expect(p.answer).toBeLessThanOrEqual(100);
          expect(Math.round(p.answer * 10) / 10).toBe(p.answer);
          expect(p.tolerance).toBe(0.05);
        }

        if (kind === 'iv-drip') {
          expect(p.answer).toBeGreaterThanOrEqual(5);
          expect(p.answer).toBeLessThanOrEqual(250);
          expect(Number.isInteger(p.answer)).toBe(true);
          expect(p.tolerance).toBe(0);
        }

        if (kind === 'infusion-rate') {
          expect(p.answer).toBeLessThanOrEqual(999);
          expect(Math.round(p.answer * 10) / 10).toBe(p.answer);
          expect(p.tolerance).toBe(0.05);
        }

        if (kind === 'weight-based') {
          const maxDose = p.given.maxDoseMg;
          if (typeof maxDose === 'number') {
            expect(p.answer).toBeLessThanOrEqual(maxDose);
          }
          expect(p.tolerance).toBe(0.05);
        }
      }
    }
  });

  it('computes exact formulas and rounding rules correctly', () => {
    // Tablets: desired / onHand
    const tabRng = seededRandom('formula-tab');
    for (let i = 0; i < 20; i++) {
      const p = generateDosageProblem('tablets', tabRng);
      const desired = Number(p.given.desiredMg);
      const onHand = Number(p.given.onHandMg);
      expect(p.answer).toBe(desired / onHand);
    }

    // Oral liquid: (desired / onHand) * volume, 1 decimal
    const liqRng = seededRandom('formula-liq');
    for (let i = 0; i < 20; i++) {
      const p = generateDosageProblem('oral-liquid', liqRng);
      const expected = Math.round(((Number(p.given.desiredMg) / Number(p.given.onHandMg)) * Number(p.given.volumeMl)) * 10) / 10;
      expect(p.answer).toBe(expected);
    }

    // IV drip: volume * dropFactor / timeMin, nearest whole drop
    const dripRng = seededRandom('formula-drip');
    for (let i = 0; i < 20; i++) {
      const p = generateDosageProblem('iv-drip', dripRng);
      const expected = Math.round((Number(p.given.volumeMl) * Number(p.given.dropFactor)) / Number(p.given.timeMin));
      expect(p.answer).toBe(expected);
    }

    // Infusion rate: volume / hours, 1 decimal
    const infRng = seededRandom('formula-inf');
    for (let i = 0; i < 20; i++) {
      const p = generateDosageProblem('infusion-rate', infRng);
      const expected = Math.round((Number(p.given.volumeMl) / Number(p.given.hours)) * 10) / 10;
      expect(p.answer).toBe(expected);
    }
  });
});

describe('checkDosageAnswer', () => {
  it('enforces zero tolerance for whole-number problems (tablets, iv-drip)', () => {
    const rng = seededRandom('check-zero-tol');
    const drip = generateDosageProblem('iv-drip', rng);
    expect(drip.tolerance).toBe(0);

    expect(checkDosageAnswer(drip, String(drip.answer)).correct).toBe(true);
    expect(checkDosageAnswer(drip, drip.answer + 0.01).correct).toBe(false);
    expect(checkDosageAnswer(drip, drip.answer - 1).correct).toBe(false);
  });

  it('enforces 0.05 tolerance edges for 1-decimal problems', () => {
    const rng = seededRandom('check-decimal-tol');
    const liquid = generateDosageProblem('oral-liquid', rng);
    expect(liquid.tolerance).toBe(0.05);

    expect(checkDosageAnswer(liquid, liquid.answer).correct).toBe(true);
    expect(checkDosageAnswer(liquid, (liquid.answer + 0.05).toFixed(2)).correct).toBe(true);
    expect(checkDosageAnswer(liquid, (liquid.answer - 0.05).toFixed(2)).correct).toBe(true);
    expect(checkDosageAnswer(liquid, (liquid.answer + 0.06).toFixed(2)).correct).toBe(false);
    expect(checkDosageAnswer(liquid, (liquid.answer - 0.06).toFixed(2)).correct).toBe(false);
  });

  it('rejects empty, whitespace, or non-numeric inputs cleanly', () => {
    const rng = seededRandom('check-invalid');
    const problem = generateDosageProblem('tablets', rng);

    expect(checkDosageAnswer(problem, '')).toMatchObject({ correct: false, parsed: null });
    expect(checkDosageAnswer(problem, '   ')).toMatchObject({ correct: false, parsed: null });
    expect(checkDosageAnswer(problem, 'abc')).toMatchObject({ correct: false, parsed: null });
    expect(checkDosageAnswer(problem, NaN)).toMatchObject({ correct: false, parsed: null });
  });
});
