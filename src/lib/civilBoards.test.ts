import { describe, expect, it } from 'vitest';
import { isSyncedKey } from '../shared/sync-keys';
import type { PaperProgress } from './mockBoards';
import { ALL_TRACKS } from './tracks';
import {
  CIVIL_BOARDS_KEY,
  CIVIL_BOARD_COUNT,
  CIVIL_DAYS,
  CIVIL_PAPERS,
  CIVIL_PASS_AVERAGE,
  CIVIL_PASS_MINIMUM,
  CIVIL_WEIGHTS,
  civilBoardDone,
  civilBoardLock,
  civilBoardTier,
  civilNextPaper,
  civilPaperItems,
  civilPaperSeconds,
  civilResult,
  civilSecondsLeft,
  type CivilBoardsProgress,
} from './civilBoards';

const done = (score: number, total = 100): PaperProgress => ({ answers: {}, startedAt: 0, finishedAt: 1, score, total });
const board = (cstr: number, cmst: number, chge: number) => ({ CSTR: done(cstr), CMST: done(cmst), CHGE: done(chge) });
const opts = { isPro: true, available: [1, 2, 3] };

describe('civil board constants', () => {
  it('has 3 boards, three papers in order and a synced key', () => {
    expect(CIVIL_BOARD_COUNT).toBe(3);
    expect(CIVIL_PAPERS).toEqual(['CSTR', 'CMST', 'CHGE']);
    expect(CIVIL_DAYS).toEqual([['CSTR'], ['CMST', 'CHGE']]);
    expect(CIVIL_BOARDS_KEY).toBe('cpa-civil-mock-boards');
    expect(isSyncedKey(CIVIL_BOARDS_KEY)).toBe(true);
  });

  it('has per-paper items and timers, and tiers by board', () => {
    expect(CIVIL_PAPERS.map(civilPaperItems)).toEqual([75, 75, 50]);
    expect(CIVIL_PAPERS.map(civilPaperSeconds)).toEqual([360 * 60, 300 * 60, 240 * 60]);
    expect([1, 2, 3].map(civilBoardTier)).toEqual([1, 2, 3]);
  });

  it('keeps the clock running from startedAt while the app is closed', () => {
    expect(civilSecondsLeft({ startedAt: 1000 }, 'CHGE', 1000 + 3600_000)).toBe(3 * 3600);
    expect(civilSecondsLeft({ startedAt: 0 }, 'CSTR', 7 * 3600_000)).toBe(0);
  });
});

describe('civil board numbers', () => {
  it('come from ALL_TRACKS.civil.mock', () => {
    const { mock } = ALL_TRACKS.civil;
    for (const p of CIVIL_PAPERS) {
      expect(civilPaperItems(p)).toBe(mock.papers![p]);
      expect(civilPaperSeconds(p)).toBe(mock.paperMinutes![p]! * 60);
      expect(CIVIL_WEIGHTS[p]).toBe(mock.weights![p]);
    }
    expect([CIVIL_PASS_AVERAGE, CIVIL_PASS_MINIMUM]).toEqual([mock.passing, mock.minPaper]);
  });
});

describe('civil board locks and order', () => {
  it('is soon, then pro, then needs the previous board', () => {
    expect(civilBoardLock({}, 1, { isPro: true, available: [] })).toBe('soon');
    expect(civilBoardLock({}, 1, { ...opts, isPro: false })).toBeNull();
    expect(civilBoardLock({}, 2, { ...opts, isPro: false })).toBe('pro');
    expect(civilBoardLock({}, 3, { ...opts, isPro: false })).toBe('pro');
    expect(civilBoardLock({}, 2, opts)).toBe('previous');
    expect(civilBoardLock({ 1: board(1, 1, 1) }, 2, opts)).toBeNull();
    expect(civilBoardLock({ 1: board(1, 1, 1) }, 3, opts)).toBe('previous');
  });

  it('takes papers in order CSTR, CMST, CHGE', () => {
    const progress: CivilBoardsProgress = {};
    expect(civilNextPaper(progress, 1)).toBe('CSTR');
    progress[1] = { CSTR: done(1) };
    expect(civilNextPaper(progress, 1)).toBe('CMST');
    progress[1] = { CSTR: done(1), CMST: done(1) };
    expect(civilNextPaper(progress, 1)).toBe('CHGE');
    expect(civilBoardDone(progress, 1)).toBe(false);
    progress[1] = board(1, 1, 1);
    expect(civilNextPaper(progress, 1)).toBeNull();
    expect(civilBoardDone(progress, 1)).toBe(true);
  });
});

describe('civil result', () => {
  it('weights the papers 35/35/30', () => {
    // (90*35 + 70*35 + 50*30) / 100 = 71; a plain average would be 70.
    const r = civilResult(board(90, 70, 50));
    expect(r.average).toBe(71);
    expect(r.passed).toBe(true);
  });

  it('fails 80/80/49 on the paper floor', () => {
    const r = civilResult(board(80, 80, 49));
    expect(r.average).toBe(70.7);
    expect(r.below).toEqual(['CHGE']);
    expect(r.passed).toBe(false);
  });

  it('passes at exactly 70 and fails just under it', () => {
    expect(civilResult(board(70, 70, 70))).toMatchObject({ average: 70, passed: true });
    expect(civilResult(board(70, 70, 69))).toMatchObject({ average: 69.7, passed: false });
  });

  it('never rounds a result under 70 up to a pass', () => {
    // The closest score short of 70 with 75/75/50 items: 51/75, 50/75, 38/50 = 69.93%.
    const r = civilResult({ CSTR: done(51, 75), CMST: done(50, 75), CHGE: done(38, 50) });
    expect(r.average).toBeLessThan(70);
    expect(r.passed).toBe(false);
  });

  it('has no average until all three papers are finished', () => {
    expect(civilResult({ CSTR: done(90), CMST: done(90) })).toMatchObject({ average: null, passed: null });
  });
});
