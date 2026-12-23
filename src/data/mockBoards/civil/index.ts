import type { Question } from '../../../types';
import { CIVIL_PAPERS, type CivilPaper } from '../../../lib/civilBoards';

/**
 * Civil mock board papers (board-01/cstr.json, cmst.json, chge.json), each loaded on demand in its own chunk.
 * A board is listed as available once all three files exist.
 */
const files = import.meta.glob<{ default: Question[] }>('./board-*/c*.json');

const keyOf = (board: number, paper: CivilPaper) =>
  `./board-${String(board).padStart(2, '0')}/${paper.toLowerCase()}.json`;

/** Board numbers that have all three papers, in order. */
export const AVAILABLE_CIVIL_BOARDS: readonly number[] = [
  ...new Set(Object.keys(files).map((p) => Number(p.match(/board-(\d+)\//)?.[1] ?? 0))),
]
  .filter((b) => b > 0 && CIVIL_PAPERS.every((paper) => keyOf(b, paper) in files))
  .sort((a, b) => a - b);

const cache = new Map<string, Promise<Question[]>>();

/** Loads one paper of one board. */
export function loadCivilPaper(board: number, paper: CivilPaper): Promise<Question[]> {
  const key = keyOf(board, paper);
  const load = files[key];
  if (!load) return Promise.reject(new Error(`Civil mock board ${board} ${paper} is not available`));
  if (!cache.has(key)) cache.set(key, load().then((m) => m.default));
  return cache.get(key)!;
}
