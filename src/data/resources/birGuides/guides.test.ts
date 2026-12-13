import { describe, expect, it } from 'vitest';
import { BIR_GUIDES } from './index';
import { BIR_FORMS } from '../birForms';

const FORM_NUMBERS = new Set(BIR_FORMS.flatMap((g) => g.forms.map((f) => f.form)));

describe('BIR form guides', () => {
  const guides = Object.values(BIR_GUIDES);

  it('each guide is for a form in the BIR forms reference', () => {
    for (const g of guides) expect(FORM_NUMBERS.has(g.form), g.form).toBe(true);
  });

  it('each guide is complete', () => {
    for (const g of guides) {
      expect(g.summary.length, g.form).toBeGreaterThan(40);
      expect(g.scenario.length, g.form).toBeGreaterThan(40);
      expect(g.parts.length, g.form).toBeGreaterThan(0);
      expect(g.parts.every((p) => p.lines.length > 0), g.form).toBe(true);
      expect(g.mistakes.length, g.form).toBeGreaterThanOrEqual(2);
      expect(g.basis && g.version && g.result, g.form).toBeTruthy();
    }
  });

  it('amounts are whole centavos and never negative', () => {
    for (const g of guides)
      for (const p of g.parts)
        for (const l of p.lines)
          if (l.amount !== undefined) {
            expect(Number.isFinite(l.amount), `${g.form} ${l.label}`).toBe(true);
            expect(Math.round(l.amount * 100) / 100, `${g.form} ${l.label}`).toBe(l.amount);
            expect(l.amount, `${g.form} ${l.label}`).toBeGreaterThanOrEqual(0);
          }
  });
});
