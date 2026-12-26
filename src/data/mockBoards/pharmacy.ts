import type { Question } from '../../types';
import { PHARMACY_PAPERS } from '../../lib/pharmacyBoards';

/**
 * PhLE mock board modules (phle/board-01/pchem.json, ...), each loaded on demand
 * in its own chunk. A board is listed once all 6 modules exist.
 */
const files = import.meta.glob<{ default: Question[] }>('./phle/board-*/*.json');

const keyOf = (board: number, paper: string) => `./phle/board-${String(board).padStart(2, '0')}/${paper.toLowerCase()}.json`;

/** Board numbers that have all 6 modules, in order. */
export function availablePharmacyBoards(): number[] {
  const numbers = Object.keys(files).map((p) => Number(p.match(/board-(\d+)\//)?.[1] ?? 0));
  return [...new Set(numbers)].filter((b) => b > 0 && PHARMACY_PAPERS.every((paper) => keyOf(b, paper) in files)).sort((a, b) => a - b);
}

const cache = new Map<string, Promise<Question[]>>();

/** Loads one module of one PhLE mock board. */
export function loadPharmacyPaper(board: number, paper: string): Promise<Question[]> {
  const key = keyOf(board, paper);
  const load = files[key];
  if (!load) return Promise.reject(new Error(`Mock board ${key} is not available`));
  if (!cache.has(key)) cache.set(key, load().then((m) => m.default));
  return cache.get(key)!;
}
