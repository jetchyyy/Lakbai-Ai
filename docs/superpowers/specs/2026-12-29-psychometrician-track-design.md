# Psychometrician (`pmle`) track: design and plan

Date: 2026-12-29. Status: built 2026-12-30, not pushed or deployed; flag off until the owner opens it. Exam facts, sources and the full blueprint: `docs/research/psychometrician/overview.md`.

## 1. Why

- 15,423 took it in September 2026, up from 14,275 in 2025.
- PRC publishes an item count for every competency, so the reviewer can follow the official blueprint closely.
- It is mostly concepts and cases with some statistics. No new drawing types are needed, so it should be one of the simpler tracks to build.

Limits to know before saying yes:
- **One sitting a year.** The next is **26-27 August 2027**; filing runs 7 May to 6 July.
- **91.72% passed in 2026.** About 1,277 failed, so sales come almost only from first-time takers, not repeaters. "Do not fail" is a weak pitch; confidence, strong scores and Assessment are better ones.
- It is far smaller than Civil Service or LET.

## 2. The exam

| Day | Code | Subject | Weight | Items | Time |
|---|---|---|---|---|---|
| 1 | `DEVP` | Developmental Psychology | 20% | 100 | 3 h |
| 1 | `ABNP` | Abnormal Psychology | 20% | 100 | 3 h |
| 2 | `IOPS` | Industrial-Organizational Psychology | 20% | 100 | 3 h |
| 2 | `PSAS` | Psychological Assessment | 40% | 130 | 3 h |

Pass: 75% weighted average, no subject below 60%. Theories of Personality is no longer a paper, although the law and some older reviewers still list it.

## 3. How it fits in the app

- Track `pmle`, shown as "Psychometrician" and "PmLE", in the Healthcare group. Page `/psychometrician`, waitlist `pmle`, flag `psychometrician_enabled`, early access `psychometrician`.
- The track settings already support everything in section 2: papers of different sizes, times, weights and a per-paper minimum. Scientific calculator.
- `splitsQuestionTypes: false`: only some Assessment topics have computations, so that filter would empty topics.
- Mock boards: 3 boards of 430 items, two days. Board 1 free, boards 2-3 Pro, each opens after the last. The PhLE board code has the same shape, so make it serve both tracks instead of copying it.
- Figures: reuse `plot` (normal curve, item characteristic curve) and `chart` (score tables, profiles).
- Everything else follows the PhLE steps: sync keys, study plan, Worker feature flag, ranks, feedback, sign-up, admin filters, waitlist and one repeatable migration.
- The results page explains the retake rule: 75% average but one subject below 60% means retaking only that subject within two years, and needing 75% in it.
- **Ody:** add a short rule for users who say they may hurt themselves: stop tutoring, answer kindly, point to emergency services and the NCMH crisis line (1553; confirm the numbers with NCMH first). A search found no such handling in the app today. It is worth having for every track.

Unchanged: price, Free limits, coins, reminders, 30-day license switch.

## 4. Content

| | DEVP | ABNP | IOPS | PSAS | Total |
|---|---|---|---|---|---|
| Practice questions | 250 | 250 | 250 | 450 | 1,200 |
| 3 mock boards | 300 | 300 | 300 | 390 | 1,290 |
| Flashcards | 60 | 60 | 60 | 120 | 300 |
| Glossary | 35 | 35 | 35 | 55 | 160 |
| True or false | 35 | 35 | 35 | 55 | 160 |

Practice questions per official area, close to the blueprint, with a little extra where an area is tiny:

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| `DEVP` | Nature/nurture 15 | Research 15 | Theories 60 | Principles 15 | Issues, tasks 75 | Challenges, milestones 70 |
| `ABNP` | Normal/abnormal 15 | Disorders 125 | Causes 45 | Interventions 25 | Culture, ethics 15 | Crisis, RA 11036 25 |
| `IOPS` | Theory 50 | Structures 50 | HRD, HRM 60 | Teams 40 | Change 50 | - |
| `PSAS` | Properties 135 | Statistics 70 | Uses, limits 45 | Selection 65 | Administration 70 | Ethics 65 |

Rules:
- **Mock boards match Annex B exactly**: same item count per competency and per Bloom level.
- **All three boards stay at the official 30/40/30** easy, moderate, difficult. Earlier tracks made later boards harder; here the Board fixes the mix.
- Each item carries its Annex B competency, so a script can count coverage.
- Original items only. No recalled board questions.
- **No real test content.** Never print real items, plates, scoring keys or norm tables from tests such as the Rorschach, MMPI or Wechsler scales. These are protected, and exposing them breaks the ethics this exam teaches. Describe a test's purpose and use invented scores.
- **DSM:** Annex B says DSM-5. Write criteria in our own words, and prefer items that are right under both DSM-5 and DSM-5-TR. Where the two differ (for example prolonged grief disorder), name the edition.
- Laws come from official text: RA 10029, RA 11036, RA 10173 (data privacy) and the Board's current Code of Ethics.
- Cases on suicide, abuse and sexual disorders stay clinical and short, with no methods or graphic detail.
- State the edition whenever an answer depends on a test's version.

### Checks

- Every computation (reliability, standard error, z and T scores, percentiles, validity, item difficulty and discrimination) is recomputed by a script in `scripts/checks/psychometrician/`.
- A second agent answers every item without seeing the key.
- The coverage script compares each board with Annex B.
- A licensed psychometrician or psychologist reads the flagged list and all ethics items before the flag opens. Diagnosis and ethics items are where two answers can both look right.

## 5. Order of work

1. **Research.** Check for a newer syllabus, find the current Code of Ethics, then write `topics.json`, `laws.md` and one guide per subject.
2. **Waitlist page.** Can go live on its own.
3. **App side**: track, migration, shared board code, tests, Ody rule.
4. **Pilot of 40 items** across all four subjects for the owner to read.
5. **Practice bank**, Assessment first because it is 40% of the grade.
6. **Mock boards 1 to 3**, written one after the other so repeats are caught, then each sat in the app.
7. **License holder's review and testers**, then open the flag when the owner says so.

| Agents (10 for the whole job) | Model | Count |
|---|---|---|
| Research and guides | Sonnet | 1 |
| App side and landing page | Sonnet | 1 |
| Writers: `DEVP`, `IOPS`, `PSAS` second half | Hydrogen | 3 |
| Writers: `ABNP`, `PSAS` first half | Sonnet | 2 |
| Blind checkers, each on work the other model wrote | 2 Sonnet, 1 Hydrogen | 3 |

Each writer keeps its subject through the sample, bank and boards.

Medium effort, below Opus; Opus only orchestrates. Pushing, the migration and each deploy need the owner's word.

**Target:** waitlist in January, practice bank and board 1 open by **31 March 2027**, boards 2-3 by **30 April**, before filing opens on 7 May. That leaves about four months of review time after the full launch.

## 6. Risks

| Risk | What we do |
|---|---|
| The Board issues a new syllabus before August | Check at step 1, in May and when the 2027 program comes out. Areas and counts live in one config |
| Paper order or date changes, as in 2026 | Day order is a setting; dates live in one place |
| Diagnosis or ethics item with two defensible answers | Blind check, then a license holder reads them |
| A safety filter stops an agent on sensitive cases, as happened in Pharmacy | Keep cases clinical; a person finishes that part, no repeated retries |
| Few repeaters | Time marketing for January to August; do not build past 3 boards until there is demand |

## 7. Owner's decisions (2026-12-29)

- Build it, at the size in section 4.
- A mix of Antigravity (Gemini Hydrogen, medium) and Claude Sonnet (medium): researcher, app builder, writers, fact-checkers. At most 10 agents for the whole job; Opus only orchestrates.
- Still open: who the licensed reviewer is. The flag stays off until the owner decides.
