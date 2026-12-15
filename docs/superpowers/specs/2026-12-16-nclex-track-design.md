# NCLEX-RN track: design

Date: 2026-12-16. Owner decisions: NCLEX-RN only (PN later), select-all-that-apply (SATA) + Next Gen
case studies in v1 (bowtie/matrix/drag-drop/highlight later), released behind a feature flag like NLE.
Team: Opus orchestrates and reviews; one Sonnet **researcher** (also the fact-checker) and one Sonnet
**writer** (also builds the code). Goal: a Filipino nurse who finishes this track is ready for NCLEX-RN.

## 1. Track

- Track id `nclex`, name "NCLEX-RN", short "NCLEX-RN", issuer "NCSBN · US & Canada RN licensure".
- Subjects follow the NCLEX-RN Client Needs categories (test plan in `docs/research/nclex/overview.md`):

| code | name | Client Needs covered |
|---|---|---|
| RN1 | Safe and Effective Care Environment | Management of Care; Safety and Infection Control |
| RN2 | Health Promotion and Psychosocial Integrity | Health Promotion and Maintenance; Psychosocial Integrity |
| RN3 | Basic Care, Comfort and Pharmacology | Basic Care and Comfort; Pharmacological and Parenteral Therapies |
| RN4 | Reduction of Risk and Physiological Adaptation | Reduction of Risk Potential; Physiological Adaptation |

- Mock exam: one mixed exam across RN1–RN4 (no papers), 85 items (the NCLEX-RN minimum length),
  of which 3 are Next Gen case studies (3 × 6 = 18 items) and the rest standalone, including SATA.
  Exact minutes and the practice passing mark come from the research overview (the real exam is
  CAT with a logit passing standard, so our % is a readiness target, labeled as such).
- Gating: admin flag `nclex_enabled`, per-user early access `nclex` in `profiles.early_access`, staff
  always. Same pattern as `nursing_enabled` / `nle` (migration 20261215000001, worker `/api/me`,
  `/api/features`, admin Flags + UserDetail). `Features.nclex`.
- Nursing group: onboarding/Settings group NCLEX-RN under "Nursing" with NLE. Nursing ranks
  (`NLE_RANKS`) for nclex. Per-license XP: no legacy XP for nclex (app `trackXp` and
  `get_leaderboard`). Nursing games (Dosage Drill, Lab Values, Priority Call) open for nclex.
- US context: US units and practice (lb→kg, mg/dL), US scope of practice and delegation
  (RN / LPN / UAP), CDC isolation, The Joint Commission, no Philippine laws.

## 2. Item types

- **Multiple choice**: as today, 4 options, `answer` 0–3.
- **SATA**: `Question.select: number[]` (2+ correct indexes), 5–6 options; `answer` = `select[0]`
  so old code never breaks. Quiz, Practice, Mock exam and Mistakes show checkboxes and score
  all-or-nothing (NCSBN scores SATA with +/-; we show which options were right/wrong). Games, daily
  challenge, live rooms and other single-answer places exclude SATA questions centrally.
- **Case study**: a Next Gen case (`src/data/situations/rnN.json`), the `Situation` shape with exactly
  6 items that walk the NCSBN Clinical Judgment Measurement Model: recognize cues → analyze cues →
  prioritize hypotheses → generate solutions → take action → evaluate outcomes. Items may be MCQ or SATA.

## 3. Content per subject (v1)

100 standalone questions (about 25 SATA), 10 case studies (60 items), 60 flashcards, 30 glossary
terms, 30 true/false. Topics from `docs/research/nclex/topics.json`. Choice rules:
`docs/content/choice-writing.md` (no length tells). Validation: `scripts/validate-cert-content.py RN1 …`
and `scripts/check-choice-bias.py`. Fact-check report per subject `docs/research/nclex/rnN-factcheck.md`.

## 4. Games (plan, not built yet)

Reuse for nclex: Dosage Drill (add lb→kg and US-style orders), Lab Values (conventional units),
Priority Call. New NCLEX-specific games proposed:

1. **Delegate It**: a stream of tasks/patients; send each to RN, LPN/LVN or UAP (or "not delegable").
   Delegation and assignment are a top Management of Care topic and the classic NCLEX trap for nurses
   trained elsewhere. Fact-checked rule table, answers checked in code.
2. **Cue Hunt**: a short nurse's note/EHR snippet; tap the findings that need follow-up (Next Gen
   "highlight" items, the Recognize Cues step). Builds the skill the case studies test.

## 5. Order of work

A. In parallel: researcher writes `docs/research/nclex/` (overview, topics.json, rn1–rn4 notes);
   writer builds the code (track, flag, migration, SATA, case studies, mock, validator).
B. Writer: content per subject (RN1 → RN4). C. Researcher: fact-check each subject; writer or Opus fixes.
D. Opus review, tests, then push/deploy when the owner says. The owner runs the migration.
