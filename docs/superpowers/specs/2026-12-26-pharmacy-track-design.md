# Pharmacist Licensure Exam (`phle`) track: design

Date: 2026-12-26. Status: approved 2026-12-26, being built. Exam facts and sources: `docs/research/pharmacy/overview.md`, `docs/research/pharmacy/laws.md`, and module guides `pchem.md`–`pqaqc.md`.

## Why

High-volume PRC healthcare licensure exam under RA 10918 (Philippine Pharmacy Act), administered twice a year (April and November). Fits naturally alongside NLE and NCLEX-RN under the Healthcare group while reusing the app's scientific calculator, LaTeX math, plot figures, and multi-day mock board engine.

## Owner's decisions (2026-12-26)

| Question | Decision |
|---|---|
| Content volume | 1,200 practice items (200 per module) + 3 full mock boards of 600 items each (1,800 board items) = 3,000 total items |
| Visuals & tools | Pharmacy-specific figures matching what appears on the PhLE (prescription/dispensing label, PK/titration/calibration/dissolution plots) + built-in scientific calculator |
| Laws & review | Fact-checked public official sources (RA 10918, RA 9165, RA 6675, RA 9711, RA 9502, RA 8203, RA 8423, PNF, USP/BP) + `docs/research/pharmacy/for-review.md` for a licensed RPh before enabling the flag |

## 1. Track

Track `phle` in the Healthcare group (with `nle` and `nclex`). Label: **"Pharmacist Licensure Exam"** (`PhLE`). Issuer: **PRC Board of Pharmacy**.

| Day | Code | Module | Weight | Items | Time |
|---|---|---|---|---|---|
| 1 | `PCHEM` | Pharmaceutical Chemistry | 20% | 100 | 2 h |
| 1 | `PCOG` | Pharmacognosy & Biochemistry | 15% | 100 | 1.5 h |
| 1 | `PPRAC` | Practice of Pharmacy | 17.5% | 100 | 2 h |
| 2 | `PCOL` | Pharmacology & Pharmacokinetics | 15% | 100 | 1.5 h |
| 2 | `PCEUT` | Pharmaceutics | 17.5% | 100 | 2 h |
| 2 | `PQAQC` | Quality Assurance / Quality Control | 15% | 100 | 2 h |

- **Pass rule (RA 10918 Sec. 17):** 75% General Weighted Average (GWA), no module below 50%.
- **Admin & rollout:** Feature flag `pharmacy_enabled`, early access value `pharmacy`, waitlist slug `phle`, landing route `/pharmacy`. One idempotent Supabase migration (`supabase/migrations/20261227000000_pharmacy_track.sql`).

## 2. Figures & Study Tools

- **New figure type (`prescription`):** Data-driven SVG/card rendering of a Philippine prescription or compounding/dispensing label (patient, Rx drug name, strength, dosage form, sig, prescriber, PTR/S2/license lines) used in `PPRAC` and `PCEUT` for RA 6675 erroneous/violative/impossible prescription checks, S2/yellow Rx checks, and dispensing/dosage calculations.
- **Reused `plot` figure:** Used for semi-log and linear PK plasma concentration-time curves (`PCOL`), Henderson-Hasselbalch / acid-base titration curves (`PCHEM`, `PCEUT`), Beer-Lambert calibration lines (`PQAQC`), and USP tablet dissolution profiles (`PCEUT`, `PQAQC`).
- **Calculator:** Built-in scientific calculator (`calculator: 'scientific'`).

## 3. Content

| | PCHEM | PCOG | PPRAC | PCOL | PCEUT | PQAQC | Total |
|---|---|---|---|---|---|---|---|
| Practice | 200 | 200 | 200 | 200 | 200 | 200 | 1,200 |
| Mock boards (3) | 300 | 300 | 300 | 300 | 300 | 300 | 1,800 |
| Flashcards | 60 | 60 | 60 | 60 | 60 | 60 | 360 |
| Glossary | 30 | 30 | 30 | 30 | 30 | 30 | 180 |
| True/false | 30 | 30 | 30 | 30 | 30 | 30 | 180 |

- **Difficulty:** Practice bank balanced across easy/medium/hard; Mock Boards 1, 2, and 3 carry 30% / 40% / 50% hard items.
- **Calculations:** Every calculation item (pharmaceutical calculations, PK, buffers/pH, Beer-Lambert, stability/shelf-life, HLB, alligation, isotonicity, IV drip rates) is recomputed in Python check scripts under `scripts/checks/pharmacy/`.
- **Quality gate:** Every slice is written by a Hydrogen Medium subagent, validated with `validate-eng-board-slice.py` / `validate-cert-content.py` + `vitest`, and independently blind-checked by a second Hydrogen Medium subagent.

## 4. Order of Work

1. **Foundation (in progress):** Track wiring, 6-module mock board loader, Supabase migration, `prescription` figure type + tests, `/pharmacy` landing + waitlist page, content writer & checker briefs.
2. **Practice bank (1,200 items + flashcards/glossary/lightning):** 12 halves (100 items each) written in parallel + independent blind checks, then built into `src/data/questions/{pchem,pcog,pprac,pcol,pceut,pqaqc}.json`.
3. **Mock boards 1–3 (1,800 items):** Pre-planned non-repeating slot tables for all 6 modules across 3 boards, written in halves + independent blind checks, built into `src/data/mockBoards/phle/board-0{1,2,3}/`.
4. **Verification & RPh review list:** Full `vitest run` + `npm run build` + `for-review.md` ready before flipping `pharmacy_enabled`.
