import type { Situation } from '../../types';
import { BOARD_PAPERS, type BoardPaper } from '../../lib/mockBoards';

/**
 * Mock board papers (board-01/np1.json …), each loaded on demand in its own chunk, so taking or
 * reviewing a paper downloads only that paper (about 120 KB, 35 KB compressed).
 * A board is listed as available once all five of its paper files exist
 * (scripts/build-mock-board.py writes them).
 */
const files = import.meta.glob<{ default: Situation[] }>('./board-*/np*.json');

const keyOf = (board: number, paper: BoardPaper) => `./board-${String(board).padStart(2, '0')}/${paper.toLowerCase()}.json`;

/** Board numbers that have all five papers, in order. */
export const AVAILABLE_BOARDS: readonly number[] = [
  ...new Set(Object.keys(files).map((p) => Number(p.match(/board-(\d+)\//)?.[1] ?? 0))),
]
  .filter((b) => b > 0 && BOARD_PAPERS.every((paper) => keyOf(b, paper) in files))
  .sort((a, b) => a - b);

const cache = new Map<string, Promise<Situation[]>>();

/** Loads one paper of one board: its 20 situations. */
export function loadPaper(board: number, paper: BoardPaper): Promise<Situation[]> {
  const key = keyOf(board, paper);
  const load = files[key];
  if (!load) return Promise.reject(new Error(`Mock board ${board} ${paper} is not available`));
  if (!cache.has(key)) cache.set(key, load().then((m) => m.default));
  return cache.get(key)!;
}
