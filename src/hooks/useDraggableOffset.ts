import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

export interface DragOffset {
  x: number;
  y: number;
}

const DRAG_THRESHOLD_PX = 5;

function readOffset(key: string): DragOffset {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { x: 0, y: 0 };
    const parsed = JSON.parse(raw) as { x?: unknown; y?: unknown };
    if (typeof parsed.x === 'number' && Number.isFinite(parsed.x) && typeof parsed.y === 'number' && Number.isFinite(parsed.y)) {
      return { x: parsed.x, y: parsed.y };
    }
  } catch {
    // ignore storage errors
  }
  return { x: 0, y: 0 };
}

function saveOffset(key: string, offset: DragOffset): void {
  try {
    localStorage.setItem(key, JSON.stringify(offset));
  } catch {
    // ignore storage errors
  }
}

/**
 * Makes a fixed-position floating widget draggable via pointer events (mouse & touch),
 * clamping it inside the viewport and suppressing click activation after a real drag.
 */
export function useDraggableOffset(storageKey: string) {
  const [offset, setOffset] = useState<DragOffset>(() => readOffset(storageKey));
  const [dragging, setDragging] = useState(false);

  const offsetRef = useRef(offset);
  offsetRef.current = offset;

  const dragRef = useRef<{
    el: HTMLElement;
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
    moved: boolean;
  } | null>(null);

  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef<number | null>(null);

  const onPointerDown = useCallback((e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const cur = offsetRef.current;
    const pad = 8;
    const minDx = pad - rect.left;
    const maxDx = window.innerWidth - pad - rect.right;
    const minDy = pad - rect.top;
    const maxDy = window.innerHeight - pad - rect.bottom;

    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
      suppressTimerRef.current = null;
    }

    dragRef.current = {
      el,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: cur.x,
      originY: cur.y,
      minX: cur.x + minDx,
      maxX: cur.x + maxDx,
      minY: cur.y + minDy,
      maxY: cur.y + maxDy,
      moved: false,
    };
    suppressClickRef.current = false;
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d || e.pointerId !== d.pointerId) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      if (!d.moved) {
        d.moved = true;
        setDragging(true);
        try {
          d.el.setPointerCapture(d.pointerId);
        } catch {
          // ignore if capture is unsupported
        }
      }
      const nextX = Math.min(d.maxX, Math.max(d.minX, d.originX + dx));
      const nextY = Math.min(d.maxY, Math.max(d.minY, d.originY + dy));
      setOffset({ x: Math.round(nextX), y: Math.round(nextY) });
    };

    const onUp = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d || e.pointerId !== d.pointerId) return;
      if (d.moved) {
        suppressClickRef.current = true;
        saveOffset(storageKey, offsetRef.current);
        try {
          if (d.el.hasPointerCapture(d.pointerId)) d.el.releasePointerCapture(d.pointerId);
        } catch {
          // ignore
        }
        suppressTimerRef.current = window.setTimeout(() => {
          suppressClickRef.current = false;
          suppressTimerRef.current = null;
        }, 350);
      }
      dragRef.current = null;
      setDragging(false);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (suppressTimerRef.current !== null) window.clearTimeout(suppressTimerRef.current);
    };
  }, [storageKey]);

  const onClickCapture = useCallback((e: React.MouseEvent) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClickRef.current = false;
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
        suppressTimerRef.current = null;
      }
    }
  }, []);

  return {
    offset,
    dragging,
    dragHandlers: {
      onPointerDown,
      onClickCapture,
    },
  };
}
