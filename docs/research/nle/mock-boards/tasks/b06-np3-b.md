You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 6, paper NP3, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b06-np3-b.json  (situation ids np3-s11 to np3-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP3.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Perioperative Nursing (Pre-operative, Intra-operative & Post-operative Care)", focused on: malignant hyperthermia; post-op urinary retention
  - 1 situation on "Oxygenation: Upper & Lower Airway Disorders (COPD, Asthma, Pneumonia, TB & Chest Tubes)", focused on: breathing exercises and spirometry; ABG and oxygen delivery devices
  - 1 situation on "Oxygenation: Cardiovascular & Perfusion Disorders (CAD, MI, HF, Hypertension & PVD)", focused on: shock types; cardiac rehabilitation
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: phosphate imbalances; SIADH vs diabetes insipidus
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: blood transfusion and reactions; third spacing and burns fluids
  - 1 situation on "Acid-Base Balance & Arterial Blood Gas (ABG) Interpretation", focused on: respiratory alkalosis; metabolic acidosis
  - 1 situation on "Infectious & Inflammatory Disorders (Hepatitis, HIV/AIDS, COVID-19, IBD & Guillain-Barré)", focused on: COVID-19 and respiratory precautions; STIs (syphilis, gonorrhea, chlamydia)
  - 1 situation on "Oncology & Cellular Aberrations (Breast, Lung, GI, Leukemia & Chemotherapy/Radiation)", focused on: pain and palliative care; breast cancer and mastectomy
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: patient teaching: disease process; teaching: diet
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: teaching: medications; teaching: exercise

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b05-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for SIADH vs diabetes insipidus, take the fluid and sodium angle (serum and urine labs, fluid restriction, sodium correction); NP4 slice a covers the endocrine angle. For burns fluids, do not write a Parkland calculation (earlier boards used it). For metabolic acidosis, keep to simple metabolic acidosis; NP3 slice a covers anion gap and mixed disorders.

When done, `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b06-np3-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b06-np3-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
