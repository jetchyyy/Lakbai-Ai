import type { CseLevel } from '../shared/sync-keys';
import { boardResult, paperDone, secondsLeft, type BoardResult, type PaperProgress } from './mockBoards';
import { CSE_EXAM, cseItems, cseSubjects } from './civilService';

/**
 * Civil Service mock boards: 3 fixed boards, one sitting (one paper) per level.
 * Board 1 is free, boards 2 and 3 need Pro; each board opens once the one before it is finished.
 * A paper is the level's subtests joined in order. Progress is saved per level (paper code),
 * so switching level loses nothing.
 */
export const CSE_BOARD_COUNT = 3;
export const CSE_FREE_BOARDS = 1;
export const CSE_BOARDS_KEY = 'cpa-cse-mock-boards';

/** Saved progress: board number -> level paper code -> progress. Synced to the account. */
export type CseProgress = Record<string, Partial<Record<string, PaperProgress>>>;

export function civilServiceBoards(level: CseLevel) {
  const { name, paper, minutes } = CSE_EXAM.levels[level];
  const done = (progress: CseProgress, board: number) => paperDone(progress[board]?.[paper]);
  return {
    storageKey: CSE_BOARDS_KEY,
    levelName: name,
    paper,
    subjects: cseSubjects(level),
    totalItems: cseItems(level),
    seconds: minutes * 60,
    passing: CSE_EXAM.passing,
    tier: (board: number): 1 | 2 | 3 => (board <= 1 ? 1 : board === 2 ? 2 : 3),
    done,
    /** Why a board can't be opened yet, or null when it can. */
    lock(progress: CseProgress, board: number, opts: { isPro: boolean; available: readonly number[] }): 'soon' | 'pro' | 'previous' | null {
      if (!opts.available.includes(board)) return 'soon';
      if (board > CSE_FREE_BOARDS && !opts.isPro) return 'pro';
      if (board > 1 && !done(progress, board - 1)) return 'previous';
      return null;
    },
    nextPaper: (progress: CseProgress, board: number): string | null => (done(progress, board) ? null : paper),
    secondsLeft: (p: Pick<PaperProgress, 'startedAt'>, now = Date.now()): number => secondsLeft(p, now, minutes * 60),
    /** Pass at 80%, with no per-subtest minimum. */
    result: (saved: CseProgress[string] | undefined): BoardResult<string> => boardResult(saved, [paper], { passing: CSE_EXAM.passing }),
  };
}

/** Right answers and items per subtest, in the order the subtests appear in the paper. */
export function subtestScores<Q extends { id: string }>(items: readonly Q[], isRight: (q: Q, index: number) => boolean): Record<string, { score: number; total: number }> {
  const parts: Record<string, { score: number; total: number }> = {};
  items.forEach((q, i) => {
    const code = q.id.split('-')[0].toUpperCase();
    const part = (parts[code] ??= { score: 0, total: 0 });
    part.total++;
    if (isRight(q, i)) part.score++;
  });
  return parts;
}
