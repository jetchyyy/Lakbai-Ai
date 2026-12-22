You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 14, paper NP4, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b14-np4-a.json  (situation ids np4-s01 to np4-s10)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP4.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Nutrition, Malnutrition, Obesity & Enteral/Parenteral Support", focused on: refeeding syndrome; therapeutic diets
  - 1 situation on "Oral, Esophageal & Gastric Disorders (GERD, Hiatal Hernia, PUD & Gastritis)", focused on: achalasia; gastric cancer and gastrectomy
  - 1 situation on "Intestinal Mobility, Malabsorption & Obstructive Bowel Disorders (Appendicitis, Ileus, Hernia & Ostomies)", focused on: hernias; diverticulitis
  - 1 situation on "Hepatobiliary & Exocrine Pancreatic Disorders (Cirrhosis, Hepatic Encephalopathy, Cholecystitis & Pancreatitis)", focused on: hepatitis care; cholecystitis and cholelithiasis
  - 1 situation on "Diabetes Mellitus & Metabolic Disorders (Insulin, Oral Agents, DKA, HHS & Hypoglycemia)", focused on: Somogyi and dawn phenomena; HbA1c and glucose monitoring
  - 1 situation on "Endocrine Hypo- & Hyper-Function Disorders (Thyroid, Parathyroid, Adrenal & Pituitary)", focused on: hypoparathyroidism and tetany; Addison disease
  - 1 situation on "Neurologic Disorders (CVA/Stroke, Degenerative, Seizures, Traumatic Brain & Spinal Cord Injury)", focused on: stroke (ischemic and hemorrhagic); increased ICP
  - 1 situation on "Musculoskeletal Disorders & Modalities (Fractures, Osteoporosis, Osteomyelitis, Casts, Splints & Traction)", focused on: fractures and immobilization; cast care
  - 1 situation on "Sensory Disorders: Vision & Hearing/Balance (Cataract, Glaucoma, Retinal Detachment & Ménière's)", focused on: eye trauma and chemical burns; conjunctivitis and eye infections
  - 1 situation on "Health Education, Collaboration, Documentation & Professional Development in Med-Surg", focused on: SBAR handoff; professional development and CPD (RA 10912)

Angle notes: this is board 14; these sub-topics were used on several earlier boards and most standard textbook facts are already keyed (see used-facts.md). Build every item around a specific, less common fact: a named sign or test, a drug's specific monitoring rule or interaction, a number or time interval, a less common complication, or a specific teaching point. 

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. For every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for two or three different key words of its keyed fact (not only one exact phrase). If an earlier board already keyed the same fact, choose another. In your notes file, list each item's key words and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b13-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b14-np4-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b14-np4-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b14-np4-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
