You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 5, paper NP5, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b05-np5-a.json  (situation ids np5-s01 to np5-s10)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (15-22 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: RA 11036 rights and services; mental health care delivery system
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: generalized anxiety and panic; OCD
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: ADHD; autism spectrum in psychiatric care
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: non-therapeutic responses; self-awareness and boundaries
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: transference and countertransference; communicating with hallucinating client
  - 1 situation on "WHO mhGAP Priorities & Crisis/Suicide Intervention (DEP, PTSD, PSY, EPI, ID, SUI)", focused on: mhGAP depression; mhGAP psychosis
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: acute coronary syndrome; cardiogenic shock
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: sepsis and septic shock; SIRS and MODS
  - 1 situation on "High-Acuity Trauma & Environmental Emergencies (ABCDE, Cardiac Arrest, Burns, Poisoning & Heat/Drowning)", focused on: heat stroke; near drowning
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: ventilator and alarms; dialysis machines and CRRT

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b04-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b05-np5-a.json --hard 0.30 --hard-max 0.45 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b05-np5-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
