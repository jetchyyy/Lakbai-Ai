import {
  boardResult,
  paperDone,
  secondsLeft,
  type BoardResult,
  type PaperProgress,
} from './mockBoards';
import { ALL_TRACKS } from './tracks';

/**
 * Civil Engineering mock boards: 3 fixed boards of CSTR (Day 1), then CMST and CHGE (Day 2).
 * A board opens once the board before it is finished; board 1 is free, the rest need Pro.
 */

export const CIVIL_PAPERS = ['CSTR', 'CMST', 'CHGE'] as const;
export type CivilPaper = (typeof CIVIL_PAPERS)[number];
export const CIVIL_DAYS: readonly (readonly CivilPaper[])[] = [['CSTR'], ['CMST', 'CHGE']];

export const CIVIL_BOARD_COUNT = 3;
export const CIVIL_FREE_BOARDS = 1;
export const CIVIL_BOARDS_KEY = 'cpa-civil-mock-boards';

// Items, timers, weights and pass rule live in ALL_TRACKS.civil.mock.
const MOCK = ALL_TRACKS.civil.mock;
const perPaper = (of: (p: CivilPaper) => number) =>
  Object.fromEntries(CIVIL_PAPERS.map((p) => [p, of(p)])) as Record<CivilPaper, number>;
export const CIVIL_PAPER_ITEMS = perPaper((p) => MOCK.papers![p]!);
export const CIVIL_PAPER_MINUTES = perPaper((p) => MOCK.paperMinutes![p]!);
export const CIVIL_WEIGHTS = perPaper((p) => MOCK.weights![p]!);
/** Weighted average needed to pass, and the floor for each paper. */
export const CIVIL_PASS_AVERAGE = MOCK.passing;
export const CIVIL_PASS_MINIMUM = MOCK.minPaper!;

/** Saved progress: board number → paper code → progress. Synced to the account. */
export type CivilBoardsProgress = Record<string, Partial<Record<CivilPaper, PaperProgress>>>;
export type CivilResult = BoardResult<CivilPaper>;

/** Difficulty tier: each of the three boards is its own tier. */
export const civilBoardTier = (board: number): 1 | 2 | 3 => (board <= 1 ? 1 : board === 2 ? 2 : 3);

export const civilPaperItems = (paper: CivilPaper): number => CIVIL_PAPER_ITEMS[paper];
export const civilPaperSeconds = (paper: CivilPaper): number => CIVIL_PAPER_MINUTES[paper] * 60;

export const civilBoardDone = (progress: CivilBoardsProgress, board: number): boolean =>
  CIVIL_PAPERS.every((p) => paperDone(progress[board]?.[p]));

/** Why a board can't be opened yet, or null when it can. */
export function civilBoardLock(
  progress: CivilBoardsProgress,
  board: number,
  opts: { isPro: boolean; available: readonly number[] },
): 'soon' | 'pro' | 'previous' | null {
  if (!opts.available.includes(board)) return 'soon';
  if (board > CIVIL_FREE_BOARDS && !opts.isPro) return 'pro';
  if (board > 1 && !civilBoardDone(progress, board - 1)) return 'previous';
  return null;
}

/** Next unfinished paper in order (CSTR → CMST → CHGE), or null when all are done. */
export function civilNextPaper(progress: CivilBoardsProgress, board: number): CivilPaper | null {
  return CIVIL_PAPERS.find((p) => !paperDone(progress[board]?.[p])) ?? null;
}

/** Seconds left on a started paper (0 when its time is up). */
export function civilSecondsLeft(p: Pick<PaperProgress, 'startedAt'>, paper: CivilPaper, now = Date.now()): number {
  return secondsLeft(p, now, civilPaperSeconds(paper));
}

/** Board result: weighted 35/35/30, pass at 70% with no paper under 50%. */
export function civilResult(papers: Partial<Record<CivilPaper, PaperProgress>> | undefined): CivilResult {
  return boardResult(papers, CIVIL_PAPERS, {
    passing: CIVIL_PASS_AVERAGE,
    minPaper: CIVIL_PASS_MINIMUM,
    weights: CIVIL_WEIGHTS,
  });
}
