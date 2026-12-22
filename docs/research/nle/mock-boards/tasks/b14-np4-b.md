You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 14, paper NP4, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b14-np4-b.json  (situation ids np4-s11 to np4-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: vitamin deficiencies; dysphagia and aspiration prevention
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: IBS; malabsorption and celiac disease
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: diabetes in older adults; type 1 vs type 2 diabetes
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: Cushing syndrome; pheochromocytoma
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: head injury; spinal cord injury and autonomic dysreflexia
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: traction; compartment syndrome
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: eye medications and instillation; otitis media and externa
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: Benner novice to expert; legal aspects: consent, confidentiality, data privacy
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: nursing ethics in med-surg; quality improvement projects
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: health education in med-surg; collaboration and interprofessional teams

Angle notes: this is board 14; these sub-topics were used on several earlier boards and most standard textbook facts are already keyed (see used-facts.md). Build every item around a specific, less common fact: a named sign or test, a drug's specific monitoring rule or interaction, a number or time interval, a less common complication, or a specific teaching point. 

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. For every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for two or three different key words of its keyed fact (not only one exact phrase). If an earlier board already keyed the same fact, choose another. In your notes file, list each item's key words and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b13-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b14-np4-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b14-np4-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b14-np4-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
