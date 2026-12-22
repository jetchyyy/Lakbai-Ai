You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 13, paper NP5, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b13-np5-a.json  (situation ids np5-s01 to np5-s10)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: RA 11036 rights and services; mental health care delivery system
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: schizophrenia positive symptoms; schizophrenia negative symptoms
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: delirium vs dementia; Alzheimer care
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: termination phase; therapeutic communication techniques
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: non-therapeutic responses; self-awareness and boundaries
  - 1 situation on "WHO mhGAP Priorities & Crisis/Suicide Intervention (DEP, PTSD, PSY, EPI, ID, SUI)", focused on: mhGAP depression; mhGAP psychosis
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: pneumothorax in ICU; acute coronary syndrome
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: hyperkalemia emergency; acute ischemic stroke
  - 1 situation on "High-Acuity Trauma & Environmental Emergencies (ABCDE, Cardiac Arrest, Burns, Poisoning & Heat/Drowning)", focused on: primary survey ABCDE; foreign body airway obstruction
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: interprofessional collaboration; delegation in critical care

Angle notes: therapeutic communication is heavily used (see the techniques listed in used-facts.md); test termination-phase tasks, non-therapeutic responses or boundary facts not yet keyed. For hyperkalemia, keep to the emergency (ECG and drugs). For delegation, keep to critical care.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. Then, for every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for the key term of its keyed answer (a drug, sign, rule, number or technique). If an earlier board already keyed the same fact, choose a different, less common fact. In your notes file, list each item's key term and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b12-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b13-np5-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b13-np5-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b13-np5-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
