You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 10, paper NP2, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b10-np2-a.json  (situation ids np2-s01 to np2-s10)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: fetal development milestones; antenatal tests (ultrasound, NST, BPP)
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: stages and phases of labor; cardinal movements
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: family planning: hormonal and IUD; family planning: permanent methods
  - 1 situation on "High-Risk Pregnancy & Antepartum Complications (PIH, GDM, Placenta Previa & Abruptio)", focused on: ectopic pregnancy; abortion types
  - 1 situation on "Reproductive Health, Menstrual Cycle, Infertility & Genetic Disorders", focused on: infertility assessment; genetic disorders and counseling (Down, Turner, Klinefelter)
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Bandura social learning; Bowlby attachment and separation anxiety
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: adolescent changes and concerns; immunization of infants and children
  - 1 situation on "At-Risk Neonates & Congenital Anomalies (Hyperbilirubinemia, CHD, Cleft, Hirschsprung & Hydrocephalus)", focused on: hyperbilirubinemia and phototherapy; meconium aspiration
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: HPV and adolescent STIs; adolescent anxiety and depression
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: febrile seizures; nephrotic syndrome and AGN

Angle notes: for acute glomerulonephritis, write the pediatric angle (post-streptococcal, child and family); NP3 slice a covers adult AGN.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b09-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b10-np2-a.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b10-np2-a.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b10-np2-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
