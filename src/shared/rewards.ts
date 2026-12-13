/** Daily rewards rules, shared by the app and the Worker. The server (SQL) is the source of truth. */

export const CHECKIN_DAYS = 30;

/** Most lucky spins that can be saved up. Must match _spins_available in the spin_stacking migration. */
export const SPIN_STACK_MAX = 7;

/** Calendar reward for a day (1–30). Must match claim_daily_checkin in the daily_rewards migration. */
export function checkinReward(day: number): { coins: number; proDays: number } {
  if (day === 30) return { coins: 0, proDays: 30 };
  if (day === 7) return { coins: 25, proDays: 0 };
  if (day === 14) return { coins: 50, proDays: 0 };
  if (day === 21) return { coins: 75, proDays: 0 };
  return { coins: 5, proDays: 0 };
}

export type WheelSliceId = 'c1' | 'c5' | 'c10' | 'c20' | 'again' | 'c50' | 'c100';

export interface WheelSlice {
  id: WheelSliceId;
  label: string;
  coins: number;
  /** Chance per 1000 spins. The slice's angle on the wheel is weight / 1000 × 360°. */
  weight: number;
}

/** In the server's roll order. Must match spin_daily_wheel in the daily_rewards migration. */
export const WHEEL: readonly WheelSlice[] = [
  { id: 'c1', label: '1', coins: 1, weight: 300 },
  { id: 'c5', label: '5', coins: 5, weight: 250 },
  { id: 'c10', label: '10', coins: 10, weight: 200 },
  { id: 'c20', label: '20', coins: 20, weight: 120 },
  { id: 'again', label: 'Spin Again', coins: 0, weight: 70 },
  { id: 'c50', label: '50', coins: 50, weight: 55 },
  { id: 'c100', label: '100', coins: 100, weight: 5 },
];

export interface RewardsStatus {
  /** Manila date, YYYY-MM-DD. */
  today: string;
  /** Calendar day claimed today, or the day a claim today would give. */
  day: number;
  claimedToday: boolean;
  /** They had a streak and skipped a day, so they're back to Day 1. */
  missed: boolean;
  /** Spins available now: one per day, unused ones saved up to SPIN_STACK_MAX. */
  spinsLeft: number;
  proUntil: string | null;
}

export interface ClaimResult extends RewardsStatus {
  claimed: boolean;
  coins: number;
  proDays: number;
  logId: string | null;
}

export interface SpinResult extends RewardsStatus {
  spun: boolean;
  slice: WheelSliceId | null;
  coins: number;
  logId: string | null;
}

const DAY_MS = 86_400_000;
const MANILA_OFFSET_MS = 8 * 3_600_000; // UTC+8, no daylight saving

/** Milliseconds until the next midnight in the Philippines, when check-ins and spins reset. */
export function msUntilManilaMidnight(now: number = Date.now()): number {
  const manila = now + MANILA_OFFSET_MS;
  return (Math.floor(manila / DAY_MS) + 1) * DAY_MS - manila;
}

/** Today's date in the Philippines, YYYY-MM-DD. */
export function manilaDate(now: number = Date.now()): string {
  return new Date(now + MANILA_OFFSET_MS).toISOString().slice(0, 10);
}
