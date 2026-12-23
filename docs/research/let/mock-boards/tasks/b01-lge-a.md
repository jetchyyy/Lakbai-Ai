You are writing LET mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 1, paper LGE (General Education), slice a: 75 NEW standalone board-style items.
Output file: src/data/mockBoards/let/parts/b01-lge-a.json  (a JSON array of 75 items, ids lge-b01-001 to lge-b01-075)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (22-34 of 75). Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Read first:
  - docs/content/briefs/let.md (content rules, item format, fields, sources and tone)
  - docs/research/let/lge.md and docs/research/let/lge-factcheck.md (the facts you may use)
  - docs/research/let/mock-boards/used-facts.md (facts already keyed on other boards; do not key them again)

Topics for this slice (copy each topic string exactly; each needs 8+ items, 75 in all, no topic from the other half):
  - Purposive Communication (English): Communication Models, Varieties and Registers
  - Purposive Communication: Writing, Reading and Multimodal Texts
  - Malayuning Komunikasyon sa Wikang Filipino: Wika, Barayti at Rehistro
  - Malayuning Komunikasyon: Pagbasa, Pagsulat at Akademikong Filipino
  - Readings in Philippine History and Society: Primary Sources and Historiography
  - Philippine History: Colonial Period, Revolution and the Republic
  - The Life and Works of Rizal: Rizal's Life, Novels and Writings

Filipino topics (Malayuning Komunikasyon sa Wikang Filipino: Wika, Barayti at Rehistro; Malayuning Komunikasyon: Pagbasa, Pagsulat at Akademikong Filipino): write these items in Filipino and give each `"lang": "fil"`. All other items are English and omit `lang`.

Rules:
  - Items are board-style: not copies or light rewrites of the practice bank (src/data/quizzes/lge.json). Write fresh cases and angles; the checker rejects any 8-word run of a stem that appears in the bank.
  - Same fields as the practice bank: id, question, options (4 distinct), answer (0-3), explanation, difficulty, topic, reference, category (and `lang` only where above).
  - 60%+ "problem" items (cases, computations, application); each answer letter A-D is the key for 16-34% of items; the right option must not be recognisable by length.
  - Do not repeat anything on the earlier boards (src/data/mockBoards/let/board-*/lge.json and parts/) or in the other slice of this board; the checker rejects near-copies.
  - Spread difficulty: no more than the tier maximum of hard items, and no pile of easy ones.

When done, `python3 scripts/validate-let-board-slice.py LGE src/data/mockBoards/let/parts/b01-lge-a.json --hard 0.30 --hard-max 0.45` must print OK. Fix what it reports and rerun until clean.
Then append the facts your keyed answers test to docs/research/let/mock-boards/used-facts.md (one short line each, prefixed "Board 1:") under the General Education (LGE) heading.
Commit only your slice file and used-facts.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
