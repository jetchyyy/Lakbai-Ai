import katex from 'katex';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { plainMath, splitMath } from '../../lib/plainMath';
import { formulaNodes, renderFormula, RichText } from './RichText';

const html = (text: string, math?: boolean) => renderToStaticMarkup(createElement(RichText, { text, math }));
const drawn = (text: string) => renderToStaticMarkup(createElement('p', null, formulaNodes(katex, text)));

describe('RichText', () => {
  it('leaves dollar amounts alone without math', () => {
    expect(html('Sales of $5,000 and $6,000')).toBe('Sales of $5,000 and $6,000');
  });

  it('shows readable text while KaTeX is loading', () => {
    expect(html('Area is $x^2$', true)).toContain('Area is x²');
  });

  it('splits inline, display and escaped dollars', () => {
    expect(splitMath('a $x$ b $$y$$ \\$5')).toEqual([
      { kind: 'text', value: 'a ' },
      { kind: 'inline', value: 'x' },
      { kind: 'text', value: ' b ' },
      { kind: 'display', value: 'y' },
      { kind: 'text', value: ' $5' },
    ]);
    expect(splitMath('costs $5 only')).toEqual([{ kind: 'text', value: 'costs $5 only' }]);
    expect(splitMath('$\\$5$')).toEqual([{ kind: 'inline', value: '\\$5' }]);
  });

  it('draws inline and display formulas and keeps line breaks', () => {
    const out = drawn('Given $x = 1$\n$$y = 2$$\nDone \\$5');
    expect(out.match(/class="katex"/g)).toHaveLength(2);
    expect(out).toContain('katex-display');
    expect(out).toContain('overflow-x-auto');
    expect(out).toContain('Done $5');
    expect(drawn('one\ntwo $x$')).toContain('one\ntwo ');
  });

  it('keeps punctuation with the formula before it, once', () => {
    const visible = (s: string) => drawn(s).replace(/<math.*?<\/math>/g, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
    expect(visible('use $d$. Next')).toBe('use d. Next');
    expect(drawn('use $d$. Next')).toContain('</span> Next');
    expect(drawn('bad $\\frac{1}{$. Next')).toBe('<p>bad $\\frac{1}{$. Next</p>');
  });

  it('shows the source of broken LaTeX', () => {
    expect(drawn('bad $\\frac{1}{$ here')).toBe('<p>bad $\\frac{1}{$ here</p>');
    expect(drawn('$$\\nope{1}$$')).not.toContain('class="katex"');
  });

  it('does not trust links', () => {
    expect(renderFormula(katex, '\\href{javascript:alert(1)}{x}', false) ?? '').not.toContain('href="javascript');
  });
});

describe('plainMath', () => {
  it.each([
    ['$\\frac{a}{b}$', '(a)/(b)'],
    ['$\\sqrt{x}$', '√(x)'],
    ['$x^2$', 'x²'],
    ['$x^{n+1}$', 'xⁿ⁺¹'],
    ['$e^{kt}$', 'e^kt'],
    ['$f_c$ and $x_1$', 'f_c and x₁'],
    ['$\\alpha + \\Delta$', 'α + Δ'],
    ['$2 \\times 3$', '2 × 3'],
    ['$27\\text{ m}^2$', '27 m²'],
    ['$30^\\circ$', '30°'],
    ['$\\frac{\\sqrt{2}}{x^{2}}$', '(√(2))/(x²)'],
    ['pay \\$5', 'pay $5'],
  ])('%s', (input, want) => {
    expect(plainMath(input)).toBe(want);
  });
});

describe('civil pilot and bank items', () => {
  type Item = { math?: boolean; question: string; options: string[]; explanation: string };
  const files = import.meta.glob<Item[]>(['../../../scripts/civil-pilot/*.json', '../../../scripts/{civil,electrical,mechanical,pharmacy,civil-service}-bank/*/quizzes.json', '../../../src/data/mockBoards/{civil,ree,rme,mech,phle,cse}/parts/*.json'], { eager: true, import: 'default' });
  const strings = Object.values(files)
    .flat()
    .filter((q) => q.math)
    .flatMap((q) => [q.question, ...q.options, q.explanation]);

  it('render without KaTeX errors and read without backslashes', () => {
    expect(strings.length).toBeGreaterThan(100);
    const broken = strings.flatMap((s) =>
      splitMath(s).filter((p) => p.kind !== 'text' && renderFormula(katex, p.value, p.kind === 'display') === null),
    );
    expect(broken).toEqual([]);
    expect(strings.map(plainMath).filter((s) => s.includes('\\'))).toEqual([]);
  }, 30_000); // every formula of every license: slow on a busy machine
});
