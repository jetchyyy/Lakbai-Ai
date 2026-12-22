You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 12, paper NP1, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b12-np1-b.json  (situation ids np1-s11 to np1-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP1.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Communicable Diseases (Control, Eradication, Vector-Borne & TB/HIV)", focused on: food and waterborne diseases (typhoid, cholera, hepatitis A); notifiable disease reporting (RA 11332, PIDSR)
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: family APGAR; family nursing care plan writing
  - 1 situation on "Family Nursing Process (Normal & At-Risk Families, Home Visit & Bag Technique)", focused on: families at risk: teenage pregnancy, substance use; family health contracting and evaluation
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: Garantisadong Pambata and deworming; maternal care in the community (ANC, Td, birth plan)
  - 1 situation on "Maternal, Child & Priority Population Programs (NIP/EPI, IMCI & Nutrition)", focused on: adolescent health and youth-friendly services; responsible parenthood and family planning in the barangay
  - 1 situation on "Primary Health Care, SDGs & Referral System (HCPNs)", focused on: referral system and feedback slip; intersectoral collaboration
  - 1 situation on "Community Diagnosis, COPAR & Epidemiology / Vital Statistics", focused on: COPAR phases; epidemiologic triangle and natural history
  - 1 situation on "Disaster Nursing, Environmental Health & School / Occupational Nursing", focused on: START triage and mass casualty; water supply levels and disinfection
  - 1 situation on "Health Information Systems, FHSIS Recording & Reporting", focused on: monthly, quarterly and annual reports; eHealth, data privacy (RA 10173)
  - 1 situation on "Health Education, Nursing Research & Ethico-Legal Rules in CHN (RA 7305)", focused on: health education principles and learning domains; teaching methods by age and literacy

Angle notes: board 11 NP1 slice a used family APGAR, FNCP, families at risk, Garantisadong Pambata, adolescent services and health education; use new cases and test different facts.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle. Before your final checker run, go through your 50 keyed answers one by one against used-facts.md and replace any item whose keyed answer matches a listed fact. In your notes file, add a line saying you did this check.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b11-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b12-np1-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b12-np1-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b12-np1-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
