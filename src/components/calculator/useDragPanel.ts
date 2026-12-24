import React, { useEffect, useRef, useState } from 'react';

const POS_KEY = 'ceepa-calc-pos';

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
const clamp = (p: { x: number; y: number }, el: HTMLElement | null, width: number) => {
  const w = el?.offsetWidth ?? width;
  const h = el?.offsetHeight ?? 380;
  return {
    x: Math.min(Math.max(8, p.x), Math.max(8, window.innerWidth - w - 8)),
    y: Math.min(Math.max(8, p.y), Math.max(8, window.innerHeight - h - 8)),
  };
};

const typingElsewhere = () => document.activeElement?.matches('input, textarea, select, [contenteditable="true"]') ?? false;

/** A floating calculator panel: focus on open, drag by its handle, remember the spot. */
export function useDragPanel(open: boolean, active: number, width: number) {
  const panel = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<Pos>(readPos);
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const lastPos = useRef<Pos>(pos);

  // focus the panel when it opens, so the keyboard works right away (desktop), but never pull it out of a text field
  useEffect(() => {
    if (open && active && !typingElsewhere()) panel.current?.focus({ preventScroll: true });
  }, [open, active]);

  // keep it on screen when the window changes size
  useEffect(() => {
    if (!pos) return;
    const onResize = () => setPos((p) => (p ? clamp(p, panel.current, width) : p));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [pos, width]);

  const onPointerDown = (e: React.PointerEvent) => {
    const r = panel.current?.getBoundingClientRect();
    if (!r) return;
    drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const next = clamp({ x: e.clientX - drag.current.dx, y: e.clientY - drag.current.dy }, panel.current, width);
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

  /** A spot saved by the narrower calculator can leave a bigger panel hanging off screen. */
  const fitOnScreen = () => setPos((p) => (p ? clamp(p, panel.current, width) : p));

  return { panel, pos, fitOnScreen, handle: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp } };
}
