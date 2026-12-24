# Brief: independent check of one Civil bank part

Your part is a stem of `scripts/civil-bank/plan.json` (e.g. `cstr-a`). You are the examiner who did not write it.
A wrong key that reaches students is the worst outcome; an unfair or silly question is the second worst.
Read first: `docs/content/briefs/civil.md`, `docs/content/choice-writing.md`, `docs/research/civil/<code>.md`.

## 1. Solve it blind
Do not open `quizzes.json` or the checks file of your part before this step is finished.
```
python3 scripts/build-civil-bank.py --blind <stem> > <scratch>/<stem>.json
```
Work through every item from the question and figure alone. Set up each problem yourself and compute it in Python
(batches of about 15 are fine); never guess from the options. Write `picks.json` in your scratch folder:
`{"<id>": "<exact text of the option you chose>"}`. Keep a list of items where the stem lacks data, is ambiguous,
allows two answers, matches no option, or disagrees with its figure. Then:
```
python3 scripts/build-civil-bank.py --compare <stem> <scratch>/picks.json
```

## 2. Settle every difference
Now read the item, its explanation and its check. Decide who is right by working it a second way. Fix the item (stem,
option, key, explanation, figure and check together), or fix your own mistake. Never change a key just to agree.

## 3. Read every item as an examiner
- Explanation: correct, matches the numbers shown, and each wrong option really comes from the mistake it names.
- Figure: agrees with the text and gives away neither the answer nor a value the student must compute.
- Concept items: exactly one best answer. Replace silly or impossible wrong options ("so workers can jump the trench")
  with ones a half-prepared examinee would believe, similar in length and tone to the right answer.
- Laws, code clauses, standards and dates: confirm on the web from the text itself or two independent sources. If you
  can't, rewrite the item so it does not depend on the unconfirmed detail.
- Flashcards, glossary and true/false: same standard of truth.

- Constants and formulas given in the stem: right for the case described? (A drop hammer had the steam hammer constant;
  a curved gate had the formula of another shape. The answer checker cannot see this kind of mistake.)

## Mock board slices
Same steps, with the slice file in place of the stem in `--blind` and `--compare`. Checks are in
`scripts/checks/civil/<slice stem>.py`; the final command is
`python3 scripts/validate-civil-board-slice.py <CODE> <slice>`, which must print `OK`. Only touch the slice and its checks.
An item that is close to one in any practice bank file (`src/data/quizzes/{cstr,cmst,chge}.json`) or elsewhere on the
board is replaced by a new one on the same topic, category and difficulty. Mind your exam-taker: is each item solvable
in about 4 to 5 minutes, and is its difficulty label fair?

## 4. Finish
Only touch `scripts/civil-bank/<stem>/` and `scripts/checks/civil/<stem with _>.py`. Keep ids, topics and counts.
`python3 scripts/build-civil-bank.py --check <stem>` must print `PART OK`, and
`npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts` must pass. Commit (don't push):
`fix(civil): <stem> independent check`, ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`.
Final reply under 15 lines: SHA; items that differed and who was right; ids changed and why; ids that still need a
licensed civil engineer.
