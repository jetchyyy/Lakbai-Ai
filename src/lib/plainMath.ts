/**
 * Formulas in items with `math: true`: `$...$` inline, `$$...$$` display, `\$` a literal dollar.
 * splitMath() finds them; plainMath() writes them as readable text for places that can't
 * draw a formula (titles, aria labels, share text, hint clues).
 */

export interface MathPart {
  kind: 'text' | 'inline' | 'display';
  /** Text as shown, or the TeX between the delimiters. */
  value: string;
}

/** Index of the closing delimiter, skipping escaped characters; -1 if there is none. */
function closing(text: string, from: number, delim: '$' | '$$'): number {
  for (let i = from; i < text.length; i++) {
    if (text[i] === '\\') i++;
    else if (text.startsWith(delim, i)) return i;
  }
  return -1;
}

export function splitMath(text: string): MathPart[] {
  const parts: MathPart[] = [];
  let plain = '';
  for (let i = 0; i < text.length; ) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      plain += '$';
      i += 2;
      continue;
    }
    if (text[i] === '$') {
      const delim = text[i + 1] === '$' ? '$$' : '$';
      const end = closing(text, i + delim.length, delim);
      if (end > i + delim.length) {
        if (plain) parts.push({ kind: 'text', value: plain });
        plain = '';
        parts.push({ kind: delim === '$$' ? 'display' : 'inline', value: text.slice(i + delim.length, end) });
        i = end + delim.length;
        continue;
      }
      // no partner: an ordinary dollar sign
      plain += delim;
      i += delim.length;
      continue;
    }
    plain += text[i++];
  }
  if (plain) parts.push({ kind: 'text', value: plain });
  return parts;
}

const SYMBOLS: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η',
  theta: 'θ', vartheta: 'θ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π',
  rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
  Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
  times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠',
  approx: '≈', equiv: '≡', sim: '~', propto: '∝', ll: '≪', gg: '≫', infty: '∞', partial: '∂', nabla: '∇',
  int: '∫', iint: '∬', oint: '∮', sum: 'Σ', prod: 'Π', to: '→', rightarrow: '→', leftarrow: '←',
  Rightarrow: '⇒', implies: '⇒', Leftrightarrow: '⇔', iff: '⇔', angle: '∠', perp: '⊥', parallel: '∥',
  circ: '°', degree: '°', prime: '′', ldots: '…', cdots: '…', dots: '…', therefore: '∴', in: '∈',
  quad: ' ', qquad: ' ', left: '', right: '', big: '', Big: '', bigl: '', bigr: '', Bigl: '', Bigr: '',
  displaystyle: '', textstyle: '', limits: '',
};
const SUPERSCRIPT: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '−': '⁻', '(': '⁽', ')': '⁾', n: 'ⁿ', i: 'ⁱ',
};
const SUBSCRIPT: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '−': '₋', '(': '₍', ')': '₎',
};
const ACCENTS: Record<string, string> = { bar: '̄', overline: '̄', hat: '̂', vec: '⃗', dot: '̇', tilde: '̃' };

function script(body: string, map: Record<string, string>, mark: '^' | '_'): string {
  const chars = [...body];
  if (body === '°' || body === '′') return body;
  if (chars.length && chars.every((c) => map[c])) return chars.map((c) => map[c]).join('');
  return chars.length > 1 && !/^[A-Za-z0-9,]+$/.test(body) ? `${mark}(${body})` : `${mark}${body}`;
}

/** One TeX formula as readable text. */
function texToText(tex: string): string {
  let i = 0;

  /** The next argument: a {group}, a command or one character. */
  const arg = (): string => {
    while (tex[i] === ' ') i++;
    if (tex[i] === '{') {
      i++;
      const inner = run('}');
      i++;
      return inner;
    }
    return tex[i] === '\\' ? command() : (tex[i++] ?? '');
  };

  const command = (): string => {
    i++; // the backslash
    const name = /^[A-Za-z]+/.exec(tex.slice(i))?.[0];
    if (!name) {
      const c = tex[i++] ?? '';
      if (c === '\\') return '\n';
      if (c === '!') return '';
      return ',;: '.includes(c) ? ' ' : c; // \% \$ \{ \} and friends
    }
    i += name.length;
    if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
      const top = arg();
      return `(${top})/(${arg()})`;
    }
    if (name === 'sqrt') {
      let root = '';
      if (tex[i] === '[') {
        i++;
        root = script(run(']'), SUPERSCRIPT, '^');
        i++;
      }
      return `${root}√(${arg()})`;
    }
    if (ACCENTS[name]) return arg() + ACCENTS[name];
    if (name === 'begin' || name === 'end') {
      arg();
      return ' ';
    }
    if ((name === 'left' || name === 'right') && tex[i] === '.') i++;
    // \text, \mathrm, \boxed ... : the braces are read as an ordinary group
    if (/^(text|textbf|textit|mathrm|mathbf|mathit|mathsf|boxed|operatorname|underline)$/.test(name)) return arg();
    return SYMBOLS[name] ?? name; // \sin, \ln, \max ... keep their names
  };

  function run(until?: string): string {
    let out = '';
    while (i < tex.length && tex[i] !== until) {
      const c = tex[i];
      if (c === '\\') out += command();
      else if (c === '{') out += arg();
      else if (c === '^' || c === '_') {
        i++;
        out += c === '^' ? script(arg(), SUPERSCRIPT, '^') : script(arg(), SUBSCRIPT, '_');
      } else {
        out += c === '&' || c === '~' ? ' ' : c;
        i++;
      }
    }
    return out;
  }

  return run().replace(/[ \t]+/g, ' ').trim();
}

/** `text` with every formula written out. Only call it on items with `math: true`. */
export function plainMath(text: string): string {
  return splitMath(text)
    .map((p) => (p.kind === 'text' ? p.value : texToText(p.value)))
    .join('');
}
