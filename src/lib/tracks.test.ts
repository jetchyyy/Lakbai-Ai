import { describe, expect, it } from 'vitest';
import { ALL_TRACKS, trackForProfile, trackOf, trackOfSubject } from './tracks';
import { LET_MAJORS } from '../shared/sync-keys';

describe('trackForProfile', () => {
  it('returns only LGE and LPE for Elementary LET (null letMajor)', () => {
    const t = trackForProfile(ALL_TRACKS.let, null);
    expect(t.subjects).toEqual(['LGE', 'LPE']);
    expect(t).not.toBe(ALL_TRACKS.let);
  });

  it('appends the chosen Secondary major to LGE and LPE', () => {
    const t = trackForProfile(ALL_TRACKS.let, 'LMAT');
    expect(t.subjects).toEqual(['LGE', 'LPE', 'LMAT']);
  });

  it('ignores non-LET or invalid major codes and falls back to core LET subjects', () => {
    expect(trackForProfile(ALL_TRACKS.let, 'FAR').subjects).toEqual(['LGE', 'LPE']);
    expect(trackForProfile(ALL_TRACKS.let, 'LGE').subjects).toEqual(['LGE', 'LPE']);
  });

  it('leaves non-LET tracks untouched', () => {
    expect(trackForProfile(ALL_TRACKS.cpa, 'LMAT')).toBe(ALL_TRACKS.cpa);
    expect(trackForProfile(ALL_TRACKS.nle, null)).toBe(ALL_TRACKS.nle);
  });

  it('keeps all 15 subjects on ALL_TRACKS.let and in trackOfSubject', () => {
    trackForProfile(ALL_TRACKS.let, 'LENG');
    expect(ALL_TRACKS.let.subjects).toHaveLength(15);
    for (const major of LET_MAJORS) {
      expect(trackOfSubject(major).id).toBe('let');
    }
    expect(trackOfSubject('LGE').id).toBe('let');
    expect(trackOfSubject('LPE').id).toBe('let');
  });

  it('keeps LET hidden in trackOf until all 15 quiz files exist', () => {
    expect(trackOf('let').id).toBe('cpa');
  });
});
