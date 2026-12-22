You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 12, paper NP5, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b12-np5-b.json  (situation ids np5-s11 to np5-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: stress and GAS; neurotransmitters and brain
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: opioid and methamphetamine use; somatic and conversion disorders
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: child and elder abuse; grief and loss
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: orientation phase; working phase
  - 1 situation on "Psychopharmacology & Somatic/Milieu Treatment Modalities (Antipsychotics, Lithium, ECT)", focused on: antipsychotics and EPS; NMS
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: acute respiratory failure; mechanical ventilation
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: acute pancreatitis; DKA in ICU
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: HHS in ICU; acute kidney injury
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: TPN and central lines; telemetry and monitoring equipment
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: psychiatric documentation; charting methods (SOAPIE, DAR, PIE)

Angle notes: for child and elder abuse, keep to the psychiatric and elder angle. Boards 8 and 10 used acute pancreatitis (Trousseau, Cullen, lipase) and DKA/HHS facts listed in used-facts.md; test different facts. For TPN and central lines, keep to critical care.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle. Before your final checker run, go through your 50 keyed answers one by one against used-facts.md and replace any item whose keyed answer matches a listed fact. In your notes file, add a line saying you did this check.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b11-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b12-np5-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b12-np5-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b12-np5-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
