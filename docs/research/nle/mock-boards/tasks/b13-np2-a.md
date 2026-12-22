You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 13, paper NP2, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b13-np2-a.json  (situation ids np2-s01 to np2-s10)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: psychological adaptation in pregnancy; danger signs of pregnancy
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: cardinal movements; fetal heart monitoring patterns
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: postpartum exercise and discharge teaching; RA 10354 and informed choice
  - 1 situation on "High-Risk Pregnancy & Antepartum Complications (PIH, GDM, Placenta Previa & Abruptio)", focused on: preeclampsia and magnesium sulfate; eclampsia seizure care
  - 1 situation on "Reproductive Health, Menstrual Cycle, Infertility & Genetic Disorders", focused on: menstrual cycle phases and hormones; fertilization and implantation
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Freud psychosexual stages; Erikson psychosocial stages
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: newborn assessment and Apgar; newborn reflexes
  - 1 situation on "At-Risk Neonates & Congenital Anomalies (Hyperbilirubinemia, CHD, Cleft, Hirschsprung & Hydrocephalus)", focused on: cleft lip and palate; clubfoot
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: rheumatic fever; dengue in children
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: HPV and adolescent STIs; adolescent anxiety and depression

Angle notes: for Erikson, apply him to child and adolescent growth; NP5 slice b covers psychiatric care. For dengue, keep to children in hospital; NP1 slice a covers community control.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. Then, for every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for the key term of its keyed answer (a drug, sign, rule, number or technique). If an earlier board already keyed the same fact, choose a different, less common fact. In your notes file, list each item's key term and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b12-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b13-np2-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b13-np2-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b13-np2-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
