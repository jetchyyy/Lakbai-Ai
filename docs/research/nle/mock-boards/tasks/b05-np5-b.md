You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 5, paper NP5, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b05-np5-b.json  (situation ids np5-s11 to np5-s20)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (15-22 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: psychoanalytic model and defense mechanisms; Erikson and developmental model
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: PTSD; borderline personality
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: conduct disorder; intellectual disability
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: communicating with suicidal client; communicating with aggressive client
  - 1 situation on "Psychopharmacology & Somatic/Milieu Treatment Modalities (Antipsychotics, Lithium, ECT)", focused on: ECT care; milieu and behavior therapy
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: hypertensive crisis; dysrhythmias and defibrillation
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: acute GI bleeding; abdominal compartment syndrome
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: acute liver failure; acute pancreatitis
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: CPR machines and defibrillators; ABG analyzer and sampling
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: TPN and central lines; telemetry and monitoring equipment

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b04-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for dysrhythmias and defibrillation, write unstable rhythms needing defibrillation or synchronized cardioversion; NP3 slice a covers basic rhythm recognition. For CPR machines and defibrillators, focus on equipment checks and safety, not the same rhythm decisions. For acute GI bleeding, write massive variceal hemorrhage (balloon tamponade, massive transfusion, octreotide); NP4 slice a covers ward care of an ulcer bleed. For TPN and central lines, focus on central-line complications (air embolism, CLABSI, occlusion, line placement checks); NP4 slice b covers TPN administration on the ward. Communicating with suicidal and aggressive clients was in Board 4; use new cases and new angles.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b05-np5-b.json --hard 0.30 --hard-max 0.45 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b05-np5-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
