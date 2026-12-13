import React, { useEffect, useRef, useState } from 'react';
import { Calculator, Delete, GripHorizontal, Minus } from 'lucide-react';
import { displayOf, keyFromKeyboard, type CalcKey } from '../../lib/calculator';
import { pressCalc, setCalcOpen, useCalcStore } from './calcStore';

const POS_KEY = 'ceepa-calc-pos';
const PANEL_W = 232;

type Pos = { x: number; y: number } | null;

const readPos = (): Pos => {
  try {
    const p = JSON.parse(localStorage.getItem(POS_KEY) ?? 'null') as Pos;
    return p && Number.isFinite(p.x) && Number.isFinite(p.y) ? p : null;
  } catch {
    return null;
  }
};

/** Keeps the panel fully on screen. */
const clamp = (p: { x: number; y: number }, el: HTMLElement | null) => {
  const w = el?.offsetWidth ?? PANEL_W;
  const h = el?.offsetHeight ?? 380;
  return {
    x: Math.min(Math.max(8, p.x), Math.max(8, window.innerWidth - w - 8)),
    y: Math.min(Math.max(8, p.y), Math.max(8, window.innerHeight - h - 8)),
  };
};

const KEYS: { k: CalcKey; label: React.ReactNode; tone?: 'mem' | 'fn' | 'op' | 'eq' }[][] = [
  [{ k: 'MC', label: 'MC', tone: 'mem' }, { k: 'MR', label: 'MR', tone: 'mem' }, { k: 'M-', label: 'M−', tone: 'mem' }, { k: 'M+', label: 'M+', tone: 'mem' }],
  [{ k: 'C', label: 'C', tone: 'fn' }, { k: 'CE', label: 'CE', tone: 'fn' }, { k: '%', label: '%', tone: 'fn' }, { k: 'sqrt', label: '√', tone: 'fn' }],
  [{ k: '7', label: '7' }, { k: '8', label: '8' }, { k: '9', label: '9' }, { k: '/', label: '÷', tone: 'op' }],
  [{ k: '4', label: '4' }, { k: '5', label: '5' }, { k: '6', label: '6' }, { k: '*', label: '×', tone: 'op' }],
  [{ k: '1', label: '1' }, { k: '2', label: '2' }, { k: '3', label: '3' }, { k: '-', label: '−', tone: 'op' }],
  [{ k: 'neg', label: '±' }, { k: '0', label: '0' }, { k: '.', label: '.' }, { k: '+', label: '+', tone: 'op' }],
];

const TONE = {
  num: 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50',
  mem: 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs',
  fn: 'bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-100',
  op: 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-lg',
  eq: 'bg-blue-600 text-white',
};

/**
 * Basic calculator (the non-programmable kind PRC allows) that floats over problem-solving
 * questions, so nobody has to switch apps. Closed by default to a small button; open, it can
 * be dragged anywhere and minimised. Typing works on desktop while it has focus.
 */
export const FloatingCalculator: React.FC = () => {
  const { active, open, calc } = useCalcStore();
  const panel = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<Pos>(readPos);
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const lastPos = useRef<Pos>(pos);

  // focus the panel when it opens, so the keyboard works right away (desktop)
  useEffect(() => {
    if (open && active) panel.current?.focus({ preventScroll: true });
  }, [open, active]);

  // keep it on screen when the window changes size
  useEffect(() => {
    if (!pos) return;
    const onResize = () => setPos((p) => (p ? clamp(p, panel.current) : p));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [pos]);

  if (!active) return null;

  if (!open) {
    return (
      <button
        type="button"
        data-calculator
        onClick={() => setCalcOpen(true)}
        aria-label="Open calculator"
        title="Calculator"
        className="fixed z-40 right-3 md:right-6 bottom-[calc(env(safe-area-inset-bottom)+4.75rem)] md:bottom-6 w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-900/30 grid place-items-center hover:bg-blue-700 active:scale-95 transition print:hidden"
      >
        <Calculator className="w-6 h-6" />
      </button>
    );
  }

  const onPointerDown = (e: React.PointerEvent) => {
    const r = panel.current?.getBoundingClientRect();
    if (!r) return;
    drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const next = clamp({ x: e.clientX - drag.current.dx, y: e.clientY - drag.current.dy }, panel.current);
    lastPos.current = next;
    setPos(next);
  };
  const onPointerUp = () => {
    if (!drag.current) return;
    drag.current = null;
    try {
      if (lastPos.current) localStorage.setItem(POS_KEY, JSON.stringify(lastPos.current));
    } catch {
      /* storage blocked: it just won't remember the spot */
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const k = keyFromKeyboard(e.key);
    if (!k || e.metaKey || e.ctrlKey || e.altKey) return;
    // keep digits from answering the question behind it
    e.preventDefault();
    e.stopPropagation();
    if (k === 'C' && e.key === 'Escape' && calc.entry === null && calc.acc === null) return setCalcOpen(false);
    pressCalc(k);
  };

  const display = displayOf(calc);

  return (
    <div
      ref={panel}
      data-calculator
      role="dialog"
      aria-label="Calculator"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      style={pos ? { left: pos.x, top: pos.y, width: PANEL_W } : { width: PANEL_W }}
      className={`fixed z-40 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100/95 dark:bg-slate-900/95 backdrop-blur shadow-2xl outline-none print:hidden ${
        pos ? '' : 'right-3 md:right-6 bottom-[calc(env(safe-area-inset-bottom)+4.75rem)] md:bottom-6'
      }`}
    >
      {/* drag handle */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="flex items-center justify-between px-2 pt-1.5 pb-1 cursor-grab active:cursor-grabbing touch-none select-none"
      >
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
            {calc.memory !== 0 ? 'M' : ''} {calc.op ? { '+': '+', '-': '−', '*': '×', '/': '÷' }[calc.op] : ''}
          </span>
          <button
            type="button"
            onClick={() => pressCalc('back')}
            aria-label="Delete last digit"
            className="absolute right-1.5 top-1 p-0.5 rounded opacity-60 hover:opacity-100"
          >
            <Delete className="w-3.5 h-3.5" />
          </button>
          <output aria-live="polite" className={`block truncate leading-tight ${display.length > 13 ? 'text-lg' : 'text-2xl'}`}>
            {display}
          </output>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 p-2">
        {KEYS.flat().map(({ k, label, tone }) => (
          <button
            key={k}
            type="button"
            onClick={() => pressCalc(k)}
            className={`h-9 rounded-lg font-bold shadow-sm active:scale-95 transition ${TONE[tone ?? 'num']}`}
          >
            {label}
          </button>
        ))}
        <button type="button" onClick={() => pressCalc('=')} className={`col-span-4 h-9 rounded-lg font-bold text-lg shadow-sm active:scale-95 transition ${TONE.eq}`}>
          =
        </button>
      </div>
    </div>
  );
};

export default FloatingCalculator;
