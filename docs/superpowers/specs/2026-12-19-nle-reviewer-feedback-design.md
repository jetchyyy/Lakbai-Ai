# NLE reviewer feedback: mock boards, question styles, flashcards, custom quiz, study plan

Date: 2026-12-19. Source: a licensed nurse's review of the Nursing track, PRC Res. 2025-16 Annex A
(Enhanced Table of Specifications) and five simulated NP1–NP5 papers from a review center.

## What the reviewer asked for

1. Focus the app on practice questions, mock boards and flashcards. The long Resources readings are too
   much; use short highlights instead.
2. Mock boards that work like the real NLE, get harder over time, and follow Annex A.
3. More question styles: "early sign of…", "which finding needs immediate action?", "which statement
   shows a need for further teaching?", and Select All That Apply laid out NLE style.
4. Flashcards for lab values (ranges the user can edit), drug classes, dosage drills, RA laws and ECG tracings.
5. Custom quizzes (number of questions and topics) and a study plan users build themselves.
6. A volunteer licensed nurse to check the questions. Review-center material is paraphrased, never copied.

## Gap check against Annex A (done 2026-12-19)

- Topics: the 10 topics per paper already follow Annex A's rows and weights (`src/data/nursing/nleBlueprint.json`).
- Thin sub-topics (keyword scan of the quiz, situation and flashcard banks):
  - NP1: Family Coping Index, incidence/prevalence, crude birth rate, participatory action research
  - NP2: thrombophlebitis, IUFD, iron-deficiency anemia, imperforate anus, autism
  - NP3: WHO checklist sign-out, gas-exchange disorders, STDs, breast/liver cancer, AML, staffing/medication-error QI
  - NP4: dementia, head injury, eye trauma, conjunctivitis, Ménière's, otosclerosis, acromegaly
  - NP5: Piaget/Beck, NANDA, MI/HF/cardiomyopathy, pulmonary hypertension, foreign-body airway, head injury
- Styles: Select All That Apply items exist (~180, written inline as "1) … 2) …" with combo answers such as "1, 2 & 4 only"), but
  the stem used to be shown as one long sentence. Fixed 2026-12-19: `QuestionStem` shows the statements as a numbered list.
  There are 1–2 "further teaching" items and 0–4
  "early sign" items per paper. Most situation items are medium; only 15–30% are hard.
- Size: ~160 practice questions + ~35 situations per paper (~1,650 items in total).

## Decisions (user, 2026-12-19)

- **15 mock boards**, the same number competitors offer. Each board has 5 papers (NP1–NP5), 100 items each
  (20 situations × 5), 2 hours per paper.
- Each board runs over **2 days: NP1–NP3 on day 1, NP4–NP5 on day 2.** The user can choose to take all
  five in one go so they get their scores sooner.
- **Unlock in order**: board N+1 opens only after all 5 papers of board N are finished. Boards get
  harder as they go.
- **Board 1 is free**; boards 2–15 need Pro.
- No correct answers or explanations during a paper. Keep the timer and the question grid. Review comes after.
- **Scoring uses the NLE rule**: passed when the average of the 5 papers is at least 75% and no paper
  is below 60%. The result shows each paper's score and says which rule failed.
- **Select All That Apply uses NLE roman-numeral style**: statements I–IV, then one choice such as
  "a. I, II and IV". It is stored and scored as an ordinary single-answer question.

## Design

### A. Mock board engine (code)

- Data: `src/data/mockBoards/board-01.json` … `board-15.json`. Each holds `{ board, tier, papers: { NP1: Situation[20], … } }`.
  These items are fixed and never used in practice, so a board is the same for everyone and scores can be compared.
- Progress per user: per board, per paper, store `{ startedAt, finishedAt, answers, score }` (Supabase table,
  local cache). Finishing a paper locks its answers. The board counts as finished when all 5 papers are.
- Flow: Boards page with 15 cards (locked, Pro, Day 1 / Day 2 status, pass or fail) → start a day →
  papers run back to back, each with its own 2-hour timer → after day 1, "Continue to Day 2 now" or "Later".
- Pass rule lives in a small function: `nleResult(scores) → { average, passed, failedPapers }`, unit-tested.
- The current per-paper practice mock stays as "Quick mock" (random, unlimited for Pro).

### B. Content rules for each board (AI pipeline: research brief → writers → fact-check → validator)

- The mix of topics follows Annex A weights (`nleBlueprint.json`), and the Bloom's level targets follow the PRC table.
- Each 100-item paper must have at least: 10 roman-numeral SATA, 10 prioritization items (ABC, Maslow, who to see first),
  5 "early sign" items, 5 "requires immediate intervention" items and 5 "needs further teaching" items.
- Difficulty goes up by tier: boards 1–5 are 30% hard, boards 6–10 are 45% hard, boards 11–15 are 60% hard.
  Confirmed by the user on 2026-12-19: a licensed nurse found the current questions too easy.
- Every board also covers the thin sub-topics listed above, so Annex A is fully covered across the 15 boards.
- Paraphrase only: no stem may match the review-center papers word for word. The validator checks
  against `scripts/` fixtures of the simulated exams (n-gram overlap).
- Rollout: one board per content job (10 agents = 2 per paper × 50 items). Boards 1–3 at launch,
  then about 2 a week as the agent quota allows.

### C. Question styles in the practice bank

- Add the same five styles to the NP practice banks (about 30 new items per paper).
- Roman SATA component: shows the I–IV statements as a numbered list above the a–d choices, in practice,
  in quizzes and in mock boards.

### D. Flashcards

- New decks: Lab values, Drug classes (prototype, action, key side effect, nursing care), Dosage drills
  (worked problems: drops/min, mg/kg, mL/hr), Nursing laws (RA 9173, 7164, 10912, 11223, 11036, 9262, 10354, 7305 …),
  ECG tracings (SVG strips: NSR, sinus brady/tachy, AF, flutter, SVT, VT, VF, asystole, heart blocks).
- Lab values can be edited: the user can override a range. Overrides are stored per user and also change
  the Lab Values game. A "Reset to default" button restores the original. Each default shows its source.

### E. Custom quiz

- Practice → "Build a quiz": pick papers and topics (multi-select), the number of questions (10/25/50/100),
  the style (all / SATA / prioritization / further teaching) and the mode (instant feedback or timed exam).

### F. Study plan users build themselves

- Fields: start date, exam date, study days per week, papers to focus on. It makes a day-by-day plan
  (practice → flashcards → mock board days spread toward the exam date). Users can edit any day.
  The AI chat plan stays as "Ask Ody to suggest one".

### G. Resources

- For Nursing, replace long readings with short highlights: 5–10 key points per topic, each with a
  "Practice this topic" button. Long readings move behind "Read more".

### H. Content review

- Admin "Reviewer" role for volunteer licensed nurses: a queue of questions to approve or flag, with a comment.
  Approved items show "Checked by a licensed nurse". The "Report a question" button feeds the same queue.

## Phases

1. Mock board engine + NLE scoring + roman SATA component, with Board 1 content.
2. Boards 2–3 content, then style items in the practice bank.
3. Flashcard decks + editable lab values.
4. Custom quiz + user-built study plan.
5. Resources highlights + reviewer role.
6. Boards 4–15, in batches.
