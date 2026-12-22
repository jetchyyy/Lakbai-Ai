You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 11, paper NP3, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b11-np3-b.json  (situation ids np3-s11 to np3-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP3.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Perioperative Nursing (Pre-operative, Intra-operative & Post-operative Care)", focused on: PACU assessment and Aldrete; post-op complications (atelectasis, DVT, ileus)
  - 1 situation on "Oxygenation: Upper & Lower Airway Disorders (COPD, Asthma, Pneumonia, TB & Chest Tubes)", focused on: lung cancer; bronchiectasis and cystic fibrosis
  - 1 situation on "Oxygenation: Cardiovascular & Perfusion Disorders (CAD, MI, HF, Hypertension & PVD)", focused on: peripheral arterial disease; venous thrombosis and varicose veins
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: dehydration and isotonic deficit; fluid overload
  - 1 situation on "Fluid & Electrolyte Imbalances (Dehydration, Na+, K+, Ca2+ & Mg2+)", focused on: IV fluid types and tonicity; hyponatremia and hypernatremia
  - 1 situation on "Acid-Base Balance & Arterial Blood Gas (ABG) Interpretation", focused on: respiratory acidosis; respiratory alkalosis
  - 1 situation on "Infectious & Inflammatory Disorders (Hepatitis, HIV/AIDS, COVID-19, IBD & Guillain-Barré)", focused on: Guillain-Barré syndrome; Crohn disease
  - 1 situation on "Oncology & Cellular Aberrations (Breast, Lung, GI, Leukemia & Chemotherapy/Radiation)", focused on: oncologic emergencies; pain and palliative care
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: incident reports and root cause analysis; research in med-surg practice
  - 1 situation on "Client Health Education & Quality Improvement in Med-Surg (Medication Safety, Falls & Research)", focused on: policies, procedures and quality indicators; infection prevention bundles

Angle notes: for fluid overload, keep to ward assessment and diuretic care; NP5 slice b covers heart failure exacerbation in critical care. For research, keep to med-surg practice; NP1 slice b covers community research.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b10-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b11-np3-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b11-np3-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b11-np3-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
