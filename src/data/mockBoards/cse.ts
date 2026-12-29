import type { Question, SubjectCode } from '../../types';

/**
 * Civil Service mock board subtests (cse/board-01/verb.json, ...), each loaded on demand in its
 * own chunk. A level's board is listed once all of that level's subtests exist.
 */
const files = import.meta.glob<{ default: Question[] }>('./cse/board-*/*.json');

const keyOf = (board: number, subtest: string) => `./cse/board-${String(board).padStart(2, '0')}/${subtest.toLowerCase()}.json`;

/** Board numbers that have all the given subtests, in order. */
export function availableCseBoards(subtests: readonly SubjectCode[], paths: readonly string[] = Object.keys(files)): number[] {
  const numbers = paths.map((p) => Number(p.match(/board-(\d+)\//)?.[1] ?? 0));
  return [...new Set(numbers)].filter((b) => b > 0 && subtests.every((s) => paths.includes(keyOf(b, s)))).sort((a, b) => a - b);
}

const cache = new Map<string, Promise<Question[]>>();

/** Loads one subtest of one Civil Service mock board. */
export function loadCseSubtest(board: number, subtest: string): Promise<Question[]> {
  const key = keyOf(board, subtest);
  const load = files[key];
  if (!load) return Promise.reject(new Error(`Mock board ${key} is not available`));
  if (!cache.has(key)) cache.set(key, load().then((m) => m.default));
  return cache.get(key)!;
}

/** A level's whole paper: its subtests joined in order. */
export const loadCsePaper = (board: number, subtests: readonly SubjectCode[]): Promise<Question[]> =>
  Promise.all(subtests.map((s) => loadCseSubtest(board, s))).then((parts) => parts.flat());
