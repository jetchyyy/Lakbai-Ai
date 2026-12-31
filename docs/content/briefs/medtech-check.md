# Brief: independent fact-check of Medical Technology content (`mtle`)

You did not write it. A wrong lab value, wrong calculation key, ambiguous reference range, or outdated law reaching students is the worst outcome; an item with two defensible answers is the second. No licensed RMT reads after you.
Read `docs/content/briefs/medtech.md`, `docs/content/choice-writing.md`, and `docs/research/medtech/overview.md`.

## 1. Check law and standard references
For every law or DOH rule used by the items in your batch, verify against `docs/research/medtech/laws.md` and confirm the primary text (`[C]`). Reject any item relying on `RA 8504`, `AO 2007-0027`, the 1997 PAMET Code of Ethics, `NCCLS` (now `CLSI`), or any `[?]` line.

## 2. Solve it blind (commit picks first)
Do not open the items file or its checks before this is done.
`python3 scripts/build-eng-bank.py --blind <part or slice .json> > <scratch>/items.json` prints the questions without answers.
Answer every item yourself in batches of ~25 (compute calculation items in Python from the stem's givens without importing the item's checks). Write `{"<id>": "<exact option text>"}` to `<scratch>/picks.json`, noting any stem missing a reference range, source name, or constant.
**Commit `picks.json` as `docs/research/medtech/picks-<file>.json` BEFORE opening the items, checks, or keys.** The commit order proves the solve was blind; without it the check does not count. Then run `python3 scripts/build-eng-bank.py --compare <part or path> <scratch>/picks.json`.

## 3. Settle every difference
Verify from primary texts or standard textbooks. Fix the item (stem, option, key, explanation, figure, and check together) or accept your own mistake. Never change a key just to agree.

## 4. Read every item as an examiner
Write one line per item to `<scratch>/notes-<file>.md`: `id | strongest wrong option | why it fails, from the stem | verdict (ok, fixed, doubt)`.
- **Source-difference check:** Would a careful examinee using another standard textbook (Bishop vs Tietz, Strasinger, Rodak, Harmening, Mahon, WHO 5th vs 6th ed.) get a different answer? If yes, print the source or cutoff in the stem or rewrite.
- **Calculations:** All constants/factors printed in stem; Python check passes from printed givens.
- **Figures:** Answer worked out strictly from `figure` data; labels do not leak the answer; `figures.test.ts` passes.
- **Slots & quality:** Exact `competency`, `bloom`, `difficulty`, `topic` match; tempting wrong options; no length/shape/word tells; **no repeats by idea** across the practice bank and earlier mock boards.

- **Half-prepared student test** (writer's brief): apply it to every wrong option of every item and rewrite the ones that fail, even when the key is right. Expect to fix many. Say in your notes how many you changed.

## 5. Finish
Fix in place; keep ids, slots, and counts. All writer-brief checks (`check-straw-options.py`, `build-eng-bank.py --check`, `validate-eng-board-slice.py`, `figures.test.ts`, `RichText.test.ts`) must pass.
Commit `fix(medtech): <part> independent check` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`; don't push. No subagents. Nothing about the project or its owner in web requests.
Final reply under 15 lines: SHA; law/source issues found; how many answers differed and who was right; ids changed and why; verdict counts.

## Length balance, both ways
The key must not stand out as the longest **or** the shortest option. In the check output keep `longest` between 15% and 30% and `shortest` between 15% and 30%. Do not shorten a key into shorthand to pass; lengthen or trim the wrong options instead.
