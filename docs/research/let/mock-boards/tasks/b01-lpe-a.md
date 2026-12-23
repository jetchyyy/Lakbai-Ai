You are writing LET mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 1, paper LPE (Professional Education), slice a: 75 NEW standalone board-style items.
Output file: src/data/mockBoards/let/parts/b01-lpe-a.json  (a JSON array of 75 items, ids lpe-b01-001 to lpe-b01-075)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (22-34 of 75). Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Read first:
  - docs/content/briefs/let.md (content rules, item format, fields, sources and tone)
  - docs/research/let/lpe.md and docs/research/let/lpe-factcheck.md (the facts you may use)
  - docs/research/let/mock-boards/used-facts.md (facts already keyed on other boards; do not key them again)

Topics for this slice (copy each topic string exactly; each needs 8+ items, 75 in all, no topic from the other half):
  - The Teaching Profession: Professional Teacher, Code of Ethics and RA 7836
  - Education Laws and Policies: RA 9293, RA 9155, RA 10157, RA 10533, RA 10912, RA 10968, RA 11476
  - Foundations of Education: Philosophy, History and Sociology of Education
  - Inclusive, Special and Multicultural Education; Gender and Diversity
  - Curriculum Development and K to 12 / MATATAG Curriculum
  - Curriculum Models, Types of Curriculum and Instructional Planning
  - Methods, Strategies and Approaches of Teaching
  - Classroom Management and the Learning Environment

Rules:
  - Items are board-style: not copies or light rewrites of the practice bank (src/data/quizzes/lpe.json). Write fresh cases and angles; the checker rejects any 8-word run of a stem that appears in the bank.
  - Same fields as the practice bank: id, question, options (4 distinct), answer (0-3), explanation, difficulty, topic, reference, category (and `lang` only where above).
  - 60%+ "problem" items (cases, computations, application); each answer letter A-D is the key for 16-34% of items; the right option must not be recognisable by length.
  - Do not repeat anything on the earlier boards (src/data/mockBoards/let/board-*/lpe.json and parts/) or in the other slice of this board; the checker rejects near-copies.
  - Spread difficulty: no more than the tier maximum of hard items, and no pile of easy ones.

When done, `python3 scripts/validate-let-board-slice.py LPE src/data/mockBoards/let/parts/b01-lpe-a.json --hard 0.30 --hard-max 0.45` must print OK. Fix what it reports and rerun until clean.
Then append the facts your keyed answers test to docs/research/let/mock-boards/used-facts.md (one short line each, prefixed "Board 1:") under the Professional Education (LPE) heading.
Commit only your slice file and used-facts.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
