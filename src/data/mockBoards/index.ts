import type { BoardData } from '../../lib/mockBoards';

/**
 * Mock board files (board-01.json …), each loaded on demand in its own chunk.
 * A board is listed as available only once its file exists (scripts/build-mock-board.py writes it).
 */
const files = import.meta.glob<{ default: BoardData }>('./board-*.json');

const numberOf = (path: string): number => Number(path.match(/board-(\d+)\.json$/)?.[1] ?? 0);

/** Board numbers that have content, in order. */
export const AVAILABLE_BOARDS: readonly number[] = Object.keys(files).map(numberOf).filter(Boolean).sort((a, b) => a - b);

const cache = new Map<number, Promise<BoardData>>();

/** Loads one board's questions. */
export function loadBoard(board: number): Promise<BoardData> {
  const path = Object.keys(files).find((p) => numberOf(p) === board);
  if (!path) return Promise.reject(new Error(`Mock board ${board} is not available`));
  if (!cache.has(board)) cache.set(board, files[path]().then((m) => m.default));
  return cache.get(board)!;
}
