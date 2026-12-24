import { describe, expect, it } from 'vitest';
import { evaluate, evaluateComplex, formatComplex, formatResult, SciError } from './sciCalculator';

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

describe('complex numbers', () => {
  const z = (expr: string, ans = { re: 0, im: 0 }) => evaluateComplex(expr, { deg: true, ans, complex: true });
  it.each<[string, number, number]>([
    ['3+j4', 3, 4],
    ['3+4j', 3, 4],
    ['5∠53.13010235', 3, 4],
    ['10∠−30', 8.66025403784, -5],
    ['100∠0÷(3+j4)', 12, -16],
    ['(2+j3)(4−j1)', 11, 10],
    ['j²', -1, 0],
    ['j2²', -4, 0],
    ['(1+j)^3', -2, 2],
    ['(3+j4)⁻¹', 0.12, -0.16],
    ['√(−4)', 0, 2],
    ['√(3+j4)', 2, 1],
    ['abs(3+j4)', 5, 0],
    ['arg(j3)', 90, 0],
    ['conj(3+j4)×2', 6, -8],
    ['1÷(1÷6+1÷(j8))', 3.84, 2.88],
    ['2+3', 5, 0],
  ])('%s', (expr, re, im) => {
    expect(z(expr).re).toBeCloseTo(re, 8);
    expect(z(expr).im).toBeCloseTo(im, 8);
  });
  it('uses a complex Ans and rejects what has no meaning', () => {
    expect(z('Ans×2', { re: 1, im: -2 })).toEqual({ re: 2, im: -4 });
    for (const bad of ['sin(j2)', '(3+j4)!', 'j3∠30', '(1+j)^0.5', '2÷(j0)']) expect(() => z(bad), bad).toThrow(SciError);
  });
  it('stays off for other licenses', () => {
    for (const expr of ['3+j4', '5∠30', 'abs(−2)']) expect(() => deg(expr), expr).toThrow(SciError);
    expect(() => deg('√(−4)')).toThrow(SciError);
  });
  it('writes results both ways', () => {
    expect(formatComplex({ re: 3, im: 4 }, false, true)).toBe('3+j4');
    expect(formatComplex({ re: 3, im: 4 }, true, true)).toBe('5∠53.1301°');
    expect(formatComplex({ re: 0, im: -2.5 }, false, true)).toBe('-j2.5');
    expect(formatComplex({ re: -5, im: 0 }, true, true)).toBe('5∠180°');
    expect(formatComplex({ re: 1 / 3, im: 0 }, true, true)).toBe('0.3333333333');
  });
});
