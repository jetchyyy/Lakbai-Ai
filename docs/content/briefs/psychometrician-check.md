# Brief: independent check of Psychometrician content

You did not write it. A wrong key that reaches students is the worst outcome; an item with two defensible answers is the second.
Read `docs/content/briefs/psychometrician.md`, `docs/content/choice-writing.md`, `docs/research/psychometrician/laws.md` and the subject guide.

## 1. Solve it blind
Do not open the items file or its checks before this is done.
`python3 scripts/build-eng-bank.py --blind <part or path to a slice .json> > <scratch>/items.json` prints the questions without answers.
Answer each one yourself from knowledge, in batches of about 25. Compute numeric ones in Python with your own setup. Write `{"<id>": "<exact option text>"}` to `<scratch>/picks.json`, and note every item where a second option is defensible or data is missing. Never write a script that guesses answers.
Then `python3 scripts/build-eng-bank.py --compare <part or path> <scratch>/picks.json`.

## 2. Settle every difference
Work it a second way or look up a standard source. Fix the item (stem, option, key, explanation, check together) or accept your own mistake. Never change a key just to agree.

## 3. Read every item as an examiner
Searches and scripts do not count as reading. For every `theory` item write one line to `<scratch>/notes-<file>.md`: id | strongest wrong option | why it fails, from the stem | verdict (`ok`, `fixed`, `doubt`). If you cannot say why it fails, the item has two answers: fix it. If no wrong option is worth arguing for, the item is too easy: strengthen its options. Give the notes path and the count of each verdict in your reply.
- One best answer, even for a professor who prefers another textbook. If sources differ, the author or model is named.
- Diagnosis cases give duration, onset and functioning, and rule out the runner-up. DSM-5 vs DSM-5-TR handled.
- Statistics: right formula, right interpretation (for example, what a confidence interval or alpha does and does not mean).
- Law and ethics items agree with `laws.md`; references name a real section.
- The Bloom level is honest: a definition is not `applying`.
- No real test items, copied DSM sentences, graphic detail or stereotypes.
- Explanations cover each wrong option, never by letter or place. No length, shape or word tells.
- Difficulty is real: rewrite straw-man options (false on their face, absurd, or three flaws at once) and options that define themselves. Hard items keep at least two options alive after a first reading.
- No repeats by idea within the subject, bank and boards together.

## 4. Finish
Fix in place; keep ids and slots (`competency`, `bloom`, `difficulty`, `topic`). Rewrite an item that cannot be saved. Re-run the checks in the writer's brief; all must pass. Add doubts only a license holder can settle to `docs/research/psychometrician/for-review.md` with the item id.
Commit `fix(psychometrician): <part> independent check` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`; don't push. Nothing about the project or its owner in web requests.
Final reply under 15 lines: SHA; how many differed and who was right; ids changed and why.
