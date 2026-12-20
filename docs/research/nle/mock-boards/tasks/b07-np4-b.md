You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 7, paper NP4, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b07-np4-b.json  (situation ids np4-s11 to np4-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: enteral tube feeding; TPN and lipids
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: colostomy and ileostomy care; hemorrhoids and anorectal disorders
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: DKA; HHS
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: thyroidectomy care; hyperparathyroidism
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: stroke (ischemic and hemorrhagic); increased ICP
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: fractures and immobilization; cast care
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: retinal detachment; macular degeneration
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: health education in med-surg; collaboration and interprofessional teams
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: delegation and assignment; documentation and reporting
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: SBAR handoff; professional development and CPD (RA 10912)

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b06-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for TPN and lipids, keep to ward administration; NP5 slice b covers central-line complications. For delegation, keep to ward assignment to nursing attendants; NP3 slice a covers staffing patterns. For thyroidectomy care, keep to post-operative care; NP4 slice a covers medical thyroid disorders.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b07-np4-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b07-np4-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
