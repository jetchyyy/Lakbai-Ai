import { TRACK_SWITCH_DAYS, isEngineeringTrack, isGovernmentTrack, isHealthcareTrack, isNonAccountingTrack, isTeachingTrack } from '../shared/sync-keys';
import type { Track } from './tracks';

const MS_PER_DAY = 86_400_000;

export interface LicenseGroup {
  id: 'accounting' | 'healthcare' | 'teaching' | 'engineering' | 'government';
  label: string;
  tracks: Track[];
}

/** Groups available tracks into Accounting (CPALE + certifications), Healthcare (NLE, NCLEX-RN, PhLE, PmLE), Teaching (LET), Engineering (Civil, Electrical, Master Electrician, Mechanical), and Government (Civil Service). */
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
