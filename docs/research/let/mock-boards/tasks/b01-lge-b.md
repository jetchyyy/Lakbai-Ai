You are writing LET mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 1, paper LGE (General Education), slice b: 75 NEW standalone board-style items.
Output file: src/data/mockBoards/let/parts/b01-lge-b.json  (a JSON array of 75 items, ids lge-b01-076 to lge-b01-150)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (22-34 of 75). Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Read first:
  - docs/content/briefs/let.md (content rules, item format, fields, sources and tone)
  - docs/research/let/lge.md and docs/research/let/lge-factcheck.md (the facts you may use)
  - docs/research/let/mock-boards/used-facts.md (facts already keyed on other boards; do not key them again)

Topics for this slice (copy each topic string exactly; each needs 8+ items, 75 in all, no topic from the other half):
  - The Contemporary World: Globalization, Global Governance and Regional Integration
  - Art Appreciation: Elements, Principles, Art Forms and Philippine Art
  - Science and Technology: Scientific Revolutions, Science, Technology and Society
  - Mathematics: Number Sense, Patterns, Algebra and Problem Solving
  - Mathematics: Statistics, Probability and Mathematics in the Modern World
  - Ethics: Moral Theories, Moral Agency and Ethical Frameworks
  - Understanding the Self: Psychological, Sociological and Philosophical Views of the Self

Rules:
  - Items are board-style: not copies or light rewrites of the practice bank (src/data/quizzes/lge.json). Write fresh cases and angles; the checker rejects any 8-word run of a stem that appears in the bank.
  - Same fields as the practice bank: id, question, options (4 distinct), answer (0-3), explanation, difficulty, topic, reference, category (and `lang` only where above).
  - 60%+ "problem" items (cases, computations, application); each answer letter A-D is the key for 16-34% of items; the right option must not be recognisable by length.
  - Do not repeat anything on the earlier boards (src/data/mockBoards/let/board-*/lge.json and parts/) or in the other slice of this board; the checker rejects near-copies.
  - Spread difficulty: no more than the tier maximum of hard items, and no pile of easy ones.

When done, `python3 scripts/validate-let-board-slice.py LGE src/data/mockBoards/let/parts/b01-lge-b.json --hard 0.30 --hard-max 0.45` must print OK. Fix what it reports and rerun until clean.
Then append the facts your keyed answers test to docs/research/let/mock-boards/used-facts.md (one short line each, prefixed "Board 1:") under the General Education (LGE) heading.
Commit only your slice file and used-facts.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
