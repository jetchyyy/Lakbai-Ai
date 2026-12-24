import { evaluateComplex, SciError } from './sciCalculator';

/** What the scientific panel shows. Plain data, so the calculator store can hold it without loading the parser. */
export interface SciState {
  /** The expression, one entry per key press, so backspace removes "sin(" in one go. */
  tokens: string[];
  /** Set after "=" (or M+ / M−) until the next key. */
  result: number | null;
  /** Imaginary part of `result` and of `ans`; 0 outside complex mode. */
  im: number;
  error: string | null;
  ans: number;
  /** Complex numbers (electrical licenses only): off, or how results are shown. */
  cplx: 'off' | 'rect' | 'polar';
  memory: number;
  deg: boolean;
}

export const initialSci = (): SciState => ({ tokens: [], result: null, im: 0, error: null, ans: 0, cplx: 'off', memory: 0, deg: true });

/** Keys that act on the previous answer when pressed right after "=". */
const CONTINUES = ['+', '−', '×', '÷', '^', '²', '⁻¹', '!', '%', '∠'];

/** A key is either a command (= AC back drg form MC MR M+ M- EXP) or the text it types. */
export function sciPress(s: SciState, key: string): SciState {
  switch (key) {
    case 'AC':
      return { ...s, tokens: [], result: null, error: null };
    case 'back':
      return { ...s, tokens: s.result === null ? s.tokens.slice(0, -1) : [], result: null, error: null };
    case 'drg':
      return { ...s, deg: !s.deg, result: null, error: null };
    case 'form': // only how a complex result is written
      return { ...s, cplx: s.cplx === 'polar' ? 'rect' : 'polar' };
    case 'MC':
      return { ...s, memory: 0 };
    case '=':
    case 'M+':
    case 'M-': {
      let value = s.result ?? s.ans;
      let im = s.im;
      if (s.result === null && s.tokens.length) {
        try {
          ({ re: value, im } = evaluateComplex(s.tokens.join(''), { deg: s.deg, ans: { re: s.ans, im: s.im }, complex: s.cplx !== 'off' }));
        } catch (e) {
          return { ...s, error: e instanceof SciError ? e.message : 'Math error' };
        }
      } else if (key === '=') return s;
      if (key !== '=' && im !== 0) return { ...s, error: 'Memory keeps real numbers' };
      const sign = key === 'M+' ? 1 : key === 'M-' ? -1 : 0;
      return { ...s, result: value, im, ans: value, error: null, memory: Number((s.memory + sign * value).toPrecision(12)) };
    }
  }

  const tokens = s.result === null ? [...s.tokens] : CONTINUES.includes(key) ? ['Ans'] : [];
  const afterDigit = /[\d.]$/.test(tokens.at(-1) ?? '');
  if (key === 'MR') tokens.push(`(${String(s.memory).replace(/-/g, '−').replace('e', 'E').replace('+', '')})`);
  else if (key === 'EXP') tokens.push(afterDigit ? 'E' : '1E');
  else if (key === '10^(' && afterDigit) tokens.push('×', key);
  else tokens.push(key);
  return { ...s, tokens, result: null, error: null };
}

const KEYBOARD: Record<string, string> = {
  '*': '×', x: '×', '/': '÷', '-': '−', ',': '.', p: 'π', Enter: '=', Backspace: 'back', Delete: 'AC', Escape: 'AC',
};

/** Keyboard key → scientific key (desktop). */
export function sciKeyFromKeyboard(k: string): string | null {
  if (/^[0-9.+^()%!ej=]$/.test(k)) return k;
  return KEYBOARD[k] ?? null;
}
