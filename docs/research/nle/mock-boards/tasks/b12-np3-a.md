You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 12, paper NP3, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b12-np3-a.json  (situation ids np3-s01 to np3-s10)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP3.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Perioperative Nursing (Pre-operative, Intra-operative & Post-operative Care)", focused on: wound healing, dehiscence and evisceration; pain management and PCA
  - 1 situation on "Oxygenation: Upper & Lower Airway Disorders (COPD, Asthma, Pneumonia, TB & Chest Tubes)", focused on: upper airway: epistaxis, laryngeal cancer, tracheostomy; pulmonary embolism
  - 1 situation on "Oxygenation: Cardiovascular & Perfusion Disorders (CAD, MI, HF, Hypertension & PVD)", focused on: anticoagulant therapy; cardiac diagnostics (enzymes, cath)
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: hypokalemia; hyperkalemia
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: hypocalcemia and hypercalcemia; hypomagnesemia and hypermagnesemia
  - 1 situation on "Acid-Base Balance & Arterial Blood Gas (ABG) Interpretation", focused on: metabolic acidosis; metabolic alkalosis
  - 1 situation on "Urinary & Renal Elimination Disorders (UTI, CKD, AKI, Nephrotic Syndrome & Dialysis)", focused on: nephrotic syndrome; kidney stones
  - 1 situation on "Immunologic & Autoimmune Disorders (Anaphylaxis, SLE, MS, AGN & Transplant Rejection)", focused on: myasthenia gravis; immunodeficiency and neutropenia
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: patient teaching: disease process; teaching: diet
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: teaching: medications; teaching: exercise

Angle notes: for pulmonary embolism, keep to ward recognition and anticoagulation; NP5 slice a covers critical care. For myasthenia gravis, keep to ward care and crisis recognition; NP4 slice a covers medications and long-term teaching. For teaching items, focus on disease process, diet, medications and exercise in med-surg.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle. Before your final checker run, go through your 50 keyed answers one by one against used-facts.md and replace any item whose keyed answer matches a listed fact. In your notes file, add a line saying you did this check.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b11-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b12-np3-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b12-np3-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b12-np3-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
