# Daily Rewards: 30-day check-in calendar and lucky spin

Date: 2026-12-13

## Why

Reviewees need a reason to open CEEPA every day, including days they weren't
planning to study. Once they're in the app, studying is one tap away. Two
daily hooks do this: a check-in calendar that ends in a free month of Pro,
and a free lucky spin for coins.

Success: more people open the app on consecutive days (daily actives, return
rate), and a visible share of users reach Day 7, 14, 21, 30.

## Goals

- A 30-day check-in calendar. Day 30 grants 30 days of Pro.
- One free lucky spin per day, coins only, with a rare 100-coin jackpot and a
  "Spin Again" slice.
- A once-a-day popup, and a small always-visible countdown that doesn't get in
  the way.

## Non-goals

- No Pro days on the wheel. Pro comes only from the Day 30 calendar reward.
- Check-ins don't require studying. Opening the app and tapping Claim is enough.
- No paid or extra spins (no buying spins with coins or money).
- No streak freezes or make-up days.

## Anti-goals (it fails even if it "works" when...)

- People can farm Pro by changing their phone's date or replaying requests.
- The popup stacks on top of the other prompts (install, notifications,
  referral spotlight, offer banner) or nags more than once a day.
- It weakens the Free tier or the value of paid Pro (see the monetization notes:
  Pro time lives in `profiles.pro_until`).

## Decided by the user

### Check-in calendar
- 30 days long.
- A check-in = open the app (signed in) and tap Claim. No question required.
- Missing a calendar day resets progress to Day 1.
- Rewards:
  - Days 1–29: 5 coins each, except
  - Day 7: 25 coins, Day 14: 50 coins, Day 21: 75 coins
  - Day 30: 30 days of Pro
- *(User agreed with this reward table.)*

### Lucky spin
- One free spin per day.
- Coins only. Smallest prize is 1 coin. Jackpot is 100 coins and must be hard to win.
- Includes a "Spin Again" slice.
- Odds (agreed table):

  | Slice | Chance |
  |---|---|
  | 1 coin | 30% |
  | 5 coins | 25% |
  | 10 coins | 20% |
  | 20 coins | 12% |
  | Spin Again | 7% |
  | 50 coins | 5.5% |
  | 100-coin jackpot | 0.5% (1 in 200) |

  Expected value is about 9–10 coins per daily spin, roughly what answering
  5 questions earns (1 + 1 per correct answer).

### Where it shows up
- A reward popup appears on its own **once per day**, the first time they open
  the app that day.
- A small, out-of-the-way indicator (sidebar on desktop, a compact chip near the
  top bar on mobile) shows a **countdown to the next reset**, meaning when the
  next check-in and spin unlock. Tapping it reopens the rewards screen.

## Claude's calls (user can override)

1. **The server decides, not the phone.** The calendar day, streak, reset, spin
   result and Day 30 Pro grant are all computed in Supabase (a SQL function
   called by the Worker, the same pattern as `claim_referral` and the HitPay
   credits). The client only shows results. This deliberately departs from the
   current "client-side checks for now" approach, because Day 30 is worth real
   money.
2. **Day boundary = midnight Philippine time (Asia/Manila)** for everyone,
   computed on the server. The countdown counts down to that moment.
3. **Spin randomness comes from the server** (Postgres `random()` or
   `gen_random_bytes`), and the odds table lives in one place on the server. The
   client receives the landed slice and animates the wheel to it.
4. **Spin Again** gives one extra spin right away and can repeat. Each extra
   spin is its own server call, allowed only while an unused re-spin from that
   day exists.
5. **Wheel look (user decision, 2026-12-13, replaces the "honest wheel" call):** a
   game-style wheel with 8 equal slots (100 jackpot, 1, 20, 5, Spin Again, 10,
   50, 1). Odds are not shown to players. The server's odds are unchanged.
   The spin is separate from the check-in: it has its own popup, opened from a
   floating mini wheel that shows "SPIN!" or a countdown to the next free spin.
6. **Already Pro on Day 30:** the 30 days stack on top of any remaining Pro
   (`greatest(coalesce(pro_until, now()), now()) + 30 days`, same as other
   credits).
7. **After Day 30** the calendar restarts at Day 1 the next day, so a new month
   can be earned.
8. **Coins delivery:** coins live in the client's synced `cpa-game-progress`
   record. The server records every claim and spin with an id and the coin
   amount. The client adds the coins once per id (keeps a small list of applied
   reward ids in progress, so double taps, retries and other devices never pay
   twice). Coins aren't money, so this level of trust matches the rest of the
   coin system.
9. **Popup etiquette:** the daily popup takes priority over the other prompts
   on that load and suppresses them until closed. It never shows during a quiz,
   Mock Exam, live room or game round. If they're in one, it waits for the next
   page they land on.
10. **Pro users** get the same calendar and spin. Their existing +30
    coins/day Pro study bonus is unchanged.
11. **Push reminder (optional, small):** if push notifications exist and the
    user hasn't claimed by the evening (e.g. 8 PM Manila time), send "Your Day N
    reward is waiting. Don't lose your streak." Skip this if it risks the
    Cloudflare Free limits (50 subrequests/invocation, 100k requests/day). It
    can ship later.

12. **Spin and check-in are independent.** Both sit in the same popup, but
    neither is required to unlock the other.
13. **Launch:** every existing user starts at Day 1 on launch day. No backfill
    from the Daily Challenge streak.

## Data (sketch, builder decides exact shape)

- `daily_checkins` table, or columns on `profiles`: `checkin_day` (1–30),
  `last_checkin_date` (Manila date), `last_spin_date`, `pending_respins`.
- `reward_log` table: `id, user_id, kind ('checkin'|'spin'), day_or_slice,
  coins, pro_days, created_at`. Used for idempotent coin delivery and admin
  visibility.
- SQL functions (security definer, caller = auth user):
  - `daily_rewards_status()` → current day, claimed today?, spun today?,
    pending re-spins, next reset time, Pro until.
  - `claim_daily_checkin()` → applies the reset rule, advances the day, logs the
    reward, grants Pro on Day 30. Calling it twice in one day is a no-op that
    returns today's result.
  - `spin_daily_wheel()` → enforces 1/day (+ re-spins), returns slice + coins.
- RLS: users read only their own rows. Writes only through the functions.

## Worker / hosting

- New authenticated endpoints (or direct RPC from the client if that's the
  existing pattern for user-scoped RPCs) for status, claim and spin.
- Each request = one RPC. Stays well inside the 10 ms CPU / 50 subrequest
  limits.

## UI

- **Rewards popup:** 30-day grid (claimed days ticked, today highlighted,
  milestone days 7/14/21 and the Day 30 Pro crown visually distinct), a Claim
  button, and the wheel (or a "Spin" tab) below or after claiming. After
  claiming, show the coins flying into the existing coin chip.
- **Reset indicator:** small chip with a gift/clock icon and `HH:MM:SS` until the
  next Manila midnight. Shows a dot when something is unclaimed today. Reuse
  `formatCountdown` from `src/game/daily.ts`, but count down to Manila midnight
  rather than local midnight.
- **Streak-loss honesty:** if they missed a day, the popup says so plainly
  ("You missed a day, so you're back to Day 1") instead of silently resetting.
- Copy follows `skills/ui-ux/UXWriting.md`.

## Left to the builder

- Exact component structure, animation library use (framer-motion already in
  use), and wheel rendering (SVG recommended).
- Whether the status comes from a new endpoint or the existing session/bootstrap
  payload.
- Admin view of reward_log (nice to have, not required for v1).

## Testing

- SQL: reset after a missed day, Day 30 grant stacks on existing Pro, double
  claim same day is a no-op, the spin limit, the re-spin chain, and the Manila day
  boundary (23:59 vs 00:01).
- Client: coins are applied once per reward id, popup shows once/day, countdown
  math.
- Odds: a unit test that the odds table sums to 100% and matches the wheel
  geometry.
