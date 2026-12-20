You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 5, paper NP3, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b05-np3-a.json  (situation ids np3-s01 to np3-s10)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (15-22 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP3.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Perioperative Nursing (Pre-operative, Intra-operative & Post-operative Care)", focused on: surgical asepsis and scrub roles; positioning and intra-op safety
  - 1 situation on "Oxygenation: Upper & Lower Airway Disorders (COPD, Asthma, Pneumonia, TB & Chest Tubes)", focused on: chest tubes and drainage; pneumothorax and hemothorax
  - 1 situation on "Oxygenation: Cardiovascular & Perfusion Disorders (CAD, MI, HF, Hypertension & PVD)", focused on: dysrhythmias and ECG basics; valvular disease
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: phosphate imbalances; SIADH vs diabetes insipidus
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: blood transfusion and reactions; third spacing and burns fluids
  - 1 situation on "Acid-Base Balance & Arterial Blood Gas (ABG) Interpretation", focused on: metabolic acidosis; metabolic alkalosis
  - 1 situation on "Urinary & Renal Elimination Disorders (UTI, CKD, AKI, Nephrotic Syndrome & Dialysis)", focused on: renal transplant; urinary tract infection
  - 1 situation on "Immunologic & Autoimmune Disorders (Anaphylaxis, SLE, MS, AGN & Transplant Rejection)", focused on: anaphylaxis; SLE
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: infection prevention bundles; patient teaching: disease process
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: teaching: diet; teaching: medications

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b04-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for dysrhythmias, keep to rhythm recognition and ward response (sinus rhythms, atrial fibrillation, PVCs, heart blocks); NP5 slice b covers defibrillation and cardioversion emergencies. For burns fluids, focus on third spacing and fluid-shift phases; do not write a Parkland formula calculation, which earlier boards already used. For medication teaching, teach the client about home medicines; NP3 slice b covers medication errors and safety systems.

When done, `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b05-np3-a.json --hard 0.30 --hard-max 0.45 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b05-np3-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
