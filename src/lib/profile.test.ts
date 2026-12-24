import { describe, expect, it } from 'vitest';
import { nextCivilSittings, nextLetSittings, nextSittings } from './profile';

const labels = (d: Date) => nextSittings(d).map((s) => s.label);
const letLabels = (d: Date) => nextLetSittings(d).map((s) => s.label);

describe('nextSittings', () => {
  it('shows the next May and October from late 2026', () => {
    expect(labels(new Date(2026, 10, 30))).toEqual(['May 2027', 'October 2027']);
  });

  it('rolls forward on its own once it is 2027', () => {
    expect(labels(new Date(2027, 5, 15))).toEqual(['October 2027', 'May 2028']);
    expect(labels(new Date(2027, 10, 1))).toEqual(['May 2028', 'October 2028']);
  });

  it('keeps working years ahead', () => {
    expect(labels(new Date(2031, 0, 10))).toEqual(['May 2031', 'October 2031']);
  });
});

describe('nextLetSittings', () => {
  it('shows March and September 2027 from late 2026', () => {
    expect(letLabels(new Date(2026, 11, 23))).toEqual(['March 2027', 'September 2027']);
  });

  it('rolls forward in the March/September pattern', () => {
    expect(letLabels(new Date(2027, 3, 1))).toEqual(['September 2027', 'March 2028']);
    expect(letLabels(new Date(2027, 9, 1))).toEqual(['March 2028', 'September 2028']);
  });
});

describe('nextCivilSittings', () => {
  it('shows the exam days of the 2027 sittings', () => {
    expect(nextCivilSittings(new Date(2026, 11, 24))).toEqual([
      { value: '2027-03', label: 'March 1-2, 2027' },
      { value: '2027-09', label: 'September 25-26, 2027' },
    ]);
  });

  it('shows only the month for years without announced dates', () => {
    expect(nextCivilSittings(new Date(2027, 9, 1)).map((s) => s.label)).toEqual(['March 2028', 'September 2028']);
  });
});
