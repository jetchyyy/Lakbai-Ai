You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 11, paper NP4, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b11-np4-b.json  (situation ids np4-s11 to np4-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: enteral tube feeding; TPN and lipids
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: hernias; diverticulitis
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: HbA1c and glucose monitoring; diabetes in older adults
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: Cushing syndrome; pheochromocytoma
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: spinal cord injury and autonomic dysreflexia; seizures and status epilepticus
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: compartment syndrome; fat embolism
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: eye medications and instillation; otitis media and externa
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: delegation and assignment; documentation and reporting
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: SBAR handoff; professional development and CPD (RA 10912)
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: Benner novice to expert; legal aspects: consent, confidentiality, data privacy

Angle notes: for seizures and status epilepticus, keep to ward seizure care and precautions; NP5 slice b covers status epilepticus in critical care. For spinal cord injury, focus on autonomic dysreflexia and ward care; NP5 slice a covers the acute emergency phase. For delegation, keep to ward assignment to nursing attendants. Boards 9 and 10 used SBAR components, CPD and Benner; test different facts.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b10-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b11-np4-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b11-np4-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b11-np4-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
