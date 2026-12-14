# Nursing (NLE) track: design

Date: 2026-12-15. Branch: `feat/nursing-track` (on top of `feat/multi-license-landing`). Not pushed to main until the owner says so.

## Decisions (from the owner)

| Topic | Decision |
|---|---|
| License switching | One active license. Switch in Settings at most **once every 30 days**. Progress is kept per license. One Pro covers whichever license is active. |
| Release | Hidden behind an admin **feature flag** (`nursing_enabled`). Admins can also give individual users **early access** (testers) while the flag is off. `/nursing` stays a waitlist until the flag is on. |
| Content | Same pipeline as the CPA certifications: AI research brief → AI writers → AI fact-check → validation script. Opus orchestrates; Antigravity sub-agents (Gemini 4 Hydrogen, medium) do the writing work. |
| Games | Accounting-only games and resources are hidden for Nursing. Nursing-specific games are built too. |

## 1. Track and subjects

- New track `nle` in `src/lib/tracks.ts`: subjects `NP1`–`NP5` (the five NLE papers, 100 items each, 75% general average, no paper below 60%). Mock: board style, one paper of 100 items, 120 minutes.
- Subject codes added to `SubjectCode`, `SUBJECTS` (sync-keys), the `profiles` checks and the sign-up trigger.
- `TRACKS` (what users can pick) = live tracks + `nle` when the user may see Nursing (flag on, or early access, or staff).

## 2. Feature flag and early access

- Table `app_flags (key text primary key, enabled boolean, updated_at)`, row `nursing_enabled = false`.
- `profiles.early_access text[]` (e.g. `{nursing}`), set by admins only.
- `GET /api/me` returns `features: { nursing: boolean }` (flag on, or user has early access, or user is staff).
- `GET /api/features` (public) returns `{ nursing: boolean }` for signed-out pages (landing, signup).
- Admin: Settings → "Feature flags" toggle; User detail → "Nursing early access" toggle. Both audited.
- Database trigger refuses `track = 'nle'` unless the flag is on or the user has early access.

## 3. Switching cooldown

- `profiles.track_changed_at timestamptz`. A trigger sets it when `track` changes, and refuses a change if the last one was under 30 days ago (staff exempt).
- Settings shows the active license, and when the next switch is allowed.

## 4. Performance: load only the active license's content

Today every quiz page loads one 3.2 MB chunk with every subject. New:
- `src/data/content.ts`: `loadSubjects(codes)` dynamic-imports each subject's quizzes / flashcards / glossary / lightning JSON (one chunk per subject via `import.meta.glob`) and caches them in a registry.
- The existing sync API (`getPool`, `findQuestion`, `QUESTIONS_BY_SUBJECT`, `FLASHCARDS`, …) reads the registry, so call sites barely change.
- `<ContentGate subjects={track.subjects}>` wraps the content routes; it shows the loader until the active track's subjects are in. Home and Settings don't wait. Admin loads all subjects.
- Mistakes from another license load that subject on demand.

## 5. Per-license app

- Onboarding: step 1 "What are you reviewing for?" grouped by license (Accounting: CPALE + certifications; Nursing: NLE). Copy is license-neutral ("future CPA" → per-track wording). NLE sittings: next 12 months.
- Login / signup panels: license-neutral copy.
- Home, Subjects, Play, Resources read the active track. Games have a `tracks` list; accounting-only games (BIR forms, journal builder, spot-the-error, BIR/tax/audit resources) are hidden for `nle`.
- Daily challenge, mock exam, leaderboards and analytics already scope by track; check each.

## 6. Nursing games (new)

1. **Dosage Drill**: generated drug-calculation problems (tablets, mL, IV drip rate gtt/min, mL/hr, weight-based mg/kg). Answers computed in code, so they are always right.
2. **Lab Values**: match tests to adult normal ranges (CBC, electrolytes, ABG, coagulation), from a fact-checked table.
3. **Priority Call**: pick which patient to see first / order ADPIE and ABC steps, from fact-checked scenarios.

## 7. Content pipeline (per paper NP1–NP5)

1. Research brief `docs/research/nle/npN.md` (PRC Board of Nursing TOS 2025, confidence tags [O]/[S]/[W]).
2. Writers: `src/data/quizzes/np1.json` … (board-style, situational, 4 options, explanation, reference, topic from the TOS), flashcards, glossary, lightning; writer notes list anything uncertain.
3. Fact-checker pass with a report `docs/research/nle/npN-factcheck.md`; fixes applied.
4. `scripts/validate-cert-content.py` extended for NP codes; must print OK.
Start: about 100 questions, 60 flashcards, 30 glossary terms and 30 true/false per paper; grow later.

## Order of work

A. Foundation (Opus): flags + early access + cooldown (migration, Worker, /api/me), `nle` track, content loader API.
B. In parallel (Antigravity, worktrees, disjoint files): (1) call sites → loader, (2) onboarding/login/settings, (3) per-track dashboard + game filtering, (4) admin flag + early access UI, (5) research briefs NP1–NP5.
C. Content writers + fact-check per paper; nursing games.
D. Review, integrate, test (unit + browser), then ask the owner before any push.
