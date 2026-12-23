# LET (Licensure Examination for Teachers) track: design + plan

Date: 2026-12-23. Status: plan, not built.

> **Update 2026-12-23 (after research, `docs/research/let/overview.md`):** 15 subjects. MAPEH is replaced by LPED (Physical Education) + LCAR (Culture and Arts), and TLE is split into LAFA (Agri-Fishery Arts), LHE (Home Economics), LIA (Industrial Arts), LICT (ICT), plus LTVT (TVTEd). `LMPH` and `LTLE` are dropped. Mock items: 150 per test, LMAT 120, LTVT 100. Minutes: GenEd 2 h, ProfEd 3 h, Specialization 3.5 h. Sittings: Mar 21 and Sep 19, 2027. The owner kept **all 13 majors in v1** (~3,200 questions), so content runs as about 4 jobs of ≤10 agents each across quota windows. Facts not yet confirmed from PRC are listed in the overview.

## Decisions (owner, 2026-12-23)

| Question | Decision |
|---|---|
| Scope of v1 | General Education + Professional Education + **all** Secondary majors |
| Release | Public `/let` landing page with a **waitlist** now. The app track stays behind admin flag `let_enabled` plus early access `let` (same as Nursing). |
| Filipino | Filipino-subject items are written in Filipino, as on the real exam. All app and landing copy stays English. |
| Agents | Antigravity (Gemini Hydrogen, medium) plus Claude **below Opus** (Sonnet 5.5, medium). **At most 10 agents per job.** Opus only orchestrates, reviews, merges and deploys. |
| Pro | One Pro covers every license (no change). |

## 1. The exam (to confirm in research, step A1)

What we know so far (secondary sources; A1 must confirm each item against the PRC documents):

- **Elementary (BEEd):** General Education 40% + Professional Education 60%.
- **Secondary (BSEd):** General Education 20% + Professional Education 40% + Specialization (major) 40%.
- **Table of specifications:** the Enhanced TOS, PRC Board for Professional Teachers Resolution No. 11, s. 2025. It tags each topic with a PPST domain. Some majors (PE, Culture and Arts, TLE/TVTEd) may follow a separate 2025 resolution.
- **Items per test:** about 150 per test. Reportedly Mathematics has 120 as a major; confirm.
- **Passing rule:** a 75% general average with no test below 50% (BPT Res. No. 228, s. 1996; confirm it is still in force).
- **Majors reported for 2025:** English, Filipino, Mathematics, Science, Social Studies, Values Education, MAPEH, TLE/TVTEd. **Confirm the official list:** MAPEH may now be split into Physical Education and Culture and Arts, TLE and TVTEd may be separate, and Agriculture and Fishery Arts may still exist.
- **Sittings:** usually March and September. A1 records the 2027 schedule from PRC.

## 2. Track model

**One track `let`**. The user's major decides which subjects they see.

- `ALL_TRACKS.let`: name "Licensure Examination for Teachers", short "LET", issuer "PRC Board for Professional Teachers", and subjects = core + every major.
- Subject codes, prefixed `L` so they never clash with others:

| code | subject | who |
|---|---|---|
| LGE | General Education (English, Filipino, Math, Science, Social Science, ICT, etc. per TOS) | everyone |
| LPE | Professional Education | everyone |
| LENG | Major: English | Secondary |
| LFIL | Major: Filipino (items in Filipino) | Secondary |
| LMAT | Major: Mathematics | Secondary |
| LSCI | Major: Science | Secondary |
| LSOC | Major: Social Studies | Secondary |
| LVAL | Major: Values Education | Secondary |
| LMPH | Major: MAPEH (or LPED + LCAR if split) | Secondary |
| LTLE | Major: TLE / TVTEd (split if the TOS splits) | Secondary |

  The final major list and codes are fixed after A1. The table above is the working draft.
- **Profile field `letMajor`** (`null` = Elementary): new column `profiles.let_major`, checked against the major codes. It's part of `ApiProfile`, and `/api/profile` accepts it.
- **`useTrack()` for `let`** returns the track with `subjects` filtered to `[LGE, LPE]` plus the user's major. Every page already reads `useTrack().subjects`, so Practice, Quiz, Flashcards, Mistakes, custom quizzes, study plans and Ody all follow automatically. `ALL_TRACKS` and `trackOfSubject` keep the full list.
- **Changing major:** allowed any time from Settings, and it doesn't count as a license switch. Progress is stored per subject, so nothing is lost.
- **Gating:** `GATED.let = 'let'`, `Features.let`, admin flag `let_enabled`, early access `let` in `profiles.early_access`, and staff always (same as `nursing_enabled`). Admin Flags + UserDetail toggles, plus a "Teaching" group in the admin users-by-license filter.
- **Migration** `supabase/migrations/2026122x_let_track.sql` (idempotent, not run; the owner runs it):
  - allows track `let`, early access `let`, the L* subject codes and the `let_major` column;
  - adds `can_use_let` and extends the license guard trigger, the sign-up trigger and `get_leaderboard` (no legacy XP for `let`);
  - allows waitlist license `let`.
- **Ranks and XP:** per-license XP like nursing. Teaching rank names are optional and can come later; v1 reuses the default ranks.

## 3. Content (v1)

Per subject, in the existing JSON formats (`src/data/quizzes/<code>.json`, flashcards, glossary, lightning T/F). Topics come from A1's `docs/research/let/topics.json`, following the TOS competencies.

| Subject | Questions | Flashcards | Glossary | True/False |
|---|---|---|---|---|
| LGE | 300 | 80 | 40 | 40 |
| LPE | 300 | 80 | 40 | 40 |
| Each major | 200 | 60 | 30 | 30 |

- Choice rules: `docs/content/choice-writing.md` (no length tells). Validation: `scripts/validate-cert-content.py`, extended for the L* codes, plus `scripts/check-choice-bias.py`.
- **Filipino items:** the Filipino parts of LGE and all of LFIL are written in Filipino. The validator gets a `lang` check, so English items can't land in LFIL. The bias checker must not flag Filipino grammar.
- Each subject gets a fact-check report at `docs/research/let/<code>-factcheck.md`. Legal and policy items cite the law (RA 7836, RA 10533 K–12, RA 9155, the Code of Ethics for Professional Teachers, DepEd orders).
- **Mock boards:**
  - Elementary = LGE 150 + LPE 150.
  - Secondary = LGE 150 + LPE 150 + major 150 (Math 120 if confirmed).
  - The minutes per test come from A1.
  - Pass/fail by the LET rule (75 average, no test below 50). Generalise the existing NLE 75/60 rule into a per-track `minPaper` setting.

## 4. Games

- **v1:** all generic games (Quick Run, Swipe Cards, Match, Lightning, Crossword, Snakes & Ladders, Pet, Boss Battle, Term Guess, Daily, Live rooms). Accounting-only and nursing-only games stay hidden for `let`.
- **Later (ask first):** "Theorist Match", which pairs learning theories and educators with their ideas, and "Lesson Flow", which puts lesson-plan steps or Bloom levels in order.

## 5. Onboarding

`src/pages/Signup.tsx` and `src/pages/Onboarding.tsx`:

1. **License step:** a new "Teaching" group (like the "Nursing" group) with **LET**. It shows only when `features.let` (flag or early access). `/signup?license=let` preselects it.
2. **New step `level`** (LET only): "Elementary (BEEd)" / "Secondary (BSEd)".
3. **New step `major`** (Secondary only): the list of majors, with icons (no Sparkles or Star icons).
4. **Status step:** student options read "Education student" for LET.
5. **Exam date step:** offers the next LET sittings from A1 (e.g. March 2027, September 2027).
6. **Subjects step:** skipped for LET, since the major already decides the subjects.
7. **Ody tips:** e.g. "Hi, I'm Ody! General Ed and Prof Ed are shared by every LET taker, so we'll start there."

**Settings:** "Your major" card for LET users (change any time), and LET in the license switcher, which follows the 30-day rule.

## 6. Landing page `/let`

Matches the other landing pages, with the device showcase as on the general page.

- **Hero:** headline (e.g. "Pass the LET with an AI study partner"), subcopy, "Join the waitlist" (or "Start free" once the flag is on), and a **device stage**: MacBook + iPhone using the existing `MacBook`, `IPhone` and `DeviceStage` patterns. New screens in `src/components/landing/let/LetScreens.tsx`:
  - MacBook: the LET dashboard (GenEd / ProfEd / major progress, study plan Today card).
  - iPhone: a Prof Ed question with an explanation.
  - Second phone or tablet card: a Filipino General Education item, to show Filipino support.
- **Sections:**
  - "What's inside": GenEd / ProfEd / majors cards with weights per level.
  - "Built on the 2025 Enhanced TOS": topic marquee.
  - Features: practice, mock boards with the LET passing rule, flashcards, custom quizzes, the study plan builder, games, Ody.
  - Pricing: the existing `PricingSection`.
  - Waitlist: the existing `WaitlistForm` with `license: 'let'`, asking for school and exam month.
  - FAQ: format, majors, Filipino, free plan, which TOS.
- **Elsewhere:**
  - `src/data/licenses.ts`: new entry `let` (status `waitlist`, flag `let`, `openBlurb`/`openFacts`).
  - The general landing's license cards, `LandingShell` header and footer, and the `DeviceScreens` license list.
  - `WAITLIST_LICENSES` gets `'let'`, plus the admin waitlist filter.
- Copy: English only, "license exam" wording, AI features that aren't built yet get "Soon" tags. Only true facts: item counts come from the real content once it ships.

## 7. Jobs and agents (≤10 per job)

Opus orchestrates, reviews, merges and deploys only.

**Job 1: research + code (8 agents)**

| # | Agent | Work | Files |
|---|---|---|---|
| A1 | Sonnet (medium) researcher | LET overview (format, items, minutes, passing rule, 2027 sittings, official majors list), `topics.json` for every subject, one notes file per subject | `docs/research/let/*` |
| A2 | Antigravity | Track + subject codes + types + `GATED` + `Features.let` + worker `/api/me` + `/api/features` + admin flag + early access + waitlist license + migration | `src/lib/tracks.ts`, `src/shared/*`, `src/types`, `subjects.json` (stubs), `worker/index.ts`, admin pages, `supabase/migrations` |
| A3 | Antigravity (after A2) | `letMajor` profile field, `useTrack` filtering, Settings "Your major", onboarding Teaching group + `level` + `major` steps | `src/lib/profile.ts`, `tracks.ts`, `Signup.tsx`, `Onboarding.tsx`, `Settings.tsx` |
| A4 | Antigravity | `/let` landing + `LetScreens` device stage + licenses entry + shell/general landing links | `src/pages/landing/LetLanding.tsx`, `src/components/landing/let/*`, `licenses.ts`, `LandingShell.tsx`, `GeneralLanding.tsx` |
| A5 | Antigravity | Mock boards for LET (Elementary/Secondary sets, per-track `minPaper`) + game visibility for `let` | `src/lib/mockBoards.ts`, `mockExam.ts`, `src/game/catalog.ts` |
| A6 | Sonnet (medium) | Writer brief (`docs/content/briefs/let.md`, incl. Filipino rules), validator + bias-checker updates and tests | `docs/content/briefs/*`, `scripts/*` |

Order: A1, A2, A4 and A6 in parallel; A3 and A5 after A2. Opus wires `App.tsx` routes.

**Job 2: content writers (10 agents, Antigravity)**

- 1–2: LGE (English/Math/Science/Social Science/ICT + Filipino part)
- 3–4: LPE
- 5–10: six majors

**Job 3: remaining writers + fact-check (≤10 agents)**

- 1–2: last two majors (Antigravity)
- 3–10: fact-checkers (Sonnet, medium), each covering 1–2 subjects; Opus applies the fixes

Each content subject merges only after `validate-cert-content.py` and `check-choice-bias.py` pass. Quota: Job 2 and Job 3 run in separate quota windows (about 40 Antigravity agents a day is the ceiling).

## 8. Release

1. Merge Jobs 1–3 to main. The `/let` page and its waitlist go live, while the app track stays hidden behind `let_enabled`.
2. The owner runs the migration and grants early access to testers.
3. Testers' feedback, then fixes.
4. Flip `let_enabled`. Add a What's New entry, a pubmat (English), and switch the licenses entry from waitlist to "Start free".

## 9. Risks

- **TOS details** (majors list, items, minutes) aren't confirmed yet. A1 must cite the PRC PDFs, and nothing goes on the landing page without a source.
- **Filipino quality:** use a Sonnet fact-checker fluent in Filipino, and have a Filipino-major tester review before the flag opens.
- **Volume:** about 2,200 questions across 10 subjects is the biggest content job so far, so it's split over 2–3 quota windows.
- **Free competition** (Facebook groups, free PDFs): stand out with mock boards, games, Ody and the study plan builder.

## 10. LET mock boards (decided 2026-12-23)

Owner: same as NLE boards. 15 boards, unlocked in order (board N opens when board N-1 is finished), board 1 free, boards 2–15 Pro, harder each board (hard share 30% boards 1–5, 45% boards 6–10, 60% boards 11–15).

- **Papers per board, real LET timing, in this order:** GenEd `LGE` (150 items, 2 h) → ProfEd `LPE` (150, 3 h) → the taker's major (150; LMAT 120, LTVT 100; 3.5 h). Elementary takers (no major) take only LGE + LPE. No answers shown during a paper; one timer per paper that runs from its start even if the app is closed (like NLE).
- **Pass:** general average ≥ 75% over the expected papers and no paper below 50%.
- **Content:** LGE and LPE are NEW hand-written standalone items per board (not from the practice bank): `src/data/mockBoards/let/board-NN/lge.json` and `lpe.json`, each an array of `Question` (150), ids `lge-bNN-001`..`lge-bNN-150` / `lpe-bNN-…`. The major paper is drawn from that major's practice bank, a fixed set per (board, major) via a seeded shuffle, with the board's hard share where the bank allows.
- **Progress:** synced key `cpa-let-mock-boards`: board number → paper code → `{ answers, startedAt, finishedAt?, score?, total? }` (same shape as NLE `PaperProgress`). A board is done when every expected paper for the user's current level/major is finished.
- **Slices:** each board's LGE and LPE are written in two slices of 75 (`a` = first half of the topics, `b` = second half) at `src/data/mockBoards/let/parts/bNN-lge-a.json` etc.; checked with `scripts/validate-let-board-slice.py`, merged with `scripts/build-let-board.py NN`.
