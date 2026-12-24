/**
 * The scientific calculator's own tokenizer and parser (never eval).
 * Order, loosest first: + − | × ÷ | implied multiplication (2π, 3(4+1)) | unary minus |
 * ^ (right to left, so -2^2 = -4) | ² ⁻¹ ! % | numbers, constants, functions, brackets.
 */
export class SciError extends Error {}

type Token = number | string;

const WORDS = ['sin⁻¹', 'cos⁻¹', 'tan⁻¹', 'sin', 'cos', 'tan', 'log', 'ln', 'Ans', '⁻¹', '√', '∛', 'abs', 'arg', 'conj', 'π', 'e', 'j', '∠', '²', '!', '%', '^', '(', ')', '+', '−', '×', '÷'];
const ALIASES: Record<string, string> = { '-': '−', '*': '×', '/': '÷' };
const FUNCTIONS = ['sin⁻¹', 'cos⁻¹', 'tan⁻¹', 'sin', 'cos', 'tan', 'log', 'ln', '√', '∛'];
const COMPLEX_FUNCTIONS = ['abs', 'arg', 'conj'];
const NUMBER = /^(?:\d+\.?\d*|\.\d+)(?:E[+\-−]?\d+)?/;

function tokenize(expr: string): Token[] {
  const out: Token[] = [];
  for (let i = 0; i < expr.length; ) {
    const rest = expr.slice(i);
    const num = NUMBER.exec(rest)?.[0];
    if (num) {
      if (typeof out.at(-1) === 'number') throw new SciError('Syntax error'); // "1.2.3"
      out.push(Number(num.replace('−', '-')));
      i += num.length;
      continue;
    }
    if (rest[0] === ' ') {
      i++;
      continue;
    }
    const word = ALIASES[rest[0]] ?? WORDS.find((w) => rest.startsWith(w));
    if (!word) throw new SciError('Syntax error');
    out.push(word);
    i += ALIASES[rest[0]] ? 1 : word.length;
  }
  return out;
}

const finite = (n: number) => {
  if (Number.isNaN(n)) throw new SciError('Math error');
  if (!Number.isFinite(n)) throw new SciError('Number too large');
  return n;
};

/** Adds, treating a leftover like 0.3 − 0.2 − 0.1 = -2.7e-17 as zero. */
const add = (a: number, b: number) => {
  const r = a + b;
  return Math.abs(r) < 1e-12 * Math.max(Math.abs(a), Math.abs(b)) ? 0 : finite(r);
};

const divide = (a: number, b: number) => {
  if (b === 0) throw new SciError('Cannot divide by 0');
  return finite(a / b);
};

function factorial(n: number): number {
  const x = Number(n.toPrecision(12));
  if (!Number.isInteger(x) || x < 0 || x > 69) throw new SciError('n! needs 0 to 69');
  let r = 1;
  for (let i = 2; i <= x; i++) r *= i;
  return r;
}

function apply(fn: string, x: number, deg: boolean): number {
  const angle = deg ? (x * Math.PI) / 180 : x;
  // sin(180°) and friends come out as 1e-16 instead of 0
  const snap = (v: number) => (Math.abs(v) < 1e-14 && Math.abs(angle) > 1 ? 0 : v);
  const inverse = (v: number) => finite(deg ? (v * 180) / Math.PI : v);
  switch (fn) {
    case 'sin': return snap(Math.sin(angle));
    case 'cos': return snap(Math.cos(angle));
    case 'tan': {
      if (snap(Math.cos(angle)) === 0) throw new SciError('tan is undefined here');
      return snap(Math.tan(angle));
    }
    case 'sin⁻¹': return inverse(Math.asin(x));
    case 'cos⁻¹': return inverse(Math.acos(x));
    case 'tan⁻¹': return inverse(Math.atan(x));
    case 'log': return finite(Math.log10(x));
    case 'ln': return finite(Math.log(x));
    case '√': return finite(Math.sqrt(x));
    default: return Math.cbrt(x);
  }
}

/** A complex number. The parser works on these; when both parts of an operation are real it uses plain arithmetic. */
export interface Complex { re: number; im: number }
const real = (re: number): Complex => ({ re, im: 0 });
const isReal = (z: Complex) => z.im === 0;
const mag = (z: Complex) => Math.hypot(z.re, z.im);
const cAdd = (a: Complex, b: Complex): Complex => ({ re: add(a.re, b.re), im: add(a.im, b.im) });
const neg = (z: Complex): Complex => ({ re: -z.re, im: z.im === 0 ? 0 : -z.im });
const cMul = (a: Complex, b: Complex): Complex =>
  isReal(a) && isReal(b) ? real(finite(a.re * b.re)) : { re: add(finite(a.re * b.re), -finite(a.im * b.im)), im: add(finite(a.re * b.im), finite(a.im * b.re)) };
const cDiv = (a: Complex, b: Complex): Complex => {
  if (isReal(a) && isReal(b)) return real(divide(a.re, b.re));
  const d = b.re * b.re + b.im * b.im;
  if (d === 0) throw new SciError('Cannot divide by 0');
  const n = cMul(a, neg({ re: -b.re, im: b.im }));
  return { re: finite(n.re / d), im: finite(n.im / d) };
};
const onlyReal = (z: Complex): number => {
  if (!isReal(z)) throw new SciError('Needs a real number');
  return z.re;
};
const cPow = (a: Complex, b: Complex): Complex => {
  if (isReal(a) && isReal(b)) return real(finite(a.re ** b.re));
  const n = onlyReal(b);
  if (!Number.isInteger(n) || Math.abs(n) > 99) throw new SciError('Power must be a whole number');
  let r = real(1);
  for (let i = 0; i < Math.abs(n); i++) r = cMul(r, a);
  return n < 0 ? cDiv(real(1), r) : r;
};

/** Evaluates an expression. `j`, `∠` (magnitude∠angle) and |z|, arg and conj only work with `complex` on. */
export function evaluateComplex(expr: string, opts: { deg: boolean; ans: Complex; complex: boolean }): Complex {
  const tokens = tokenize(expr);
  if (!opts.complex && tokens.some((t) => t === 'j' || t === '∠' || (typeof t === 'string' && COMPLEX_FUNCTIONS.includes(t)))) throw new SciError('Syntax error');
  let i = 0;
  const next = () => tokens[i];
  const take = (t: string) => next() === t && (i++, true);
  const startsValue = (t: Token | undefined) =>
    typeof t === 'number' || t === '(' || t === 'π' || t === 'e' || t === 'j' || t === 'Ans' || (typeof t === 'string' && (FUNCTIONS.includes(t) || COMPLEX_FUNCTIONS.includes(t)));

  const sum = (): Complex => {
    let v = product();
    for (;;) {
      if (take('+')) v = cAdd(v, product());
      else if (take('−')) v = cAdd(v, neg(product()));
      else return v;
    }
  };

  const product = (): Complex => {
    let v = implied();
    for (;;) {
      if (take('×')) v = cMul(v, implied());
      else if (take('÷')) v = cDiv(v, implied());
      else return v;
    }
  };

  const implied = (): Complex => {
    let v = signed();
    while (startsValue(next())) v = cMul(v, power());
    return v;
  };

  const signed = (): Complex => {
    if (take('−')) return neg(signed());
    if (take('+')) return signed();
    return power();
  };

  const power = (): Complex => {
    const base = postfix();
    return take('^') ? cPow(base, signed()) : base;
  };

  const postfix = (): Complex => {
    let v = value();
    for (;;) {
      if (take('²')) v = cMul(v, v);
      else if (take('⁻¹')) v = cDiv(real(1), v);
      else if (take('!')) v = real(factorial(onlyReal(v)));
      else if (take('%')) v = { re: v.re / 100, im: v.im / 100 };
      else if (take('∠')) {
        const size = onlyReal(v);
        const negative = take('−');
        const angle = onlyReal(postfix()) * (negative ? -1 : 1);
        v = { re: size * apply('cos', angle, opts.deg), im: size * apply('sin', angle, opts.deg) };
      } else return v;
    }
  };

  /** What follows "(": the closing bracket may be left out at the end. */
  const group = (): Complex => {
    const v = sum();
    if (!take(')') && i < tokens.length) throw new SciError('Syntax error');
    return v;
  };

  const call = (fn: string, z: Complex): Complex => {
    if (fn === 'abs') return real(mag(z));
    if (fn === 'arg') return real((Math.atan2(z.im, z.re) * (opts.deg ? 180 : Math.PI)) / Math.PI);
    if (fn === 'conj') return { re: z.re, im: z.im === 0 ? 0 : -z.im };
    if (fn === '√' && opts.complex && (z.im !== 0 || z.re < 0)) {
      const m = mag(z);
      const im = Math.sqrt((m - z.re) / 2);
      return { re: Math.sqrt((m + z.re) / 2), im: z.im < 0 ? -im : im };
    }
    return real(apply(fn, onlyReal(z), opts.deg));
  };

  const value = (): Complex => {
    const t = tokens[i++];
    if (typeof t === 'number') return real(finite(t));
    if (t === '(') return group();
    if (t === 'π') return real(Math.PI);
    if (t === 'e') return real(Math.E);
    // "j4" and "4j" both mean 4j: the number after j joins it before any power is taken
    if (t === 'j') return typeof next() === 'number' ? { re: 0, im: finite(tokens[i++] as number) } : { re: 0, im: 1 };
    if (t === 'Ans') return opts.ans;
    if (t !== undefined && (FUNCTIONS.includes(t) || COMPLEX_FUNCTIONS.includes(t))) {
      if (take('(')) return call(t, group());
      if (t === '√' || t === '∛') return call(t, power());
    }
    throw new SciError('Syntax error');
  };

  const result = sum();
  if (i < tokens.length) throw new SciError('Syntax error');
  // 0.1 + 0.2 → 0.3, never "-0", and no 1e-16 left over in one part of a phasor
  const size = mag(result);
  const tidy = (v: number) => (!isReal(result) && Math.abs(v) < 1e-12 * size ? 0 : Number(v.toPrecision(12)) || 0);
  return { re: tidy(result.re), im: tidy(result.im) };
}

export const evaluate = (expr: string, opts: { deg: boolean; ans: number }): number => evaluateComplex(expr, { deg: opts.deg, ans: real(opts.ans), complex: false }).re;

const trimZeros = (s: string) => (s.includes('.') ? s.replace(/\.?0+$/, '') : s);

/** 10 significant digits; ×10^n for very large or very small values. */
export function formatResult(n: number): string {
  if (n === 0) return '0';
  const plain = n.toPrecision(10);
  if (Math.abs(n) >= 1e-6 && !plain.includes('e')) return trimZeros(plain);
  const [mantissa, exponent] = n.toExponential(9).split('e');
  return `${trimZeros(mantissa)}×10^${Number(exponent)}`;
}

const short = (n: number) => trimZeros(Math.abs(n) >= 1e-4 && Math.abs(n) < 1e7 ? n.toPrecision(6) : n.toPrecision(5)).replace(/e([+-]\d+)$/, (_, e) => `×10^${Number(e)}`);

/** A complex result as "3+j4" or "5∠53.1301°"; plain numbers look the same as always. */
export function formatComplex(z: Complex, polar: boolean, deg: boolean): string {
  if (polar && (z.im !== 0 || z.re < 0)) {
    const angle = Math.atan2(z.im, z.re);
    return `${short(mag(z))}∠${short(deg ? (angle * 180) / Math.PI : angle)}${deg ? '°' : ''}`;
  }
  if (z.im === 0) return formatResult(z.re);
  const im = `j${short(Math.abs(z.im))}`;
  return z.re === 0 ? `${z.im < 0 ? '-' : ''}${im}` : `${short(z.re)}${z.im < 0 ? '-' : '+'}${im}`;
}
