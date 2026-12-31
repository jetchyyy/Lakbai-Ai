import { describe, expect, it } from 'vitest';
import { TWO_DAY_BOARD_COUNT, twoDayBoards, twoDayPapers, type TwoDayProgress } from './twoDayBoards';
import { availableTwoDayBoards, loadTwoDayPaper } from '../data/mockBoards/twoDay';

describe('twoDayBoards (PhLE)', () => {
  const boards = twoDayBoards('phle');
  const PHARMACY_PAPERS = twoDayPapers('phle');
  const done = (score: number) => ({ answers: {}, startedAt: 0, finishedAt: 1, score, total: 100 });

  it('defines 3 fixed 2-day 6-module boards', () => {
    expect(TWO_DAY_BOARD_COUNT).toBe(3);
    expect(boards.storageKey).toBe('cpa-phle-mock-boards');
    expect(boards.days).toHaveLength(2);
    expect(boards.days[0].papers).toEqual(['PCHEM', 'PCOG', 'PPRAC']);
    expect(boards.days[1].papers).toEqual(['PCOL', 'PCEUT', 'PQAQC']);
    expect(PHARMACY_PAPERS).toEqual(['PCHEM', 'PCOG', 'PPRAC', 'PCOL', 'PCEUT', 'PQAQC']);
    expect(boards.totalItems).toBe(600);
    expect(boards.passAverage).toBe(75);
    expect(boards.passMinimum).toBe(50);
  });

  it('makes Board 1 free and Boards 2-3 Pro, unlocking sequentially', () => {
    const avail = [1, 2, 3];
    expect(boards.lock({}, 1, { isPro: false, available: avail })).toBeNull();
    expect(boards.lock({}, 2, { isPro: false, available: avail })).toBe('pro');
    expect(boards.lock({}, 2, { isPro: true, available: avail })).toBe('previous');
    expect(boards.lock({}, 3, { isPro: true, available: avail })).toBe('previous');
    expect(boards.lock({}, 1, { isPro: true, available: [] })).toBe('soon');
  });

  it('scores weighted average (75% GWA, 50% floor)', () => {
    const passing: TwoDayProgress[string] = Object.fromEntries(PHARMACY_PAPERS.map((p) => [p, done(75)]));
    expect(boards.result(passing).passed).toBe(true);

    // Weighted average >= 75 (80*0.2 + 80*0.15 + 80*0.175 + 80*0.15 + 80*0.175 + 49*0.15 = 75.35) but PQAQC < 50 -> fail
    const belowFloor: TwoDayProgress[string] = {
      ...Object.fromEntries(['PCHEM', 'PCOG', 'PPRAC', 'PCOL', 'PCEUT'].map((p) => [p, done(80)])),
      PQAQC: done(49),
    };
    const res = boards.result(belowFloor);
    expect(res.average).toBe(75.4);
    expect(res.passed).toBe(false);
  });
});

describe('twoDayBoards (PmLE)', () => {
  const boards = twoDayBoards('pmle');
  const done = (score: number, total = 100) => ({ answers: {}, startedAt: 0, finishedAt: 1, score, total });
  const saved = (devp: number, abnp: number, iops: number, psas: number) => ({ DEVP: done(devp), ABNP: done(abnp), IOPS: done(iops), PSAS: done(psas, 130) });

  it('has two days, 430 items, weights 20/20/20/40 and its own storage key', () => {
    expect(boards.storageKey).toBe('cpa-pmle-mock-boards');
    expect(boards.days.map((d) => d.papers)).toEqual([['DEVP', 'ABNP'], ['IOPS', 'PSAS']]);
    expect(boards.totalItems).toBe(430);
    expect(boards.weights).toEqual({ DEVP: 20, ABNP: 20, IOPS: 20, PSAS: 40 });
    expect([boards.passAverage, boards.passMinimum]).toEqual([75, 60]);
    expect(boards.seconds('PSAS')).toBe(3 * 60 * 60);
    expect(boards.tiered).toBe(false);
  });

  it('explains the retake rule only when the average passes and a subject is under 60', () => {
    const note = (r: ReturnType<typeof boards.result>) => boards.resultNote!(r);
    const retake = boards.result(saved(90, 55, 90, 117));
    expect(retake.passed).toBe(false);
    expect(note(retake)).toMatch(/RA 10029 \(Sec\. 18\).*only ABNP within two years.*75% in it/);
    expect(note(boards.result(saved(80, 80, 80, 104)))).toBeNull(); // passed
    expect(note(boards.result(saved(60, 55, 60, 78)))).toBeNull(); // average under 75
    expect(twoDayBoards('phle').resultNote).toBeUndefined();
  });

  it('lists only boards whose four papers exist, each with the official item counts', async () => {
    for (const board of availableTwoDayBoards('pmle')) {
      for (const paper of boards.papers) {
        const items = await loadTwoDayPaper('pmle', board, paper);
        expect(items.length, `${board} ${paper}`).toBe(boards.items(paper));
        const prefix = `${paper.toLowerCase()}-b${String(board).padStart(2, '0')}-`;
        expect(items.every((q) => q.id.startsWith(prefix)), `${board} ${paper}`).toBe(true);
      }
    }
  });
});

describe('three-day boards (Criminology)', () => {
  const boards = twoDayBoards('crim');
  const done = (score: number) => ({ answers: {}, startedAt: 0, finishedAt: 1, score, total: 100 });
  const saved = (scores: number[]) => Object.fromEntries(boards.papers.map((p, i) => [p, done(scores[i])]));

  it('covers six papers over three days, 600 items, not tiered', () => {
    expect(boards.days.map((d) => d.papers)).toEqual([['CLAJ', 'LEAD'], ['CDIN', 'FSCI'], ['CRIM', 'CORA']]);
    expect([boards.totalItems, boards.passAverage, boards.passMinimum, boards.tiered]).toEqual([600, 75, 60, false]);
    expect(boards.seconds('CLAJ')).toBe(12600);
    expect(boards.seconds('CORA')).toBe(9000);
  });

  it('explains a deferred result, and only that', () => {
    const note = (scores: number[]) => boards.resultNote!(boards.result(saved(scores)));
    expect(note([90, 90, 90, 90, 90, 59])).toMatch(/deferred.*only CORA.*at least 80%/s);
    expect(note([100, 59, 100, 59, 100, 59])).toMatch(/three or more subjects/);
    expect(note([80, 80, 80, 80, 80, 80])).toBeNull();
    expect(note([60, 60, 60, 60, 60, 50])).toBeNull();
  });

  it('has every paper of each published board at the official size, with unique ids', async () => {
    const seen = new Set<string>();
    for (const board of availableTwoDayBoards('crim')) {
      for (const paper of boards.papers) {
        const items = await loadTwoDayPaper('crim', board, paper);
        expect(items, `${board} ${paper}`).toHaveLength(boards.items(paper));
        for (const q of items) {
          expect(seen.has(q.id), q.id).toBe(false);
          seen.add(q.id);
        }
      }
    }
    expect(availableTwoDayBoards('crim')).toContain(1);
  });
});

describe('two-day boards (MedTech)', () => {
  const boards = twoDayBoards('mtle');
  const done = (score: number) => ({ answers: {}, startedAt: 0, finishedAt: 1, score, total: 100 });
  const saved = (scores: number[]) => Object.fromEntries(boards.papers.map((p, i) => [p, done(scores[i])]));

  it('covers six papers over two days, 600 items, 120 min each, not tiered', () => {
    expect(boards.days.map((d) => d.papers)).toEqual([['CCHE', 'MICP', 'CMIC'], ['HEMA', 'BBSR', 'HIST']]);
    expect([boards.totalItems, boards.passAverage, boards.passMinimum, boards.tiered]).toEqual([600, 75, 50, false]);
    expect(boards.seconds('CCHE')).toBe(7200);
    expect(boards.seconds('HIST')).toBe(7200);
  });

  it('adds the RA 5527 60%-by-weight caution and 70% MLT eligibility note', () => {
    const note = (scores: number[]) => boards.resultNote!(boards.result(saved(scores)));
    expect(note([70, 70, 95, 70, 95, 95])).toMatch(/60% or more.*below 75%/);
    expect(note([72, 72, 72, 72, 72, 72])).toMatch(/70%.*Medical Laboratory Technician/);
    expect(note([100, 100, 49, 100, 100, 100])).toMatch(/70%.*Medical Laboratory Technician/);
    expect(note([65, 65, 65, 65, 65, 65])).toBeNull();
    expect(note([80, 80, 80, 80, 80, 80])).toBeNull();
  });
});
