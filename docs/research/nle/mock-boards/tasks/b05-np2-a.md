You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 5, paper NP2, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b05-np2-a.json  (situation ids np2-s01 to np2-s10)
Difficulty tier 1 of 3: between 30% and 45% of items "hard" (15-22 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: fetal development milestones; antenatal tests (ultrasound, NST, BPP)
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: fetal heart monitoring patterns; partograph interpretation
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: family planning: hormonal and IUD; family planning: permanent methods
  - 1 situation on "High-Risk Pregnancy & Antepartum Complications (PIH, GDM, Placenta Previa & Abruptio)", focused on: iron-deficiency anemia; Rh incompatibility
  - 1 situation on "Reproductive Health, Menstrual Cycle, Infertility & Genetic Disorders", focused on: menstrual cycle phases and hormones; fertilization and implantation
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Freud psychosexual stages; Erikson psychosocial stages
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: newborn assessment and Apgar; newborn reflexes
  - 1 situation on "At-Risk Neonates & Congenital Anomalies (Hyperbilirubinemia, CHD, Cleft, Hirschsprung & Hydrocephalus)", focused on: tetralogy of Fallot; cleft lip and palate
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: rheumatic fever; dengue in children
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: HPV and adolescent STIs; adolescent anxiety and depression

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b04-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle note: for Erikson, apply the stages to children and families in MCN; NP5 slice b applies Erikson to adult psychiatric clients.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b05-np2-a.json --hard 0.30 --hard-max 0.45 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b05-np2-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
