import { describe, expect, it } from 'vitest';
import { applySwitch, canSwitch, formatSwitchDate, groupTracks, isFreeSwitch, nextSwitchDate, nextSwitchDateFor, type SwitchState } from './licenses';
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

describe('driving group', () => {
  it('lists Driver\'s License in its own Driving group, after Government', () => {
    const groups = groupTracks([makeTrack('cpa', 'CPA'), makeTrack('mtle', 'MTLE'), makeTrack('cse', 'CSE'), makeTrack('crim', 'CLE'), makeTrack('dl', "Driver's License")]);
    expect(groups.map((g) => ({ id: g.id, label: g.label, ids: g.tracks.map((t) => t.id) }))).toEqual([
      { id: 'accounting', label: 'Accounting', ids: ['cpa'] },
      { id: 'healthcare', label: 'Healthcare', ids: ['mtle'] },
      { id: 'government', label: 'Government', ids: ['cse'] },
      { id: 'public-safety', label: 'Public Safety', ids: ['crim'] },
      { id: 'driving', label: 'Driving', ids: ['dl'] },
    ]);
  });
});

describe("the Driver's License switch rule", () => {
  const now = new Date('2027-02-10T00:00:00Z');
  const daysAgo = (n: number) => new Date(now.getTime() - n * 86_400_000).toISOString();
  const locked = (track: SwitchState['track'], trackBeforeDl: SwitchState['trackBeforeDl'] = null): SwitchState => ({ track, trackChangedAt: daysAgo(5), trackBeforeDl });

  it('opening dl from another license is free, even inside the 30 days', () => {
    expect(isFreeSwitch(locked('nle'), 'dl')).toBe(true);
    expect(nextSwitchDateFor(locked('nle'), 'dl', now)).toBeNull();
    expect(nextSwitchDateFor(locked('nle'), 'cpa', now)).not.toBeNull(); // a normal switch still waits
  });

  it('going back from dl is free only to the license the person came from', () => {
    const inDl = locked('dl', 'nle');
    expect(isFreeSwitch(inDl, 'nle')).toBe(true);
    expect(nextSwitchDateFor(inDl, 'nle', now)).toBeNull();
    expect(isFreeSwitch(inDl, 'cpa')).toBe(false);
    expect(nextSwitchDateFor(inDl, 'cpa', now)).not.toBeNull();
  });

  it('someone who signed up on dl has no way back and switches normally (first switch free)', () => {
    const fresh: SwitchState = { track: 'dl', trackChangedAt: null, trackBeforeDl: null };
    expect(isFreeSwitch(fresh, 'nle')).toBe(false);
    expect(nextSwitchDateFor(fresh, 'nle', now)).toBeNull(); // no earlier switch, so allowed
    const after = applySwitch(fresh, 'nle', now);
    expect(after).toEqual({ track: 'nle', trackChangedAt: now.toISOString(), trackBeforeDl: null });
    // ...and then the next normal switch waits
    expect(nextSwitchDateFor(after, 'cpa', now)).not.toBeNull();
  });

  it('free moves never touch trackChangedAt and remember or clear the previous license', () => {
    const start = locked('nle');
    const inDl = applySwitch(start, 'dl', now);
    expect(inDl).toEqual({ track: 'dl', trackChangedAt: start.trackChangedAt, trackBeforeDl: 'nle' });
    const back = applySwitch(inDl, 'nle', now);
    expect(back).toEqual({ track: 'nle', trackChangedAt: start.trackChangedAt, trackBeforeDl: null });
  });

  it('bouncing through dl cannot dodge the 30 days', () => {
    // Switched 5 days ago: locked. Going via dl to a third license must still wait.
    const viaDl = applySwitch(locked('cpa'), 'dl', now);
    expect(nextSwitchDateFor(viaDl, 'nle', now)).not.toBeNull();
    expect(nextSwitchDateFor(viaDl, 'cpa', now)).toBeNull(); // only back to cpa
    // The wait ends on the same day as without dl.
    expect(nextSwitchDate(viaDl.trackChangedAt, now)?.getTime()).toBe(nextSwitchDate(locked('cpa').trackChangedAt, now)?.getTime());
    // Repeated bouncing changes nothing.
    let s: SwitchState = locked('cpa');
    for (let i = 0; i < 5; i++) s = applySwitch(applySwitch(s, 'dl', now), 'cpa', now);
    expect(s).toEqual({ ...locked('cpa'), trackBeforeDl: null });
  });

  it('bouncing through dl cannot restart the 30 days either', () => {
    // Switched 40 days ago (free to switch). Opening dl and going back must not start a new wait.
    const old: SwitchState = { track: 'cpa', trackChangedAt: daysAgo(40), trackBeforeDl: null };
    const back = applySwitch(applySwitch(old, 'dl', now), 'cpa', now);
    expect(canSwitch(back.trackChangedAt, now)).toBe(true);
    // From dl to a third license is a normal switch and does start the wait.
    const third = applySwitch(applySwitch(old, 'dl', now), 'nle', now);
    expect(third).toEqual({ track: 'nle', trackChangedAt: now.toISOString(), trackBeforeDl: null });
    expect(canSwitch(third.trackChangedAt, now)).toBe(false);
  });

  it('a switch to the same license changes nothing', () => {
    const s = locked('dl', 'nle');
    expect(isFreeSwitch(s, 'dl')).toBe(false);
    expect(applySwitch(s, 'dl', now)).toBe(s);
  });
});
