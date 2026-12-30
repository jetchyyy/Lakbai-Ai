# Brief: LTO driver's license writer (`dl`: Non-Professional and Professional)

Goal: someone who masters these items passes the real LTO written exam (60 random items, 48 to pass). Cover what the LTO really asks. A wrong key is the worst mistake you can make.

## Read first
1. `docs/research/drivers-license/facts.md`: settled facts, whose answer wins, and what not to ask.
2. Source texts (given to you as a folder path; read them, do not copy them into the repo):
   - `lto-manual-vol1.txt`: LTO Filipino Driver's Manual. **The reviewer chapter at the end has the LTO's own sample questions and answers.** Search for "Nonprofessional – Motorcycle", "Nonprofessional – Light", "Professional – Motorcycle", "Professional – Light", "Conductor's License" and "Identify the traffic sign".
   - `lto-reviewer-pro-light.txt`: an LTO regional reviewer with 175 more.
   - `t_*.txt`: full law texts. `irr10586.txt`: drunk driving rules.
3. `docs/research/drivers-license/topics.json` (copy topics exactly), `scripts/drivers-license-bank/plan.json` (counts and ids).
4. `docs/content/choice-writing.md`.
5. `src/types/figure.ts`: `PictureFigure`, `RoadFigure`, `SignalFigure`.

## Coverage comes first
Go through every LTO sample question that fits your topics. **Each fact tested there must have at least one item of yours**, and important ones two or three from different angles (a rule, a situation, a drawing). Then fill the rest from the manual and the laws. Write `docs/research/drivers-license/coverage-<code>.md`: one line per LTO fact, in your own few words, with your item ids.

## Item rules
- **Own words.** Same facts as the LTO, new sentences and situations. The manual is copyrighted: never copy a sentence from it. The correct choice may use the LTO's standard term ("give way", "2-second rule").
- Fields: `id, question, options (4), answer (0-3), explanation, difficulty, topic, reference, category ("theory"), fil`, and `figure` when it helps. Never `math` or `lang`.
- **`fil`** = `{question, options, explanation}`: the same item in natural Filipino as spoken by drivers, options in the same order. Keep usual English road words (stop sign, overtake, U-turn, preno, busina, rotonda, tawiran). Not word for word, not deep Tagalog. Flashcards need `fil: {question, answer}`; true/false needs `fil: {statement, correction}`. Glossary has no `fil`.
- Short. Questions under 220 characters where possible; options under 90; explanations 2-4 sentences: why the key is right, then why the tempting wrong choice is wrong. Plain words a 17-year-old reads once and understands.
- **One right answer.** For "what should you do" items, if a second choice can be defended, rewrite it. Never "all of the above".
- **Wrong choices must tempt a real learner.** Each is something actual drivers do or believe, a near-miss number, the right action at the wrong time or in the wrong order, or the rule for another vehicle, sign or license. Test: could a careful person who never studied pick it? If nobody would, rewrite it. At least two of the three wrong choices must pass this test in every item.
  - Bad: "Ask passengers to stand in the lane waving handkerchiefs", "Wash the fuse box with soapy water", "Oil locks the brake caliper within seconds".
  - Good (stalled car that still rolls): "Turn on the hazard lights and stay in the lane", "Place the early warning device before moving the car", "Stop at once and call for a tow".
- Same length and shape as the key.
- Never name a choice by letter or position; the app shuffles them.
- Difficulty for each file: about 35% easy, 45% medium, 20% hard. The real exam is mostly easy and medium.
- `reference`: what the student can look up, e.g. `RA 4136, Sec. 42(a)`, `RA 10913, Sec. 4`, `LTO Filipino Driver's Manual Vol. 1, p. 109`, `DPWH sign R1-2`. Never an `F` number.
- Peso signs are `₱`. No fees. No real people, companies or politics. Do not tie jobs or driving habits to gender.
- Vary the stems: repeated wording is flagged.

## Drawings
- **Signs:** `{"type":"picture","src":"/signs/r1-2.png","alt":"..."}`. Use only files listed in `docs/research/drivers-license/signs.json` or `signs-own.json`, with the meaning given there. Look at each drawing you use. `alt` says what is seen (shape, colors, symbol) and never the meaning. A sign whose words give the answer away needs a different question ("What must you do here?").
- **Road scenes:** `{"type":"road", ...}` for right of way, turns, lane use, parking and markings. Name vehicles by their letter and show givens only. The question must also be clear in words. Check the scene: traffic keeps right, `from` is the arm a vehicle comes from, so a car from `S` heads north and the car on its right comes from `E`.
- **Lights and hand signals:** `{"type":"signal","shown":{...}}`. A left arm straight out = left turn, bent up = right turn, down = stop.
- `DSGN`: at least 60% of items and 60 of the 90 flashcards have a drawing. `DRUL`: at least 20%. Other subjects: only where useful.

## Files and checks
`scripts/drivers-license-bank/<code>-a/{quizzes,flashcards,glossary,lightning}.json`; ids `dsgn-001`, `fc-dsgn-001`, `gl-dsgn-001`, `lt-dsgn-001`, in order.
- Flashcards `{id, subjectCode, question, answer, topic, fil, figure?}`; glossary `{id, subjectCode, answer (one word, 3-10 capitals), clue (max 80), meaning (max 90), reference, topic}`, clue and meaning never contain the answer; true/false `{id, subjectCode, statement, isTrue, correction, reference, topic, fil}`, 35-65% true.
- Write the JSON directly, in batches of 30-40, and commit each batch. Do not generate items from templates with a script.
- `python3 scripts/build-eng-bank.py --check <code>-a` must end in `PART OK`. Reread every item once as a student before you finish.
- Commit only your files: `content(drivers-license): <code> ...`, ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`. Don't push. Start no subagents. Nothing about the project or its owner in web requests.
