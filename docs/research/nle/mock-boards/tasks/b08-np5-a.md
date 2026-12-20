You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 8, paper NP5, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b08-np5-a.json  (situation ids np5-s01 to np5-s10)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: Sullivan and Peplau interpersonal models; cognitive models (Piaget, Beck)
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: generalized anxiety and panic; OCD
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: ADHD; autism spectrum in psychiatric care
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: termination phase; therapeutic communication techniques
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: non-therapeutic responses; self-awareness and boundaries
  - 1 situation on "WHO mhGAP Priorities & Crisis/Suicide Intervention (DEP, PTSD, PSY, EPI, ID, SUI)", focused on: crisis intervention phases; suicide risk assessment and precautions
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: cardiogenic shock; hypertensive crisis
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: acute pancreatitis; DKA in ICU
  - 1 situation on "High-Acuity Trauma & Environmental Emergencies (ABCDE, Cardiac Arrest, Burns, Poisoning & Heat/Drowning)", focused on: cardiac arrest and CPR; burns and Parkland formula
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: interprofessional collaboration; delegation in critical care

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b07-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for autism, write the psychiatric-care angle (behavioral crises, communication, caregiver strain); NP2 slice a covers early pediatric signs. For Sullivan, apply his interpersonal theory to psychiatric clients. For cardiac arrest and CPR, write the BLS/ACLS sequence and team roles; NP5 slice b covers defibrillator equipment and shockable rhythms. For burns and Parkland, use a new case and a new angle from earlier boards (for example, adjusting for delayed arrival or titrating to urine output). For delegation, keep to critical care.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b08-np5-a.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b08-np5-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
