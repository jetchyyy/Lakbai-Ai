import { describe, expect, it } from 'vitest';
import { canSwitch, formatSwitchDate, groupTracks, nextSwitchDate } from './licenses';
import type { Track } from './tracks';

const makeTrack = (id: Track['id'], name: string): Track => ({
  id,
  name,
  short: id.toUpperCase(),
  issuer: 'Test',
  subjects: [],
  mock: { items: 50, minutes: 90, passing: 70 },
});

describe('groupTracks', () => {
  it('groups accounting tracks separately from healthcare when both are present', () => {
    const tracks = [makeTrack('cpa', 'CPA'), makeTrack('ctt', 'CTT'), makeTrack('nle', 'NLE'), makeTrack('phle', 'PhLE'), makeTrack('pmle', 'PmLE')];
    const groups = groupTracks(tracks);
    expect(groups.map((g) => ({ id: g.id, label: g.label, ids: g.tracks.map((t) => t.id) }))).toEqual([
      { id: 'accounting', label: 'Accounting', ids: ['cpa', 'ctt'] },
      { id: 'healthcare', label: 'Healthcare', ids: ['nle', 'phle', 'pmle'] },
    ]);
  });

  it('omits the healthcare group when no healthcare tracks are available', () => {
    const tracks = [makeTrack('cpa', 'CPA'), makeTrack('cb', 'CB')];
    const groups = groupTracks(tracks);
    expect(groups).toHaveLength(1);
    expect(groups[0].id).toBe('accounting');
    expect(groups[0].tracks.map((t) => t.id)).toEqual(['cpa', 'cb']);
  });

  it('puts Civil in an Engineering group, not Accounting', () => {
    const groups = groupTracks([makeTrack('cpa', 'CPA'), makeTrack('civil', 'CELE')]);
    expect(groups.map((g) => [g.id, g.label, g.tracks.map((t) => t.id)])).toEqual([
      ['accounting', 'Accounting', ['cpa']],
      ['engineering', 'Engineering', ['civil']],
    ]);
  });

  it('returns an empty list for empty input', () => {
    expect(groupTracks([])).toEqual([]);
  });
});

describe('nextSwitchDate and canSwitch', () => {
  it('allows switching when trackChangedAt is missing or invalid', () => {
    const now = new Date('2026-12-15T00:00:00Z');
    expect(nextSwitchDate(null, now)).toBeNull();
    expect(nextSwitchDate(undefined, now)).toBeNull();
    expect(nextSwitchDate('not-a-date', now)).toBeNull();
    expect(canSwitch(null, now)).toBe(true);
  });

  it('blocks switching within 30 days and returns the unlock date', () => {
    const changedAt = '2026-12-15T04:00:00Z';
    const tenDaysLater = new Date('2026-12-25T04:00:00Z');
    const unlock = nextSwitchDate(changedAt, tenDaysLater);
    expect(unlock).not.toBeNull();
    expect(formatSwitchDate(unlock!)).toBe('Jan 14, 2027');
    expect(canSwitch(changedAt, tenDaysLater)).toBe(false);
  });

  it('allows switching exactly 30 days after the last change', () => {
    const changedAt = '2026-12-15T04:00:00Z';
    const thirtyDaysLater = new Date('2027-01-14T04:00:00Z');
    expect(nextSwitchDate(changedAt, thirtyDaysLater)).toBeNull();
    expect(canSwitch(changedAt, thirtyDaysLater)).toBe(true);
  });
});
