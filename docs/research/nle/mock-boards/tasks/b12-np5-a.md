You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 12, paper NP5, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b12-np5-a.json  (situation ids np5-s01 to np5-s10)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP5.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Mental Health Delivery System in the Philippines, RA 11036 & Therapeutic Models", focused on: Sullivan and Peplau interpersonal models; cognitive models (Piaget, Beck)
  - 1 situation on "Psychopathology: Schizophrenia, Mood, Anxiety, Personality & Substance Disorders", focused on: antisocial personality; alcohol use and withdrawal
  - 1 situation on "Psychopathology: Cognitive, Eating, Childhood/Adolescent Disorders & Domestic Violence", focused on: sexual disorders and gender dysphoria; domestic violence and VAWC (RA 9262)
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: transference and countertransference; communicating with hallucinating client
  - 1 situation on "Therapeutic Nurse-Client Relationship & Therapeutic Communication", focused on: communicating with suicidal client; communicating with aggressive client
  - 1 situation on "WHO mhGAP Priorities & Crisis/Suicide Intervention (DEP, PTSD, PSY, EPI, ID, SUI)", focused on: crisis intervention phases; suicide risk assessment and precautions
  - 1 situation on "Acute Biologic Crisis: Ventilatory & Tissue Perfusion Emergencies (ARDS, PE, ACS, Shock & Arrhythmias)", focused on: ARDS; pulmonary embolism
  - 1 situation on "Acute Biologic Crisis: Elimination, Perception & Multi-System Failure (GI Bleed, DKA/HHS, AKI, SIRS & MODS)", focused on: abdominal compartment syndrome; acute liver failure
  - 1 situation on "High-Acuity Trauma & Environmental Emergencies (ABCDE, Cardiac Arrest, Burns, Poisoning & Heat/Drowning)", focused on: poisoning and overdose; lightning and diving injuries
  - 1 situation on "Psychiatric Documentation, Interprofessional Collaboration & Critical Care Equipment", focused on: CPR machines and defibrillators; ABG analyzer and sampling

Angle notes: for Sullivan, apply him to psychiatric clients. For poisoning and overdose, keep to adult critical care (antidotes, toxidromes) with facts not in used-facts.md. For pulmonary embolism, keep to critical care (massive PE, thrombolysis). For the ABG analyzer and sampling, every common error is already in used-facts.md; ask about the Allen test, sample labeling, or temperature correction instead.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle. Before your final checker run, go through your 50 keyed answers one by one against used-facts.md and replace any item whose keyed answer matches a listed fact. In your notes file, add a line saying you did this check.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b11-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b12-np5-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b12-np5-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b12-np5-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
