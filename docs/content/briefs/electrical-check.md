# Brief: independent check of electrical content

You did not write it. A wrong key that reaches students is the worst outcome; an unfair or silly question the second.
Read `electrical.md` (conventions, code rule) and `docs/content/choice-writing.md`.

## 1. Solve it blind
Do not open the items file or its checks before this is done.
```
python3 scripts/build-eng-bank.py --blind <stem or file.json> > <scratch>/items.json
```
Work every item from its question and figure data. Compute in Python with your own setup (do not import the item's
checks). Write `{"<id>": "<exact text of the option you chose>"}` and note stems that lack data, allow two answers, match
no option or disagree with their figure. Then `--compare <stem or file.json> <scratch>/picks.json`.

## 2. Settle every difference
Work it a second way, then fix the item (stem, option, key, explanation, figure and check together) or your own mistake.
Never change a key just to agree.

## 3. Read every item as an examiner
- The setup itself: does the formula fit the case, are limits and ratings real (no 10 A motor on 1 mm² wire, no pf over 1,
  no motor above synchronous speed), are connection, base, RMS and lag/lead stated when they matter?
- Explanation: right, uses the numbers shown, and each wrong option really comes from the mistake it names.
- Figure: electrically identical to the text and the check, shows no computed value.
- Concept items: exactly one best answer and three options a half-prepared examinee would believe.
- Code and laws: every rule must be in `docs/research/electrical/pec-rules.md` or `laws.md`. Open its sources again;
  if they don't support it, replace the item and fix or delete the rule in the sheet.
- Repeats, by idea and not by wording: against the electrical bank, earlier boards and the rest of this part.
  Replace them with new items of the same topic, category and difficulty.
- RME items: an experienced electrician without a degree can follow the wording.

## 4. Finish
Only touch your part, its checks file and the two rule sheets. Keep ids, topics and counts. The part or slice validator and
the two vitest files must pass. Commit `fix(electrical): <stem> independent check` ending with
`Co-Authored-By: Claude Code <noreply@anthropic.com>`; don't push. Nothing about the project or its owner in web requests.
Final reply under 15 lines: SHA; differences and who was right; ids replaced or changed and why; rules dropped; ids a
licensed electrical engineer or master electrician should still see.
