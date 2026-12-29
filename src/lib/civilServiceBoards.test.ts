import { describe, expect, it } from 'vitest';
import { availableCseBoards, loadCsePaper } from '../data/mockBoards/cse';
import { loadBoardQuestions } from '../data/boardQuestions';
import { boardItems } from '../data/boardItems';
import { quickGameItems } from '../data/questionBank';
import type { Question } from '../types';
import { cseSubjects } from './civilService';
import { CSE_BOARD_COUNT, CSE_BOARDS_KEY, civilServiceBoards, subtestScores, type CseProgress } from './civilServiceBoards';
import { isSyncedKey } from '../shared/sync-keys';
import sql from '../../supabase/migrations/20261230000000_civil_service_track.sql?raw';

describe('civil service mock boards', () => {
  const prof = civilServiceBoards('prof');
  const sub = civilServiceBoards('sub');
  const done = (score: number, total: number) => ({ answers: {}, startedAt: 0, finishedAt: 1, score, total });

  it('defines 3 boards with one paper per level', () => {
    expect(CSE_BOARD_COUNT).toBe(3);
    expect(isSyncedKey(CSE_BOARDS_KEY)).toBe(true);
    expect([prof.paper, prof.totalItems, prof.seconds]).toEqual(['CSPRO', 150, 190 * 60]);
    expect([sub.paper, sub.totalItems, sub.seconds]).toEqual(['CSSUB', 145, 160 * 60]);
  });

  it('keeps progress per level and unlocks in order', () => {
    const progress: CseProgress = { 1: { CSPRO: done(120, 150) } };
    const opts = { isPro: true, available: [1, 2, 3] };
    expect(prof.lock(progress, 2, opts)).toBeNull();
    expect(sub.lock(progress, 2, opts)).toBe('previous');
    expect(prof.lock(progress, 2, { ...opts, isPro: false })).toBe('pro');
    expect(prof.lock({}, 1, { isPro: false, available: [] })).toBe('soon');
  });

  it('passes at 80 with no per-subtest minimum', () => {
    expect(sub.result({ CSSUB: done(116, 145) })).toMatchObject({ passed: true, average: 80, below: [] });
    expect(prof.result({ CSPRO: done(119, 150) }).passed).toBe(false);
  });

  it('scores each subtest in paper order', () => {
    const items = [{ id: 'verb-b01-001' }, { id: 'verb-b01-002' }, { id: 'numa-b01-001' }];
    expect(subtestScores(items, (_, i) => i !== 1)).toEqual({ VERB: { score: 1, total: 2 }, NUMA: { score: 1, total: 1 } });
  });

  it('lists a board for a level once that level\'s subtests exist, and works with none', async () => {
    const files = (names: string[]) => names.map((n) => `./cse/board-01/${n}.json`);
    expect(availableCseBoards(cseSubjects('prof'), [])).toEqual([]);
    expect(availableCseBoards(cseSubjects('prof'), files(['verb', 'numa', 'anly', 'ginf']))).toEqual([1]);
    expect(availableCseBoards(cseSubjects('sub'), files(['verb', 'numa', 'anly', 'ginf']))).toEqual([]);
    await expect(loadCsePaper(99, cseSubjects('prof'))).rejects.toThrow();
    await loadBoardQuestions(['verb-b99-001']);
    expect(boardItems.has('verb-b99-001')).toBe(false);
  });

  it('keeps long, drawn and computation items out of quick games', () => {
    const q = (id: string, extra: Partial<Question> = {}) => ({ id, question: 'Short', category: 'theory', ...extra }) as Question;
    const pool = [
      q('verb-001'),
      q('verb-002', { question: 'x'.repeat(281) }),
      q('anly-001', { figure: {} as Question['figure'] }),
      q('numa-001', { category: 'problem' }),
      q('far-001', { category: 'problem' }),
    ];
    expect(quickGameItems(pool).map((x) => x.id)).toEqual(['verb-001', 'far-001']);
  });
});

describe('civil service migration', () => {
  it('keeps the earlier licenses and grants the level column', () => {
    for (const t of ['phle', 'mech', 'cse']) expect(sql).toContain(`'${t}'`);
    expect(sql).toContain('grant insert (cse_level) on table public.profiles to authenticated;');
    expect(sql).toContain('grant update (cse_level) on table public.profiles to authenticated;');
    expect(sql).toContain("check (cse_level in ('prof', 'sub'))");
    expect(sql).not.toContain('push_tick(');
  });
});
