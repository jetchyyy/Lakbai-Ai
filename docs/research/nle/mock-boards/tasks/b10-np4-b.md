You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 10, paper NP4, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b10-np4-b.json  (situation ids np4-s11 to np4-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: vitamin deficiencies; dysphagia and aspiration prevention
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: constipation and diarrhea management; colorectal screening
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: HHS; diabetic foot and neuropathy
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: thyroidectomy care; hyperparathyroidism
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: Guillain-Barré (neuro care); stroke (ischemic and hemorrhagic)
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: carpal tunnel; fractures and immobilization
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: retinal detachment; macular degeneration
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: SBAR handoff; professional development and CPD (RA 10912)
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: Benner novice to expert; legal aspects: consent, confidentiality, data privacy
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: nursing ethics in med-surg; quality improvement projects

Angle notes: board 9 NP4 slice a used SBAR, CPD (RA 10912), and NP4 slice b used Benner, data privacy, ethics and QI; use new cases and test different facts (for example, do not repeat the CPD first-renewal exemption). For HHS, keep to ward care; NP5 slice b covers HHS in the ICU. For data privacy, do not write the 'photo posted on social media' case.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b09-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b10-np4-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b10-np4-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b10-np4-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
