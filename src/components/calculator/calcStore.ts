import { useEffect, useSyncExternalStore } from 'react';
import { initialCalc, press, type CalcKey, type CalcState } from '../../lib/calculator';
import type { SciState } from '../../lib/sciKeys';
import type { Track } from '../../lib/tracks';

/**
 * Shared calculator state: how many problem-solving questions are on screen (the calculator
 * only shows while one is), whether it's open, and its numbers (kept while moving between
 * questions, so a running total isn't lost).
 */
interface Store {
  active: number;
  open: boolean;
  calc: CalcState;
  mode: CalcMode;
  sci: SciState;
}

export type CalcMode = NonNullable<Track['calculator']>;

/** Which calculator a track gets: the basic one unless it asks for scientific or none. */
export const calcModeFor = (track: Track): CalcMode => track.calculator ?? 'basic';

// Written out here (not imported) so the parser stays in the scientific panel's own download.
const emptySci: SciState = { tokens: [], result: null, im: 0, error: null, ans: 0, cplx: 'off', memory: 0, deg: true };

let store: Store = { active: 0, open: false, calc: initialCalc(), mode: 'basic', sci: emptySci };
const listeners = new Set<() => void>();
const set = (patch: Partial<Store>) => {
  store = { ...store, ...patch };
  listeners.forEach((l) => l());
};

export const getCalcStore = () => store;

export const useCalcStore = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => store,
    () => store,
  );

export const setCalcOpen = (open: boolean) => set({ open });
export const pressCalc = (key: CalcKey) => set({ calc: press(store.calc, key) });

export const setSci = (sci: SciState) => set({ sci });

/** The license changed to one with the other calculator: switch and clear what was typed (memory stays). */
export function setCalcMode(mode: CalcMode, complex = false) {
  if (mode === store.mode && complex === (store.sci.cplx !== 'off')) return;
  set({
    mode,
    calc: { ...initialCalc(), memory: store.calc.memory },
    sci: { ...store.sci, tokens: [], result: null, im: 0, error: null, ans: 0, cplx: complex ? 'rect' : 'off' },
  });
}

/** Rendered by question components: makes the calculator available while `active`. */
export function useCalculatorFor(active: boolean) {
  useEffect(() => {
    if (!active) return;
    set({ active: store.active + 1 });
    return () => set({ active: Math.max(0, store.active - 1) });
  }, [active]);
}
