import { useEffect, useState, useSyncExternalStore } from 'react';
import { api } from './api';
import { grantRewardCoins } from '../game/store';
import { msUntilManilaMidnight, type ClaimResult, type RewardsStatus, type SpinResult } from '../shared/rewards';

/**
 * Daily rewards state shared by the popup and the top-bar chip. The server decides every
 * result; this only holds the latest status and credits coins once per reward-log id.
 */
interface RewardsState {
  status: RewardsStatus | null;
  /** Which popup is showing: the check-in calendar, the lucky spin, or neither. */
  open: 'checkin' | 'spin' | null;
}

let state: RewardsState = { status: null, open: null };
const listeners = new Set<() => void>();

function set(patch: Partial<RewardsState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useRewards(): RewardsState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

/** True while a rewards popup is open, so other prompts can wait their turn. */
export const isRewardsOpen = () => state.open !== null;

export const openRewards = () => set({ open: 'checkin' });
export const openSpin = () => set({ open: 'spin' });
export const closeRewards = () => set({ open: null });

/** Today's check-in hasn't been claimed yet. */
export const checkinWaiting = (s: RewardsStatus | null) => !!s && !s.claimedToday;

/** Milliseconds until the daily reset, ticking every second. Refreshes the status when a new day starts. */
export function useResetCountdown(): number {
  const [ms, setMs] = useState(() => msUntilManilaMidnight());
  useEffect(() => {
    let prev = msUntilManilaMidnight();
    const t = window.setInterval(() => {
      const left = msUntilManilaMidnight();
      if (left > prev) loadRewards(); // a new day just started
      prev = left;
      setMs(left);
    }, 1000);
    return () => window.clearInterval(t);
  }, []);
  return ms;
}

let loading: Promise<RewardsStatus | null> | null = null;

/** Fetches today's status (deduplicated). Resolves null when rewards aren't available. */
export function loadRewards(): Promise<RewardsStatus | null> {
  loading ??= api<RewardsStatus>('/api/rewards')
    .then((s) => {
      set({ status: s });
      return s;
    })
    .catch(() => null)
    .finally(() => {
      loading = null;
    });
  return loading;
}

/** Claims today's calendar reward and credits its coins. */
export async function claimCheckin(): Promise<ClaimResult> {
  const r = await api<ClaimResult>('/api/rewards/claim', { method: 'POST' });
  if (r.logId && r.coins > 0) grantRewardCoins(r.logId, r.coins);
  set({ status: r });
  return r;
}

/** Spins the wheel and credits its coins. The caller animates the wheel to `slice`. */
export async function spinWheel(): Promise<SpinResult> {
  const r = await api<SpinResult>('/api/rewards/spin', { method: 'POST' });
  if (r.logId && r.coins > 0) grantRewardCoins(r.logId, r.coins);
  set({ status: r });
  return r;
}

const SPIN_HIDDEN_KEY = 'ceepa-spin-widget-hidden';

function readSpinHidden(): string | null {
  try {
    return localStorage.getItem(SPIN_HIDDEN_KEY);
  } catch {
    return null;
  }
}

let spinHidden = readSpinHidden();
const hiddenListeners = new Set<() => void>();

/**
 * Whether the floating mini wheel was closed for this Manila day. It comes back at the
 * next reset, when a new free spin arrives; saved spins stay usable from the check-in popup.
 */
export function useSpinWidgetHidden(userId: string | undefined, today: string | undefined): boolean {
  const value = useSyncExternalStore(
    (l) => {
      hiddenListeners.add(l);
      return () => hiddenListeners.delete(l);
    },
    () => spinHidden,
    () => spinHidden,
  );
  return !!userId && !!today && value === `${userId}:${today}`;
}

export function hideSpinWidget(userId: string, today: string): void {
  spinHidden = `${userId}:${today}`;
  try {
    localStorage.setItem(SPIN_HIDDEN_KEY, spinHidden);
  } catch {
    // storage blocked: hidden until the page reloads
  }
  hiddenListeners.forEach((l) => l());
}

const POPUP_KEY = 'ceepa-rewards-popup:';

/** Whether to pop the check-in up on its own: once per Manila day, only while it's unclaimed. */
export function shouldAutoOpen(userId: string, s: RewardsStatus | null): boolean {
  if (!checkinWaiting(s)) return false;
  try {
    return localStorage.getItem(POPUP_KEY + userId) !== s!.today;
  } catch {
    return false;
  }
}

export function markAutoOpened(userId: string, today: string): void {
  try {
    localStorage.setItem(POPUP_KEY + userId, today);
  } catch {
    // storage blocked: it may pop up again next load, which is harmless
  }
}
