You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 10, paper NP5, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b10-np5-b.json  (situation ids np5-s11 to np5-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: stress and GAS; neurotransmitters and brain
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: major depression; bipolar disorder and mania
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: anorexia nervosa; bulimia nervosa
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: communicating with suicidal client; communicating with aggressive client
  - 1 situation on "Psychopharmacology & Somatic/Milieu Treatment Modalities (Antipsychotics, Lithium, ECT)", focused on: anxiolytics and benzodiazepines; ECT care
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: acute coronary syndrome; cardiogenic shock
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: DKA in ICU; HHS in ICU
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: acute kidney injury; hyperkalemia emergency
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: CPR machines and defibrillators; ABG analyzer and sampling
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: TPN and central lines; telemetry and monitoring equipment

Angle notes: board 9 NP5 slice a used communicating with suicidal and aggressive clients and TPN/central lines and telemetry; use new cases and test different facts. For DKA and HHS, keep to the ICU; NP4 slices cover ward care. For AKI and hyperkalemia, keep to critical care (CRRT indications, emergency treatment); NP3 slices cover the ward.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b09-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b10-np5-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b10-np5-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b10-np5-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
