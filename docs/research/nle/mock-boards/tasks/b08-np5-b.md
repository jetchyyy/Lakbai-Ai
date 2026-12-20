You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 8, paper NP5, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b08-np5-b.json  (situation ids np5-s11 to np5-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: stress and GAS; neurotransmitters and brain
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: PTSD; borderline personality
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: conduct disorder; intellectual disability
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: transference and countertransference; communicating with hallucinating client
  - 1 situation on "Psychopharmacology & Somatic/Milieu Treatment Modalities (Antipsychotics, Lithium, ECT)", focused on: antidepressants (SSRI, TCA, MAOI); serotonin syndrome
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: dysrhythmias and defibrillation; cardiac tamponade
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: HHS in ICU; acute kidney injury
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: hyperkalemia emergency; acute ischemic stroke
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: ventilator and alarms; dialysis machines and CRRT
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: CPR machines and defibrillators; ABG analyzer and sampling

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b07-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for dysrhythmias, defibrillation and CPR machines, focus on shockable rhythms, defibrillator and mechanical CPR device safety and checks; NP5 slice a covers the BLS/ACLS sequence and NP3 slice a covers basic rhythm recognition.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b08-np5-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b08-np5-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
