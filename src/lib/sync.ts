import { api, ApiError } from './api';
import type { Profile } from './profile';
import { SYNCED_KEYS, type ApiProfile } from '../shared/sync-keys';
import type { SubjectCode } from '../types';

/**
 * Device-first sync. The app keeps reading and writing localStorage (instant,
 * works offline); this module mirrors those keys to the account through /api/state.
 */
export { SYNCED_KEYS };

export const PROFILE_KEY = 'cpa-profile';
/** Onboarding answers held across a Google sign-in redirect. */
export const PENDING_PROFILE_KEY = 'cpa-pending-profile';
/** Who was last signed in on this device, so the app can open offline. */
export const LAST_USER_KEY = 'cpa-last-user';

/** Fired on window when this account's referral reward is granted. detail: { rewardDays } */
export const REFERRAL_REWARD_EVENT = 'ceepa:referral-reward';

/** What was last sent (or received) per key, as the raw localStorage string. */
const lastSynced = new Map<string, string | null>();

const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage full or blocked */
  }
};

const parse = (raw: string): unknown => {
  try {
    return JSON.parse(raw);
  } catch {
    return raw; // a few keys hold plain strings
  }
};

/** JSON with sorted object keys: the database doesn't keep their order, so raw strings can't be compared. */
function canonical(value: unknown): string {
  return JSON.stringify(value, (_, v) =>
    v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v,
  );
}

/** What this device holds now, taken when the app opens before the account has answered. */
export const snapshotState = (): Map<string, string | null> => new Map(SYNCED_KEYS.map((k) => [k, read(k)]));

/**
 * Puts the account's saved progress on this device. Keys the account has never
 * saved keep what is on the device and are uploaded by the next push, so progress
 * made before the first login is kept.
 *
 * `base` is the snapshot from when the app opened early: a key changed on this device since then
 * is kept (and uploaded) as long as the account's copy hasn't changed too; otherwise the account wins.
 * Returns true when anything on the device was replaced.
 */
export function applyRemoteState(rows: { key: string; data: unknown }[], base?: Map<string, string | null>): boolean {
  const remote = new Map(rows.map((r) => [r.key, r.data]));
  let replaced = false;
  for (const key of SYNCED_KEYS) {
    if (!remote.has(key)) {
      lastSynced.set(key, null);
      continue;
    }
    const raw = JSON.stringify(remote.get(key));
    const incoming = canonical(remote.get(key));
    const local = read(key);
    const opened = base?.get(key) ?? null;
    if (local !== null && canonical(parse(local)) === incoming) {
      lastSynced.set(key, local);
    } else if (base && local !== opened && opened !== null && canonical(parse(opened)) === incoming) {
      lastSynced.set(key, raw); // changed here only: the next push uploads it
    } else {
      write(key, raw);
      lastSynced.set(key, raw);
      replaced = true;
    }
  }
  return replaced;
}

/** Sends keys that changed since the last sync; deletes keys removed on the device. */
export async function pushState(): Promise<void> {
  const upserts: { key: string; data: unknown }[] = [];
  const deletes: string[] = [];
  for (const key of SYNCED_KEYS) {
    const raw = read(key);
    if (raw === (lastSynced.get(key) ?? null)) continue;
    if (raw === null) deletes.push(key);
    else upserts.push({ key, data: parse(raw) });
  }
  if (!upserts.length && !deletes.length) return;

  const sent = new Map(SYNCED_KEYS.map((k) => [k, read(k)]));
  const res = await api<{ referralReward?: { rewardDays: number } | null }>('/api/state', { body: { upserts, deletes }, keepalive: true });
  // A referred friend just qualified (enough questions answered): celebrate the free Pro days.
  if (res.referralReward?.rewardDays) {
    window.dispatchEvent(new CustomEvent(REFERRAL_REWARD_EVENT, { detail: res.referralReward }));
  }
  for (const u of upserts) lastSynced.set(u.key, sent.get(u.key as (typeof SYNCED_KEYS)[number]) ?? null);
  for (const k of deletes) lastSynced.set(k, null);
}

/** Pushes every 20 s and whenever the app is hidden or closed. Returns a stop function. */
export function startAutoSync(onSignedOut: () => void): () => void {
  const push = () => {
    pushState().catch((e) => {
      if (e instanceof ApiError && e.status === 401) onSignedOut();
      else console.warn('Sync failed; will retry.', e);
    });
  };
  const onHide = () => {
    if (document.visibilityState === 'hidden') push();
  };
  const timer = window.setInterval(push, 20_000);
  document.addEventListener('visibilitychange', onHide);
  window.addEventListener('pagehide', push);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener('visibilitychange', onHide);
    window.removeEventListener('pagehide', push);
  };
}

/** Removes the signed-in user's data from this device (on sign-out). */
export function clearLocalState(): void {
  for (const key of [...SYNCED_KEYS, PROFILE_KEY, PENDING_PROFILE_KEY, LAST_USER_KEY]) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  }
  lastSynced.clear();
}

export const toApiProfile = (p: Profile, firstName = ''): ApiProfile => ({
  firstName,
  track: p.track ?? 'cpa',
  status: p.status,
  yearLevel: p.yearLevel ?? null,
  targetExam: p.targetExam ?? null,
  focusSubjects: p.focusSubjects,
  dailyQuestions: p.dailyQuestions,
  letMajor: p.track === 'let' ? (p.letMajor ?? null) : null,
  cseLevel: p.track === 'cse' ? (p.cseLevel ?? 'prof') : null,
  dlLevel: p.track === 'dl' ? (p.dlLevel ?? 'nonpro') : null,
});

/** Saves the account's profile on the device (Home reads the daily goal from it). */
export function applyProfile(p: ApiProfile | null | undefined): void {
  if (!p?.status) return;
  const profile: Profile = {
    track: p.track ?? 'cpa',
    status: p.status,
    yearLevel: p.yearLevel ?? undefined,
    targetExam: p.targetExam ?? undefined,
    focusSubjects: p.focusSubjects as SubjectCode[],
    dailyQuestions: p.dailyQuestions,
    letMajor: p.letMajor ?? null,
    cseLevel: p.cseLevel ?? undefined,
    dlLevel: p.dlLevel ?? undefined,
    trackChangedAt: p.trackChangedAt ?? null,
    trackBeforeDl: p.trackBeforeDl ?? null,
  };
  write(PROFILE_KEY, JSON.stringify(profile));
}

/** Onboarding answers saved just before a Google sign-in (ignored if older than 30 minutes). */
export function takePendingProfile(): Profile | null {
  const raw = read(PENDING_PROFILE_KEY);
  if (!raw) return null;
  try {
    localStorage.removeItem(PENDING_PROFILE_KEY);
    const p = JSON.parse(raw) as Profile & { savedAt?: number };
    return p.savedAt && Date.now() - p.savedAt < 30 * 60_000 ? p : null;
  } catch {
    return null;
  }
}
