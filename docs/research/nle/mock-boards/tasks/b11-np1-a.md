You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 11, paper NP1, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b11-np1-a.json  (situation ids np1-s01 to np1-s10)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP1.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Non-Communicable Diseases (Prevention, Risk Factors & DOH Programs)", focused on: obesity, salt and physical activity programs; chronic lung disease (COPD/asthma) in the community
  - 1 situation on "Non-Communicable Diseases (Prevention, Risk Factors & DOH Programs)", focused on: mental health and NCD integration; elderly care and RA 9994 benefits
  - 1 situation on "Communicable Diseases (Control, Eradication, Vector-Borne & TB/HIV)", focused on: malaria (vector, diagnosis, G6PD); filariasis (night smear, mass drug administration)
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: family APGAR; family nursing care plan writing
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: families at risk: teenage pregnancy, substance use; family health contracting and evaluation
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: Garantisadong Pambata and deworming; maternal care in the community (ANC, Td, birth plan)
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: adolescent health and youth-friendly services; responsible parenthood and family planning in the barangay
  - 1 situation on "Philippine Health Care Delivery System, DOH & Universal Health Care (RA 11223)", focused on: DOH structure and levels of care; UHC Act (RA 11223) and PhilHealth
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: health education principles and learning domains; teaching methods by age and literacy
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: behavior change models (health belief, stages of change); evaluating health teaching

Angle notes: board 8 NP1 slice a used this same sub-topic list; use new cases and test different facts. For health education, keep to community teaching; NP4 slice a covers teaching in med-surg.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b10-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b11-np1-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b11-np1-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b11-np1-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
