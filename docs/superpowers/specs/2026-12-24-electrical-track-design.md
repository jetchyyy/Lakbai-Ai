# Electrical Engineer (REE) and Master Electrician (RME) tracks: design

Date: 2026-12-24. Status: approved 2026-12-24 ("build everything"), being built. Team: 1 researcher, 1 writer, 1 fact-checker (Claude below Opus + Antigravity), Opus orchestrates and builds the app parts.

## Why

Second and third engineering-board licenses. 9,955 REE and 1,843 RME takers in 2026. One content effort serves both, the Civil formula, figure, calculator and board work is reused, and the official topic tables are in hand (`docs/research/electrical/overview.md`).

Target: open for the September 2027 sitting; testers around the April sitting. Exact 2027 dates to be confirmed.

## Owner's decisions (2026-12-24)

| Question | Decision |
|---|---|
| Setup | Two licenses, one public page and waitlist at `/electrical`, built together |
| Content | REE: 1,000 practice + 3 boards (900). RME: 400 practice + 3 boards (300) |
| Reuse | Civil practice items may be copied where the topic fits, construction settings reworded. All board items new |
| Code book | No copy of the PEC. Same method as always: AI agents research, write, review |

Standing rules: one Pro covers every license, 30-day switch, English, "license exam" wording, at most 10 agents per job, medium effort, below Opus, Antigravity first then Claude Sonnet (4 at a time).

## 1. Tracks

| Track | Subject | Paper | Items | Time | Weight |
|---|---|---|---|---|---|
| `ree` | `EMAT` | Mathematics | 100 | 5 h | 25% |
| `ree` | `ESAS` | Engineering Sciences and Allied Subjects | 100 | 4 h | 30% |
| `ree` | `EEPS` | Electrical Engineering Professional Subjects | 100 | 6 h | 45% |
| `rme` | `MTEC` | Technical Subjects | 50 | 4 h | 50% |
| `rme` | `MPEC` | Philippine Electrical Code | 50 | 4 h | 50% |

- Pass: 70% weighted average, no paper below 50% (confirm for RME first).
- Both sit in the "Engineering" group. One admin flag `electrical_enabled` and one early access value `electrical` open both; the tester picks REE or RME.
- One migration the owner runs, modelled on the Civil one: tracks, subjects, early access, feedback, license guard, sign-up trigger, leaderboard, admin filter.
- Waitlist slugs `ree` and `rme`; the form asks which exam.

## 2. New drawings

Data, not drawing code, like Civil. New types:

| Type | Used for |
|---|---|
| `circuit` | DC/AC networks, transients, op amps, diodes and simple transistor circuits |
| `oneline` | Power systems: buses, generators, transformers, lines, breakers, loads |
| `phasor` | AC, three-phase and power factor |
| `ladder` | Motor control for RME (start-stop, forward-reverse, star-delta) |
| `logic` | Gates and switching circuits |
| `block` | Feedback control systems |

`plot`, `picture` and Civil's hydraulic and section types are reused. Tools and test equipment for RME are drawn as our own SVG pictures. Each type gets alt text (Ask Ody reads it), a validator and samples. Target 25-30% of EEPS and MTEC items.

## 3. Calculator

Scientific calculator for `ree` and `rme`, plus complex numbers (rectangular and polar entry, polar/rectangular conversion). Civil keeps today's version; CPA, Nursing and LET keep the basic one.

## 4. Content

| | EMAT | ESAS | EEPS | MTEC | MPEC | Total |
|---|---|---|---|---|---|---|
| Practice | 280 | 320 | 400 | 200 | 200 | 1,400 |
| - of which adapted from Civil (up to) | 100 | 100 | 0 | 0 | 0 | 200 |
| Mock boards (3) | 300 | 300 | 300 | 150 | 150 | 1,200 |
| Flashcards | 60 | 70 | 90 | 50 | 50 | 320 |
| Glossary | 25 | 35 | 45 | 25 | 25 | 155 |
| True/false | 25 | 35 | 45 | 25 | 25 | 155 |

- Boards follow the official item count per topic exactly, and its 30/50/20 mix of recall, application and analysis. Hard share 30/40/50% for boards 1/2/3.
- Every `problem` item has a Python check. Circuit items are solved by a small shared nodal solver, so the check does not repeat the writer's own algebra.
- Adapted Civil items keep a note of the original id, so a fix in one is made in both.

**Philippine Electrical Code (MPEC, and part of ESAS).** The code is copyrighted and we have no copy, so:
1. Research builds a rule sheet first. Each rule needs two independent public sources and names the edition. A US NEC rule alone does not count.
2. Writers may use only rules on that sheet, in their own words. Table values (ampacity, conduit fill, burden) are printed in the question.
3. The checker re-verifies each rule. What can't be confirmed is dropped.
4. If the sheet can't cover a topic's share, the topic gets fewer items and we say so on the Sources page. No invented rules to fill a quota.

## 5. App

- Mock boards: reuse the Civil board engine with paper sizes, timers and weights from the track. Board 1 free, 2 and 3 Pro.
- Games: generic ones only, short concept items.
- Admin: labels, filters, early access, flag, waitlist tabs, feedback tabs (now automatic).
- Sources page and landing page say what is official and what is our estimate.

## 6. Landing page `/electrical`

Civil structure, one page with a switch between Electrical Engineer and Master Electrician: papers, features, pricing, waitlist, FAQ. Hero shows a solved circuit. Facts only from the official documents.

## 7. Order of work

1. **Foundation:** finish the open facts; topics; PEC rule sheet; tracks, gate and migration; six drawing types; calculator; landing page; briefs and checkers.
2. **Pilot:** 40 items (8 per paper) in the app for the owner to look at.
3. **Practice bank:** adapt Civil items, write the rest, blind check by a second agent.
4. **Mock boards 1-3**, one at a time, REE and RME together; each blind-checked and taken start to finish in the app.
5. Testers, licensed reviewer, then turn on `electrical_enabled`.

The landing page and waitlist can go live at the end of step 1.

## 8. Not in v1

Professional Electrical Engineer (PEE), boards 4 and up, electrical-only games, circuit simulator, photo solving.

## 9. Risks

- **PEC accuracy** is the biggest one: half of RME. The rule sheet limits it; a licensed electrical engineer or master electrician should still review `MPEC` before launch.
- **Volume:** about 2,400 new items against Civil's 1,640. Agent limits will pause the work at times.
- **Repeats:** checkers compare by idea against both Electrical tracks and Civil.
- **New PEC edition** during the build: the rule sheet names editions, so affected items can be found.
