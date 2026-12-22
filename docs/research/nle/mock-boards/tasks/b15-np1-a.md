You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 15, paper NP1, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b15-np1-a.json  (situation ids np1-s01 to np1-s10)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP1.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Non-Communicable Diseases (Prevention, Risk Factors & DOH Programs)", focused on: oral health and dental programs; healthy lifestyle settings (schools, workplaces)
  - 1 situation on "Non-Communicable Diseases (Prevention, Risk Factors & DOH Programs)", focused on: cardiovascular risk factors (modifiable vs non-modifiable); NCD medication adherence and follow-up
  - 1 situation on "Communicable Diseases (Control, Eradication, Vector-Borne & TB/HIV)", focused on: measles and outbreak response; leprosy (MDT, classification)
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: home visit planning and priority; bag technique
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: family coping index; Duvall family life cycle tasks
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: IMCI pneumonia and fever; nutrition: OPT Plus, stunting and wasting
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: micronutrient supplementation (Vit A, iron, iodine); breastfeeding and IYCF (RA 10028, Milk Code)
  - 1 situation on "Philippine Health Care Delivery System, DOH & Universal Health Care (RA 11223)", focused on: health care provider networks; health human resources and BHWs (RA 7883)
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: nursing research process and designs; evidence hierarchy and research utilization
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: research ethics and informed consent; RA 7305 Magna Carta of Public Health Workers

Angle notes: this is board 15, the hardest board; these sub-topics were used on many earlier boards and most standard textbook facts are already keyed (see used-facts.md). Build every item around a specific, less common fact: a named sign or test, a drug's specific monitoring rule or interaction, a number or time interval, a less common complication, or a specific teaching point. Research appears here and in NP3-b: keep yours to community and public-health research (sampling in barangay surveys, ethics of community studies). Research ethics consent here is for adult community participants; consent of minors belongs to NP2-a.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. For every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for two or three different key words of its keyed fact (not only one exact phrase). If an earlier board already keyed the same fact, choose another. In your notes file, list each item's key words and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b14-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b15-np1-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b15-np1-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b15-np1-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.