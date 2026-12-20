You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 5, paper NP1, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b05-np1-b.json  (situation ids np1-s11 to np1-s20)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (15-22 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP1.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Communicable Diseases (Control, Eradication, Vector-Borne & TB/HIV)", focused on: schistosomiasis (snail control, praziquantel); HIV/STI (RA 11166, testing, PrEP/PEP)
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: family health tasks (Maglaya levels); typology of family nursing problems
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: problem prioritization criteria; family structure, genogram and ecomap
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: NIP vaccine schedule and contraindications; cold chain and vial handling
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: IMCI danger signs and classification; IMCI diarrhea and dehydration plans
  - 1 situation on "Primary Health Care, SDGs & Referral System (HCPNs)", focused on: intersectoral collaboration; community participation and self-reliance
  - 1 situation on "Community Diagnosis, COPAR & Epidemiology / Vital Statistics", focused on: COPAR phases; epidemiologic triangle and natural history
  - 1 situation on "Disaster Nursing, Environmental Health & School / Occupational Nursing", focused on: START triage and mass casualty; water supply levels and disinfection
  - 1 situation on "Health Information Systems, FHSIS Recording & Reporting", focused on: eHealth, data privacy (RA 10173); health indicators and data use for planning
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: RA 9173 scope of community nursing practice; ethico-legal issues in community care

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b04-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for data privacy (RA 10173), keep it to community health records and eHealth reporting (e.g., FHSIS, barangay records); do not write the 'photo posted on social media' case, which earlier boards already used. NP4 slice b covers ward-level confidentiality.

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b05-np1-b.json --hard 0.30 --hard-max 0.45 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b05-np1-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
