import { describe, expect, it } from 'vitest';
import {
  boardDone,
  boardItemId,
  boardLock,
  boardResult,
  boardTier,
  dayOf,
  nextPaper,
  nleResult,
  secondsLeft,
  PAPER_SECONDS,
  type BoardsProgress,
  type PaperProgress,
} from './mockBoards';
import { ALL_TRACKS } from './tracks';

const done = (score: number, total = 100): PaperProgress => ({ answers: {}, startedAt: 0, finishedAt: 1, score, total });
const all = (scores: number[]) => Object.fromEntries(['NP1', 'NP2', 'NP3', 'NP4', 'NP5'].map((p, i) => [p, done(scores[i])]));

describe('nleResult', () => {
  it('passes with a 75% average and nothing under 60%', () => {
    const r = nleResult(all([80, 75, 70, 76, 74]));
    expect(r.average).toBe(75);
    expect(r.passed).toBe(true);
    expect(r.below).toEqual([]);
  });

  it('fails when the average is under 75%', () => {
    expect(nleResult(all([74, 74, 74, 74, 74])).passed).toBe(false);
  });

  it('fails when one paper is under 60% even with a high average', () => {
    const r = nleResult(all([95, 95, 95, 95, 59]));
    expect(r.average).toBeGreaterThan(75);
    expect(r.passed).toBe(false);
    expect(r.below).toEqual(['NP5']);
  });

  it('has no verdict until all five papers are done', () => {
    const r = nleResult({ NP1: done(90), NP2: done(50) });
    expect(r.average).toBeNull();
    expect(r.passed).toBeNull();
    expect(r.below).toEqual(['NP2']);
    expect(r.percents).toEqual({ NP1: 90, NP2: 50 });
  });
});

describe('LET boardResult (75% average, no paper below 50%)', () => {
  const letRule = { passing: ALL_TRACKS.let.mock.passing, minPaper: ALL_TRACKS.let.mock.minPaper };

  it('passes at 75% average with a 50% paper', () => {
    const r = boardResult(
      { LGE: done(100), LPE: done(75), LENG: done(50) },
      ['LGE', 'LPE', 'LENG'],
      letRule,
    );
    expect(r.average).toBe(75);
    expect(r.below).toEqual([]);
    expect(r.passed).toBe(true);
  });

  it('fails when one paper is 49% even with a high average', () => {
    const r = boardResult(
      { LGE: done(100), LPE: done(100), LMAT: done(49) },
      ['LGE', 'LPE', 'LMAT'],
      letRule,
    );
    expect(r.average).toBeGreaterThan(75);
    expect(r.below).toEqual(['LMAT']);
    expect(r.passed).toBe(false);
  });

  it('fails at 74.9% average even when all papers are at least 50%', () => {
    const r = boardResult(
      { LGE: done(749, 1000), LPE: done(749, 1000) },
      ['LGE', 'LPE'],
      letRule,
    );
    expect(r.average).toBe(74.9);
    expect(r.below).toEqual([]);
    expect(r.passed).toBe(false);
  });
});

describe('boardLock', () => {
  const available = [1, 2, 3];
  it('opens board 1 for everyone', () => {
    expect(boardLock({}, 1, { isPro: false, available })).toBeNull();
  });
  it('needs Pro from board 2', () => {
    expect(boardLock({ 1: all([80, 80, 80, 80, 80]) }, 2, { isPro: false, available })).toBe('pro');
  });
  it('needs the board before it finished', () => {
    const progress: BoardsProgress = { 1: { NP1: done(80) } };
    expect(boardLock(progress, 2, { isPro: true, available })).toBe('previous');
    expect(boardLock({ 1: all([10, 10, 10, 10, 10]) }, 2, { isPro: true, available })).toBeNull();
  });
  it('marks boards without content as coming soon', () => {
    expect(boardLock({}, 4, { isPro: true, available })).toBe('soon');
  });
});

describe('board helpers', () => {
  it('takes papers in order', () => {
    expect(nextPaper({}, 1)).toBe('NP1');
    expect(nextPaper({ 1: { NP1: done(1), NP2: done(1), NP3: done(1) } }, 1)).toBe('NP4');
    expect(nextPaper({ 1: all([1, 1, 1, 1, 1]) }, 1)).toBeNull();
    expect(boardDone({ 1: all([1, 1, 1, 1, 1]) }, 1)).toBe(true);
  });
  it('splits the days NP1–NP3 and NP4–NP5', () => {
    expect(dayOf('NP3')).toBe(1);
    expect(dayOf('NP4')).toBe(2);
  });
  it('counts the 2-hour clock from the start time', () => {
    expect(secondsLeft({ startedAt: 1000 }, 1000)).toBe(PAPER_SECONDS);
    expect(secondsLeft({ startedAt: 0 }, PAPER_SECONDS * 1000 + 5)).toBe(0);
  });
  it('gives board items their own ids and tiers', () => {
    expect(boardItemId(3, 'np2-s14-5')).toBe('np2-b03-s14-5');
    expect([boardTier(1), boardTier(5), boardTier(6), boardTier(11), boardTier(15)]).toEqual([1, 1, 2, 3, 3]);
  });
});
