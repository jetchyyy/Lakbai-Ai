# Mock board writer brief (NLE, all boards)

You write one **slice** of a mock board: **10 NLE situations x 5 items = 50 items** for one paper (NP1–NP5).
Two slices (a and b) make a 100-item paper. Mock boards are a separate, fixed exam set: they must be
**harder than the practice bank** (a licensed nurse reviewed the app and said the current questions are too easy).

## Read first
- `docs/research/nle/overview.md` (exam format, Annex A)
- `docs/research/nle/<paper>.md` (facts, Philippine sources, "do not test" list) and `docs/research/nle/<paper>-factcheck.md`
- `docs/research/nle/topics.json` (exact topic strings — copy them character for character)
- `src/data/situations/<paper>.json` (the practice bank: match its JSON shape exactly, but **do not reuse its cases or stems**)

## File format
Write a JSON array of 10 situations to the file named in your task. Same shape as `src/data/situations/np1.json`:
```
{ "id": "np1-s01", "topic": "<exact topic>", "text": "<case, 150+ chars>",
  "questions": [ { "id": "np1-s01-1", "question": "...", "options": ["...","...","...","..."], "answer": 0,
                   "explanation": "...", "difficulty": "hard", "topic": "<same topic>",
                   "reference": "...", "category": "problem", "bloom": "analyzing" }, ... 5 items ] }
```
- Slice **a** uses ids `<paper>-s01` … `-s10`; slice **b** uses `-s11` … `-s20`. Item ids are `<situation id>-1` … `-5`.
- 4 distinct options, `answer` is the index 0–3. Spread the key evenly over A–D (no letter above 30%).
- `explanation` says why the key is right **and** why each distractor is wrong (60+ words for hard items).
- `reference`: the Philippine source (DOH program/AO, RA number, PRC/BON resolution, WHO guideline, standard textbook).

## Rules for every slice (the checker enforces these)
1. **Difficulty:** the hard share named in your task (boards 1–5: 30–45%, boards 6–10: 45–60%, boards 11–15: 60%+). No more than 5 easy items (boards 11–15: no more than 2).
   A *hard* item makes the examinee reason, not recall: all four options are plausible actions, the key is the
   best/first one, it needs two facts combined, or it hinges on one detail in the case (age, time since surgery, a lab value).
2. **Bloom:** each situation has 3+ items at applying or higher and at most 1 remembering item.
3. **Styles** (across your 50 items):
   - **5+ combination SATA** items, NLE style. Write the statements inline with markers `1)`, `2)`, `3)`, `4)` (and `5)` if needed),
     end the stem with `Select all that apply.`, and make the options combinations such as `"1, 2 & 4 only"`.
     The app shows the statements as a numbered list. Example stem:
     `Which instructions should Nurse Ana give? 1) ... 2) ... 3) ... 4) ... Select all that apply.`
     At least 7 of your 10 situations must contain one.
   - **5+ prioritization** items (ABC, Maslow, acute over chronic, unstable over stable, who to see first). Use words like
     *first, priority, initial, most important*. At least 6 of 10 situations must contain one.
   - **2+ "early sign"** items ("Which is the earliest sign of …?").
   - **2+ "requires immediate intervention"** items ("Which finding requires immediate intervention?").
   - **2+ "need for further teaching"** items ("Which statement indicates a need for further teaching?").
4. **Topics:** use exactly the topics listed in your task, the number of situations given for each.
   Build each situation around the **focus sub-topics** your task gives it (Board 1 used a list of thin sub-topics instead).
   Other writers are covering the other sub-topics at the same time, so stay on yours.
5. **Philippine context:** Filipino names and settings (RHU, BHS, barangay, DOH programs, PhilHealth), current DOH/PRC rules.
   Avoid anything on the "do not test / unsure" list in `<paper>.md`. If you are unsure of a fact, don't test it.
6. **Original writing:** do not copy or lightly reword any item from the practice bank or any review-center material.
   The checker rejects any 8 words in a row that match the practice bank.
7. No answer giveaways: the key must not be the longest option more than about 25% of the time; options are similar in length and grammar.
   No "all of the above" / "none of the above".

## Lessons from Board 1 (for whoever plans the next board)
- Slices a and b of a paper are written at the same time, so each writer must get **its own sub-topics**
  (for example a: DKA/HHS, b: hypoglycemia/foot care). Board 1's b slices repeated about 45 items of the a slices and had to be redone.
- Writers also label more items "hard" than asked (Board 1 came out 44–56% hard vs 30%). Later boards must stay above the earlier ones.
- The checker now fails any item that overlaps an item in another slice of the same board.

## Check before you finish
```
python3 scripts/validate-board-slice.py <PAPER> <your file> --hard <min> --hard-max <max>   (exact command in your task)
```
It must print `OK`. Fix every problem it lists and run it again. Then commit only your file:
`git add <your file> <your notes> && git commit -m "content(nle): mock board <N> <paper> slice <a|b>"`.

Also write `docs/research/nle/mock-boards/b<NN>-<paper>-<slice>-notes.md`: a short table of any item whose fact you are less than sure of
(id, claim, source). Commit it with your slice.
