You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 7, paper NP1, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b07-np1-b.json  (situation ids np1-s11 to np1-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP1.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Communicable Diseases (Control, Eradication, Vector-Borne & TB/HIV)", focused on: leptospirosis (exposure, Weil disease); rabies (exposure categories, PEP)
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: home visit planning and priority; bag technique
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: family coping index; Duvall family life cycle tasks
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: IMCI pneumonia and fever; nutrition: OPT Plus, stunting and wasting
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: micronutrient supplementation (Vit A, iron, iodine); breastfeeding and IYCF (RA 10028, Milk Code)
  - 1 situation on "Primary Health Care, SDGs & Referral System (HCPNs)", focused on: referral system and feedback slip; intersectoral collaboration
  - 1 situation on "Community Diagnosis, COPAR & Epidemiology / Vital Statistics", focused on: demography and population pyramid; descriptive vs analytic studies, outbreak investigation
  - 1 situation on "Disaster Nursing, Environmental Health & School / Occupational Nursing", focused on: occupational health and safety (RA 11058); environmental health hazards (heat, air pollution)
  - 1 situation on "Health Information Systems, FHSIS Recording & Reporting", focused on: monthly, quarterly and annual reports; eHealth, data privacy (RA 10173)
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: health education principles and learning domains; teaching methods by age and literacy

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b06-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for data privacy, keep to community records and eHealth; do not write the 'photo posted on social media' case (earlier boards used it).

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b07-np1-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b07-np1-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
