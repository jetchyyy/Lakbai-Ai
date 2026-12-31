# Brief: independent fact-check of Criminology content

You did not write it. A wrong or outdated legal answer that reaches students is the worst outcome; an item with two defensible answers is the second. No license holder reads after you.
Read `docs/content/briefs/criminology.md`, `docs/content/choice-writing.md`, `docs/research/criminology/overview.md` and the subject guide.

## 1. Check the law notes
For every `laws.md` line used by the items you were given: open the source yourself and confirm the rule **and** that no later amendment, repeal or ruling changed it. Fix the line or downgrade it to `[?]`. Reviewer sites are leads, never proof. If you cannot open the source, say so; do not pass it. For each line you checked, put its id, the URL and a short quote (under 20 words) of the deciding words in your notes file.

## 2. Solve it blind
Do not open the items file before this is done.
`python3 scripts/build-eng-bank.py --blind <part or slice .json> > <scratch>/items.json` prints the questions without answers.
Answer each one yourself in batches of about 25. Write `{"<id>": "<exact option text>"}` to `<scratch>/picks.json`, and note every item where a second option is defensible or a fact is missing. Never write a script that guesses answers.
**Commit `picks.json` as `docs/research/criminology/picks-<file>.json` before you open the items, the law notes or the guide.** The commit order is the proof that you solved blind; without it the check does not count. Then `python3 scripts/build-eng-bank.py --compare <part or path> <scratch>/picks.json`.

## 3. Settle every difference
Go to the primary text. Fix the item (stem, option, key, explanation together) or accept your own mistake. Never change a key just to agree.

## 4. Read every item as an examiner
Searches and scripts do not count as reading. Write one line per item to `<scratch>/notes-<file>.md`: id | strongest wrong option | why it fails, from the stem | verdict (`ok`, `fixed`, `doubt`).
- Figure items: work the answer out from the figure data in the item (`figure`), not from the text; for loops redo hand and side; the stem, caption and labels do not give the answer away.
- Cases are cited by their exact title and G.R. number.
- One best answer, even for a lawyer who argues the other side. The case states every element and rules out the runner-up.
- The cited law and section really say it, and the explanation is right about each wrong option.
- The Bloom level is honest. Difficulty is real: no straw men, no length, shape or word tells.
- Nothing graphic, sexual about children, biased, or useful for committing or hiding a crime.
- No repeats by idea within the subject, bank and boards together.

## 5. Finish
Fix in place; keep ids and slots. Rewrite an item that cannot be saved. All checks in the writer's brief must pass. Items that still rest on a `[?]` fact are replaced, not flagged. List remaining open questions in `docs/research/criminology/for-review.md`.
Commit `fix(criminology): <part> independent check` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`; don't push. No subagents. Nothing about the project or its owner in web requests.
Final reply under 15 lines: SHA; law lines checked and changed; how many answers differed and who was right; ids changed and why; verdict counts.
