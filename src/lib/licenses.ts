import { TRACK_SWITCH_DAYS, isCriminologyTrack, isDrivingTrack, isEngineeringTrack, isGovernmentTrack, isHealthcareTrack, isNonAccountingTrack, isTeachingTrack, type TrackId } from '../shared/sync-keys';
import type { Track } from './tracks';

const MS_PER_DAY = 86_400_000;

export interface LicenseGroup {
  id: 'accounting' | 'healthcare' | 'teaching' | 'engineering' | 'government' | 'public-safety' | 'driving';
  label: string;
  tracks: Track[];
}

/** Groups available tracks into Accounting (CPALE + certifications), Healthcare (NLE, NCLEX-RN, PhLE, PmLE), Teaching (LET), Engineering (Civil, Electrical, Master Electrician, Mechanical), Government (Civil Service), Public Safety (Criminology), and Driving (LTO Driver's License). */
export function groupTracks(tracks: readonly Track[]): LicenseGroup[] {
  const accounting = tracks.filter((t) => !isNonAccountingTrack(t.id));
  const healthcare = tracks.filter((t) => isHealthcareTrack(t.id));
  const teaching = tracks.filter((t) => isTeachingTrack(t.id));
  const engineering = tracks.filter((t) => isEngineeringTrack(t.id));
  const groups: LicenseGroup[] = [];
  if (accounting.length > 0) groups.push({ id: 'accounting', label: 'Accounting', tracks: accounting });
  if (healthcare.length > 0) groups.push({ id: 'healthcare', label: 'Healthcare', tracks: healthcare });
  if (teaching.length > 0) groups.push({ id: 'teaching', label: 'Teaching', tracks: teaching });
  if (engineering.length > 0) groups.push({ id: 'engineering', label: 'Engineering', tracks: engineering });
  const government = tracks.filter((t) => isGovernmentTrack(t.id));
  if (government.length > 0) groups.push({ id: 'government', label: 'Government', tracks: government });
  const publicSafety = tracks.filter((t) => isCriminologyTrack(t.id));
  if (publicSafety.length > 0) groups.push({ id: 'public-safety', label: 'Public Safety', tracks: publicSafety });
  const driving = tracks.filter((t) => isDrivingTrack(t.id));
  if (driving.length > 0) groups.push({ id: 'driving', label: 'Driving', tracks: driving });
  return groups;
}

/**
 * Date when the user may switch licenses again, or `null` if switching is allowed now
 * (first-ever switch, invalid timestamp, or at least 30 days have passed).
 */
export function nextSwitchDate(trackChangedAt: string | null | undefined, now = new Date()): Date | null {
  if (!trackChangedAt) return null;
  const changed = new Date(trackChangedAt);
  if (Number.isNaN(changed.getTime())) return null;
  const unlock = new Date(changed.getTime() + TRACK_SWITCH_DAYS * MS_PER_DAY);
  return unlock.getTime() > now.getTime() ? unlock : null;
}

/** Whether the user is allowed to switch licenses at `now`. */
export function canSwitch(trackChangedAt: string | null | undefined, now = new Date()): boolean {
  return nextSwitchDate(trackChangedAt, now) === null;
}

/** Formats a switch-unlock date in `en-PH` (e.g. "Jan 14, 2027"). */
export function formatSwitchDate(date: Date): string {
  return date.toLocaleDateString('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Asia/Manila',
  });
}

/** The Driver's License track, which people open for days or weeks and then go back from. */
const DL: TrackId = 'dl';

/** The parts of a profile the switch rule reads. Mirrors profiles.track, track_changed_at and track_before_dl. */
export interface SwitchState {
  track: TrackId;
  trackChangedAt?: string | null;
  trackBeforeDl?: TrackId | null;
}

/**
 * Switching to `to` is free (no 30-day wait, and it does not restart the wait) when it
 * opens Driver's License from another license, or goes from Driver's License back to the
 * license the person came from. Mirrors guard_track_change in the database.
 */
export function isFreeSwitch(state: SwitchState, to: TrackId): boolean {
  if (to === state.track) return false;
  if (to === DL) return true;
  return state.track === DL && Boolean(state.trackBeforeDl) && to === state.trackBeforeDl;
}

/** Date the person may switch to `to`, or `null` if they can now (free switches never wait). */
export function nextSwitchDateFor(state: SwitchState, to: TrackId, now = new Date()): Date | null {
  return isFreeSwitch(state, to) ? null : nextSwitchDate(state.trackChangedAt, now);
}

/**
 * The profile after switching to `to` (the database does this in guard_track_change).
 * Free switches leave `trackChangedAt` alone, so going through Driver's License never
 * restarts or skips the 30-day wait. Entering it remembers where the person came from.
 */
export function applySwitch(state: SwitchState, to: TrackId, now = new Date()): SwitchState {
  if (to === state.track) return state;
  const free = isFreeSwitch(state, to);
  return {
    track: to,
    trackChangedAt: free ? (state.trackChangedAt ?? null) : now.toISOString(),
    trackBeforeDl: to === DL ? state.track : null,
  };
}
