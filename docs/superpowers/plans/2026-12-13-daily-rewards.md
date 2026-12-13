# Daily Rewards Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 30-day check-in calendar (Day 30 = 30 days Pro) and a once-a-day coin lucky spin, with a daily popup and a reset countdown chip.

**Architecture:** Supabase SQL functions own streak, reset, spin roll and the Pro grant (Manila day boundary). The Worker exposes three thin endpoints. The client renders the result and credits coins once per reward-log id into the synced `cpa-game-progress`.

**Tech Stack:** Postgres/Supabase SQL, Cloudflare Worker (worker/index.ts), React + Tailwind + framer-motion, Vitest.

**Spec:** docs/superpowers/specs/2026-12-13-daily-rewards-design.md

## Global Constraints

- Day boundary: midnight Asia/Manila (UTC+8, no DST).
- Calendar coins: 5/day; Day 7 = 25, Day 14 = 50, Day 21 = 75; Day 30 = 30 days Pro, 0 coins.
- Missed day → Day 1. After Day 30 → Day 1 next day.
- Wheel weights (per mille): 1c 300, 5c 250, 10c 200, 20c 120, Spin Again 70, 50c 55, 100c 5.
- One request = one RPC (Cloudflare Free: 10 ms CPU, 50 subrequests).

## Review Focus

- Claim twice in one day (double tap, two devices) → second is a no-op and pays no coins.
- Claim at 23:59 vs 00:01 Manila → different days. The streak continues across the boundary.
- Spin Again chain → each re-spin is allowed exactly once and then the spin is spent.
- Already-Pro user hits Day 30 → Pro is extended from the existing end date, not from now.
- Popup opened mid-quiz → never. It waits for a calm page.

---

### Task 1: Migration `supabase/migrations/20261213000000_daily_rewards.sql`
- Tables `daily_rewards(user_id pk, checkin_day int, last_checkin date, last_spin date, spins_left int)` and `reward_log(id bigserial, user_id, kind, detail, coins, pro_days, created_at)`, RLS select-own.
- Functions (security definer, `auth.uid()`): `daily_rewards_status() → jsonb`, `claim_daily_checkin() → jsonb`, `spin_daily_wheel() → jsonb`. Granted to `authenticated`.
- [ ] Write. [ ] Commit.

### Task 2: Shared reward rules `src/shared/rewards.ts` + test
- `CHECKIN_DAYS = 30`, `checkinReward(day): { coins: number; proDays: number }`, `WHEEL: { id: WheelSliceId; label; coins; weight }[]`, `msUntilManilaMidnight(now: number): number`, types `RewardsStatus`, `ClaimResult`, `SpinResult`.
- Tests: rewards table values, weights sum to 1000 and match the SQL migration text, Manila midnight math (UTC 15:59:59 → 1 s; 16:00 → 24 h).
- [ ] Test fail → implement → pass. [ ] Commit.

### Task 3: Coins credited once `src/game/store.ts`, `src/game/progress.ts`
- `GameProgress.rewardIds: string[]` (loaded, default `[]`, keep last 40).
- `grantRewardCoins(id: string, coins: number, opts?) → number` returns coins added (0 if id seen).
- Test: same id twice adds once.
- [ ] Test fail → implement → pass. [ ] Commit.

### Task 4: Worker endpoints `worker/index.ts`
- `GET /api/rewards`, `POST /api/rewards/claim`, `POST /api/rewards/spin`, each `requireUser` + one RPC, 503 if the RPC is missing.
- [ ] Implement. [ ] Typecheck. [ ] Commit.

### Task 5: Client store + UI
- `src/lib/rewards.ts`: module store (status, open flag, subscribe), `loadRewards`, `claimCheckin`, `spinWheel`, `useRewards()`.
- `src/components/rewards/DailyRewardsModal.tsx` (30-day grid, claim, wheel, odds), `LuckyWheel.tsx` (SVG, slice angle ∝ weight), `RewardsChip.tsx` (Navbar countdown + dot).
- Auto-open once per Manila day per user on calm pages (`/`, `/play`, `/subjects`, `/analytics`, `/mistakes`, `/leaderboard`) when something is unclaimed. Hide the install banner and the referral spotlight while it's open.
- Day 30 → `setProUntil`.
- [ ] Implement. [ ] Typecheck, tests, build. [ ] Commit and push.
