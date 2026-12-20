You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 6, paper NP1, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b06-np1-b.json  (situation ids np1-s11 to np1-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP1.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Communicable Diseases (Control, Eradication, Vector-Borne & TB/HIV)", focused on: food and waterborne diseases (typhoid, cholera, hepatitis A); notifiable disease reporting (RA 11332, PIDSR)
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: family APGAR; family nursing care plan writing
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: families at risk: teenage pregnancy, substance use; family health contracting and evaluation
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: Garantisadong Pambata and deworming; maternal care in the community (ANC, Td, birth plan)
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: adolescent health and youth-friendly services; responsible parenthood and family planning in the barangay
  - 1 situation on "Primary Health Care, SDGs & Referral System (HCPNs)", focused on: primary health care principles (Alma-Ata, Astana); SDG 3 targets
  - 1 situation on "Community Diagnosis, COPAR & Epidemiology / Vital Statistics", focused on: incidence, prevalence and attack rate; vital statistics rates (CBR, CDR, IMR, MMR)
  - 1 situation on "Disaster Nursing, Environmental Health & School / Occupational Nursing", focused on: excreta and solid waste disposal (PD 856, RA 9003); school health services and screening
  - 1 situation on "Health Information Systems, FHSIS Recording & Reporting", focused on: FHSIS components and forms; target client lists and ITRs
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: nursing research process and designs; evidence hierarchy and research utilization

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b05-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b06-np1-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b06-np1-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
