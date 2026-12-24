import { useEffect, useState, type ReactNode } from 'react';
import { plainMath, splitMath } from '../../lib/plainMath';

type Katex = Pick<typeof import('katex').default, 'renderToString'>;

// KaTeX (and its CSS and fonts) is downloaded once, only when a formula is first shown.
let katex: Katex | null = null;
let loading: Promise<Katex> | null = null;
function loadKatex(): Promise<Katex> {
  loading ??= Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(
    ([m]) => (katex = m.default),
    (err) => {
      loading = null; // offline: try again the next time a formula is shown
      throw err;
    },
  );
  return loading;
}

// Unknown and untrusted commands don't raise; KaTeX only paints them in this colour.
const FAILED = '#c0ffee';

/** KaTeX's HTML, or null when the formula is broken (the source is shown instead). */
export function renderFormula(k: Katex, tex: string, display: boolean): string | null {
  try {
    const html = k.renderToString(tex, { displayMode: display, throwOnError: false, trust: false, strict: 'ignore', maxSize: 20, errorColor: FAILED });
    return html.includes('katex-error') || html.includes(FAILED) ? null : html;
  } catch {
    return null;
  }
}

/** Longer inline formulas get their own box, so they can wrap or scroll instead of widening the page. */
const LONG_TEX = 30;

const TRAILING = /^[.,;:?!)]+/;

export function formulaNodes(k: Katex, text: string): ReactNode[] {
  const parts = splitMath(text);
  const broken = new Set<number>();
  return parts.map((p, i) => {
    if (p.kind === 'text') {
      // a display formula is already on its own line: drop the line break written around it
      let value = p.value;
      if (parts[i - 1]?.kind === 'display') value = value.replace(/^[ \t]*\n/, '');
      if (parts[i + 1]?.kind === 'display') value = value.replace(/\n[ \t]*$/, '');
      if (parts[i - 1]?.kind === 'inline' && !broken.has(i - 1)) value = value.replace(TRAILING, '');
      return value;
    }
    const display = p.kind === 'display';
    // draw the punctuation that follows with the formula, so it never starts the next line
    const next = parts[i + 1];
    const tail = !display && next?.kind === 'text' ? TRAILING.exec(next.value)?.[0] : undefined;
    const html = renderFormula(k, tail ? `${p.value}\\text{${tail}}` : p.value, display);
    if (html === null) broken.add(i);
    if (html === null) return display ? `$$${p.value}$$` : `$${p.value}$`;
    const box = display
      ? 'block max-w-full overflow-x-auto overflow-y-hidden py-1'
      : p.value.length > LONG_TEX
        ? 'inline-block max-w-full overflow-x-auto overflow-y-hidden align-bottom'
        : undefined;
    return <span key={i} className={box} dangerouslySetInnerHTML={{ __html: html }} />;
  });
}

function MathText({ text, className = '' }: { text: string; className?: string }) {
  const [k, setK] = useState(katex);
  useEffect(() => {
    if (!k) loadKatex().then((loaded) => setK(() => loaded), () => {});
  }, [k]);
  // stacked fractions need taller lines
  const tall = /\\[dt]?frac/.test(text) ? 'leading-[2.2]' : '';
  return <span className={`whitespace-pre-line ${tall} ${className}`}>{k ? formulaNodes(k, text) : plainMath(text)}</span>;
}

/**
 * Content text that may hold formulas. Without `math` it is exactly the plain string,
 * so "$5,000 and $6,000" stays money.
 */
export function RichText({ text, math, className }: { text: string; math?: boolean; className?: string }) {
  if (math) return <MathText text={text} className={className} />;
  return className ? <span className={className}>{text}</span> : <>{text}</>;
}
