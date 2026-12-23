# Civil Engineering (CELE) track: design

Date: 2026-12-23. Status: waiting for owner approval, nothing built.

## Why

Civil is the first engineering license in Lakbai AI: 18,370 examinees in March 2026 (35.05% passed) and 17,062 in September 2026 (6,337 passed). The formula, figure and calculator work here is reused by Electrical, Mechanical and Electronics later.

Target sitting: **September 25-26, 2027**. The March 1-2, 2027 sitting is for testers and the waitlist only.

## Owner's decisions (2026-12-23)

| Question | Decision |
|---|---|
| Figures and formulas | Real formulas plus vector drawings on about 20-30% of items |
| Content | About 1,000 practice questions plus 3 full mock boards (600 items). More boards after testers check quality |
| Release | Same as LET: public landing page + waitlist; app track behind an admin flag with early access |
| Calculator | Owner asked whether CPA and others would get the scientific mode. Design: **no, only Civil does** (section 5). To confirm |

Standing rules that apply: one Pro covers every license, 30-day license switch, English copy, "license exam" wording, at most 10 agents per job, Opus orchestrates.

## 1. The exam

From third-party pages only (openexamprep, boardexams.ph, Summit Express). prc.gov.ph refused our connection, so research must confirm these against the PRC resolutions before they appear on the landing page.

| Code | Paper | Items | Time | Weight |
|---|---|---|---|---|
| `CSTR` | Structural Analysis and Design (Day 1) | 75 | 6 h | 35% |
| `CMST` | Mathematics, Surveying, Transportation, Construction (Day 2 AM) | 75 | 5 h | 35% |
| `CHGE` | Hydraulics and Geotechnical (Day 2 PM) | 50 | 4 h | 30% |

- Pass: weighted average of at least 70%, no paper below 50%.
- Board Res. No. 1, s. 2026 reportedly moved Structural to Day 1 and lengthened it to 6 h. Item counts are reportedly from the 2022 TOS.
- Codes and standards in items: cite the edition (e.g. NSCP 2015). Paraphrase, never copy code text or review-center problems.

## 2. Track

- `ALL_TRACKS.civil`, subjects `CSTR`, `CMST`, `CHGE`. No majors, so none of LET's extra onboarding.
- Gate: `Features.civil`, admin flag `civil_enabled`, early access `civil`, staff always.
- New "Engineering" group in onboarding, the license switcher and the admin users-by-license filter.
- One idempotent migration that the owner runs, modelled on `20261223000000_let_track.sql`: track, early access, subject codes, feedback, waitlist, license guard, sign-up trigger, leaderboard.

## 3. Formulas

- KaTeX, loaded only when an item needs it, so other tracks download nothing extra.
- New optional field `math: true` on `Question`, `Flashcard` and the other content types. `$...$` is parsed **only** on those items, so dollar and peso amounts in other tracks can't break.
- One shared `<RichText>` component replaces plain text in every place that shows a question, option or explanation: quiz, practice, mistakes, mock boards, games, live rooms, flashcards, admin content.
- Worked solutions are shown as numbered steps: given, formula, substitution, answer with unit.
- Long formulas scroll inside their own box at phone width.

## 4. Figures

- New optional field `figure` holding **data, not drawing code**, e.g. `{ "type": "beam", "length": 6, "supports": [...], "loads": [...] }`. The app draws it as SVG.
- Why data: writers can't produce a crooked drawing, labels stay consistent, dark mode works, and a script can check the figure against the question.
- v1 types: beam, frame, truss, cross-section (RC and steel), connection (bolts/welds), retaining wall/dam, soil profile, pipe/channel, survey traverse/curve, x-y plot.
- Each figure has alt text generated from its data. Tap to enlarge on phones.
- Target: 20-30% of items overall, most of them in `CSTR` and `CHGE`.

## 5. Calculator

- Scientific mode: sin/cos/tan and inverses, DEG/RAD, powers, roots, log/ln, pi, e, parentheses, Ans, memory.
- Chosen by the active license, never by the user. `Track.calculator: 'basic' | 'scientific'`, default `basic`. **Civil gets scientific; CPA, bookkeeping, Nursing, NCLEX and LET keep exactly today's calculator.**
- Switching license switches the calculator. No equation solver, matrix or integration in v1; the page suggests practising on a PRC-allowed model as well.

## 6. Content

| | CSTR | CMST | CHGE | Total |
|---|---|---|---|---|
| Practice questions | 375 | 375 | 250 | 1,000 |
| Mock boards (3) | 225 | 225 | 150 | 600 |
| Flashcards | 80 | 80 | 60 | 220 |
| Glossary | 40 | 40 | 30 | 110 |
| True/false | 40 | 40 | 30 | 110 |

- Math items in `CMST` get reusable topic names so other engineering tracks can share them later.
- **Every computed answer is checked by code.** Each `problem` item needs a small Python check, kept outside the app bundle, that recomputes the answer from the givens. The validator fails the item if it doesn't match the keyed option within tolerance, or if it matches another option.
- Wrong options come from real mistakes (wrong unit, missed factor, wrong formula), and the explanation says which.
- Existing gates still apply: choice writing guide, bias checker, one fact-check report per subject.

**Mock boards:** 3 boards x 3 papers, unlocked in order. Board 1 free, 2-3 Pro. Hard share 30% / 40% / 50%. Per-paper timers that keep running when the app is closed, no answers shown during a paper, weighted 35/35/30 result. All items are new, not from the practice bank. Synced key `cpa-civil-mock-boards`. Uses the existing `boardResult` weights and `minPaper` rule.

## 7. Games

Generic games only. Quick games (Quick Run, Swipe, Lightning, Boss Battle, live rooms) use concept items, never long computations or figure items. Accounting and nursing games stay hidden. Civil-specific games are later work: ask first.

## 8. Landing page `/civil`

LET structure: hero with device stage, the 3 papers, features, pricing, waitlist (school and exam month), FAQ. The hero phone shows a beam problem with its drawing and worked solution. Only sourced facts; unbuilt AI features get "Soon".

## 9. Order of work

1. **Foundation:** research and topics; track, gate and migration; formulas; figures; scientific calculator; landing page; writer brief and answer checker.
2. **Pilot:** 30 items (10 per paper) through the full pipeline. The owner looks at them in the app before bulk writing.
3. **Practice bank:** writers, then fact-check.
4. **Mock boards 1-3**, one at a time.
5. Testers with early access, fixes, then turn on `civil_enabled`.

Each step is one job of at most 10 agents.

## 10. Not in v1

Boards 4-15, other engineering licenses, civil-only games, handwriting or photo solving, equation-solver calculator.

## 11. Risks

- **Wrong answer keys** are the biggest risk. The code check catches arithmetic, not a wrong setup, so a licensed civil engineer should review at least the pilot and Board 1.
- **Unconfirmed exam format** until someone gets the PRC PDFs.
- **Figure coverage:** items needing an unsupported drawing are rewritten in words, not forced.
