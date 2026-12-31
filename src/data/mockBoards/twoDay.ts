import type { Question } from '../../types';
import { twoDayPapers, type TwoDayBoardId } from '../../lib/twoDayBoards';

/**
 * Two-day mock board papers (phle/board-01/pchem.json, pmle/board-01/devp.json, ...), each
 * loaded on demand in its own chunk. A board is listed once all its papers exist.
 */
const files = import.meta.glob<{ default: Question[] }>('./{phle,pmle,crim,mtle}/board-*/*.json');

const keyOf = (id: TwoDayBoardId, board: number, paper: string) => `./${id}/board-${String(board).padStart(2, '0')}/${paper.toLowerCase()}.json`;

/** Board numbers that have all of the track's papers, in order. */
export function availableTwoDayBoards(id: TwoDayBoardId): number[] {
  const numbers = Object.keys(files)
    .filter((p) => p.startsWith(`./${id}/`))
    .map((p) => Number(p.match(/board-(\d+)\//)?.[1] ?? 0));
  return [...new Set(numbers)].filter((b) => b > 0 && twoDayPapers(id).every((paper) => keyOf(id, b, paper) in files)).sort((a, b) => a - b);
}

const cache = new Map<string, Promise<Question[]>>();

/** Loads one paper of one two-day mock board. */
export function loadTwoDayPaper(id: TwoDayBoardId, board: number, paper: string): Promise<Question[]> {
  const key = keyOf(id, board, paper);
  const load = files[key];
  if (!load) return Promise.reject(new Error(`Mock board ${key} is not available`));
  if (!cache.has(key)) cache.set(key, load().then((m) => m.default));
  return cache.get(key)!;
}
