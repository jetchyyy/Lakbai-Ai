import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Delete, GripHorizontal, Minus } from 'lucide-react';
import { formatComplex } from '../../lib/sciCalculator';
import { sciKeyFromKeyboard, sciPress } from '../../lib/sciKeys';
import { getCalcStore, setCalcOpen, setSci, useCalcStore } from './calcStore';
import { useDragPanel } from './useDragPanel';

const WIDTH = 344;
const press = (key: string) => setSci(sciPress(getCalcStore().sci, key));

type Tone = 'num' | 'mem' | 'fn' | 'op' | 'eq';
interface Key {
  k: string;
  label: React.ReactNode;
  aria: string;
  tone: Tone;
}

const key = (k: string, aria: string, tone: Tone = 'fn', label: React.ReactNode = k): Key => ({ k, aria, tone, label });
const digit = (d: string) => key(d, d, 'num');

/** The function keys, with and without "2nd". */
const functionKeys = (second: boolean): Key[] => [
  ...(second
    ? [
        key('sin⁻¹(', 'inverse sine', 'fn', 'sin⁻¹'),
        key('cos⁻¹(', 'inverse cosine', 'fn', 'cos⁻¹'),
        key('tan⁻¹(', 'inverse tangent', 'fn', 'tan⁻¹'),
        key('10^(', '10 to the power of', 'fn', '10ˣ'),
        key('e^(', 'e to the power of', 'fn', 'eˣ'),
        key('⁻¹', 'reciprocal', 'fn', 'x⁻¹'),
        key('∛(', 'cube root', 'fn', '∛'),
      ]
    : [
        key('sin(', 'sine', 'fn', 'sin'),
        key('cos(', 'cosine', 'fn', 'cos'),
        key('tan(', 'tangent', 'fn', 'tan'),
        key('log(', 'log base 10', 'fn', 'log'),
        key('ln(', 'natural log', 'fn', 'ln'),
        key('²', 'square', 'fn', 'x²'),
        key('√(', 'square root', 'fn', '√'),
      ]),
  key('^', 'power', 'fn', 'xʸ'),
  key('!', 'factorial', 'fn', 'n!'),
  key('%', 'percent'),
  key('(', 'open bracket'),
  key(')', 'close bracket'),
  key('π', 'pi'),
  key('e', 'constant e'),
];

const PAD: Key[] = [
  digit('7'), digit('8'), digit('9'), key('back', 'delete last entry', 'mem', <Delete className="w-4 h-4 mx-auto" />), key('AC', 'clear all', 'mem'),
  digit('4'), digit('5'), digit('6'), key('×', 'multiply', 'op'), key('÷', 'divide', 'op'),
  digit('1'), digit('2'), digit('3'), key('+', 'add', 'op'), key('−', 'subtract', 'op'),
  digit('0'), key('.', 'decimal point', 'num'), key('EXP', 'times ten to the power', 'num'), key('Ans', 'last answer', 'num'), key('=', 'equals', 'eq'),
];

/** Shown only for licenses that work with phasors. */
const COMPLEX: Key[] = [
  key('j', 'imaginary unit j'),
  key('∠', 'angle, for magnitude and angle'),
  key('abs(', 'magnitude of a complex number', 'fn', '|z|'),
  key('arg(', 'angle of a complex number', 'fn', 'arg'),
  key('conj(', 'complex conjugate', 'fn', 'z*'),
];

const MEMORY: Key[] = [
  key('MC', 'memory clear', 'mem'),
  key('MR', 'memory recall', 'mem'),
  key('M-', 'memory subtract', 'mem', 'M−'),
  key('M+', 'memory add', 'mem'),
];

const TONE: Record<Tone, string> = {
  num: 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50',
  mem: 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs',
  fn: 'bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-100 text-sm',
  op: 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-lg',
  eq: 'bg-blue-600 text-white text-lg',
};

const BUTTON = 'h-9 rounded-lg font-bold shadow-sm active:scale-95 transition';

/** The open scientific calculator. Loaded only for licenses that use it. */
const SciPanel: React.FC = () => {
  const { active, sci } = useCalcStore();
  const { panel, pos, handle, fitOnScreen } = useDragPanel(true, active, WIDTH);
  const [second, setSecond] = useState(false);
  const line = useRef<HTMLDivElement>(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when it opens
  useLayoutEffect(fitOnScreen, []);
  // long expressions scroll; keep the end, where the typing happens, in view
  useEffect(() => {
    if (line.current) line.current.scrollLeft = line.current.scrollWidth;
  }, [sci.tokens]);

  const tap = (k: string) => {
    press(k);
    setSecond(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const k = sciKeyFromKeyboard(e.key);
    if (!k || e.metaKey || e.ctrlKey || e.altKey) return;
    // keep digits and letters from answering the question behind it
    e.preventDefault();
    e.stopPropagation();
    if (e.key === 'Escape' && !sci.tokens.length) return setCalcOpen(false);
    tap(k);
  };

  const shown = sci.error ?? (sci.result === null ? '' : formatComplex({ re: sci.result, im: sci.im }, sci.cplx === 'polar', sci.deg));
  const button = ({ k, label, aria, tone }: Key) => (
    <button key={aria} type="button" onClick={() => tap(k)} aria-label={aria} className={`${BUTTON} ${TONE[tone]}`}>
      {label}
    </button>
  );

  return (
    <div
      ref={panel}
      data-calculator
      role="dialog"
      aria-label="Scientific calculator"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      style={{ width: `min(${WIDTH}px, calc(100vw - 16px))`, ...(pos ? { left: pos.x, top: pos.y } : {}) }}
      className={`fixed z-40 max-h-[calc(100dvh-16px)] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100/95 dark:bg-slate-900/95 backdrop-blur shadow-2xl outline-none print:hidden ${
        pos ? '' : 'right-2 md:right-6 bottom-[calc(env(safe-area-inset-bottom)+4.75rem)] md:bottom-6'
      }`}
    >
      {/* drag handle */}
      <div {...handle} className="flex items-center justify-between px-2 pt-1.5 pb-1 cursor-grab active:cursor-grabbing touch-none select-none">
        <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <GripHorizontal className="w-4 h-4" /> Calculator
        </span>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setCalcOpen(false)}
          aria-label="Minimise calculator"
          className="p-1 rounded-md text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
        >
          <Minus className="w-4 h-4" />
        </button>
      </div>

      <div className="px-2">
        <div className="relative rounded-xl bg-[#d9e4d0] dark:bg-[#1f2b1c] border border-slate-300 dark:border-slate-700 px-2.5 pt-3.5 pb-1.5 text-right font-mono tabular-nums text-slate-900 dark:text-[#d7f5c8]">
          <span className="absolute left-2 top-1 text-[10px] font-bold opacity-70">
            {sci.deg ? 'DEG' : 'RAD'} {sci.memory !== 0 ? 'M' : ''}
          </span>
          <div ref={line} aria-label="Expression" className="h-5 overflow-x-auto whitespace-nowrap text-sm leading-5 [scrollbar-width:none]">
            {sci.tokens.join('')}
          </div>
          <output aria-live="polite" className={`block truncate h-8 leading-8 ${sci.error || shown.length > 16 ? 'text-base' : 'text-2xl'}`}>
            {shown}
          </output>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-1.5 px-2 pt-2">
        <button
          type="button"
          onClick={() => tap('drg')}
          aria-label={`Angles in ${sci.deg ? 'degrees' : 'radians'}, switch to ${sci.deg ? 'radians' : 'degrees'}`}
          className={`${BUTTON} ${TONE.mem}`}
        >
          {sci.deg ? 'DEG' : 'RAD'}
        </button>
        <button
          type="button"
          onClick={() => setSecond(!second)}
          aria-label="Second functions"
          aria-pressed={second}
          className={`${BUTTON} ${second ? TONE.eq : TONE.mem}`}
        >
          2nd
        </button>
        {MEMORY.map(button)}
      </div>
      {sci.cplx !== 'off' && (
        <div className="grid grid-cols-6 gap-1.5 px-2 pt-1.5">
          <button
            type="button"
            onClick={() => tap('form')}
            aria-label={`Complex results as ${sci.cplx === 'polar' ? 'magnitude and angle' : 'a + jb'}, switch to ${sci.cplx === 'polar' ? 'a + jb' : 'magnitude and angle'}`}
            className={`${BUTTON} ${TONE.mem}`}
          >
            {sci.cplx === 'polar' ? 'r∠θ' : 'a+jb'}
          </button>
          {COMPLEX.map(button)}
        </div>
      )}
      <div className="grid grid-cols-7 gap-1 px-2 pt-1.5">{functionKeys(second).map(button)}</div>
      <div className="grid grid-cols-5 gap-1.5 p-2">{PAD.map(button)}</div>
    </div>
  );
};

export default SciPanel;
