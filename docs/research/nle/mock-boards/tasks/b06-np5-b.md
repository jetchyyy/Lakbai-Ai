You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 6, paper NP5, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b06-np5-b.json  (situation ids np5-s11 to np5-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: stress and GAS; neurotransmitters and brain
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: opioid and methamphetamine use; somatic and conversion disorders
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: child and elder abuse; grief and loss
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: non-therapeutic responses; self-awareness and boundaries
  - 1 situation on "Psychopharmacology & Somatic/Milieu Treatment Modalities (Antipsychotics, Lithium, ECT)", focused on: restraint and seclusion; antipsychotics and EPS
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: ARDS; pulmonary embolism
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: acute kidney injury; hyperkalemia emergency
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: acute ischemic stroke; spinal cord injury
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: interprofessional collaboration; delegation in critical care
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: ventilator and alarms; dialysis machines and CRRT

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b05-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for pulmonary embolism, write massive PE with hemodynamic compromise in critical care (thrombolysis, oxygenation, monitoring); NP3 slice a covers ward recognition. For acute kidney injury and hyperkalemia emergency, write the ICU angle and the emergency treatment sequence; NP3 slice a covers ward recognition. For delegation, keep to critical care; NP4 slice b covers ward delegation. For abuse, take the elder-abuse and psychiatric angle; NP2 slice a covers child abuse on the pediatric ward.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b06-np5-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b06-np5-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
