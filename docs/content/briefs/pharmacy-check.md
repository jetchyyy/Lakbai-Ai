# Brief: independent check of pharmacy content

You did not write it. A wrong key that reaches students is the worst outcome; an unfair or silly question the second.
Read `docs/content/briefs/pharmacy.md` (conventions, figures, law rules) and `docs/content/choice-writing.md`.

## 1. Solve it blind
Do not open the items file or its checks before this is done.
Extract the stripped items (questions, options, figures — no `answer`, `explanation`, or checks) into `<scratch>/items.json`.
Work every item from its question and figure data. Compute calculation items in Python with your own setup (do not import
the item's checks). Write `{"<id>": "<exact text of the option you chose>"}` into `<scratch>/picks.json` and note stems
that lack data, allow two answers, match no option, or disagree with their figure. Then compare `<scratch>/picks.json`
against the keyed answers.

## 2. Settle every difference
Work it a second way, then fix the item (stem, option, key, explanation, figure, and check together) or your own mistake.
Never change a key just to agree.

## 3. Read every item as an examiner
- **The setup itself**: are all needed constants ($MW$, $pK_a$, $E$-value, HLB, $\varepsilon$, specific gravity, conversion
  factors like `1 gr = 65 mg` vs `64.8 mg`, compartment model) printed in the stem? Would a careful reader with another
  standard pharmacy textbook (Remington, Ansel, Martin, Goodman & Gilman, Katzung) get another option? Then the item is
  unfair: print what is needed.
- **Explanation**: right, uses the numbers shown, and each wrong option really comes from the mistake it names.
- **Figure (`prescription` and `plot`)**: matches the text and the check (`rx` vs `yellow-rx` vs `label`, `rxLines`,
  prescriber/PTR/S2 lines, curve points/axes), shows no computed answer or classification label.
- **Concept items**: exactly one best answer and three options a half-prepared examinee would believe.
- **Laws & ethics**: every rule must be in `docs/research/pharmacy/laws.md` (or verified module notes); no `[?]` items
  from `docs/research/pharmacy/for-review.md` presented as settled statutory facts.
- **Repeats**, by idea and not by wording: against the pharmacy practice bank, earlier PhLE boards, and the rest of this
  part. Replace repeats with new items of the same topic, category, and difficulty.

## 4. Finish
Only touch your part, its checks file, and the notes if needed. Keep ids, topics, and counts.
Run the Python calculation checks (`scripts/checks/pharmacy/`) and `npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts` (both must pass).
Commit `fix(pharmacy): <stem> independent check` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`; don't
push. Nothing about the project or its owner in web requests.
Final reply under 15 lines: SHA; differences and who was right; ids replaced or changed and why; rules dropped; ids a
licensed pharmacist (RPh) should still see.
