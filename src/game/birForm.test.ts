import { describe, expect, it } from 'vitest';
import { checkForm, parseAmount, practiceFields } from './birForm';
import { BIR_GUIDES } from '../data/resources/birGuides';

describe('BIR form practice', () => {
  it('reads amounts the way people type them', () => {
    expect(parseAmount('₱1,200,000.00')).toBe(1200000);
    expect(parseAmount(' 56,000 ')).toBe(56000);
    expect(parseAmount('P700000')).toBe(700000);
    expect(parseAmount('11875.5')).toBe(11875.5);
    expect(parseAmount('')).toBeNull();
    expect(parseAmount('abc')).toBeNull();
  });

  it('every guide has boxes to fill', () => {
    for (const g of Object.values(BIR_GUIDES)) expect(practiceFields(g).length, g.form).toBeGreaterThan(0);
  });

  it('marks right, rounded, wrong and blank answers', () => {
    const g = BIR_GUIDES['1701Q'];
    const fields = practiceFields(g);
    const answers: Record<string, string> = {};
    fields.forEach((f, i) => {
      answers[f.key] = i === 0 ? '' : i === 1 ? String(f.expected + 1000) : i === 2 ? `${f.expected}.40` : f.expected.toLocaleString('en-PH');
    });
    const r = checkForm(g, answers);
    expect(r.total).toBe(fields.length);
    expect(r.results[fields[0].key]).toBe(false);
    expect(r.results[fields[1].key]).toBe(false);
    expect(r.results[fields[2].key]).toBe(true);
    expect(r.correct).toBe(fields.length - 2);
  });
});
