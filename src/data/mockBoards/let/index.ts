import type { Question } from '../../../types';
import type { LetCorePaper } from '../../../lib/letBoards';

const CORE_PAPERS: readonly LetCorePaper[] = ['LGE', 'LPE'];

/**
 * LET core mock board papers (board-01/lge.json, lpe.json …), each loaded on demand in its own chunk.
 * A board is listed as available once both its LGE and LPE files exist.
 */
const files = import.meta.glob<{ default: Question[] }>('./board-*/l*.json');

const keyOf = (board: number, paper: LetCorePaper) =>
  `./board-${String(board).padStart(2, '0')}/${paper.toLowerCase()}.json`;

/** Board numbers that have both LGE and LPE papers, in order. */
export const AVAILABLE_LET_BOARDS: readonly number[] = [
  ...new Set(Object.keys(files).map((p) => Number(p.match(/board-(\d+)\//)?.[1] ?? 0))),
]
  .filter((b) => b > 0 && CORE_PAPERS.every((paper) => keyOf(b, paper) in files))
  .sort((a, b) => a - b);

const cache = new Map<string, Promise<Question[]>>();

/** Loads one core LET paper (LGE or LPE) of one board. */
export function loadLetPaper(board: number, paper: LetCorePaper): Promise<Question[]> {
  const key = keyOf(board, paper);
  const load = files[key];
  if (!load) return Promise.reject(new Error(`LET mock board ${board} ${paper} is not available`));
  if (!cache.has(key)) cache.set(key, load().then((m) => m.default));
  return cache.get(key)!;
}
