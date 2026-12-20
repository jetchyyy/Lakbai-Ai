You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 5, paper NP3, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b05-np3-b.json  (situation ids np3-s11 to np3-s20)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (15-22 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP3.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Perioperative Nursing (Pre-operative, Intra-operative & Post-operative Care)", focused on: PACU assessment and Aldrete; post-op complications (atelectasis, DVT, ileus)
  - 1 situation on "Oxygenation: Upper & Lower Airway Disorders (COPD, Asthma, Pneumonia, TB & Chest Tubes)", focused on: lung cancer; bronchiectasis and cystic fibrosis
  - 1 situation on "Oxygenation: Cardiovascular & Perfusion Disorders (CAD, MI, HF, Hypertension & PVD)", focused on: peripheral arterial disease; venous thrombosis and varicose veins
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: dehydration and isotonic deficit; fluid overload
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: IV fluid types and tonicity; hyponatremia and hypernatremia
  - 1 situation on "Acid-Base Balance & Arterial Blood Gas (ABG) Interpretation", focused on: ABG interpretation and compensation; buffer systems and kidney/lung roles
  - 1 situation on "Infectious & Inflammatory Disorders (Hepatitis, HIV/AIDS, COVID-19, IBD & Guillain-Barré)", focused on: hepatitis A, B, C; HIV/AIDS and ART
  - 1 situation on "Oncology & Cellular Aberrations (Breast, Lung, GI, Leukemia & Chemotherapy/Radiation)", focused on: radiation therapy care; oncologic emergencies
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: teaching: exercise; medication safety and error prevention
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: fall prevention; staffing and delegation

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b04-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for staffing and delegation, focus on staffing patterns, skill mix and assignment by acuity; NP4 slice a covers delegating tasks to nursing attendants. For medication safety, focus on error prevention systems (high-alert drugs, look-alike sound-alike, barcode, reporting); client home-medication teaching is in NP3 slice a.

When done, `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b05-np3-b.json --hard 0.30 --hard-max 0.45 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b05-np3-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
