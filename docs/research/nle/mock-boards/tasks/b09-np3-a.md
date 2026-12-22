You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 9, paper NP3, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b09-np3-a.json  (situation ids np3-s01 to np3-s10)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP3.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Perioperative Nursing (Pre-operative, Intra-operative & Post-operative Care)", focused on: wound healing, dehiscence and evisceration; pain management and PCA
  - 1 situation on "Oxygenation: Upper & Lower Airway Disorders (COPD, Asthma, Pneumonia, TB & Chest Tubes)", focused on: upper airway: epistaxis, laryngeal cancer, tracheostomy; pulmonary embolism
  - 1 situation on "Oxygenation: Cardiovascular & Perfusion Disorders (CAD, MI, HF, Hypertension & PVD)", focused on: anticoagulant therapy; cardiac diagnostics (enzymes, cath)
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: hypokalemia; hyperkalemia
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: hypocalcemia and hypercalcemia; hypomagnesemia and hypermagnesemia
  - 1 situation on "Acid-Base Balance & Arterial Blood Gas (ABG) Interpretation", focused on: ABG interpretation and compensation; buffer systems and kidney/lung roles
  - 1 situation on "Urinary & Renal Elimination Disorders (UTI, CKD, AKI, Nephrotic Syndrome & Dialysis)", focused on: urinary incontinence and retention; renal transplant
  - 1 situation on "Immunologic & Autoimmune Disorders (Anaphylaxis, SLE, MS, AGN & Transplant Rejection)", focused on: anaphylaxis; SLE
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: policies, procedures and quality indicators; infection prevention bundles
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: patient teaching: disease process; teaching: diet

Angle notes: for pulmonary embolism, write ward recognition and anticoagulation; NP5 slice b covers PE in critical care. For teaching, keep to disease process and diet; NP3 slice b covers medication and exercise teaching.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b08-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b09-np3-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items.

When done, `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b09-np3-a.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b09-np3-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
