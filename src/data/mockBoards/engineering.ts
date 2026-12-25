import type { Question } from '../../types';
import { engineeringBoards, type EngineeringBoardId } from '../../lib/engineeringBoards';

/**
 * Engineering mock board papers (civil/board-01/cstr.json, ree/board-01/emat.json, ...), each
 * loaded on demand in its own chunk. A board is listed once all of its papers exist.
 */
const files = import.meta.glob<{ default: Question[] }>('./{civil,ree,rme,mech}/board-*/*.json');

const keyOf = (id: EngineeringBoardId, board: number, paper: string) => `./${id}/board-${String(board).padStart(2, '0')}/${paper.toLowerCase()}.json`;

/** Board numbers that have every paper, in order. */
export function availableEngineeringBoards(id: EngineeringBoardId): number[] {
  const { papers } = engineeringBoards(id);
  const numbers = Object.keys(files).filter((p) => p.startsWith(`./${id}/`)).map((p) => Number(p.match(/board-(\d+)\//)?.[1] ?? 0));
  return [...new Set(numbers)].filter((b) => b > 0 && papers.every((paper) => keyOf(id, b, paper) in files)).sort((a, b) => a - b);
}

const cache = new Map<string, Promise<Question[]>>();

/** Loads one paper of one board. */
export function loadEngineeringPaper(id: EngineeringBoardId, board: number, paper: string): Promise<Question[]> {
  const key = keyOf(id, board, paper);
  const load = files[key];
  if (!load) return Promise.reject(new Error(`Mock board ${key} is not available`));
  if (!cache.has(key)) cache.set(key, load().then((m) => m.default));
  return cache.get(key)!;
}
