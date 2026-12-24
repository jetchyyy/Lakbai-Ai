/**
 * The scientific calculator's own tokenizer and parser (never eval).
 * Order, loosest first: + − | × ÷ | implied multiplication (2π, 3(4+1)) | unary minus |
 * ^ (right to left, so -2^2 = -4) | ² ⁻¹ ! % | numbers, constants, functions, brackets.
 */
export class SciError extends Error {}

type Token = number | string;

const WORDS = ['sin⁻¹', 'cos⁻¹', 'tan⁻¹', 'sin', 'cos', 'tan', 'log', 'ln', 'Ans', '⁻¹', '√', '∛', 'π', 'e', '²', '!', '%', '^', '(', ')', '+', '−', '×', '÷'];
const ALIASES: Record<string, string> = { '-': '−', '*': '×', '/': '÷' };
const FUNCTIONS = ['sin⁻¹', 'cos⁻¹', 'tan⁻¹', 'sin', 'cos', 'tan', 'log', 'ln', '√', '∛'];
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

export function evaluate(expr: string, opts: { deg: boolean; ans: number }): number {
  const tokens = tokenize(expr);
  let i = 0;
  const next = () => tokens[i];
  const take = (t: string) => next() === t && (i++, true);
  const startsValue = (t: Token | undefined) =>
    typeof t === 'number' || t === '(' || t === 'π' || t === 'e' || t === 'Ans' || (typeof t === 'string' && FUNCTIONS.includes(t));

  const sum = (): number => {
    let v = product();
    for (;;) {
      if (take('+')) v = add(v, product());
      else if (take('−')) v = add(v, -product());
      else return v;
    }
  };

  const product = (): number => {
    let v = implied();
    for (;;) {
      if (take('×')) v = finite(v * implied());
      else if (take('÷')) v = divide(v, implied());
      else return v;
    }
  };

  const implied = (): number => {
    let v = signed();
    while (startsValue(next())) v = finite(v * power());
    return v;
  };

  const signed = (): number => {
    if (take('−')) return -signed();
    if (take('+')) return signed();
    return power();
  };

  const power = (): number => {
    const base = postfix();
    return take('^') ? finite(base ** signed()) : base;
  };

  const postfix = (): number => {
    let v = value();
    for (;;) {
      if (take('²')) v = finite(v * v);
      else if (take('⁻¹')) v = divide(1, v);
      else if (take('!')) v = factorial(v);
      else if (take('%')) v /= 100;
      else return v;
    }
  };

  /** What follows "(": the closing bracket may be left out at the end. */
  const group = (): number => {
    const v = sum();
    if (!take(')') && i < tokens.length) throw new SciError('Syntax error');
    return v;
  };

  const value = (): number => {
    const t = tokens[i++];
    if (typeof t === 'number') return finite(t);
    if (t === '(') return group();
    if (t === 'π') return Math.PI;
    if (t === 'e') return Math.E;
    if (t === 'Ans') return opts.ans;
    if (t !== undefined && FUNCTIONS.includes(t)) {
      if (take('(')) return apply(t, group(), opts.deg);
      if (t === '√' || t === '∛') return apply(t, power(), opts.deg);
    }
    throw new SciError('Syntax error');
  };

  const result = sum();
  if (i < tokens.length) throw new SciError('Syntax error');
  return Number(result.toPrecision(12)) || 0; // 0.1 + 0.2 → 0.3, and never "-0"
}

const trimZeros = (s: string) => (s.includes('.') ? s.replace(/\.?0+$/, '') : s);

/** 10 significant digits; ×10^n for very large or very small values. */
export function formatResult(n: number): string {
  if (n === 0) return '0';
  const plain = n.toPrecision(10);
  if (Math.abs(n) >= 1e-6 && !plain.includes('e')) return trimZeros(plain);
  const [mantissa, exponent] = n.toExponential(9).split('e');
  return `${trimZeros(mantissa)}×10^${Number(exponent)}`;
}
