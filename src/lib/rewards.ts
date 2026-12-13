import { useSyncExternalStore } from 'react';
import { api } from './api';
import { grantRewardCoins } from '../game/store';
import type { ClaimResult, RewardsStatus, SpinResult } from '../shared/rewards';

/**
 * Daily rewards state shared by the popup and the top-bar chip. The server decides every
 * result; this only holds the latest status and credits coins once per reward-log id.
 */
interface RewardsState {
  status: RewardsStatus | null;
  open: boolean;
}

let state: RewardsState = { status: null, open: false };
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

/** True while the rewards popup is open, so other prompts can wait their turn. */
export const isRewardsOpen = () => state.open;

export const openRewards = () => set({ open: true });
export const closeRewards = () => set({ open: false });

/** Something to collect today: the check-in or a spin. */
export const hasUnclaimed = (s: RewardsStatus | null) => !!s && (!s.claimedToday || s.spinsLeft > 0);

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

const POPUP_KEY = 'ceepa-rewards-popup:';

/** Whether to pop the rewards up on its own: once per Manila day, only when something is waiting. */
export function shouldAutoOpen(userId: string, s: RewardsStatus | null): boolean {
  if (!hasUnclaimed(s)) return false;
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
