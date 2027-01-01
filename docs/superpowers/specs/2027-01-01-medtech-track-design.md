# Medical Technologist (`mtle`) track: design and plan

Date: 2027-01-01. Status: approved 2027-01-01, being built. Exam facts, sources and blueprint: [overview.md](../../research/medtech/overview.md).

## 1. Why

- **14,951 sittings in 2026** (9,317 in March, 5,634 in August) with an 80.54% overall passing rate; **2,909 sittings** did not pass (`[C]` March 2026, `[S]` August 2026).
- Two exams a year: **10–11 March 2027** and **7–8 August 2027**.
- PRC's Enhanced Table of Specifications (PRB Res. No. 13, s. 2023, Annex A) gives an exact item count and Bloom level for every competency across all 6 subjects.

Limits to know before saying yes:
- **March 2027 is too close** for the full 3,000-item bank + blind checks. Use it to fill the waitlist; target **August 2027** (filing opens **7 May 2027**, closes **8 July 2027**).
- **No licensed RMT reviewer** is planned; blind-check discipline (`picks.json` committed before opening answers) and `[C]`-only sourcing are mandatory.
- **DOH Administrative Orders** (`AO 2021-0037`, `AO 2008-0008`, Waste Management Manual) could not be opened from `doh.gov.ph` (HTTP 403/SSL). Confirm from an official copy before writing `HIST` items that rely on them.

## 2. The exam

| Day | Time (2 h each) | Code (ours) | Subject | Weight | Items |
|---|---|---|---|---|---|
| 1 | 8:00–10:00 A.M. | `CCHE` | Clinical Chemistry | 20% | 100 |
| 1 | 11:00 A.M.–1:00 P.M. | `MICP` | Microbiology and Parasitology | 20% | 100 |
| 1 | 2:00–4:00 P.M. | `CMIC` | Clinical Microscopy | 10% | 100 |
| 2 | 8:00–10:00 A.M. | `HEMA` | Hematology | 20% | 100 |
| 2 | 11:00 A.M.–1:00 P.M. | `BBSR` | Blood Banking and Serology | 20% | 100 |
| 2 | 2:00–4:00 P.M. | `HIST` | Histopathologic Techniques, MT Laws and Ethics | 10% | 100 |

600 items, 12 hours, two days. Pass (RA 5527 Sec. 19): **>= 75% weighted general average**, **no subject below 50%**, and **not failed in >= 60% of subjects computed by relative weight**. Non-programmable calculators allowed (PRC Res. No. 1809-2024).

## 3. Step one: the waitlist page

Can go live on its own, before anything else is approved. **No migration needed**: the `waitlist` table accepts any `WaitlistLicense`.

- Page `/medtech`, waitlist `mtle`, menu group **Healthcare** (`healthcare`). Sittings offered: **August 2027** (`2027-08`) first, then **March 2028 (expected)** (`2028-03`).
- On the page: the 6 subjects with weights and item counts, the 2-day schedule, the RA 5527 passing and 3-failure refresher rules, 2027 dates, and the waitlist form.
- **"Will I pass?" calculator** (`PassCalculator.tsx`): enter 6 scores, see weighted average and pass/fail. Notes the RA 5527 Sec. 19 60%-by-weight failure bar if `>= 60%` of weights are `< 75%`, and notes the Sec. 21 MLT registration eligibility if `average >= 70%` on a failed exam.
- Follow the Psychometrician/Criminology layout: type and brand colors only, no photos, English only, disclaimer *"not affiliated with PRC or the Board of Medical Technology"*.

## 4. How it fits in the app

- Track `mtle`, shown as "Medical Technology" and "MTLE". Flag `medtech_enabled`, early access `medtech`.
- `calculator: 'scientific'` (recommended default; PRC Res. No. 1809-2024 allows non-programmable scientific calculators for pH/log/Henderson-Hasselbalch).
- `splitsQuestionTypes: false`: only `CCHE` and `HEMA` have calculation items, so the filter would leave most topics empty.
- **Mock boards:** 3 boards of 600 items over 2 days (3 papers/day). Board 1 free, Boards 2–3 Pro, each opens after the last. Follows the official 30/50/20 difficulty mix (`tiered: false`).
- **What shared code already supports vs gaps:**
  - `src/lib/twoDayBoards.ts` already supports 2 days, 3 papers/day, unequal weights (`20/20/10/20/20/10`), 100-item papers, 120-min timers, and `minPaper: 50`.
  - **Gap 1:** `boardResult` in `src/lib/mockBoards.ts` only checks `average >= passing && below.length === 0`. It does not evaluate RA 5527 Sec. 19's `>= 60%` weighted failure bar or Sec. 21's `70%` MLT eligibility note. Handle both cleanly in `twoDayBoards.ts` `resultNote` (no breaking change to `boardResult`).
  - **Gap 2:** `src/types/figure.ts` lacks medical microscopy and blood-bank reaction grid primitives (see Section 6).

### App files to change

- **Step 1 (Waitlist):** `src/App.tsx`, `src/data/licenses.ts`, `src/shared/waitlist.ts`, `src/data/public/seoPages.ts`, `src/pages/admin/Waitlist.tsx`, `src/components/landing/nursing/WaitlistForm.tsx`, `src/components/landing/nursing/waitlistValidation.test.ts`, `public/sw.js`, plus new `src/pages/landing/MedTechLanding.tsx`, `src/components/landing/medtech/{PassCalculator.tsx,medtechFacts.ts,medtechFacts.test.ts}`.
- **Step 2 (Track wiring):** `src/shared/sync-keys.ts` (`SYNCED_KEYS` + `cpa-mtle-mock-boards`, `SUBJECTS`, `TRACKS`, `MEDTECH_TRACKS`, `isMedtechTrack`, `isHealthcareTrack`, `Features.medtech_enabled`, `AdminMedtechAccessBody`), `src/types/index.ts`, `src/types/figure.ts`, `src/data/subjects.json`, `src/data/licenses.ts`, `src/lib/tracks.ts`, `src/lib/tracks.test.ts`, `src/lib/licenses.ts`, `src/lib/licenses.test.ts`, `src/lib/twoDayBoards.ts`, `src/lib/twoDayBoards.test.ts`, `src/data/mockBoards/twoDay.ts`, `src/lib/brand.ts`, `src/lib/profile.ts`, `src/game/boss.ts`, `src/game/xp.ts`, `src/shared/feedback.ts`, `src/lib/feedback.test.ts`, `src/shared/studyPlan.ts`, `src/components/auth/AuthProvider.tsx`, `src/components/profile/EditProfileDialog.tsx`, `src/pages/Signup.tsx`, `src/pages/legal/Sources.tsx`, `src/pages/admin/Flags.tsx`, `src/pages/admin/UserDetail.tsx`, `src/pages/admin/ui.tsx`, `src/data/content.test.ts`, `worker/index.ts`, `worker/aiTutor.ts`, `worker/odyChat.ts`, `worker/odyChat.test.ts`.
- **Migration:** `supabase/migrations/20270103000000_medtech_track.sql` (named after newest file `20270102000000_criminology_track.sql`). Outline:
  1. Insert `'medtech_enabled'` (`enabled = false`) into `feature_flags`.
  2. Update `profiles` `track` check constraint to include `'mtle'`.
  3. Add `'medtech'` early-access column/array support and `admin_set_medtech_access` RPC matching `admin_set_criminology_access`.
  4. Make all DDL idempotent (`IF NOT EXISTS` / `ON CONFLICT DO NOTHING`) so it is repeatable.

Unchanged: price, Free limits, coins, reminders, 30-day license switch.

## 5. Content

| | CCHE | MICP | CMIC | HEMA | BBSR | HIST | Total |
|---|---|---|---|---|---|---|---|
| Practice questions | 240 | 240 | 120 | 240 | 240 | 120 | 1,200 |
| 3 mock boards | 300 | 300 | 300 | 300 | 300 | 300 | 1,800 |
| Flashcards | 60 | 60 | 30 | 60 | 60 | 30 | 300 |
| Glossary | 30 | 30 | 20 | 30 | 30 | 20 | 160 |
| True or false | 30 | 30 | 20 | 30 | 30 | 20 | 160 |

Practice follows the 20/20/10/20/20/10 exam weights.

Rules:
- Boards match `docs/research/medtech/blueprint.json` item counts and Bloom levels for every competency (`scripts/blueprint.py` + `scripts/validate-eng-board-slice.py`).
- Original items only. No recalled or leaked board questions.
- **Source-difference rule:** Whenever reference ranges, grading scales (1+ to 4+), WHO 5th vs 6th ed. semen limits, or CLSI GP41 order of draw could vary by textbook, **name the source or print the reference range/cutoff in the stem**; otherwise avoid the point.
- **Laws:** Cite only `[C]`-verified statutes/rules from `docs/research/medtech/laws.md`.

### Checks
- Blind solver commits `picks.json` before opening items, checks, or keys (`scripts/build-eng-bank.py --blind` / `--compare`).
- Every calculation item (`CCHE`, `HEMA`, `CMIC`) has a Python check in `scripts/checks/medtech/`.
- Every figure item is visually checked via `figures.test.ts` and by eye.

## 6. Drawings (`src/types/figure.ts`)

- **Reuse existing kinds:**
  - `plot` (`PlotFigure`): Levey-Jennings QC charts (Westgard rules), Beer-Lambert calibration curves, Henderson-Hasselbalch / titration curves, enzyme kinetics.
  - `chart` (`ChartFigure` table/bar): lab result panels, CBC indices, biochemical/electrophoresis tables.
- **Two new figure kinds** (clean, unambiguous, gradable without photo ambiguity):
  1. `bloodBankGrid` (`type: 'bloodBankGrid'`): 2D agglutination reaction grid for `BBSR` (forward ABO/Rh typing, reverse typing, antibody screening panel, crossmatch). Each cell holds `0`, `w+`, `1+`, `2+`, `3+`, `4+`, or `H` (hemolysis).
  2. `microscopy` (`type: 'microscopy'`): simple high-contrast SVG schematic for `HEMA`, `CMIC`, and `MICP` with 4 unambiguous sub-kinds: `rbc-morphology` (discocyte, spherocyte, target cell, sickle cell, schistocyte, Howell-Jolly), `urine-cast` (hyaline, RBC, WBC, granular, waxy, fatty), `urine-crystal` (CaOx dihydrate envelope, uric acid diamond/rosette, triple phosphate coffin-lid, cystine hexagon), `parasite-egg` (Ascaris mammillated, Trichuris polar plugs, Enterobius D-shaped, Schistosoma spine position, Taenia striated shell). Labels are single capital letters only.

## 7. Build split (max 10 Antigravity agents, 1–2 at a time)

Quota is limited: run **at most 1–2 agents at a time**, and **commit every 20 items** so nothing is lost if quota runs out. No overlapping files:

| Agent | Role & Scope | Owned Files |
|---|---|---|
| 1 | App, waitlist, migration, `bloodBankGrid` + `microscopy` figures | App files in Sec. 4, `supabase/migrations/20270103000000_medtech_track.sql`, `scripts/medtech-bank/plan.json` |
| 2 | Writer: `CCHE` + `CMIC` practice (360 items + study) | `scripts/medtech-bank/{cche-a,cmic-a}/*`, `scripts/checks/medtech/{cche_a,cmic_a}.py` |
| 3 | Writer: `MICP` + `HIST` practice (360 items + study) | `scripts/medtech-bank/{micp-a,hist-a}/*`, `docs/research/medtech/laws.md` |
| 4 | Writer: `HEMA` + `BBSR` practice (480 items + study) | `scripts/medtech-bank/{hema-a,bbsr-a}/*`, `scripts/checks/medtech/hema_a.py` |
| 5 | Writer: Mock Board 1 (600 items) | `src/data/mockBoards/mtle/parts/b01-*.json`, `scripts/checks/medtech/b01_*.py` |
| 6 | Writer: Mock Board 2 (600 items) | `src/data/mockBoards/mtle/parts/b02-*.json`, `scripts/checks/medtech/b02_*.py` |
| 7 | Writer: Mock Board 3 (600 items) | `src/data/mockBoards/mtle/parts/b03-*.json`, `scripts/checks/medtech/b03_*.py` |
| 8 | Blind Checker 1: Practice banks (1,200 items) | `docs/research/medtech/picks-practice-*.json`, fixes in Agent 2–4 files |
| 9 | Blind Checker 2: Mock Boards 1 & 2 (1,200 items) | `docs/research/medtech/picks-b01-*.json`, `picks-b02-*.json`, fixes in Agent 5–6 files |
| 10 | Blind Checker 3: Mock Board 3 (600 items) + final build | `docs/research/medtech/picks-b03-*.json`, `src/data/{quizzes,flashcards,glossary,lightning,mockBoards/mtle/board-0*}/*` |

## 8. Risks and open points (with recommended defaults)

| Risk / Open Point | Mitigation / Recommended Default |
|---|---|
| Outdated law/standard (`RA 8504`, `AO 2007-0027`, 1997 Code of Ethics) | `laws.md` built first from `[C]` primary texts; confirm `AO 2021-0037`, `AO 2008-0008`, Waste Manual before writing `HIST` items on them. |
| Textbook reference-range / grading disagreements | **Default rule:** state the source or cutoff/scale in the stem; otherwise avoid the point. |
| Calculator mode (`basic` vs `scientific`) | **Default:** `'scientific'` (PRC Res. No. 1809-2024 permits non-programmable scientific calculators; needed for pH/log). |
| RA 5527 Sec. 19 60%-weight failure bar ambiguity | **Default:** `< 50%` fails immediately; `PassCalculator.tsx` and `resultNote` also warn if `>= 60%` of weights are `< 75%`. |
| Quota exhaustion mid-batch | Commit every 20 items; run 1–2 agents at a time; never start a new agent before the prior batch is committed. |

## 9. Lead's decisions (2027-01-01)

- Plan approved. All 292 blueprint rows were matched by script to Annex A; the program, 2027 dates, RA 5527 Sec. 19 and the 70% technician rule (PD 498) were read again at the source.
- "Failed" in the 60%-by-weight rule is not defined by the law. The calculator and result page show it as a caution, never as a sure fail.
- `laws.md` is written and checked before any `HIST` item.
- Antigravity does the writing and checking, at most two agents at once. A checker never checks its own writing.

## 10. Progress

| Part | Written | Checked |
|---|---|---|
| `laws.md`, `HIST` practice, 120 + study files | 2027-01-01 | blind check: 120 of 120 agreed, 36 items changed; the lead matched every law quote to its source, and read the waste manual (4th ed.) and AO 2021-0037 |
| Drawings (`bloodBankGrid`, `microscopy`) | 2027-01-01 | by eye, all 28 specimens |
| Waitlist page, app side, migration `20270103000000` | 2027-01-01 | tested on a local Postgres; not run on the live database |
| `CCHE` practice, 240 + study files | 2027-01-01 | blind check: 240 of 240 agreed, 85 items changed, 3 facts corrected |
| `BBSR` practice, 240 + study files | 2027-01-01 | blind check: 240 of 240 agreed, 6 items changed |
| `HEMA` practice, 240 + study files | 2027-01-01 | blind check: 240 of 240 agreed, 19 items changed |
| `CMIC` practice, 120 + study files | 2027-01-01 | blind check: 120 of 120 agreed, 19 items changed |
| `MICP` practice, 240 + study files | 2027-01-01 | blind check: 240 of 240 agreed; 47 items changed by two checkers; the quota stopped the second, so the lead read the remaining items and the study files |
| All six banks built into `src/data` | 2027-01-01 | used in the app as a signed-in student (mock data), desktop and phone, three 100-item papers clicked through, no errors |
| Board 1 `CCHE`, `HIST` | 2027-01-01 | blind picks done; repeats, arithmetic and 40 items fixed; validators OK. The quota stopped the checker before it wrote item-by-item notes |
| Board 1 `HEMA`, `CMIC`, `MICP` | 2027-01-01 | blind picks 100 of 100 agreed on each; **fix pass still to do** (repeats and weak options; `CMIC` and `MICP` fail the validator) |
| Board 1 `BBSR` | 2027-01-01 | **not checked yet**; fails choice-bias, and 045 and 092 repeat `bbsr-115` |
| Boards 2 and 3 | | |
