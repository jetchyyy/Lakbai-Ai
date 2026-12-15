# Brief: answer-choice fixer

__FILES__ is filled in by the task that points here.

You are fixing answer choices in a reviewer app's question bank so the correct answer can't be guessed by its length. Repo: the one you are in. Files: __FILES__ only.

WHY: Users noticed "most of the correct answers are the long ones". Measured with scripts/check-choice-bias.py, these files fail: the correct choice is often the single longest choice, and often a giveaway (much longer than all others). Real board exams (CPALE for accounting, NLE for nursing) make all four choices look equally right. Make ours tricky like the real exam.

READ FIRST: docs/content/choice-writing.md (the rules and targets). Follow it exactly.

STEPS for each file (code = file name without .json):
  1. python3 scripts/check-choice-bias.py <code> --list   -> lists the giveaway ids, then the other longest-correct ids.
  2. Fix every giveaway item, then enough longest-correct items to get under target. For each item: rewrite the WRONG choices to be as long, specific and plausible as the key (same shape: if the key cites a section/rule/amount/time frame/rationale, so do the distractors, with a believable wrong detail), and/or trim padding from the key without making it vague. Distractors must be real misconceptions, not absurd. Keep exactly one best answer and do NOT change the `answer` index, id, topic, reference, difficulty or category. Do not touch the stem unless a choice now repeats a stem word as a tell. If the explanation describes a distractor you changed, update that sentence so it stays accurate.
  3. Don't overshoot: the key must not become the shortest choice too often (the script checks "shortest" <= 35%). Aim for "longest" around 20-28% and "giveaway" under 5%.
  4. Re-run python3 scripts/check-choice-bias.py <code>  -> all three lines OK. Validate JSON parses and you kept 4 distinct options per item. Then run: npx vitest run src/data src/lib/mockExam.test.ts  (must pass).
  5. Re-read every item you changed once as an expert examiner: still exactly one correct answer, all facts in the choices and explanation correct (Philippine standards: PFRS/PSA, NIRC/TRAIN/CREATE, RA laws, DOH guidelines).

Edit the JSON with a script or careful edits; keep 2-space indentation and key order as the file has it. Work through the whole list; it is long, keep going until the checker passes.

COMMIT each file separately: "content(<code>): make answer choices hard to guess by length" (Conventional Commits). Touch nothing else. Final reply: commit SHA(s) and before/after checker numbers per file.
