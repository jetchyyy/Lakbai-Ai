You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 7, paper NP5, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b07-np5-b.json  (situation ids np5-s11 to np5-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: psychoanalytic model and defense mechanisms; Erikson and developmental model
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: major depression; bipolar disorder and mania
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: anorexia nervosa; bulimia nervosa
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: orientation phase; working phase
  - 1 situation on "Psychopharmacology & Somatic/Milieu Treatment Modalities (Antipsychotics, Lithium, ECT)", focused on: NMS; clozapine monitoring
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: pneumothorax in ICU; acute coronary syndrome
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: SIRS and MODS; acute GI bleeding
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: abdominal compartment syndrome; acute liver failure
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: TPN and central lines; telemetry and monitoring equipment
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: psychiatric documentation; charting methods (SOAPIE, DAR, PIE)

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b06-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for Erikson, apply the stages to adult psychiatric clients; NP2 slice a covers Erikson in children. For acute coronary syndrome, write the emergency angle (STEMI recognition, door-to-balloon, reperfusion); NP3 slice a covers ward care of CAD and MI. For SIRS and MODS, write organ-failure progression; NP5 slice a covers the sepsis bundle. For TPN and central lines, focus on central-line complications; NP4 slice b covers TPN on the ward.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b07-np5-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b07-np5-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
