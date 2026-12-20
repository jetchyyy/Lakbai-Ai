You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 7, paper NP3, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b07-np3-a.json  (situation ids np3-s01 to np3-s10)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP3.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Perioperative Nursing (Pre-operative, Intra-operative & Post-operative Care)", focused on: pre-op teaching and informed consent; pre-op checklist and NPO
  - 1 situation on "Oxygenation: Upper & Lower Airway Disorders (COPD, Asthma, Pneumonia, TB & Chest Tubes)", focused on: asthma; COPD and oxygen therapy
  - 1 situation on "Oxygenation: Cardiovascular & Perfusion Disorders (CAD, MI, HF, Hypertension & PVD)", focused on: coronary artery disease and angina; myocardial infarction
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: dehydration and isotonic deficit; fluid overload
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: IV fluid types and tonicity; hyponatremia and hypernatremia
  - 1 situation on "Acid-Base Balance & Arterial Blood Gas (ABG) Interpretation", focused on: metabolic alkalosis; ABG interpretation and compensation
  - 1 situation on "Urinary & Renal Elimination Disorders (UTI, CKD, AKI, Nephrotic Syndrome & Dialysis)", focused on: dialysis (hemo and peritoneal); nephrotic syndrome
  - 1 situation on "Immunologic & Autoimmune Disorders (Anaphylaxis, SLE, MS, AGN & Transplant Rejection)", focused on: transplant rejection and immunosuppressants; rheumatoid arthritis
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: medication safety and error prevention; fall prevention
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: staffing and delegation; incident reports and root cause analysis

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b06-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for nephrotic syndrome, write an adult client; NP2 slice a covers children. For coronary artery disease and MI, keep to ward care (angina, post-MI ward monitoring, cardiac teaching); NP5 slice b covers acute coronary syndrome emergencies. For staffing and delegation, focus on staffing patterns and skill mix; NP4 slice b covers delegating tasks to nursing attendants.

When done, `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b07-np3-a.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b07-np3-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
