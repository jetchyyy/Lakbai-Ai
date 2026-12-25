# Mechanical Engineer track: design

Date: 2026-12-25. Status: approved 2026-12-25 ("build it"), being built. Exam facts and sources: `docs/research/mechanical/overview.md`.

## Why

Third engineering board after Civil and Electrical. 9,980 takers in 2026, about the same as REE, and the August pass rate was 37%. The board engine, formulas, drawings and calculator exist already. Target: open for the 13-15 August 2027 exam; filing starts 14 May 2027.

## Owner's decisions (2026-12-25)

| Question | Decision |
|---|---|
| License | Mechanical Engineer only. Certified Plant Mechanic may come later |
| Content | 1,000 practice + 3 boards of 300 (900) |
| Reuse | Civil and Electrical practice items may be adapted. All board items new |
| Code and reviewer | No copy of the code and no licensed reviewer yet: public sources only, plus a review list |

Everything below is our proposal. Standing rules carry over: one Pro covers every license, 30-day switch, English, "license exam" wording, agents below Opus at medium effort, at most 10.

## 1. Track

Track `mech` in the "Engineering" group. Label "Mechanical Engineer", never "RME": the law uses RME for Registered Mechanical Engineer, but the app already uses `rme` for Master Electrician.

| Subject | Paper | Items | Time | Weight |
|---|---|---|---|---|
| `IPPE` | Industrial and Power Plant Engineering | 100 | 6 h | 35% |
| `MEMA` | Mathematics, Economics and Basic Engineering Sciences | 100 (to confirm) | 6 h | 35% |
| `MDSP` | Machine Design, Materials and Shop Practice | 100 | 6 h | 30% |

- Pass: 70% weighted, no paper below 50%.
- Admin flag `mechanical_enabled`, early access value `mechanical`, waitlist slug `mech`. One migration for the owner to run, modelled on the Electrical one.

## 2. New drawings

Data, not drawing code, with alt text, a validator and samples:

| Type | Used for |
|---|---|
| `plant` | Steam, gas turbine, refrigeration and pump systems as connected parts with numbered states |
| `cycle` | T-s, P-v, P-h and psychrometric diagrams |
| `machine` | Gears, belts, shafts with loads, brakes, springs, bolted and welded joints, bearings |
| `mechanism` | Linkages, cams, gear trains |

Civil's hydraulic, beam, section and `plot` types, and pictures for shop tools, are reused. Target: a drawing in 25% of `MDSP` and 20% of `IPPE` items. The calculator is the engineering one, unchanged.

## 3. Content

| | IPPE | MEMA | MDSP | Total |
|---|---|---|---|---|
| Practice | 350 | 350 | 300 | 1,000 |
| - of which adapted (up to) | 30 | 200 | 40 | 270 |
| Mock boards (3) | 300 | 300 | 300 | 900 |
| Flashcards | 80 | 70 | 70 | 220 |
| Glossary | 40 | 30 | 35 | 105 |
| True/false | 40 | 30 | 35 | 105 |

- **Topic counts:** the official table wherever we can read it. For the missing parts we make an estimate from the law, the program and several review sources, and label it as our estimate on the Sources page.
- **Difficulty:** boards 1/2/3 carry 30/40/50% hard items, like Civil and Electrical. The official Machine Design mix is easier (63/19/18), and the page says so.
- **Property values:** steam, refrigerant and air values a question needs are printed in the question. Python checks compute steam values from the published IAPWS formulas and air from standard psychrometric equations; refrigerant values need two sources.
- **Design formulas:** textbooks differ on factors and conventions (allowable stresses, service factors, Lewis form factors). The question states the formula or factor to use whenever the choice changes the answer.
- **Units:** SI and English, as on the exam, labelled in each item.
- **Code and law items:** a rule sheet first, with two public sources per rule. What cannot be confirmed is left out. RA 8495 is read from the official copy.

## 4. App and landing page

Boards use the engineering board engine; Board 1 free, 2 and 3 Pro. Admin labels, filters, flag, early access, waitlist and feedback tabs as in Electrical. `/mechanical` follows the Civil and Electrical page structure with a mechanical hero (a solved cycle), sample dashboard, papers, pricing, waitlist and FAQ. Sources page updated.

## 5. Order of work

1. **Foundation:** missing exam tables, topics, rule sheet, track and migration, four drawing types, landing page, briefs.
2. **Practice bank:** adapt, write the rest, blind check by a second agent.
3. **Mock boards 1-3:** topic slots and question ideas for all three boards fixed before writing, so parallel agents don't repeat each other (this happened in Electrical). Blind check, then each board taken start to finish in the app.
4. Review list, testers, licensed mechanical engineer, then turn on the flag.

The landing page and waitlist can go live after step 1.

## 6. Not in v1

Certified Plant Mechanic, Professional Mechanical Engineer, boards 4 and up, mechanical-only games, photo solving.

## 7. Risks

- **Incomplete official table:** the topic split for all of Mathematics and for 76 of the 100 Power Plant items is unknown until the full PDF is found. If it arrives late, practice is topped up and board slots are adjusted before boards are written.
- **The table is from 2013.** A newer one may exist.
- **Design conventions:** more than one defensible answer is the likeliest kind of wrong key here. The checker solves without the key and flags it.
- **No licensed review yet:** do not open to students before it.
