import { LET_MAJORS } from '../shared/sync-keys';
import type { Question, SubjectCode } from '../types';
import {
  boardResult,
  boardTier,
  paperDone,
  secondsLeft,
  type BoardResult,
  type PaperProgress,
} from './mockBoards';
import { ALL_TRACKS } from './tracks';

/**
 * LET mock boards: 15 fixed boards, each with LGE (GenEd), LPE (ProfEd), and—for Secondary
 * takers—their chosen major. Papers go in order LGE → LPE → major.
 * A board opens once the board before it is finished; board 1 is free, the rest need Pro.
 */

export type LetCorePaper = 'LGE' | 'LPE';
export type LetMajor = (typeof LET_MAJORS)[number];
export type LetPaper = LetCorePaper | LetMajor;

export const LET_BOARD_COUNT = 15;
export const FREE_BOARDS = 1;
export const LET_BOARDS_KEY = 'cpa-let-mock-boards';

/** LET rule (BPT Res. No. 228 s. 1996): general average of 75% and no paper below 50%. */
export const LET_PASS_AVERAGE = ALL_TRACKS.let.mock.passing;
export const LET_PASS_MINIMUM = ALL_TRACKS.let.mock.minPaper ?? 50;

const LET_CORE_PAPERS: readonly LetCorePaper[] = ['LGE', 'LPE'];

/** Hard item share per board tier: boards 1–5 (30%), 6–10 (45%), 11–15 (60%). */
const TIER_HARD_SHARE: Record<1 | 2 | 3, number> = { 1: 0.3, 2: 0.45, 3: 0.6 };

/** Saved LET progress: board number → paper code → progress. Synced to the account. */
export type LetBoardsProgress = Record<string, Partial<Record<LetPaper, PaperProgress>>>;

export type LetResult = BoardResult<LetPaper>;

/** Board tier: 1 for boards 1–5, 2 for 6–10, 3 for 11–15. */
export const letBoardTier = (board: number): 1 | 2 | 3 => boardTier(board);

/** Expected papers in order: ['LGE', 'LPE'] for Elementary, or ['LGE', 'LPE', major] for Secondary. */
export function letPapersFor(letMajor?: SubjectCode | null): LetPaper[] {
  const validMajor = letMajor && (LET_MAJORS as readonly string[]).includes(letMajor) ? (letMajor as LetMajor) : null;
  return validMajor ? [...LET_CORE_PAPERS, validMajor] : [...LET_CORE_PAPERS];
}

/** Item count for a LET mock paper (e.g. LGE 150, LPE 150, LMAT 120, LTVT 100). */
export function letPaperItems(paper: LetPaper): number {
  return ALL_TRACKS.let.mock.papers?.[paper] ?? ALL_TRACKS.let.mock.items as number;
}

/** Time limit in seconds for a LET mock paper (LGE 2h, LPE 3h, majors 3.5h). */
export function letPaperSeconds(paper: LetPaper): number {
  const mins = ALL_TRACKS.let.mock.paperMinutes?.[paper] ?? ALL_TRACKS.let.mock.minutes;
  return mins * 60;
}

export const letBoardDone = (
  progress: LetBoardsProgress,
  board: number,
  letMajor?: SubjectCode | null,
): boolean => letPapersFor(letMajor).every((p) => paperDone(progress[board]?.[p]));

/** Why a LET board can't be opened yet, or null when it can. */
export function letBoardLock(
  progress: LetBoardsProgress,
  board: number,
  opts: { isPro: boolean; available: readonly number[]; letMajor?: SubjectCode | null },
): 'soon' | 'pro' | 'previous' | null {
  if (!opts.available.includes(board)) return 'soon';
  if (board > FREE_BOARDS && !opts.isPro) return 'pro';
  if (board > 1 && !letBoardDone(progress, board - 1, opts.letMajor)) return 'previous';
  return null;
}

/** Next unfinished paper on this board in order (LGE → LPE → major), or null when all are done. */
export function letNextPaper(
  progress: LetBoardsProgress,
  board: number,
  letMajor?: SubjectCode | null,
): LetPaper | null {
  return letPapersFor(letMajor).find((p) => !paperDone(progress[board]?.[p])) ?? null;
}

/** Seconds left on a started LET paper (0 when its time is up). */
export function letSecondsLeft(
  p: Pick<PaperProgress, 'startedAt'>,
  paper: LetPaper,
  now = Date.now(),
): number {
  return secondsLeft(p, now, letPaperSeconds(paper));
}

/** Board result by the LET rule: average of 75%+ and no paper under 50%. */
export function letResult(
  papers: Partial<Record<LetPaper, PaperProgress>> | undefined,
  letMajor?: SubjectCode | null,
): LetResult {
  return boardResult(papers, letPapersFor(letMajor), {
    passing: LET_PASS_AVERAGE,
    minPaper: LET_PASS_MINIMUM,
  });
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: readonly T[], rand: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Deterministically selects `min(count, bank.length)` items for a Secondary major's board paper
 * from its practice bank, seeded by `(board, major)`. Aims for the tier's hard share
 * (0.30 / 0.45 / 0.60) where the bank has enough hard items, filling the rest from medium/easy.
 * Choices are kept in their bank order so they stay stable per board across renders.
 */
export function majorBoardItems(
  board: number,
  major: SubjectCode,
  bank: readonly Question[],
  count: number,
): Question[] {
  const target = Math.min(count, bank.length);
  if (target <= 0) return [];

  const rand = mulberry32(hashSeed(`${board}:${major}`));
  const hard = seededShuffle(bank.filter((q) => q.difficulty === 'hard'), rand);
  const rest = seededShuffle(bank.filter((q) => q.difficulty !== 'hard'), rand);

  const wantHard = Math.round(target * TIER_HARD_SHARE[letBoardTier(board)]);
  const pickedHard = hard.slice(0, wantHard);
  const pickedRest = rest.slice(0, target - pickedHard.length);
  const picked = [...pickedHard, ...pickedRest];

  // If hard was short and rest had enough, picked.length === target; if hard had extras
  // and rest was somehow short, top up from remaining hard items.
  if (picked.length < target) {
    picked.push(...hard.slice(pickedHard.length, pickedHard.length + (target - picked.length)));
  }

  return seededShuffle(picked, rand);
}
