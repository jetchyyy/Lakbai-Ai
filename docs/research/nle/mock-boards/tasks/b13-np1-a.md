You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 13, paper NP1, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b13-np1-a.json  (situation ids np1-s01 to np1-s10)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP1.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Non-Communicable Diseases (Prevention, Risk Factors & DOH Programs)", focused on: hypertension screening and PhilPEN risk assessment; diabetes screening and lifestyle counseling
  - 1 situation on "Non-Communicable Diseases (Prevention, Risk Factors & DOH Programs)", focused on: cancer screening (VIA, breast exam, colorectal); tobacco control (RA 9211) and smoking cessation
  - 1 situation on "Communicable Diseases (Control, Eradication, Vector-Borne & TB/HIV)", focused on: tuberculosis case finding and DOTS; dengue (4S, warning signs, vector control)
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: family health tasks (Maglaya levels); typology of family nursing problems
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: problem prioritization criteria; family structure, genogram and ecomap
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: NIP vaccine schedule and contraindications; cold chain and vial handling
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: IMCI danger signs and classification; IMCI diarrhea and dehydration plans
  - 1 situation on "Philippine Health Care Delivery System, DOH & Universal Health Care (RA 11223)", focused on: health human resources and BHWs (RA 7883); DOH structure and levels of care
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: behavior change models (health belief, stages of change); evaluating health teaching
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: nursing research process and designs; evidence hierarchy and research utilization

Angle notes: board 10 NP1 slice a used this same sub-topic list; test different facts. For dengue, keep to community control (4S, case finding); NP2 slice a covers dengue in children. For hypertension, keep to community screening; NP3 slice b and NP5 slice b cover hospital care. For research, keep to community studies; NP3 slice a covers med-surg research.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. Then, for every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for the key term of its keyed answer (a drug, sign, rule, number or technique). If an earlier board already keyed the same fact, choose a different, less common fact. In your notes file, list each item's key term and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b12-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b13-np1-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b13-np1-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b13-np1-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
