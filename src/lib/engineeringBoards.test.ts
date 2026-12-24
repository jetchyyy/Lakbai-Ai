import { describe, expect, it } from 'vitest';
import { availableEngineeringBoards } from '../data/mockBoards/engineering';
import { isSyncedKey } from '../shared/sync-keys';
import { ENGINEERING_BOARD_IDS, engineeringBoards, type EngineeringProgress } from './engineeringBoards';
import type { PaperProgress } from './mockBoards';
import { ALL_TRACKS } from './tracks';

const done = (score: number, total = 100): PaperProgress => ({ answers: {}, startedAt: 0, finishedAt: 1, score, total });
const opts = { isPro: true, available: [1, 2, 3] };
const civil = engineeringBoards('civil');
const board = (cstr: number, cmst: number, chge: number) => ({ CSTR: done(cstr), CMST: done(cmst), CHGE: done(chge) });

describe.each(ENGINEERING_BOARD_IDS)('%s boards', (id) => {
  const b = engineeringBoards(id);
  const { mock, subjects } = ALL_TRACKS[id];

  it('cover the license papers once, with names, numbers and a synced key', () => {
    expect(b.papers).toEqual(subjects);
    expect(b.papers.every((p) => b.paperNames[p])).toBe(true);
    expect(isSyncedKey(b.storageKey)).toBe(true);
    expect(b.papers.map(b.items)).toEqual(subjects.map((p) => mock.papers![p]));
    expect(b.papers.map(b.seconds)).toEqual(subjects.map((p) => mock.paperMinutes![p]! * 60));
    expect(Object.values(b.weights).reduce((x, y) => x + y)).toBe(100);
    expect([b.passAverage, b.passMinimum]).toEqual([70, 50]);
    expect([1, 2, 3].map(b.tier)).toEqual([1, 2, 3]);
  });

  it('takes papers in exam order and is done after the last', () => {
    const progress: EngineeringProgress = { 1: {} };
    for (const p of b.papers) {
      expect(b.nextPaper(progress, 1)).toBe(p);
      expect(b.done(progress, 1)).toBe(false);
      expect(b.result(progress[1])).toMatchObject({ average: null, passed: null });
      progress[1][p] = done(70);
    }
    expect(b.nextPaper(progress, 1)).toBeNull();
    expect(b.done(progress, 1)).toBe(true);
    expect(b.result(progress[1])).toMatchObject({ average: 70, passed: true });
  });
});

describe('locks and clock', () => {
  it('is soon, then pro, then needs the previous board', () => {
    expect(civil.lock({}, 1, { isPro: true, available: [] })).toBe('soon');
    expect(civil.lock({}, 1, { ...opts, isPro: false })).toBeNull();
    expect(civil.lock({}, 2, { ...opts, isPro: false })).toBe('pro');
    expect(civil.lock({}, 2, opts)).toBe('previous');
    expect(civil.lock({ 1: board(1, 1, 1) }, 2, opts)).toBeNull();
    expect(civil.lock({ 1: board(1, 1, 1) }, 3, opts)).toBe('previous');
  });

  it('keeps the clock running from startedAt while the app is closed', () => {
    expect(civil.secondsLeft({ startedAt: 1000 }, 'CHGE', 1000 + 3600_000)).toBe(3 * 3600);
    expect(civil.secondsLeft({ startedAt: 0 }, 'CSTR', 7 * 3600_000)).toBe(0);
  });

  it('keeps Civil’s key, so saved progress survives', () => {
    expect(civil.storageKey).toBe('cpa-civil-mock-boards');
    expect(availableEngineeringBoards('civil')).toEqual([1, 2, 3]);
  });
});

describe('weighted results', () => {
  it('weights Civil 35/35/30', () => {
    // (90*35 + 70*35 + 50*30) / 100 = 71; a plain average would be 70.
    expect(civil.result(board(90, 70, 50))).toMatchObject({ average: 71, passed: true });
  });

  it('weights Electrical 25/30/45 and Master Electrician 50/50', () => {
    // (100*25 + 80*30 + 50*45) / 100 = 71.5
    expect(engineeringBoards('ree').result({ EMAT: done(100), ESAS: done(80), EEPS: done(50) })).toMatchObject({ average: 71.5, passed: true });
    expect(engineeringBoards('rme').result({ MTEC: done(45, 50), MPEC: done(24, 50) })).toMatchObject({ average: 69, passed: false, below: ['MPEC'] });
  });

  it('fails 80/80/49 on the paper floor', () => {
    expect(civil.result(board(80, 80, 49))).toMatchObject({ average: 70.7, passed: false, below: ['CHGE'] });
  });

  it('never rounds a result under 70 up to a pass', () => {
    // The closest score short of 70 with 75/75/50 items: 51/75, 50/75, 38/50 = 69.93%.
    const r = civil.result({ CSTR: done(51, 75), CMST: done(50, 75), CHGE: done(38, 50) });
    expect(r.average).toBeLessThan(70);
    expect(r.passed).toBe(false);
  });
});
