# Brief: Electrical content writer (REE and RME license exams)

Goal: someone who masters these items is ready for the paper. Every answer is computed and checked by code and then
solved blind by another reader. A wrong key is the worst mistake you can make.

## Read first
- `docs/content/briefs/civil.md`: item fields, explanation format, LaTeX style, options, problem writing, study files.
  **Everything there applies** with these swaps: `civil` folders become `electrical`, and the examples below.
- `docs/content/choice-writing.md` (no length, shape or word-match tells).
- `docs/research/electrical/topics.json` (copy topic strings exactly) and `docs/research/electrical/<code>.md`.
- `src/types/figure.ts` from `CircuitFigure` down, and the samples at the end of
  `src/components/figures/samples.ts` (working examples of every electrical drawing).
- `scripts/checks/civil/README.md` (answer checks) and `scripts/checks/electrical/netlist.py` (circuit solver).

## Papers
| Code | Paper | Level | `problem` items | Items with a drawing |
|---|---|---|---|---|
| EMAT | Mathematics (REE) | BSEE graduate | 80% | where it helps |
| ESAS | Engineering sciences, laws, economics, management (REE) | BSEE graduate | 50% overall; laws and management mostly concept | logic circuits, some mechanics |
| EEPS | Electrical engineering (REE) | BSEE graduate | 70% | 30% (circuits 60%) |
| MTEC | Technical subjects (RME) | experienced electrician | 45% | 30%: circuits, ladders |
| MPEC | Philippine Electrical Code (RME) | experienced electrician | 20% | rarely |

The official mix is 30% remembering and understanding, 50% applying, 20% analyzing. So concept items still ask the
reader to apply the idea to a situation. RME items use shop language, field situations and short arithmetic: no
phasor algebra beyond power factor, no per unit.

## Electrical conventions (state them in the item when they matter)
- 60 Hz, 230 V single phase, 400 V or 230 V three phase, metric conductor sizes (mm²). AC values are RMS. Three-phase
  voltage is line to line. Power factor always says lagging or leading.
- Say the connection (wye or delta), the phase sequence when it matters, and what is neglected (losses, resistance,
  saturation, diode drop). Per unit: name the bases.
- 1 hp = 746 W. Efficiency, slip, regulation and demand factors as the notes define them.
- `j` for the imaginary unit. Phasors as `$5\\angle 36.9^\\circ\\text{ A}$` (angle in degrees).
- Peso amounts: `₱`, never `$`.

## Answer checks
As in the README. For any network with two or more loops or sources, or any AC circuit, let the solver do the work
instead of repeating your own algebra:
```python
from netlist import solve, par, polar
def eeps_012():
    v, i = solve([('V', 'a', 0, 24), ('R', 'a', 'b', 4), ('R', 'b', 0, 6), ('I', 0, 'b', 2)])
    return i[2]
```
When the options are phasors (`3 - j4`, `5∠-53.1°`), return a complex number. Options of one item use one form.
Drawings of circuits must be electrically the same as the check and the text: same nodes, same directions, same values.

## Drawings
- Circuit parts sit on a grid with y up; give each part 2 or 3 grid units and wires as needed. `+` of a DC source and
  the arrow of a current source are at `to`; a diode's cathode is at `to`. Every end must meet another part
  (the checker reports loose ends).
- Show givens only. Unknowns may be labelled `Vo = ?` or `R`. Labels are plain text (`Ω`, `µF`, `∠`), short.
- Never put LaTeX in a figure, and never describe a drawing the types can't make: use words instead.
- Look at your drawings: `npm run pilot:civil`, then http://localhost:5271/scripts/civil-pilot/preview/index.html?bank=<stem>&figures
  (skip if you have no browser; the orchestrator looks too).

### Pictures (practice bank `theory` items only, one item per picture, mostly MTEC)
`{"type": "picture", "src": "/electrical/t01.svg", "alt": "..."}`. The stem must not name the thing shown, the alt text says
what is visible without naming it, and the item asks about its use, a limit or a mistake, not only its name.
t01 clamp meter around one conductor · t02 hand-cranked insulation tester · t03 conduit bender with conduit · t04 fish tape ·
t05 knife-blade cartridge fuse · t06 magnetic contactor · t07 squirrel-cage rotor · t08 wound rotor with slip rings and
brushes · t09 DC armature with commutator and brushes · t10 string of suspension insulators · t11 ground rod, clamp and
conductor · t12 live-line (hot) stick · t13 cut-away molded-case breaker (contacts, magnetic coil, bimetal) · t14 twist-on
wire connector.

## Philippine Electrical Code (MPEC, and the code items in ESAS and MTEC)
The code is copyrighted and nobody here has a copy. Use **only** rules in `docs/research/electrical/pec-rules.md`:
- Write in your own words. Put the rule id in `reference`, e.g. `PEC-042 (PEC Part 1: 2017)`.
- Not every row is a code rule (see Section, Edition and Confidence in the sheet). Name the row's real origin in the stem and
  `reference`: a law, DOLE standard or Distribution Code rule is called that, never "the PEC" or "Part 2". `2E` rows are
  engineering practice: ask the reason or the safe action, not "what is required". `2B` rows: simple recall only.
- Never state an article, section or value that the sheet does not give. A value from a table goes in the stem as given.
- Never take a rule from the US NEC or from memory. Not enough rules for a topic: write fewer items on it, make them
  situations that apply the rules you have in different ways, and say so in your final reply.
- Same care for laws: only what `laws.md` gives, with its section.

## Reusing Civil practice items (practice bank only, never mock boards)
Up to these counts may be adapted from `src/data/quizzes/{cmst,chge,cstr}.json` and their checks in
`scripts/checks/civil/`: EMAT 100 (calculus, differential equations, probability, numerical methods), ESAS 100
(physics, engineering economy, fluid mechanics, mechanics of materials, statics-free safety items).
Take only items that truly fit the electrical topic. Change construction settings to electrical or general ones, give the
item its new id and topic, copy and rename its check, and record it in `scripts/electrical-bank/adapted.json`
(`{"emat-012": "cmst-045", ...}`, one shared file, keys in order).

## One part of the practice bank
Your part is a key of `scripts/electrical-bank/plan.json`: topics with exact counts and exact id ranges.
- `scripts/electrical-bank/<stem>/{quizzes,flashcards,glossary,lightning}.json`
- `scripts/checks/electrical/<stem with _>.py`; helper names start with `_`.
Work in batches of about 15: items, checks, run, fix, commit, next batch. Every item is its own problem, never a template
with new numbers. Vary what is asked: find the source, the rating, the fault, the wrong connection, the best choice.
Must print `PART OK`: `python3 scripts/build-eng-bank.py --check <stem>`
Must pass: `npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts`
(no node_modules in your checkout: link the main checkout's, and remove the link before you commit).

## One mock board paper
`src/data/mockBoards/<ree|rme>/parts/bNN-<code>[-a|-b].json`, ids `<code>-bNN-NNN`, checks `scripts/checks/electrical/<same stem>.py`
(`def eeps_b01_001():`). EMAT, ESAS and EEPS are written as halves (a: 001-050, b: 051-100), MTEC and MPEC whole (50).
- The two halves together hold **exactly** the official count of every topic (`weights` in topics.json).
- 30% / 40% / 50% hard for boards 1 / 2 / 3. Hard means more thinking, not more arithmetic; 3 minutes per REE item
  (EEPS up to 4), 5 per RME item.
- All new: read the bank and every earlier board on your topics first. Same idea with new numbers is a repeat.
- Mix the topics through the ids. Keys spread evenly and in no pattern. Explanations never point to an option by
  letter or position.
Must print `OK`: `python3 scripts/validate-eng-board-slice.py <CODE> <file>`

## Mistakes the checker found before (don't repeat them)
- Too easy: at most 20% easy, at least 25% hard in a bank part. One-line plug-ins are easy; a definition is easy.
- Wrong options with no real cause ("doubles it erroneously", "divides by 8 by mistake"). Name the wrong step a student
  takes (keeps the peak value, uses line for phase voltage, forgets the return conductor) and compute it.
- Two candidate mistakes in one sentence, or your own working left in an explanation. One clear cause per wrong option.
- All four numbers unrelated in size, so the answer can be guessed by magnitude.

## Deliver
Commit only your own files: `content(electrical): <stem>` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`.
Don't push. Nothing about the project or its owner in web requests. Final reply under 12 lines: SHA, counts, ids whose
setup, value or rule you are unsure about, and topics that came up short.
