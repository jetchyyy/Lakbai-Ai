You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 8, paper NP3, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b08-np3-b.json  (situation ids np3-s11 to np3-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP3.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Perioperative Nursing (Pre-operative, Intra-operative & Post-operative Care)", focused on: PACU assessment and Aldrete; post-op complications (atelectasis, DVT, ileus)
  - 1 situation on "Oxygenation: Upper & Lower Airway Disorders (COPD, Asthma, Pneumonia, TB & Chest Tubes)", focused on: lung cancer; bronchiectasis and cystic fibrosis
  - 1 situation on "Oxygenation: Cardiovascular & Perfusion Disorders (CAD, MI, HF, Hypertension & PVD)", focused on: peripheral arterial disease; venous thrombosis and varicose veins
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: dehydration and isotonic deficit; fluid overload
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: IV fluid types and tonicity; hyponatremia and hypernatremia
  - 1 situation on "Acid-Base Balance & Arterial Blood Gas (ABG) Interpretation", focused on: metabolic acidosis; metabolic alkalosis
  - 1 situation on "Infectious & Inflammatory Disorders (Hepatitis, HIV/AIDS, COVID-19, IBD & Guillain-Barré)", focused on: ulcerative colitis; sepsis and infection control
  - 1 situation on "Oncology & Cellular Aberrations (Breast, Lung, GI, Leukemia & Chemotherapy/Radiation)", focused on: leukemia (ALL, AML); lung cancer
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: fall prevention; staffing and delegation
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: incident reports and root cause analysis; research in med-surg practice

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b07-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: lung cancer appears in two of your situations. In the respiratory situation, write diagnosis and post-thoracotomy or pneumonectomy care; in the oncology situation, focus on leukemia and lung cancer treatment side effects (chemotherapy or radiation). For staffing and delegation, focus on staffing patterns and skill mix; NP4 slice b covers delegating to nursing attendants and NP5 slice a covers delegation in critical care.

When done, `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b08-np3-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b08-np3-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
