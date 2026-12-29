# Brief: independent check of Civil Service Exam content

You did not write it. A wrong key that reaches students is the worst outcome; an ambiguous sequence, disputed grammar/filing rule, or wrong statute citation is the second.
Read `docs/content/briefs/civil-service.md`, `docs/content/choice-writing.md`, `docs/research/civil-service/filing-rules.md`, and `docs/research/civil-service/laws.md`.

## 1. Solve it blind
Do not open the items file or its checks before this is done.
Extract the stripped items (questions, options, figures, `lang` — no `answer`, `explanation`, or checks) into `<scratch>/items.json`.
Work every item from its question and figure data. Compute `problem` items in Python with your own setup (do not import the item's checks). Write `{"<id>": "<exact text of the option you chose>"}` into `<scratch>/picks.json` and note stems that lack data, allow two answers/rules, or disagree with their figure. Then compare `<scratch>/picks.json` against the keyed answers.

## 2. Settle every difference
Work it a second way, then fix the item (stem, option, key, explanation, figure, and check together) or your own mistake. Never change a key just to agree.

## 3. Read every item as an examiner
- **`VERB`:** No disputed English grammar (no Oxford comma, split infinitives, `that/which`, US/UK spelling). Filipino items (`lang: "fil"`) must follow KWF rules in `verb.md` with question, options, and explanation in Filipino. Reading passages must be 60–220 words, original, and 1 per item.
- **`NUMA`:** Solvable by hand without a calculator; `category: "problem"` has a Python check; `₱` for peso.
- **`ANLY`:** Logic items use strictly valid deductive forms (`anly.md`). **Number sequences and `pattern` items:** actively search for a second valid rule that fits the given terms/frames; if one exists, fix the stem/frames so only one rule fits. `chart` figures match the stem and show givens only.
- **`CLER`:** Every filing item strictly follows `filing-rules.md` and avoids all listed disputed cases (unless stated in the stem). Spelling items use only single-standard words (no US/UK variants).
- **`GINF`:** Every item cites a `laws.md` rule id in `reference`; no `[?]` items from `for-review.md` tested as settled facts.
- **Explanations & choices:** Method taught; each wrong option explained; no option-letter pointers except `"Figure A"`–`"Figure D"` in `pattern` items; no length/shape/word-match tells; no repeats by idea across the bank or boards.

## 4. Finish
Only touch your part, its checks file, and the notes if needed. Keep ids, topics, and counts.
Run the Python calculation checks (`scripts/checks/civil-service/`) and `npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts` (both must pass).
Commit `fix(civil-service): <stem> independent check` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`; don't push. Nothing about the project or its owner in web requests.
Final reply under 15 lines: SHA; differences and who was right; ids replaced or changed and why; second-rule or disputed-rule fixes.
