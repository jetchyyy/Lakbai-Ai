# Brief: NCLEX-RN content writer

__CODE__ / __LOW__ are filled in by the task (RN1..RN4 / rn1..rn4).

GOAL: a Filipino nurse who masters this subject is ready for the NCLEX-RN. Write US-practice items
(US units, US scope of practice and delegation RN/LPN/UAP, CDC, The Joint Commission, AHA 2025,
ADA 2026, US generic drug names). No Philippine laws, programs or settings.

READ FIRST: docs/superpowers/specs/2026-12-16-nclex-track-design.md, docs/research/nclex/overview.md,
docs/research/nclex/__LOW__.md (your facts; skip anything tagged [W] unless you are sure),
docs/content/choice-writing.md (no length/shape/word-match tells). Format examples:
src/data/quizzes/np1.json, src/data/situations/np1.json, src/data/flashcards|glossary|lightning/np1.json.
Topics: copy strings EXACTLY from docs/research/nclex/topics.json key "__CODE__" (10 topics).

WRITE (5 files):
1. src/data/quizzes/__LOW__.json: 100 items, ids __LOW__-001..__LOW__-100, 10 per topic.
   - 75 multiple choice: 4 options, `answer` 0-3, key spread evenly over 0-3.
   - 25 SATA: 5 or 6 options, `select` = sorted indexes of ALL correct options (2 to 4 of them, never
     all), `answer` = select[0]. Stem ends "Select all that apply." Vary which/how many are correct.
   - Fields exactly: id, question, options, answer, explanation, difficulty, topic, reference, category
     (+ select for SATA). category: "problem" for client-situation/clinical-judgment items (aim 60%+),
     "theory" for recall. difficulty mostly medium/hard, NCLEX level: application and analysis.
   - NCLEX style: priority/first action, "which finding requires immediate follow-up", "which
     statement indicates the teaching was effective / needs further teaching", delegation, which
     client to see first. Distractors are correct-but-not-first actions and real misconceptions.
   - Explanation: why the key is right and why each wrong option is wrong (2-4 sentences).
2. src/data/situations/__LOW__.json: 10 Next Gen case studies, ids __LOW__-s01..__LOW__-s10, one per
   topic. {"id","topic","text","questions":[6 items]}. Case text 400-900 chars, written like an EHR:
   admission note with vitals, labs and nurse's notes, times. Item ids __LOW__-s01-1..-6. The 6 items
   follow the Clinical Judgment Measurement Model in order: 1 recognize cues (which findings require
   follow-up, often SATA), 2 analyze cues, 3 prioritize hypotheses, 4 generate solutions,
   5 take action, 6 evaluate outcomes. Mix MCQ and SATA (at least 2 SATA per case). Same item fields.
3. src/data/flashcards/__LOW__.json (60), glossary/__LOW__.json (30), lightning/__LOW__.json (30
   true/false): copy the np1 field shapes exactly, ids like np1's with __LOW__, topics from the list
   spread over all 10.

CHECKS (fix until clean):
  python3 scripts/validate-cert-content.py __CODE__ all
  python3 scripts/validate-cert-content.py __CODE__ situations
  python3 scripts/check-choice-bias.py __LOW__ ; python3 scripts/check-choice-bias.py __LOW__ --situations
  npx vitest run src/data src/lib   (symlink /Users/jetchmerald/Documents/jetch/cplace-reviewer/node_modules
  if missing; remove the link before committing)
Then re-read every item once as an NCLEX item writer: exactly one best answer (or exactly the
listed SATA set), no fact errors, nothing guessable.

COMMIT only those 5 files: "content(nclex): __CODE__ question bank, case studies and study cards",
trailer "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>". Final reply under 10 lines: SHA,
counts, facts you were unsure about (item ids).
