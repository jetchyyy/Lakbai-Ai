import { type TrackId } from '../shared/sync-keys';

/** App identity. Lakbai AI ("lakbay" = journey) by ODC; CEEPA lives on as the CPA track's nickname. */
export const APP_NAME = 'Lakbai AI';
export const APP_TAGLINE = 'AI-guided License Exam Reviewer';

export function taglineFor(track: { id: TrackId; short: string }): string {
  if (track.id === 'cpa') return 'CEEPA · CPALE';
  if (track.id === 'nle') return 'Nursing · NLE';
  if (track.id === 'nclex') return 'Nursing · NCLEX-RN';
  if (track.id === 'phle') return 'Healthcare · PhLE';
  if (track.id === 'pmle') return 'Healthcare · PmLE';
  if (track.id === 'mtle') return 'Healthcare · MTLE';
  if (track.id === 'crim') return 'Public Safety · CLE';
  if (track.id === 'let') return 'Teaching · LET';
  if (track.id === 'civil') return 'Engineering · CELE';
  if (track.id === 'ree') return 'Engineering · REELE';
  if (track.id === 'rme') return 'Engineering · RMELE';
  if (track.id === 'mech') return 'Engineering · MELE';
  if (track.id === 'cse') return 'Government · CSE';
  if (track.id === 'dl') return 'Driving · LTO Exam';
  return `${track.short} Reviewer`;
}
