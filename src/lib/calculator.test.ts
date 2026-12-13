import { describe, expect, it } from 'vitest';
import { displayOf, fit, initialCalc, press, type CalcKey } from './calculator';

const run = (keys: string) => {
  let s = initialCalc();
  for (const k of keys.split(' ')) s = press(s, k as CalcKey);
  return s;
};
const show = (keys: string) => displayOf(run(keys));

describe('basic calculator', () => {
  it('adds, subtracts, multiplies and divides left to right', () => {
    expect(show('1 2 + 3 =')).toBe('15');
    expect(show('2 + 3 * 4 =')).toBe('20'); // desk calculator order, not algebraic
    expect(show('1 0 0 / 8 =')).toBe('12.5');
    expect(show('5 - 9 =')).toBe('-4');
  });
  it('avoids floating-point noise', () => {
    expect(show('0 . 1 + 0 . 2 =')).toBe('0.3');
  });
  it('repeats the last operation on "="', () => {
    expect(show('2 * 3 = =')).toBe('18');
    expect(show('5 + =')).toBe('10');
  });
  it('handles percent like a desk calculator', () => {
    expect(show('2 0 0 + 1 0 % =')).toBe('220');
    expect(show('2 0 0 * 1 0 % =')).toBe('20');
    expect(show('5 0 %')).toBe('0.5');
  });
  it('square root, sign and backspace', () => {
    expect(show('1 4 4 sqrt')).toBe('12');
    expect(show('7 neg')).toBe('-7');
    expect(show('1 2 3 back')).toBe('12');
  });
  it('caps input at 12 digits and errors on overflow or divide by zero', () => {
    expect(show('9 9 9 9 9 9 9 9 9 9 9 9 9')).toBe('999,999,999,999');
    expect(show('9 9 9 9 9 9 9 9 9 9 9 9 + 1 =')).toBe('E');
    expect(show('5 / 0 =')).toBe('E');
    expect(show('5 / 0 = C 2 + 2 =')).toBe('4');
  });
  it('keeps memory across C', () => {
    expect(show('1 0 M+ 5 M+ C MR')).toBe('15');
    expect(show('1 0 M+ 4 M- MR * 2 =')).toBe('12');
    expect(show('1 0 M+ MC MR')).toBe('0');
  });
  it('groups thousands in the display', () => {
    expect(show('1 2 3 4 5 6 7 . 5')).toBe('1,234,567.5');
    expect(fit(1 / 3)).toBe('0.33333333333'); // 12 digits, like a desk calculator
  });
});
