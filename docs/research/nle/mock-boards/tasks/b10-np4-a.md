You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 10, paper NP4, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b10-np4-a.json  (situation ids np4-s01 to np4-s10)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: refeeding syndrome; therapeutic diets
  - 1 situation on "Oral, Esophageal & Gastric Disorders (GERD, Hiatal Hernia, PUD & Gastritis)", focused on: upper GI bleeding; NGT and gastric lavage
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: colostomy and ileostomy care; hemorrhoids and anorectal disorders
  - 1 situation on "Hepatobiliary & Exocrine Pancreatic Disorders (Cirrhosis, Hepatic Encephalopathy, Cholecystitis & Pancreatitis)", focused on: hepatitis care; cholecystitis and cholelithiasis
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: hypoglycemia management; DKA
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: hypothyroidism and myxedema coma; hyperthyroidism and thyroid storm
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: brain tumor; peripheral neuropathy and Bell palsy
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: crutches, canes and walkers; back pain and work-related disorders
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: cataract; glaucoma
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: delegation and assignment; documentation and reporting

Angle notes: for DKA, keep to ward management (fluids, insulin drip, potassium); NP5 slice b covers DKA in the ICU. For delegation, keep to ward assignment to nursing attendants; NP3 slice a covers staffing patterns.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b09-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b10-np4-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b10-np4-a.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b10-np4-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
