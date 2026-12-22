You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 12, paper NP1, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b12-np1-a.json  (situation ids np1-s01 to np1-s10)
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
  - 1 situation on "Philippine Health Care Delivery System, DOH & Universal Health Care (RA 11223)", focused on: devolution (RA 7160) and local health boards; health care provider networks
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: research ethics and informed consent; RA 7305 Magna Carta of Public Health Workers
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: RA 9173 scope of community nursing practice; ethico-legal issues in community care

Angle notes: board 9 NP1 slice a used most of these sub-topics; use new cases and test different facts. Boards 8-10 used four RA 7305 provisions (see used-facts.md); ask about another one or about research ethics instead.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle. Before your final checker run, go through your 50 keyed answers one by one against used-facts.md and replace any item whose keyed answer matches a listed fact. In your notes file, add a line saying you did this check.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b11-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b12-np1-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b12-np1-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b12-np1-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
