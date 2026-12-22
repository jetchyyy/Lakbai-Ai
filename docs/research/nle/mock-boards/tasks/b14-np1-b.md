You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 14, paper NP1, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b14-np1-b.json  (situation ids np1-s11 to np1-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP1.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Communicable Diseases (Control, Eradication, Vector-Borne & TB/HIV)", focused on: schistosomiasis (snail control, praziquantel); HIV/STI (RA 11166, testing, PrEP/PEP)
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: family health tasks (Maglaya levels); typology of family nursing problems
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: problem prioritization criteria; family structure, genogram and ecomap
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: NIP vaccine schedule and contraindications; cold chain and vial handling
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: IMCI danger signs and classification; IMCI diarrhea and dehydration plans
  - 1 situation on "Primary Health Care, SDGs & Referral System (HCPNs)", focused on: SDG 3 targets; referral system and feedback slip
  - 1 situation on "Community Diagnosis, COPAR & Epidemiology / Vital Statistics", focused on: demography and population pyramid; descriptive vs analytic studies, outbreak investigation
  - 1 situation on "Disaster Nursing, Environmental Health & School / Occupational Nursing", focused on: occupational health and safety (RA 11058); environmental health hazards (heat, air pollution)
  - 1 situation on "Health Information Systems, FHSIS Recording & Reporting", focused on: target client lists and ITRs; monthly, quarterly and annual reports
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: behavior change models (health belief, stages of change); evaluating health teaching

Angle notes: this is board 14; these sub-topics were used on several earlier boards and most standard textbook facts are already keyed (see used-facts.md). Build every item around a specific, less common fact: a named sign or test, a drug's specific monitoring rule or interaction, a number or time interval, a less common complication, or a specific teaching point. 

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. For every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for two or three different key words of its keyed fact (not only one exact phrase). If an earlier board already keyed the same fact, choose another. In your notes file, list each item's key words and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b13-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b14-np1-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b14-np1-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b14-np1-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
