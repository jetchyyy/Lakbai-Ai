# Brief: Pharmacy content writer (Pharmacist Licensure Exam — PhLE)

Goal: someone who masters these items is ready for the PhLE paper. Every calculation is computed and checked by code
and then solved blind by another reader. A wrong key is the worst mistake you can make.

## Read first
- `docs/content/briefs/civil.md`: item fields, explanation format, LaTeX style, options, problem writing, study files.
  **Everything there applies** with these swaps: `civil` folders become `pharmacy` (or `phle` for mock boards), and the
  examples below.
- `docs/content/choice-writing.md` (no length, shape or word-match tells).
- `docs/research/pharmacy/overview.md` (exam structure, passing rule, calculators, visual/calculation scope).
- `docs/research/pharmacy/topics.json` (copy topic strings exactly; `weights.<CODE>` gives the mix) and
  `docs/research/pharmacy/<code>.md` (`pchem.md`, `pcog.md`, `pprac.md`, `pcol.md`, `pceut.md`, `pqaqc.md`).
- `docs/research/pharmacy/laws.md` and `docs/research/pharmacy/for-review.md`.
- `src/types/figure.ts` (`PrescriptionFigure` and `PlotFigure`) and `src/components/figures/samples.ts`.
- `scripts/checks/civil/README.md` (answer check rules and conventions).

## Papers (2 days, 600 items total)
| Day | Code | Module | Weight | Time | `problem` target | Figures |
|---|---|---|---|---|---|---|
| 1 | `PCHEM` | Pharmaceutical Chemistry | 20% | 2 h | 40% | `plot` (titration/pH, kinetics) |
| 1 | `PCOG` | Pharmacognosy & Biochemistry | 15% | 1.5 h | 10% | `plot` where helpful (enzyme kinetics) |
| 1 | `PPRAC` | Practice of Pharmacy | 17.5% | 2 h | 60% | 20%+: `prescription` (`rx`, `yellow-rx`, `label`) |
| 2 | `PCOL` | Pharmacology & Pharmacokinetics | 15% | 1.5 h | 30% | `plot` (plasma conc–time, dose-response) |
| 2 | `PCEUT` | Pharmaceutics | 17.5% | 2 h | 45% | `prescription` (`label`, `rx`), `plot` (dissolution, stability, pH) |
| 2 | `PQAQC` | Quality Assurance / Quality Control | 15% | 2 h | 45% | `plot` (Beer-Lambert, dissolution, chromatography) |

Level: a BS Pharmacy graduate. Pass rule (RA 10918 Sec. 17): 75% GWA, no module below 50%.

## Conventions (state them in the item when they matter)
- **Print every constant the reader needs in the stem**: atomic/molecular weights, $pK_a$, $K_{sp}$, $E$-values, HLB
  values, molar absorptivity $\varepsilon$ or $A(1\%, 1\text{ cm})$, specific gravity, and pharmacokinetic parameters.
  Nobody has a reference table in the app.
- **Apothecary / household / metric conversions**: textbooks and USP vary slightly (`1 gr = 64.8 mg` vs `65 mg`;
  `1 fl oz = 29.57 mL` vs `30 mL`; `1 kg = 2.2 lb` vs `2.205 lb`; `1 tsp = 5 mL`, `1 tbsp = 15 mL`). State the
  conversion factor in the stem whenever rounding could shift an option.
- **Concentrations**: always specify `% w/v`, `% v/v`, or `% w/w`. Water density is `1 g/mL` unless stated.
- **Pharmacokinetics & kinetics**: name the model (one-compartment IV bolus, extravascular, constant-rate IV infusion,
  steady state; zero-order vs first-order), state units ($k_e$ in $\text{h}^{-1}$, $V_d$ in $\text{L}$ or $\text{L/kg}$,
  $Cl$ in $\text{L/h}$ or $\text{mL/min}$), and use $\ln 2 \approx 0.693$ consistently.
- **Temperature**: state °C or K. **Peso amounts**: `₱`, never `$`.

## Answer checks
Every `problem` item has a Python function in `scripts/checks/pharmacy/<stem with _>.py` (e.g. `pprac_a.py` or
`b01_pprac_a.py`); helper names start with `_`.
- Python standard library only (`math`, etc.). No file or network access, no printing.
- Start from the exact givens printed in the stem, not intermediate numbers.
- Keep full precision inside the function; return a plain number in the unit of the options.

## Figures (`prescription` and `plot`)
- **`prescription`** (`type: 'prescription'`):
  - `kind: 'rx' | 'yellow-rx' | 'label'` (standard Philippine Rx, PDEA yellow Rx with S2 line, pharmacy dispensing/compounding label).
  - Fields: `header?`, `date?`, `patient?`, `rxLines` (required non-empty array: drug name, strength, dosage form, quantity, `Sig:`), `prescriber?`, `licenseNo?`, `ptrNo?`, `s2No?`, `footer?`, `caption?`.
  - Use in `PPRAC` and `PCEUT` for RA 6675 erroneous/violative/impossible prescription checks, RA 9165 S2/yellow-Rx checks, Latin `Sig.` interpretation, and dispensing/compounding calculations.
  - Show givens only—never print the computed answer or the error classification on the figure.
- **`plot`** (`type: 'plot'`):
  - Use for PK plasma concentration-time curves (`PCOL`), acid-base titration / Henderson-Hasselbalch curves (`PCHEM`, `PCEUT`), Beer-Lambert calibration curves (`PQAQC`), and USP dissolution profiles (`PCEUT`, `PQAQC`).
- Verify all drawings and LaTeX math:
  `npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts`
  (if your worktree has no `node_modules`, symlink the main checkout's and remove the symlink before committing).

## Laws, jurisprudence and ethics
Use **only** `docs/research/pharmacy/laws.md` (and verified jurisprudence notes in `pceut.md` / `pprac.md`):
- Write in your own words. Put the rule id in `reference`, e.g. `PH-10918-05 (RA 10918 Sec. 14, 16)`, `PH-6675-02 (RA 6675 Sec. 6)`, `PH-9165-03 (RA 9165 Sec. 40)`.
- **Do not test `[?]` items** listed in `docs/research/pharmacy/for-review.md` as settled statutory facts (e.g. IRR Category A/B simultaneous hours, exact refresher units, DDB Reg. No. 10, s. 2025 triplicate rules, AO 2024-0015 vs AO 2020-0017 LTO/CPR validity edge cases, or AO 62 Sec. 4.5.4) until confirmed by a licensed RPh.
- Never state a section number, fine, or imprisonment term from memory if it is not in `laws.md`.

## Practice bank & mock boards
- **Practice bank**: `scripts/pharmacy-bank/<stem>/{quizzes,flashcards,glossary,lightning}.json` and
  `scripts/checks/pharmacy/<stem with _>.py`. Work in batches of ~15: items, checks, run, fix, commit, next batch.
- **Mock boards**: `src/data/mockBoards/phle/parts/bNN-<code>-<a|b>.json` (a: 001–050, b: 051–100), ids
  `<code>-bNN-NNN`, checks `scripts/checks/pharmacy/<same stem>.py` (e.g. `def pprac_b01_001():`).
- Difficulty: balanced across easy/medium/hard in the practice bank (at least 25% hard, at most 20% easy); 30% / 40% / 50%
  hard for mock boards 1 / 2 / 3. Hard means clinical/regulatory reasoning or multi-step synthesis, not tedious arithmetic.
- Keys spread evenly (16%–34% per letter A–D) and in no pattern. Explanations never point to an option by letter or position.

## Mistakes checkers found in earlier licenses (don't repeat them)
- Missing constants or conversion factors in the stem (making two textbook answers possible).
- Wrong options with no real cause. Name the wrong step a student takes (e.g. forgot `% w/v` means g per 100 mL, used
  salt factor instead of base, mixed `mg` and `mcg`, used `t1/2` instead of `ke`, misclassified erroneous vs violative Rx)
  and compute it.
- Two candidate mistakes in one sentence, or your own working left in an explanation. One clear cause per wrong option.
- All four numbers unrelated in size, so the answer can be guessed by magnitude.

## Deliver
Commit only your own files: `content(pharmacy): <stem>` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`.
Don't push. Nothing about the project or its owner in web requests. Final reply under 12 lines: SHA, counts, ids whose
setup, value or rule you are unsure about, and topics that came up short.
