You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 11, paper NP2, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b11-np2-a.json  (situation ids np2-s01 to np2-s10)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: signs of pregnancy; Naegele rule and AOG
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: pain relief and breathing techniques; Unang Yakap / EINC
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: involution and fundal checks; lochia changes
  - 1 situation on "High-Risk Pregnancy & Antepartum Complications (PIH, GDM, Placenta Previa & Abruptio)", focused on: iron-deficiency anemia; Rh incompatibility
  - 1 situation on "Reproductive Health, Menstrual Cycle, Infertility & Genetic Disorders", focused on: STIs and reproductive tract infections; menopause
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Freud psychosexual stages; Erikson psychosocial stages
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: newborn assessment and Apgar; newborn reflexes
  - 1 situation on "At-Risk Neonates & Congenital Anomalies (Hyperbilirubinemia, CHD, Cleft, Hirschsprung & Hydrocephalus)", focused on: neonatal sepsis; fetal alcohol syndrome
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: hemophilia; Wilms tumor
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: asthma in children; type 1 diabetes in school-age

Angle notes: board 9 NP2 slice b used hemophilia, Wilms tumor, asthma and type 1 diabetes in children; test different facts. For Erikson, apply the stages to child and adolescent growth; NP5 slice b covers Erikson in psychiatric care.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b10-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b11-np2-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b11-np2-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b11-np2-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
