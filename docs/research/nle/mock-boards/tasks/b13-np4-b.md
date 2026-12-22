You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 13, paper NP4, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b13-np4-b.json  (situation ids np4-s11 to np4-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: enteral tube feeding; TPN and lipids
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: appendicitis; intestinal obstruction and ileus
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: diabetic foot and neuropathy; sick-day rules
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: thyroidectomy care; hyperparathyroidism
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: peripheral neuropathy and Bell palsy; Guillain-Barré (neuro care)
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: back pain and work-related disorders; carpal tunnel
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: retinal detachment; macular degeneration
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: nursing ethics in med-surg; quality improvement projects
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: health education in med-surg; collaboration and interprofessional teams
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: delegation and assignment; documentation and reporting

Angle notes: for sick-day rules, keep to adults; many sick-day facts are in used-facts.md. For delegation, keep to ward assignment to nursing attendants; NP5 slice a covers critical care.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. Then, for every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for the key term of its keyed answer (a drug, sign, rule, number or technique). If an earlier board already keyed the same fact, choose a different, less common fact. In your notes file, list each item's key term and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b12-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b13-np4-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b13-np4-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b13-np4-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
