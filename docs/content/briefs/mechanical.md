# Brief: Mechanical content writer (Mechanical Engineer license exam)

Goal: someone who masters these items is ready for the paper. Every answer is computed and checked by code and then
solved blind by another reader. A wrong key is the worst mistake you can make.

## Read first
- `docs/content/briefs/civil.md`: item fields, explanation format, LaTeX style, options, problem writing, study files.
  **Everything there applies** with these swaps: `civil` folders become `mechanical`, and the examples below.
- `docs/content/choice-writing.md` (no length, shape or word-match tells).
- `docs/research/mechanical/topics.json` (copy topic strings exactly) and `docs/research/mechanical/<code>.md`.
- `src/types/figure.ts` from `CycleFigure` down, and the mechanical samples at the end of
  `src/components/figures/samples.ts` (a working example of every mechanical drawing).
- `scripts/checks/civil/README.md` (answer checks) and the docstring of `scripts/checks/mechanical/props.py`
  (steam, water and moist air).

## Papers
| Code | Paper | `problem` items | Items with a drawing |
|---|---|---|---|
| IPPE | Industrial and Power Plant Engineering | 70% | 20% or more: `cycle`, `plant`, `hydraulic`, `plot` |
| MEMA | Mathematics, Economics and Basic Engineering Sciences | 80% | where it helps, 8%: mechanics, fluids, circuits |
| MDSP | Machine Design, Materials and Shop Practice | 65% (materials and shop practice mostly concept) | 25% or more: `machine`, `mechanism`, `section`, `beam`, `connection` |

The official Mathematics table has **no calculus, differential equations, statistics or numerical methods**: write none.

Level: a BSME graduate. The real papers give 6 hours for 100 items, so up to 3.5 minutes each.

## Conventions (state them in the item when they matter)
- SI first. About one item in five in IPPE and MDSP uses English units, because the exam does (psi, Btu, hp, in, tons).
  Never mix systems inside one item unless the conversion is the point.
- Say gauge or absolute for every pressure. Atmospheric pressure is 101.325 kPa unless the item gives another.
- g = 9.81 m/s². Water 1000 kg/m³ (9.81 kN/m³) unless given. 1 hp = 746 W (550 ft·lb/s). 1 ton of refrigeration = 3.516 kW
  (12,000 Btu/h). 1 boiler hp = 35,322 kJ/h. Air: cp = 1.005, cv = 0.718, R = 0.287 kJ/kg·K, k = 1.4, cold-air standard,
  and say so.
- Heating value: name HHV or LHV. Efficiency: name which one (thermal, brake, mechanical, volumetric, overall).
- Print every property the reader needs (h, s, v, quality) in the stem, with its state. Nobody has a table in the app.
  Take steam and air values from `props.py`, rounded as printed; refrigerant values only from the list in `ippe.md`.
- Textbooks disagree on design formulas and factors (Lewis Y or y, Barth or Buckingham, Wahl factor, belt tension with or
  without centrifugal force, fillet weld throat, thick-cylinder formula, allowable shaft stress with keyway). When the
  choice changes the answer, print the formula or the factor in the stem. "Which formula is used for" is a poor item.
- Stress in MPa with mm and N. Name the theory of failure and the factor of safety's base (yield or ultimate).
- Peso amounts: `₱`, never `$`.

## Answer checks
As in the README. Start from the numbers printed in the stem, not from `props.py`, when the stem prints properties; then add
an `assert` that the printed value matches `props.py` within 0.5%:
```python
from props import steam
def ippe_012():
    h1, h2, h3 = 3214.5, 2144.0, 191.8      # printed in the stem
    s1 = steam(P=4000, T=400)
    assert abs(h1 / s1.h - 1) < 0.005 and abs(h2 / steam(P=10, s=s1.s).h - 1) < 0.005
    return 100 * (h1 - h2) / (h1 - h3)
```
For a mechanism use vectors or a numeric derivative of the position, not the same shortcut formula as the explanation.

## Drawings
- `cycle` is a sketch on a 0 to 10 grid. Put saturated states on the dome with `on`. The order of the states must be
  physically right: compression raises pressure, entropy never falls in an adiabatic step, superheated states lie right of the
  dome, subcooled left. Use `xOf` for a truly vertical step (isentropic on T-s, throttling on P-h). On T-s, condensing
  superheated vapor needs a state at saturated vapor: one curve to the dome, then a flat line. State numbers must match the text.
- `plant`: whole or half grid numbers, at most 4 columns on one row if the parts have long names. A pipe never runs through
  a part. Loops go around. `shaft: true` for a mechanical link.
- `machine` and `mechanism`: labels carry the givens with units. Sizes only set the proportions.
- Show givens only; an unknown may be labelled `d = ?`. Plain text labels, no LaTeX, short.
- Never describe a drawing the types can't make: use words instead.
- Look at your drawings: `npm run pilot:civil`, then http://localhost:5271/scripts/civil-pilot/preview/index.html?bank=<stem>&figures
  (skip if you have no browser; the orchestrator looks too).

### Pictures
Practice bank `theory` items only, one item per picture, only in the part named here. `{"type": "picture", "src": "/mechanical/m01.svg", "alt": "..."}`.
The stem must not name the thing shown, the alt text says what is visible without naming it, and the item asks about its use,
a reading, a limit or a mistake, not only its name.
- mdsp-b: m01 ball bearing cut open · m02 tapered roller bearing cut open · m03 chain on a sprocket
- mdsp-c: m04 Woodruff key in its shaft seat · m05 flexible jaw coupling, apart · m06 worm and worm wheel · m07 bevel gear pair
- mdsp-d: m08 globe valve cut open · m09 gate valve cut open · m10 swing check valve cut open · m11 outside micrometer ·
  m12 vernier caliper · m13 lathe with its main parts · m14 twist drill tip · m15 dial indicator on a stand · m16 V-belt section in its groove

## Laws, codes and safety
Use **only** `docs/research/mechanical/laws.md` and `docs/research/mechanical/code-rules.md`:
- Write in your own words. Put the rule id in `reference`, e.g. `PME-042 (OSHS Rule 1163.05)`; the build replaces it with the
  real origin.
- Name the row's real origin in the stem: "the DOLE Occupational Safety and Health Standards", "the National Building Code
  rules", "the Fire Code rules". Only rows with edition `2008` may be called the Philippine Mechanical Engineering Code.
- Do not test rows that `for-review.md` marks as disputed (pipe colours, boiler clearance, rope diameter, 46/46.5 m²).
- Never state a section or value that the sheet does not give, and never take one from ASME, ASHRAE or memory as if it were a
  Philippine rule. General engineering practice is fine when the item says "good practice" and the notes cover it.

## Reusing Civil and Electrical practice items (practice bank only, never mock boards)
At most these counts, from `src/data/quizzes/{cstr,cmst,chge,emat,esas}.json` and their checks: MEMA 100, IPPE 30, MDSP 40; your
part's share is in your task. Take only items that truly fit the topic. Change construction and electrical settings to
mechanical or general ones, give the item its new id and topic, copy and rename its check, and record it in
`scripts/mechanical-bank/adapted/<stem>.json` (`{"mema-012": "cmst-045", ...}`).

## One part of the practice bank
Your part is a key of `scripts/mechanical-bank/plan.json`: topics with exact counts and exact id ranges.
- `scripts/mechanical-bank/<stem>/{quizzes,flashcards,glossary,lightning}.json`
- `scripts/checks/mechanical/<stem with _>.py`; helper names start with `_`.
Work in batches of about 15: items, checks, run, fix, commit, next batch. Every item is its own problem, never a template
with new numbers. Vary what is asked: find the size, the load, the speed, the efficiency, the cost, the failing part, the
better choice, the wrong step.
Must print `PART OK`: `python3 scripts/build-eng-bank.py --check <stem>`
Must pass: `npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts`
(no node_modules in your checkout: link the main checkout's, and remove the link before you commit).

## One mock board paper
`src/data/mockBoards/mech/parts/bNN-<code>-<a|b>.json` (a: 001-050, b: 051-100), ids `<code>-bNN-NNN`, checks
`scripts/checks/mechanical/<same stem>.py` (`def ippe_b01_001():`).
- Your slots (id, topic, idea, difficulty) are fixed in `docs/content/mechanical-boards/<code>.md`. Write that idea and no other:
  other writers have the neighbouring ideas, and two people inventing at the same time collide. If an idea can't work, change
  it as little as possible and say so in your final reply.
- 30% / 40% / 50% hard for boards 1 / 2 / 3. Hard means more thinking, not more arithmetic.
- Keys spread evenly and in no pattern. Explanations never point to an option by letter or position.
Must print `OK`: `python3 scripts/validate-eng-board-slice.py <CODE> <file>`

## Mistakes checkers found in earlier licenses (don't repeat them)
- Too easy: at most 20% easy, at least 25% hard in a bank part. One-line plug-ins are easy; a definition is easy.
- Wrong options with no real cause. Name the wrong step a student takes (gauge for absolute, diameter for radius, forgets the
  second shear plane, Celsius for kelvin) and compute it.
- Two candidate mistakes in one sentence, or your own working left in an explanation. One clear cause per wrong option.
- All four numbers unrelated in size, so the answer can be guessed by magnitude.
- A setup no engineer would build: check rated speeds, stresses against real materials, pressures and temperatures against
  real plants, efficiencies under Carnot.

## Deliver
Commit only your own files: `content(mechanical): <stem>` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`.
Don't push. Nothing about the project or its owner in web requests. Final reply under 12 lines: SHA, counts, ids whose
setup, value or rule you are unsure about, and topics that came up short.
