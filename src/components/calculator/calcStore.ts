import { useEffect, useSyncExternalStore } from 'react';
import { initialCalc, press, type CalcKey, type CalcState } from '../../lib/calculator';

/**
 * Shared calculator state: how many problem-solving questions are on screen (the calculator
 * only shows while one is), whether it's open, and its numbers (kept while moving between
 * questions, so a running total isn't lost).
 */
interface Store {
  active: number;
  open: boolean;
  calc: CalcState;
}

let store: Store = { active: 0, open: false, calc: initialCalc() };
const listeners = new Set<() => void>();
const set = (patch: Partial<Store>) => {
  store = { ...store, ...patch };
  listeners.forEach((l) => l());
};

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

/** Rendered by question components: makes the calculator available while `active`. */
export function useCalculatorFor(active: boolean) {
  useEffect(() => {
    if (!active) return;
    set({ active: store.active + 1 });
    return () => set({ active: Math.max(0, store.active - 1) });
  }, [active]);
}
