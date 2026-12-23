import { describe, expect, it } from 'vitest';
import { ACCOUNTING_TRACKS, gamesFor, isAccountingTrack } from './catalog';

const ACCOUNTING_ONLY_IDS = ['bir-forms', 'journal', 'spot-the-error'];
const NURSING_ONLY_IDS = ['dosage-drill', 'lab-values', 'priority-call'];

describe('gamesFor', () => {
  it('includes accounting-only games and excludes nursing games for every accounting track', () => {
    for (const trackId of ACCOUNTING_TRACKS) {
      expect(isAccountingTrack(trackId)).toBe(true);
      const ids = gamesFor(trackId).map((g) => g.id);
      for (const id of ACCOUNTING_ONLY_IDS) expect(ids).toContain(id);
      for (const id of NURSING_ONLY_IDS) expect(ids).not.toContain(id);
    }
  });

  it('excludes accounting-only games and includes the nursing games for nle', () => {
    expect(isAccountingTrack('nle')).toBe(false);
    const nleGames = gamesFor('nle');
    const ids = nleGames.map((g) => g.id);

    for (const id of ACCOUNTING_ONLY_IDS) expect(ids).not.toContain(id);
    for (const id of NURSING_ONLY_IDS) {
      const entry = nleGames.find((g) => g.id === id);
      expect(entry).toBeDefined();
      expect(entry?.tracks).toEqual(['nle', 'nclex']);
    }
  });

  it('opens the nursing games for nclex and keeps accounting games out', () => {
    const ids = gamesFor('nclex').map((g) => g.id);
    for (const id of NURSING_ONLY_IDS) expect(ids).toContain(id);
    for (const id of ACCOUNTING_ONLY_IDS) expect(ids).not.toContain(id);
  });

  it('excludes accounting-only and nursing-only games for let', () => {
    expect(isAccountingTrack('let')).toBe(false);
    const ids = gamesFor('let').map((g) => g.id);
    for (const id of ACCOUNTING_ONLY_IDS) expect(ids).not.toContain(id);
    for (const id of [...NURSING_ONLY_IDS, 'delegation-desk']) expect(ids).not.toContain(id);
  });

  it('keeps generic games available across all tracks', () => {
    for (const trackId of [...ACCOUNTING_TRACKS, 'nle', 'nclex', 'let'] as const) {
      const ids = gamesFor(trackId).map((g) => g.id);
      expect(ids).toContain('daily');
      expect(ids).toContain('boss');
      expect(ids).toContain('run');
      expect(ids).toContain('crossword');
      expect(ids).toContain('term-guess');
    }
  });
});
