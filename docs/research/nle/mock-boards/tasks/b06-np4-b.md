You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 6, paper NP4, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b06-np4-b.json  (situation ids np4-s11 to np4-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: vitamin deficiencies; dysphagia and aspiration prevention
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: hernias; diverticulitis
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: type 1 vs type 2 diabetes; insulin types, mixing and storage
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: acromegaly and pituitary tumors; corticosteroid therapy teaching
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: meningitis; brain tumor
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: amputation; crutches, canes and walkers
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: hearing loss and communication; vertigo and balance
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: delegation and assignment; documentation and reporting
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: SBAR handoff; professional development and CPD (RA 10912)
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: Benner novice to expert; legal aspects: consent, confidentiality, data privacy

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b05-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for delegation, keep to ward assignment to nursing attendants and LPN-level staff; NP5 slice b covers delegation in critical care. For data privacy, do not write the 'photo posted on social media' case (earlier boards used it).

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b06-np4-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b06-np4-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
