You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 5, paper NP4, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b05-np4-a.json  (situation ids np4-s01 to np4-s10)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (15-22 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: malnutrition assessment and BMI; obesity and bariatric care
  - 1 situation on "Oral, Esophageal & Gastric Disorders (GERD, Hiatal Hernia, PUD & Gastritis)", focused on: upper GI bleeding; NGT and gastric lavage
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: colostomy and ileostomy care; hemorrhoids and anorectal disorders
  - 1 situation on "Hepatobiliary & Exocrine Pancreatic Disorders (Cirrhosis, Hepatic Encephalopathy, Cholecystitis & Pancreatitis)", focused on: cirrhosis and ascites; hepatic encephalopathy
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: HHS; diabetic foot and neuropathy
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: hypoparathyroidism and tetany; Addison disease
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: spinal cord injury and autonomic dysreflexia; seizures and status epilepticus
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: compartment syndrome; fat embolism
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: eye trauma and chemical burns; conjunctivitis and eye infections
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: delegation and assignment; documentation and reporting

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b04-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for upper GI bleeding, keep to ward care of a peptic ulcer bleed (signs, NGT, lavage, monitoring); NP5 slice b covers massive variceal hemorrhage in critical care. For delegation, focus on what can be delegated to nursing attendants and the five rights of delegation; NP3 slice b covers staffing and skill mix.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b05-np4-a.json --hard 0.30 --hard-max 0.45 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b05-np4-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
