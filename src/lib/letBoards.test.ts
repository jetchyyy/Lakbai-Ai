import { describe, expect, it } from 'vitest';
import type { Question } from '../types';
import type { PaperProgress } from './mockBoards';
import {
  LET_BOARDS_KEY,
  LET_BOARD_COUNT,
  letBoardDone,
  letBoardLock,
  letBoardTier,
  letNextPaper,
  letPaperItems,
  letPaperSeconds,
  letPapersFor,
  letResult,
  letSecondsLeft,
  majorBoardItems,
  type LetBoardsProgress,
} from './letBoards';

const done = (score: number, total = 100): PaperProgress => ({
  answers: {},
  startedAt: 0,
  finishedAt: 1,
  score,
  total,
});

function makeBank(counts: { easy: number; medium: number; hard: number }, withSata = false): Question[] {
  const out: Question[] = [];
  let idx = 1;
  const push = (difficulty: Question['difficulty'], n: number) => {
    for (let i = 0; i < n; i++) {
      const sata = withSata && idx % 5 === 0;
      out.push({
        id: `lmat-${String(idx).padStart(3, '0')}`,
        question: `Question ${idx}`,
        options: sata ? ['A', 'B', 'C', 'D', 'E'] : ['A', 'B', 'C', 'D'],
        answer: 0,
        ...(sata ? { select: [0, 2] } : {}),
        explanation: 'Explanation',
        difficulty,
        topic: 'Topic',
        reference: 'Ref',
        category: 'theory',
      });
      idx++;
    }
  };
  push('easy', counts.easy);
  push('medium', counts.medium);
  push('hard', counts.hard);
  return out;
}

describe('LET board constants and papers', () => {
  it('defines 15 boards and the synced storage key', () => {
    expect(LET_BOARD_COUNT).toBe(15);
    expect(LET_BOARDS_KEY).toBe('cpa-let-mock-boards');
  });

  it('returns core papers for Elementary and adds major for Secondary', () => {
    expect(letPapersFor(null)).toEqual(['LGE', 'LPE']);
    expect(letPapersFor(undefined)).toEqual(['LGE', 'LPE']);
    expect(letPapersFor('LENG')).toEqual(['LGE', 'LPE', 'LENG']);
    expect(letPapersFor('LMAT')).toEqual(['LGE', 'LPE', 'LMAT']);
  });

  it('uses per-paper item counts and durations from ALL_TRACKS.let', () => {
    expect(letPaperItems('LGE')).toBe(150);
    expect(letPaperItems('LPE')).toBe(150);
    expect(letPaperItems('LENG')).toBe(150);
    expect(letPaperItems('LMAT')).toBe(120);
    expect(letPaperItems('LTVT')).toBe(100);

    expect(letPaperSeconds('LGE')).toBe(2 * 3600);
    expect(letPaperSeconds('LPE')).toBe(3 * 3600);
    expect(letPaperSeconds('LMAT')).toBe(3.5 * 3600);
  });

  it('computes seconds left per paper from startedAt', () => {
    expect(letSecondsLeft({ startedAt: 1000 }, 'LGE', 1000)).toBe(2 * 3600);
    expect(letSecondsLeft({ startedAt: 1000 }, 'LPE', 1000)).toBe(3 * 3600);
    expect(letSecondsLeft({ startedAt: 0 }, 'LPE', 3 * 3600 * 1000 + 5)).toBe(0);
  });

  it('assigns tiers 1/2/3 for boards 1-5, 6-10, 11-15', () => {
    expect([letBoardTier(1), letBoardTier(5), letBoardTier(6), letBoardTier(10), letBoardTier(11), letBoardTier(15)]).toEqual([
      1, 1, 2, 2, 3, 3,
    ]);
  });
});

describe('letBoardLock and progression', () => {
  const available = [1, 2, 3];

  it('opens board 1 for free users when available', () => {
    expect(letBoardLock({}, 1, { isPro: false, available, letMajor: 'LENG' })).toBeNull();
  });

  it('marks unavailable boards as soon', () => {
    expect(letBoardLock({}, 4, { isPro: true, available, letMajor: null })).toBe('soon');
  });

  it('requires Pro from board 2', () => {
    const progress: LetBoardsProgress = { 1: { LGE: done(80), LPE: done(80) } };
    expect(letBoardLock(progress, 2, { isPro: false, available, letMajor: null })).toBe('pro');
  });

  it('requires previous board finished for the current level/major', () => {
    const elemDone: LetBoardsProgress = { 1: { LGE: done(80), LPE: done(80) } };
    expect(letBoardLock(elemDone, 2, { isPro: true, available, letMajor: null })).toBeNull();
    // Switching to Secondary requires the major paper too before Board 2 opens.
    expect(letBoardLock(elemDone, 2, { isPro: true, available, letMajor: 'LENG' })).toBe('previous');

    const secDone: LetBoardsProgress = { 1: { LGE: done(80), LPE: done(80), LENG: done(80) } };
    expect(letBoardLock(secDone, 2, { isPro: true, available, letMajor: 'LENG' })).toBeNull();
  });

  it('advances papers in order LGE -> LPE -> major', () => {
    expect(letNextPaper({}, 1, 'LENG')).toBe('LGE');
    expect(letNextPaper({ 1: { LGE: done(80) } }, 1, 'LENG')).toBe('LPE');
    expect(letNextPaper({ 1: { LGE: done(80), LPE: done(80) } }, 1, null)).toBeNull();
    expect(letNextPaper({ 1: { LGE: done(80), LPE: done(80) } }, 1, 'LENG')).toBe('LENG');
    expect(letBoardDone({ 1: { LGE: done(80), LPE: done(80), LENG: done(80) } }, 1, 'LENG')).toBe(true);
  });
});

describe('letResult (75% average, no paper below 50%)', () => {
  it('passes at 75% average with a 50% paper', () => {
    const r = letResult({ LGE: done(100), LPE: done(75), LENG: done(50) }, 'LENG');
    expect(r.average).toBe(75);
    expect(r.below).toEqual([]);
    expect(r.passed).toBe(true);
  });

  it('fails when one paper is 49% even with a high average', () => {
    const r = letResult({ LGE: done(100), LPE: done(100), LMAT: done(49) }, 'LMAT');
    expect(r.average).toBeGreaterThan(75);
    expect(r.below).toEqual(['LMAT']);
    expect(r.passed).toBe(false);
  });

  it('fails at 74.9% average even when all papers are at least 50%', () => {
    const r = letResult({ LGE: done(749, 1000), LPE: done(749, 1000) }, null);
    expect(r.average).toBe(74.9);
    expect(r.below).toEqual([]);
    expect(r.passed).toBe(false);
  });

  it('has no verdict until all expected papers are done', () => {
    const r = letResult({ LGE: done(90) }, 'LENG');
    expect(r.average).toBeNull();
    expect(r.passed).toBeNull();
  });
});

describe('majorBoardItems', () => {
  it('is deterministic for the same (board, major) and keeps choices unshuffled', () => {
    const bank = makeBank({ easy: 60, medium: 70, hard: 70 }, true);
    const first = majorBoardItems(1, 'LMAT', bank, 120);
    const second = majorBoardItems(1, 'LMAT', bank, 120);
    const otherBoard = majorBoardItems(2, 'LMAT', bank, 120);
    const otherMajor = majorBoardItems(1, 'LENG', bank, 120);

    expect(first.map((q) => q.id)).toEqual(second.map((q) => q.id));
    expect(first.map((q) => q.id)).not.toEqual(otherBoard.map((q) => q.id));
    expect(first.map((q) => q.id)).not.toEqual(otherMajor.map((q) => q.id));
    // Choices are not reshuffled per render.
    for (const q of first) {
      const orig = bank.find((b) => b.id === q.id)!;
      expect(q.options).toEqual(orig.options);
      expect(q.answer).toBe(orig.answer);
      expect(q.select).toEqual(orig.select);
    }
  });

  it('returns min(count, bank.length) items and allows SATA items', () => {
    const bank = makeBank({ easy: 60, medium: 60, hard: 80 }, true);
    expect(majorBoardItems(1, 'LMAT', bank, 120)).toHaveLength(120);
    expect(majorBoardItems(1, 'LTVT', bank, 100)).toHaveLength(100);
    expect(majorBoardItems(1, 'LENG', bank.slice(0, 40), 150)).toHaveLength(40);
    expect(majorBoardItems(1, 'LMAT', bank, 120).some((q) => Array.isArray(q.select))).toBe(true);
  });

  it('picks 30% / 45% / 60% hard items by tier when the bank has enough hard items', () => {
    const bank = makeBank({ easy: 70, medium: 70, hard: 80 });
    const count = 100;
    const hardOf = (qs: Question[]) => qs.filter((q) => q.difficulty === 'hard').length;

    expect(hardOf(majorBoardItems(1, 'LTVT', bank, count))).toBe(30);
    expect(hardOf(majorBoardItems(6, 'LTVT', bank, count))).toBe(45);
    expect(hardOf(majorBoardItems(11, 'LTVT', bank, count))).toBe(60);
  });

  it('falls back to medium/easy when the bank has fewer hard items than the tier target', () => {
    const bank = makeBank({ easy: 60, medium: 60, hard: 15 });
    const items = majorBoardItems(11, 'LTVT', bank, 100);
    expect(items).toHaveLength(100);
    expect(items.filter((q) => q.difficulty === 'hard')).toHaveLength(15);
  });
});
