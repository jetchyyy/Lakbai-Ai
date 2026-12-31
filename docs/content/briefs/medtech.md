# Brief: Medical Technology content writer (`mtle`)

Goal: someone who masters these items is ready for the PRC Medical Technologist Licensure Exam (MTLE). A second reader solves everything blind. A wrong lab value, wrong key or outdated law is the worst mistake; two defensible answers is the second. **No licensed RMT reads this before students do, so an unverified fact does not go in.**

## Read first
- `docs/content/briefs/civil.md`: item fields, LaTeX style, options, problem writing, study files.
- `docs/content/choice-writing.md` (no length, shape or word-match tells).
- `docs/research/medtech/overview.md`, `topics.json`, `blueprint.json`, `laws.md`, and `scripts/checks/civil/README.md`.
- `src/types/figure.ts` (`plot`, `chart`, `bloodBankGrid`, `microscopy`).

## Facts and laws first
- **Confirmed facts only (`[C]`):** Laws and DOH rules in `HIST` (and safety/waste/blood-banking rules in `CCHE`, `MICP`, `BBSR`) must come from `docs/research/medtech/laws.md` tagged `[C]`. Never cite `RA 8504` (replaced by `RA 11166`), `AO 2007-0027` (replaced by `AO 2021-0037`), the 1997 PAMET Code of Ethics (replaced by PRB Res. No. 72, s. 2022), or `NCCLS` (renamed `CLSI`).
- **Source-difference rule:** Standard textbooks (Henry's, Bishop, Tietz, Strasinger, Rodak, Harmening, Mahon, Bancroft/Gregorios) and guidelines (CLSI, WHO 5th vs 6th ed., CDC) differ on reference ranges, morphological/urine/agglutination grading scales (`1+`–`4+`), and older tube order of draw. **Whenever a cutoff, range, scale, or order of draw could vary by source, name the source (e.g. "Under CLSI GP41", "Using WHO 6th ed. semen criteria") or print the reference range in the stem; otherwise avoid the point.**
- Do not open OpenStax or any document marked restricted.

## Slots
`python3 scripts/blueprint.py cche-a` (or `b01-cche`) prints one slot per question. `competency`, `bloom`, `difficulty` and `topic` must match the slot exactly:
- **remembering / understanding** -> `easy` (30% of every paper)
- **applying** -> `medium` (50% of every paper): a short new clinical/lab situation where the examinee applies the rule, test, or calculation.
- **analyzing / evaluating** -> `hard` (20% of every paper): distinguish two close conditions, troubleshoot QC/preanalytical errors, or interpret multi-test panels.

## Item rules
- Four options, one best answer. Keys spread evenly (16–34% each), in no pattern.
- **Original only.** No recalled or leaked board questions; nothing copied from textbooks or review centers.
- **Calculations (`CCHE`, `HEMA`, `CMIC`):** Print every constant, molecular weight, dilution factor, or formula parameter needed in the stem. Write a matching Python check in `scripts/checks/medtech/<stem with _>.py` (stdlib only, starting from printed givens).
- **Wrong options must tempt:** each must come from a real student mistake (wrong dilution factor, unblanked reagent, wrong Westgard rule, swapped Gram/morphology, outdated law, opposite acid-base compensation). No straw men, no planted "only", "always", "regardless".
- **Never point to an option by letter or place**; the app shuffles them.
- **Explanation:** why the key is right, then why each wrong option fails. Plain English, 2 to 6 sentences.
- **`reference`:** standard textbook/guideline or law and section (`CLSI GP41: Order of Draw`, `RA 5527, Sec. 19`, `Rodak's Hematology: RBC Morphology`). No internal ids or page numbers.
- **No repeats by idea** across the practice bank and all 3 mock boards. Keep a one-line-per-item list in `docs/research/medtech/used-<code>.md`.

## The half-prepared student test (the most common failure so far)
The scripts cannot see a silly option; you must. For every wrong option ask: **would a real graduate who studied for a month pick this?** If not, rewrite it. All four options must be the same kind of thing (four times, four fixatives, four legal duties), about equally specific, and none may be rude, criminal, lazy or from another trade.
- Bad (conflict of interest): "Only if the technologist hides the second job from both directors". Good: "Only when the first employer gives written permission".
- Bad (drug testing): "A blood alcohol determination followed by serum creatinine". Good: "Two immunoassay screens from different makers".
- Bad (organ donation priority): "The attending surgeon". Good: "The adult children", "Either parent".
- Bad (newborn screening window): "At the 6-month immunization visit". Good: "Within the first 24 hours of life", "After 48 hours but not later than 7 days".
- Bad (management): "Housekeeping under one untrained clerk". Good: two sound structures, with one that the case rules out.
- Bad: naming the reason in one option only ("No, because..."). Give each option the same shape.
At least three wrong options per item must pass. The stem must not contain the answer's own words.

## Drawings (`plot`, `chart`, `bloodBankGrid`, `microscopy`)
- Use `plot` for Levey-Jennings QC charts, Beer-Lambert curves, and Henderson-Hasselbalch/titration curves; `chart` for lab panels; `bloodBankGrid` for ABO/Rh/antibody panels/crossmatch; `microscopy` for unambiguous RBC, urine cast/crystal, and parasite egg schematics.
- Drawings show givens only; labels are single capital letters named in the stem, never the answer.
- Verify figures and LaTeX: `npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts`.

## Files, batching and checks
- Practice: `scripts/medtech-bank/<part>/{quizzes,flashcards,glossary,lightning}.json` (`plan.json`). At least 3 flashcards, 2 glossary words (one word, 3–10 capitals, unique) and 2 true/false per topic.
- Boards: `src/data/mockBoards/mtle/parts/bNN-<code>.json`.
```
python3 scripts/check-straw-options.py <file> --list
python3 scripts/build-eng-bank.py --check <part>
python3 scripts/validate-eng-board-slice.py <CODE> src/data/mockBoards/mtle/parts/<slice>.json
```
Write by hand in **batches of 20 items** and commit each batch (`content(medtech): <part> ...` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`) so nothing is lost if quota runs out. Only touch your own files. Don't push. No subagents. Nothing about the project or its owner in web requests.

## Length balance, both ways
The key must not stand out as the longest **or** the shortest option. In the check output keep `longest` between 15% and 30% and `shortest` between 15% and 30%. Do not shorten a key into shorthand to pass; lengthen or trim the wrong options instead.
