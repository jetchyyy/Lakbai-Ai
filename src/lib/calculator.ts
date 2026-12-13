/**
 * A basic 12-digit calculator, the kind PRC allows in the board exam (non-programmable):
 * + − × ÷, %, √, ±, memory (M+ M− MR MC), C / CE / ⌫. Works like a desk calculator:
 * operations run left to right as you go, and "=" again repeats the last operation.
 */
export type CalcOp = '+' | '-' | '*' | '/';
export type CalcKey =
  | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '.'
  | CalcOp | '=' | '%' | 'sqrt' | 'neg' | 'C' | 'CE' | 'back' | 'M+' | 'M-' | 'MR' | 'MC';

export interface CalcState {
  /** What's being typed (null when the display shows `acc`). */
  entry: string | null;
  /** Entry came from %, √ or MR: the next digit starts a new number instead of appending. */
  locked: boolean;
  acc: number | null;
  op: CalcOp | null;
  /** For repeated "=". */
  last: { op: CalcOp; b: number } | null;
  memory: number;
  error: boolean;
}

export const MAX_DIGITS = 12;

export const initialCalc = (): CalcState => ({ entry: null, locked: false, acc: null, op: null, last: null, memory: 0, error: false });

/** A number as display text that fits in 12 digits; null when it can't (overflow). */
export function fit(n: number): string | null {
  if (!Number.isFinite(n) || Math.abs(n) >= 10 ** MAX_DIGITS) return null;
  const clean = Number(n.toPrecision(MAX_DIGITS)); // 0.1 + 0.2 → 0.3
  const intDigits = Math.max(1, Math.floor(Math.abs(clean)).toString().length);
  const out = clean.toFixed(Math.max(0, MAX_DIGITS - intDigits));
  const trimmed = out.includes('.') ? out.replace(/0+$/, '').replace(/\.$/, '') : out;
  return trimmed === '-0' ? '0' : trimmed;
}

const shown = (s: CalcState) => (s.entry !== null ? Number(s.entry) : (s.acc ?? 0));
const digitsIn = (e: string) => e.replace(/[^0-9]/g, '').length;

function calc(a: number, op: CalcOp, b: number): number {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? NaN : a / b;
  }
}

const err = (s: CalcState): CalcState => ({ ...initialCalc(), memory: s.memory, error: true });

/** Puts a computed value in `acc` (or errors when it doesn't fit). */
function result(s: CalcState, v: number, patch: Partial<CalcState> = {}): CalcState {
  const t = fit(v);
  return t === null ? err(s) : { ...s, ...patch, acc: Number(t), entry: null, locked: false };
}

/** Puts a computed value in the entry, as the operand for a pending operation. */
function asEntry(s: CalcState, v: number): CalcState {
  const t = fit(v);
  return t === null ? err(s) : { ...s, entry: t, locked: true };
}

export function press(s: CalcState, key: CalcKey): CalcState {
  if (s.error) return key === 'C' ? { ...initialCalc(), memory: s.memory } : s;

  if (/^[0-9]$/.test(key)) {
    if (s.entry === null || s.locked || s.entry === '0') return { ...s, entry: key, locked: false };
    if (s.entry === '-0') return { ...s, entry: `-${key}` };
    if (digitsIn(s.entry) >= MAX_DIGITS) return s;
    return { ...s, entry: s.entry + key };
  }

  switch (key) {
    case '.':
      if (s.entry === null || s.locked) return { ...s, entry: '0.', locked: false };
      if (s.entry.includes('.') || digitsIn(s.entry) >= MAX_DIGITS) return s;
      return { ...s, entry: `${s.entry}.` };

    case '+': case '-': case '*': case '/': {
      if (s.entry === null) return { ...s, acc: s.acc ?? 0, op: key }; // change your mind about the operation
      const x = Number(s.entry);
      if (s.op && s.acc !== null) return result(s, calc(s.acc, s.op, x), { op: key });
      return { ...s, acc: x, entry: null, locked: false, op: key };
    }

    case '=': {
      if (s.op) {
        const a = s.acc ?? 0;
        const b = s.entry !== null ? Number(s.entry) : a; // "5 + =" gives 10, like a desk calculator
        return result(s, calc(a, s.op, b), { op: null, last: { op: s.op, b } });
      }
      if (s.last) return result(s, calc(shown(s), s.last.op, s.last.b));
      return s.entry !== null ? result(s, Number(s.entry)) : s;
    }

    case '%': {
      const x = shown(s);
      if (s.op === '+' || s.op === '-') return asEntry(s, ((s.acc ?? 0) * x) / 100); // 200 + 10% = 220
      if (s.op) return asEntry(s, x / 100); // 200 × 10% = 20
      return result(s, x / 100);
    }

    case 'sqrt': {
      const x = shown(s);
      if (x < 0) return err(s);
      return s.op ? asEntry(s, Math.sqrt(x)) : result(s, Math.sqrt(x));
    }

    case 'neg':
      if (s.entry !== null) return { ...s, entry: s.entry.startsWith('-') ? s.entry.slice(1) : `-${s.entry}` };
      return s.acc === null ? s : { ...s, acc: -s.acc };

    case 'back': {
      if (s.entry === null || s.locked) return s;
      const e = s.entry.slice(0, -1);
      return { ...s, entry: e === '' || e === '-' ? '0' : e };
    }

    case 'CE':
      return { ...s, entry: '0', locked: false };

    case 'C':
      return { ...initialCalc(), memory: s.memory };

    case 'MR':
      return asEntry(s, s.memory);

    case 'MC':
      return { ...s, memory: 0 };

    case 'M+':
    case 'M-': {
      const done = s.op ? press(s, '=') : s.entry !== null ? result(s, Number(s.entry)) : s;
      if (done.error) return done;
      const m = fit(done.memory + (key === 'M+' ? 1 : -1) * shown(done));
      return m === null ? err(done) : { ...done, memory: Number(m) };
    }
  }
  return s;
}

/** Display text with thousands separators, e.g. "1,234,567.5". */
export function displayOf(s: CalcState): string {
  if (s.error) return 'E';
  const raw = s.entry ?? fit(s.acc ?? 0) ?? '0';
  const neg = raw.startsWith('-');
  const [int, dec] = (neg ? raw.slice(1) : raw).split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${neg ? '-' : ''}${grouped}${dec !== undefined ? `.${dec}` : ''}`;
}

/** Keyboard key → calculator key (desktop). */
export function keyFromKeyboard(k: string): CalcKey | null {
  if (/^[0-9]$/.test(k) || k === '.' || k === '+' || k === '-' || k === '*' || k === '/' || k === '%') return k as CalcKey;
  if (k === ',') return '.';
  if (k === 'x' || k === 'X') return '*';
  if (k === 'Enter' || k === '=') return '=';
  if (k === 'Backspace') return 'back';
  if (k === 'Delete') return 'CE';
  if (k === 'Escape') return 'C';
  return null;
}
