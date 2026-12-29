import { describe, expect, it } from 'vitest';
import { PHARMACY_BOARD_COUNT, PHARMACY_BOARDS_KEY, PHARMACY_DAYS, PHARMACY_PAPERS, pharmacyBoards, type PharmacyProgress } from './pharmacyBoards';

describe('pharmacyBoards', () => {
  const boards = pharmacyBoards();
  const done = (score: number) => ({ answers: {}, startedAt: 0, finishedAt: 1, score, total: 100 });

  it('defines 3 fixed 2-day 6-module boards', () => {
    expect(PHARMACY_BOARD_COUNT).toBe(3);
    expect(PHARMACY_BOARDS_KEY).toBe('cpa-phle-mock-boards');
    expect(PHARMACY_DAYS).toHaveLength(2);
    expect(PHARMACY_DAYS[0].papers).toEqual(['PCHEM', 'PCOG', 'PPRAC']);
    expect(PHARMACY_DAYS[1].papers).toEqual(['PCOL', 'PCEUT', 'PQAQC']);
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
    const passing: PharmacyProgress[string] = Object.fromEntries(PHARMACY_PAPERS.map((p) => [p, done(75)]));
    expect(boards.result(passing).passed).toBe(true);

    // Weighted average >= 75 (80*0.2 + 80*0.15 + 80*0.175 + 80*0.15 + 80*0.175 + 49*0.15 = 75.35) but PQAQC < 50 -> fail
    const belowFloor: PharmacyProgress[string] = {
      ...Object.fromEntries(['PCHEM', 'PCOG', 'PPRAC', 'PCOL', 'PCEUT'].map((p) => [p, done(80)])),
      PQAQC: done(49),
    };
    const res = boards.result(belowFloor);
    expect(res.average).toBe(75.4);
    expect(res.passed).toBe(false);
  });
});
