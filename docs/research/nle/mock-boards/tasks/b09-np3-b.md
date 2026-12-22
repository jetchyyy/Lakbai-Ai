You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 9, paper NP3, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b09-np3-b.json  (situation ids np3-s11 to np3-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP3.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Perioperative Nursing (Pre-operative, Intra-operative & Post-operative Care)", focused on: malignant hyperthermia; post-op urinary retention
  - 1 situation on "Oxygenation: Upper & Lower Airway Disorders (COPD, Asthma, Pneumonia, TB & Chest Tubes)", focused on: breathing exercises and spirometry; ABG and oxygen delivery devices
  - 1 situation on "Oxygenation: Cardiovascular & Perfusion Disorders (CAD, MI, HF, Hypertension & PVD)", focused on: shock types; cardiac rehabilitation
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: phosphate imbalances; SIADH vs diabetes insipidus
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: blood transfusion and reactions; third spacing and burns fluids
  - 1 situation on "Acid-Base Balance & Arterial Blood Gas (ABG) Interpretation", focused on: mixed disorders and anion gap; respiratory acidosis
  - 1 situation on "Infectious & Inflammatory Disorders (Hepatitis, HIV/AIDS, COVID-19, IBD & Guillain-Barré)", focused on: hepatitis A, B, C; HIV/AIDS and ART
  - 1 situation on "Oncology & Cellular Aberrations (Breast, Lung, GI, Leukemia & Chemotherapy/Radiation)", focused on: liver cancer; colorectal cancer and colostomy
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: teaching: medications; teaching: exercise
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: medication safety and error prevention; fall prevention

Angle notes: for SIADH vs diabetes insipidus, write the comparison (urine and serum values, fluid orders); NP4 slice a covers each disorder's ward care. For hepatitis, keep to hospital care and transmission precautions; NP1 slice b covers hepatitis A in the community.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b08-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b09-np3-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items.

When done, `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b09-np3-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b09-np3-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
