# Brief: one slice of a Civil mock board

`NN` is the board (01-03), `<code>` the paper, `<s>` the half. Items go in
`src/data/mockBoards/civil/parts/bNN-<code>[-<s>].json`, answer checks in `scripts/checks/civil/bNN-<code>[-<s>].py`
(functions `<code>_bNN_001`...). Follow `docs/content/briefs/civil.md` for items, explanations, LaTeX, options, figures
and checks, `docs/content/choice-writing.md`, and the notes in `docs/research/civil/<code>.md`. No study files.

## Slices
| Slice | Ids | Topics (items) |
|---|---|---|
| cstr-a | 001-038 | Statics and dynamics of rigid bodies 9; Stress, strain and mechanics of materials 9; Loads, beams, frames and trusses 9; Deflection and indeterminate structures 6; Influence lines, moving loads and pattern loading 3; Construction materials testing and mix design 2 |
| cstr-b | 039-075 | Reinforced concrete: flexure 6; shear, torsion and development 3; columns and footings 9; Prestressed concrete 6; Steel and timber beams and columns 6; Tension members and connections 6; Construction materials testing and mix design 1 |
| cmst-a | 001-038 | Calculus and analytic geometry 5; Differential equations 5; Probability and statistics 5; Numerical methods 5; Physics for engineers 5; Engineering economy 5; Surveying and layout 5; Highway engineering 3 |
| cmst-b | 039-075 | Highway engineering 2; Transportation engineering 5; Construction materials 5; Quantity surveying 5; Construction management and principles 5; Construction trades and specialties 5; Construction equipment and methods 5; Construction safety and health 5 |
| chge | 001-050 | Fluid properties 1; Hydrostatic pressure, gates and dams 8; Flow in pipes and open channels 6; Buoyancy, flotation and relative equilibrium 4; Hydrodynamics 3; Water supply 4; Soil properties and phase relations 4; Soil classification 2; Permeability and seepage 3; Stresses in soil and lateral earth pressure 6; Soil strength and slope stability 2; Compaction, consolidation and settlement 6; Bearing capacity and foundations 1 |

Use the exact topic strings of `docs/research/civil/topics.json`. Hard items: 30% / 40% / 50% for boards 1 / 2 / 3.
Problems: about 85% (`cmst-a` 90%, `cmst-b` 50%). Figures: at least 25% of cstr and chge, where they help in cmst.

## What makes a good board item
- A new situation an engineer meets, solvable in 4 to 5 minutes. Hard means more thinking (choose the governing case,
  work backwards, combine two ideas), not more arithmetic.
- Read the bank (`src/data/quizzes/{cstr,cmst,chge}.json`, all three) and every earlier board
  (`src/data/mockBoards/civil/parts/`) on your topics first. Same setup with new numbers is a repeat; so is an item that
  is one step of another item, or two items on one paper that test the same idea.
- Mix the topics through the ids. Keys in random order.

## Mistakes the checkers found before (don't repeat them)
- A constant or formula in the stem that fits another case (steam hammer constant for a drop hammer; the formula of a
  different gate shape). Draw the setup from your own words, then choose the formula.
- Code rules from memory. Confirm NSCP 2015 / ACI 318-14 / AISC 360-10 / Philippine laws on the web, or leave them out.
- Bars or bolts that don't fit; a yield or phi assumption the strains don't support.
- Wrong options that don't come from the mistake they name, or that nobody would pick.
- Figures that show a computed value or let the answer be read off, label something twice, or use the wrong type: water
  on both sides uses `wall` with `left` and `right`, an open tank uses the `hydraulic` rect channel, a square pile needs
  `pile.label`, an unknown footing width needs `footing.widthLabel` ("B = ?"),
  a wall figure is always drawn as concrete, and a rect or tee
  section of steel, iron or timber needs `"material": "plain"`.
- A figure that leaves out what the question is about (a retaining wall drawn as a plain soil profile).
- Block shear, edge distance and bar cover: check that the drawn layout is allowed and which case really governs.
- By board 3 most first ideas are taken. Across boards 1 and 2 about one item in twelve was replaced as a repeat, so list
  the ideas already used on each topic before writing.
- A formula without `"math": true`.

## Finish
`python3 scripts/validate-civil-board-slice.py <CODE> <slice>` prints OK and
`npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts` passes. Commit, don't push:
`content(civil): board N <slice>`, ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`.
Final reply under 10 lines: SHA, counts, ids you are unsure about.
