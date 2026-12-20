You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 7, paper NP4, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b07-np4-a.json  (situation ids np4-s01 to np4-s10)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: malnutrition assessment and BMI; obesity and bariatric care
  - 1 situation on "Oral, Esophageal & Gastric Disorders (GERD, Hiatal Hernia, PUD & Gastritis)", focused on: peptic ulcer disease; gastritis
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: IBS; malabsorption and celiac disease
  - 1 situation on "Hepatobiliary & Exocrine Pancreatic Disorders (Cirrhosis, Hepatic Encephalopathy, Cholecystitis & Pancreatitis)", focused on: pancreatitis; pancreatic cancer
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: oral hypoglycemic agents; hypoglycemia management
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: hypothyroidism and myxedema coma; hyperthyroidism and thyroid storm
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: peripheral neuropathy and Bell palsy; Guillain-Barré (neuro care)
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: back pain and work-related disorders; carpal tunnel
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: cataract; glaucoma
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: nursing ethics in med-surg; quality improvement projects

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b06-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for Guillain-Barré, write neuro care (ascending weakness, vital capacity, swallowing, autonomic signs); NP3 slice b covers the immunologic angle. For thyroid disorders, keep to medical management; NP4 slice b covers post-thyroidectomy care.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b07-np4-a.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b07-np4-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
