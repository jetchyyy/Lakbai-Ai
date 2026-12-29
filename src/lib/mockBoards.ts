import type { Situation } from '../types';
import { ALL_TRACKS } from './tracks';

/**
 * NLE mock boards: 15 fixed boards, each the five NLE papers (NP1–NP5, 100 items, 2 hours each).
 * Day 1 is NP1–NP3 and Day 2 is NP4–NP5, like the real exam; Day 2 can be taken right after Day 1.
 * A board opens once the board before it is finished; board 1 is free, the rest need Pro.
 */

export const BOARD_COUNT = 15;
export const BOARD_PAPERS = ['NP1', 'NP2', 'NP3', 'NP4', 'NP5'] as const;
export type BoardPaper = (typeof BOARD_PAPERS)[number];
export const BOARD_DAYS: readonly (readonly BoardPaper[])[] = [['NP1', 'NP2', 'NP3'], ['NP4', 'NP5']];
export const PAPER_SECONDS = 2 * 60 * 60;
export const FREE_BOARDS = 1;
/** NLE rule (RA 9173 §15): general average of 75% and no paper below 60%. */
export const PASS_AVERAGE = ALL_TRACKS.nle.mock.passing;
export const PASS_MINIMUM = ALL_TRACKS.nle.mock.minPaper ?? 60;
/** Share of hard items per board: boards 1–5, 6–10, 11–15. */
export const boardTier = (board: number): 1 | 2 | 3 => (board <= 5 ? 1 : board <= 10 ? 2 : 3);

/** One board's content: 20 situations per paper (each paper is its own file). */
export type BoardData = Record<BoardPaper, Situation[]>;

export interface PaperProgress {
  /** Answer per item index (0–99). */
  answers: Record<number, number>;
  /** When the paper was started (ms). The 2-hour clock runs from here, even if the app is closed. */
  startedAt: number;
  finishedAt?: number;
  /** Correct items, set when the paper is finished. */
  score?: number;
  total?: number;
  /** Score per subtest, for papers that mix subtests (Civil Service). */
  parts?: Record<string, { score: number; total: number }>;
}

/** Saved progress: board number → paper → progress. Stored in localStorage and synced to the account. */
export type BoardsProgress = Record<string, Partial<Record<BoardPaper, PaperProgress>>>;
export const MOCK_BOARDS_KEY = 'cpa-mock-boards';

export const paperDone = (p?: PaperProgress): boolean => !!p?.finishedAt;
export const boardDone = (progress: BoardsProgress, board: number): boolean =>
  BOARD_PAPERS.every((p) => paperDone(progress[board]?.[p]));

/** Why a board can't be opened yet, or null when it can. */
export function boardLock(
  progress: BoardsProgress,
  board: number,
  opts: { isPro: boolean; available: readonly number[] },
): 'soon' | 'pro' | 'previous' | null {
  if (!opts.available.includes(board)) return 'soon';
  if (board > FREE_BOARDS && !opts.isPro) return 'pro';
  if (board > 1 && !boardDone(progress, board - 1)) return 'previous';
  return null;
}

/** The paper to take next on this board (papers go in order NP1 → NP5), or null when all are done. */
export function nextPaper(progress: BoardsProgress, board: number): BoardPaper | null {
  return BOARD_PAPERS.find((p) => !paperDone(progress[board]?.[p])) ?? null;
}

/** Which exam day (1 or 2) a paper belongs to. */
export const dayOf = (paper: BoardPaper): 1 | 2 => (BOARD_DAYS[0].includes(paper) ? 1 : 2);

/** Seconds left on a started paper (0 when its time is up). */
export function secondsLeft(p: Pick<PaperProgress, 'startedAt'>, now = Date.now(), paperSeconds = PAPER_SECONDS): number {
  return Math.max(0, Math.ceil((p.startedAt + paperSeconds * 1000 - now) / 1000));
}

export interface BoardResult<P extends string = string> {
  /** Percent per finished paper. */
  percents: Partial<Record<P, number>>;
  /** General average of the expected papers (null until all expected papers are done). */
  average: number | null;
  passed: boolean | null;
  /** Papers below `minPaper`. */
  below: P[];
}

export type NleResult = BoardResult<BoardPaper>;

/** Evaluate a mock board against a track's passing average and optional per-paper minimum. */
export function boardResult<P extends string>(
  papers: Partial<Record<P, PaperProgress>> | undefined,
  expectedPapers: readonly P[],
  rule: { passing: number; minPaper?: number; weights?: Partial<Record<P, number>> },
): BoardResult<P> {
  const percents: Partial<Record<P, number>> = {};
  for (const code of expectedPapers) {
    const p = papers?.[code];
    if (paperDone(p) && p?.total) percents[code] = Math.round(((p.score ?? 0) / p.total) * 1000) / 10;
  }
  const minPaper = rule.minPaper;
  const below = minPaper !== undefined
    ? expectedPapers.filter((c) => percents[c] !== undefined && percents[c]! < minPaper)
    : [];
  const done = expectedPapers.length > 0 && expectedPapers.every((c) => percents[c] !== undefined);
  let average: number | null = null;
  if (done) {
    const w = rule.weights;
    const totalWeight = w ? expectedPapers.reduce((a, c) => a + (w[c] ?? 0), 0) : 0;
    const rawAvg = totalWeight > 0
      ? expectedPapers.reduce((a, c) => a + percents[c]! * (w![c] ?? 0), 0) / totalWeight
      : expectedPapers.reduce((a, c) => a + percents[c]!, 0) / expectedPapers.length;
    average = Math.round(rawAvg * 10) / 10;
  }
  return {
    percents,
    average,
    passed: average === null ? null : average >= rule.passing && below.length === 0,
    below,
  };
}

/** Board result by the NLE rule: average of 75%+ and no paper under 60%. */
export function nleResult(papers: Partial<Record<BoardPaper, PaperProgress>> | undefined): NleResult {
  return boardResult(papers, BOARD_PAPERS, { passing: PASS_AVERAGE, minPaper: PASS_MINIMUM });
}

/** Board items get their own ids (np1-s01-1 → np1-b01-s01-1) so they never mix with the practice bank. */
export function boardItemId(board: number, id: string): string {
  const [paper, ...rest] = id.split('-');
  return [paper, `b${String(board).padStart(2, '0')}`, ...rest].join('-');
}
