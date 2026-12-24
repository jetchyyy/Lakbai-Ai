import { describe, expect, it } from 'vitest';
import { evaluate, formatResult, SciError } from './sciCalculator';

const deg = (e: string, ans = 0) => evaluate(e, { deg: true, ans });
const rad = (e: string) => evaluate(e, { deg: false, ans: 0 });

describe('scientific calculator', () => {
  it.each([
    ['2+3×4', 14],
    ['2+3*4-6/2', 11],
    ['(2+3)×4', 20],
    ['3(4+1', 15], // auto-closed, implied
    ['((2+3', 5],
    ['-2^2', -4],
    ['(−2)^2', 4],
    ['2^3^2', 512],
    ['2^−1', 0.5],
    ['5−−3', 8],
    ['3²+4²', 25],
    ['√(16)', 4],
    ['√9+1', 4],
    ['∛(−8)', -2],
    ['4⁻¹', 0.25],
    ['5!', 120],
    ['0!', 1],
    ['3!²', 36],
    ['50%', 0.5],
    ['200×15%', 30],
    ['sin(30)', 0.5],
    ['cos(60)', 0.5],
    ['tan(45)', 1],
    ['sin(180)', 0],
    ['cos(90)', 0],
    ['2sin(30)', 1],
    ['sin⁻¹(0.5)', 30],
    ['cos⁻¹(0.5)', 60],
    ['tan⁻¹(1)', 45],
    ['sin(30)²', 0.25],
    ['log(1000)', 3],
    ['ln(e)', 1],
    ['10^(2)', 100],
    ['e^(0)', 1],
    ['0.1+0.2', 0.3],
    ['0.3−0.2−0.1', 0],
    ['6.02E23', 6.02e23],
    ['2E−3×1000', 2],
    ['.5+.5', 1],
  ])('%s = %s', (expr, want) => {
    expect(deg(expr)).toBe(want);
  });

  it('uses π, Ans and implied multiplication', () => {
    expect(deg('2π')).toBeCloseTo(2 * Math.PI, 10);
    expect(deg('1÷2π')).toBeCloseTo(1 / (2 * Math.PI), 10); // 2π is one quantity
    expect(deg('2Ans+1', 4)).toBe(9);
    expect(deg('Ans²', -3)).toBe(9);
    expect(deg('(2)(3)4')).toBe(24);
  });

  it('works in radians', () => {
    expect(rad('sin(π÷6)')).toBe(0.5);
    expect(rad('sin(π)')).toBe(0);
    expect(rad('tan⁻¹(1)')).toBeCloseTo(Math.PI / 4, 10);
  });

  it.each([
    '', '1÷0', '0⁻¹', 'tan(90)', 'tan(270)', '70!', '2.5!', '(−1)!', '√(−4)', 'log(0)', 'ln(−1)',
    'sin⁻¹(2)', '2+', '()', ')', '2)', '1.2.3', '2E', 'foo', '10^(400)', 'alert(1)',
  ])('rejects "%s" with a short message', (expr) => {
    expect(() => deg(expr)).toThrow(SciError);
    try {
      deg(expr);
    } catch (e) {
      expect((e as Error).message.length).toBeLessThan(30);
    }
  });

  it('rejects tan 90° in radians too', () => {
    expect(() => rad('tan(π÷2)')).toThrow(SciError);
  });

  it.each([
    [0, '0'],
    [0.5, '0.5'],
    [-4, '-4'],
    [1234567.5, '1234567.5'],
    [1 / 3, '0.3333333333'],
    [2 / 3, '0.6666666667'],
    [1e10, '1×10^10'],
    [9999999999.9, '1×10^10'],
    [6.02e23, '6.02×10^23'],
    [-1.5e-9, '-1.5×10^-9'],
    [0.000001, '0.000001'],
  ])('formats %s as %s', (n, want) => {
    expect(formatResult(n)).toBe(want);
  });
});
