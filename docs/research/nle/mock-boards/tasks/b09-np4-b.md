You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 9, paper NP4, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b09-np4-b.json  (situation ids np4-s11 to np4-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: enteral tube feeding; TPN and lipids
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: IBS; malabsorption and celiac disease
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: insulin types, mixing and storage; oral hypoglycemic agents
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: acromegaly and pituitary tumors; corticosteroid therapy teaching
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: Alzheimer disease and dementia; meningitis
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: osteoarthritis and joint replacement; amputation
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: hearing loss and communication; vertigo and balance
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: Benner novice to expert; legal aspects: consent, confidentiality, data privacy
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: nursing ethics in med-surg; quality improvement projects
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: health education in med-surg; collaboration and interprofessional teams

Angle notes: for TPN, write ward administration and complications; NP5 slice a covers TPN central lines in critical care. For data privacy, do not write the 'photo posted on social media' case (earlier boards used it). For collaboration, keep to med-surg ward teams; NP5 slice b covers critical care.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b08-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b09-np4-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b09-np4-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b09-np4-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
