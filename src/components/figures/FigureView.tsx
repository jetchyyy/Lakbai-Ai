import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X } from 'lucide-react';
import { figureAlt, validateFigure } from '../../lib/figures';
import { cn } from '../../lib/utils';
import type { Figure } from '../../types/figure';
import { BloodBankGrid } from './BloodBankGrid';
import { ChartTable } from './ChartTable';
import { draw } from './draw';
import { Sheet } from './primitives';

/** Sign pictures are small drawings: keep their own proportions and cap their size (they look wrong stretched). */
const isSign = (figure: Figure) => figure.type === 'picture' && figure.src.startsWith('/signs/');

function render(figure: Figure, uid: string, big = false): React.ReactElement | null {
  try {
    if (validateFigure(figure).length) return null;
    if (figure.type === 'picture' && isSign(figure)) {
      const cap = big ? 'max-h-80 max-w-[20rem]' : 'max-h-[200px] max-w-[200px]';
      return <img src={figure.src} alt={figureAlt(figure)} className={cn('mx-auto block h-auto w-auto rounded-lg', cap)} />;
    }
    if (figure.type === 'picture') return <img src={figure.src} alt={figureAlt(figure)} width={960} height={720} className="h-auto w-full rounded-lg" />;
    if (figure.type === 'chart' && figure.kind === 'table') return <ChartTable figure={figure} />;
    if (figure.type === 'bloodBankGrid') return <BloodBankGrid figure={figure} ariaLabel={figureAlt(figure)} />;
    const sheet = new Sheet(uid);
    draw(sheet, figure);
    return sheet.svg(figureAlt(figure));
  } catch {
    return null; // Bad data must never take the page down.
  }
}

const INK = 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100';

const Enlarged: React.FC<{ figure: Figure; onClose: () => void }> = ({ figure, onClose }) => {
  const uid = useId();
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      // The dialog owns the keyboard, so quiz shortcuts behind it stay quiet.
      e.stopPropagation();
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        e.preventDefault();
        close.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      before?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-6" onClick={(e) => e.stopPropagation()}>
      <div className="absolute inset-0 bg-slate-950/70" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label="Figure" className={cn('relative flex max-h-full w-full max-w-3xl flex-col rounded-2xl p-3', INK)}>
        <button ref={close} type="button" onClick={onClose} aria-label="Close" className="mb-1 self-end rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
          <X className="h-5 w-5" />
        </button>
        {/* On a phone the drawing is wider than the screen, so it can be panned. */}
        <div className="overflow-auto">
          <div className={figure.type === 'picture' || (figure.type === 'chart' && figure.kind === 'table') || figure.type === 'bloodBankGrid' ? undefined : 'min-w-[30rem]'}>{render(figure, uid, true)}</div>
        </div>
        {figure.caption && <p className="pt-2 text-center text-sm text-slate-600 dark:text-slate-300">{figure.caption}</p>}
      </div>
    </div>,
    document.body,
  );
};

/** Draws an engineering figure from its data; renders nothing when the data is wrong. */
export const FigureView: React.FC<{ figure: Figure; className?: string }> = ({ figure, className }) => {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const drawing = useMemo(() => render(figure, uid), [figure, uid]);
  const close = useMemo(() => () => setOpen(false), []);
  if (!drawing) return null;
  return (
    <figure className={cn('mx-auto w-full max-w-md', className)}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        className={cn('relative block w-full cursor-zoom-in rounded-xl border border-slate-200 p-1 pt-5 dark:border-slate-700', INK)}
      >
        {drawing}
        <Maximize2 aria-hidden="true" className="absolute right-1.5 top-1.5 h-3.5 w-3.5 text-slate-400" />
        <span className="sr-only">Enlarge figure</span>
      </button>
      {figure.caption && <figcaption className="pt-1.5 text-center text-xs text-slate-500 dark:text-slate-400">{figure.caption}</figcaption>}
      {open && <Enlarged figure={figure} onClose={close} />}
    </figure>
  );
};

export default FigureView;
