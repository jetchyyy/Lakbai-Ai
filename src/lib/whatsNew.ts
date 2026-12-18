import { useSyncExternalStore } from 'react';
import { WHATS_NEW, type WhatsNewEntry } from '../data/whatsNew';
import type { Features, TrackId } from '../shared/sync-keys';
import { useSession } from './auth';
import { useTrack } from './tracks';

const SEEN_KEY = 'lakbai-whats-new-seen';
const CHANGED = 'lakbai-whats-new-seen-changed';

/** Entries for this license and account, newest first. */
export function entriesFor(
  track: TrackId,
  features: Features | null | undefined,
  entries: WhatsNewEntry[] = WHATS_NEW,
): WhatsNewEntry[] {
  return entries
    .filter((e) => (!e.tracks || e.tracks.includes(track)) && (!e.feature || Boolean(features?.[e.feature])))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Comma-separated ids seen on this device. */
export function readSeen(): string {
  try {
    return localStorage.getItem(SEEN_KEY) ?? '';
  } catch {
    return '';
  }
}

const seenIds = (raw: string) => new Set(raw.split(',').filter(Boolean));

/** True when one of `entries` hasn't been seen on this device. */
export function hasUnseen(entries: WhatsNewEntry[], seenRaw: string): boolean {
  const seen = seenIds(seenRaw);
  return entries.some((e) => !seen.has(e.id));
}

/** Marks these entries as seen on this device. */
export function markSeen(entries: WhatsNewEntry[]): void {
  const seen = seenIds(readSeen());
  const before = seen.size;
  for (const e of entries) seen.add(e.id);
  if (seen.size === before) return;
  // Keep only ids that still exist, so the value doesn't grow forever.
  const live = new Set(WHATS_NEW.map((e) => e.id));
  try {
    localStorage.setItem(SEEN_KEY, [...seen].filter((id) => live.has(id)).join(','));
  } catch {
    /* private mode: the dot just stays */
  }
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange: () => void) {
  const onStorage = (e: StorageEvent) => e.key === SEEN_KEY && onChange();
  window.addEventListener(CHANGED, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

/** What's new for the signed-in account, and whether any of it is unseen here. */
export function useWhatsNew(): { entries: WhatsNewEntry[]; unseen: boolean } {
  const { session } = useSession();
  const track = useTrack();
  const seenRaw = useSyncExternalStore(subscribe, readSeen, () => '');
  const entries = entriesFor(track.id, session?.features);
  return { entries, unseen: hasUnseen(entries, seenRaw) };
}
