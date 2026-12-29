import type { SubjectCode } from '../types';
import { boardResult, paperDone, secondsLeft, type BoardResult, type PaperProgress } from './mockBoards';
import { ALL_TRACKS } from './tracks';

/**
 * Pharmacist Licensure Exam (PhLE) mock boards: 3 fixed 2-day 6-module boards.
 * Board 1 is free, Boards 2-3 need Pro; each board opens once the board before it is finished.
 * Day 1: PCHEM, PCOG, PPRAC. Day 2: PCOL, PCEUT, PQAQC.
 * Items, timers, weights and the pass rule (75% GWA, no module below 50%) live in ALL_TRACKS.phle.mock.
 */
export const PHARMACY_BOARD_COUNT = 3;
export const PHARMACY_FREE_BOARDS = 1;
export const PHARMACY_BOARDS_KEY = 'cpa-phle-mock-boards';

/** Saved progress: board number -> module code -> progress. Synced to the account. */
export type PharmacyProgress = Record<string, Partial<Record<string, PaperProgress>>>;

export const PHARMACY_DAYS: { title: string; papers: SubjectCode[] }[] = [
  { title: 'Day 1: PCHEM, PCOG and PPRAC', papers: ['PCHEM', 'PCOG', 'PPRAC'] },
  { title: 'Day 2: PCOL, PCEUT and PQAQC', papers: ['PCOL', 'PCEUT', 'PQAQC'] },
];

export const PHARMACY_PAPERS: SubjectCode[] = PHARMACY_DAYS.flatMap((d) => d.papers);

export const PHARMACY_PAPER_NAMES: Partial<Record<SubjectCode, string>> = {
  PCHEM: 'Pharmaceutical Chemistry',
  PCOG: 'Pharmacognosy & Biochemistry',
  PPRAC: 'Practice of Pharmacy',
  PCOL: 'Pharmacology & Pharmacokinetics',
  PCEUT: 'Pharmaceutics',
  PQAQC: 'Quality Assurance / Quality Control',
};

/** Everything the mock board pages need for the PhLE track. */
export function pharmacyBoards() {
  const { mock } = ALL_TRACKS.phle;
  const papers = PHARMACY_PAPERS;
  const items = (p: SubjectCode) => mock.papers![p]!;
  const seconds = (p: SubjectCode) => mock.paperMinutes![p]! * 60;
  const weights = Object.fromEntries(papers.map((p) => [p, mock.weights![p]!])) as Record<string, number>;
  const done = (progress: PharmacyProgress, board: number) => papers.every((p) => paperDone(progress[board]?.[p]));
  return {
    id: 'phle' as const,
    storageKey: PHARMACY_BOARDS_KEY,
    days: PHARMACY_DAYS,
    papers,
    paperNames: PHARMACY_PAPER_NAMES,
    items,
    seconds,
    totalItems: papers.reduce((sum, p) => sum + items(p), 0),
    weights,
    /** Weighted average needed to pass (75%), and the floor for each module (50%). */
    passAverage: mock.passing,
    passMinimum: mock.minPaper!,
    /** Difficulty tier: each of the three boards is its own tier. */
    tier: (board: number): 1 | 2 | 3 => (board <= 1 ? 1 : board === 2 ? 2 : 3),
    done,
    /** Why a board can't be opened yet, or null when it can. */
    lock(progress: PharmacyProgress, board: number, opts: { isPro: boolean; available: readonly number[] }): 'soon' | 'pro' | 'previous' | null {
      if (!opts.available.includes(board)) return 'soon';
      if (board > PHARMACY_FREE_BOARDS && !opts.isPro) return 'pro';
      if (board > 1 && !done(progress, board - 1)) return 'previous';
      return null;
    },
    /** Next unfinished module in exam order, or null when all are done. */
    nextPaper: (progress: PharmacyProgress, board: number): SubjectCode | null => papers.find((p) => !paperDone(progress[board]?.[p])) ?? null,
    /** Seconds left on a started module (0 when its time is up). */
    secondsLeft: (p: Pick<PaperProgress, 'startedAt'>, paper: SubjectCode, now = Date.now()): number => secondsLeft(p, now, seconds(paper)),
    /** Weighted result: pass at 75% GWA with no module under 50%. */
    result: (saved: PharmacyProgress[string] | undefined): BoardResult<string> =>
      boardResult(saved, papers, { passing: mock.passing, minPaper: mock.minPaper!, weights }),
  };
}
