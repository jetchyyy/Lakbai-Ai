You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 13, paper NP1, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b13-np1-b.json  (situation ids np1-s11 to np1-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP1.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Communicable Diseases (Control, Eradication, Vector-Borne & TB/HIV)", focused on: leptospirosis (exposure, Weil disease); rabies (exposure categories, PEP)
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: home visit planning and priority; bag technique
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: family coping index; Duvall family life cycle tasks
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: IMCI pneumonia and fever; nutrition: OPT Plus, stunting and wasting
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: micronutrient supplementation (Vit A, iron, iodine); breastfeeding and IYCF (RA 10028, Milk Code)
  - 1 situation on "Primary Health Care, SDGs & Referral System (HCPNs)", focused on: community participation and self-reliance; primary health care principles (Alma-Ata, Astana)
  - 1 situation on "Community Diagnosis, COPAR & Epidemiology / Vital Statistics", focused on: incidence, prevalence and attack rate; vital statistics rates (CBR, CDR, IMR, MMR)
  - 1 situation on "Disaster Nursing, Environmental Health & School / Occupational Nursing", focused on: excreta and solid waste disposal (PD 856, RA 9003); school health services and screening
  - 1 situation on "Health Information Systems, FHSIS Recording & Reporting", focused on: health indicators and data use for planning; FHSIS components and forms
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: research ethics and informed consent; RA 7305 Magna Carta of Public Health Workers

Angle notes: board 10 NP1 slice b used this same sub-topic list; test different facts. RA 7305 has been asked on four boards (see used-facts.md); ask about research ethics instead or a provision not yet used.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. Then, for every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for the key term of its keyed answer (a drug, sign, rule, number or technique). If an earlier board already keyed the same fact, choose a different, less common fact. In your notes file, list each item's key term and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b12-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b13-np1-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b13-np1-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b13-np1-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
