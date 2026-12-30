# Brief: independent check of driver's license content

You did not write it. A wrong key can fail a student or hurt someone on the road.
Read `docs/content/briefs/drivers-license.md` and `docs/research/drivers-license/facts.md`, and use the same source folder.

1. **Answer blind.** `python3 scripts/build-eng-bank.py --blind <stem>` prints items without keys. Work each one from the sources before opening the file; look at every sign drawing. Save `{"<id>": "<exact option text>"}` and run `--compare <stem> picks.json`.
2. **Settle each difference** from the source, then fix the item or your pick. Never change a key just to agree.
3. **Read every item:** one defensible answer; matches the LTO and the law; sign meaning matches `signs.json`; road scene matches the words; `alt` does not give the answer; reference really says it; explanation teaches.
4. **Read every `fil`:** same meaning, same option order, natural Filipino. Fix stiff or wrong wording.
5. **Coverage:** walk through the LTO sample questions for these topics. Any fact without an item: replace the weakest or most repeated item with one for it, keeping id, topic and counts.
6. Finish with `--check <stem>` at `PART OK`. Commit `fix(drivers-license): <stem> independent check` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`. Don't push, no subagents.
Reply in under 15 lines: SHA, differences and who was right, ids replaced and why, anything still doubtful.
