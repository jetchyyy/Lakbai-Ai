You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 6, paper NP2, slice a: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b06-np2-a.json  (situation ids np2-s01 to np2-s10)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: signs of pregnancy; Naegele rule and AOG
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: episiotomy and perineal care; third stage and placenta delivery
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: involution and fundal checks; lochia changes
  - 1 situation on "High-Risk Pregnancy & Antepartum Complications (PIH, GDM, Placenta Previa & Abruptio)", focused on: heart disease in pregnancy; infections in pregnancy (TORCH, HIV, hepatitis B)
  - 1 situation on "Reproductive Health, Menstrual Cycle, Infertility & Genetic Disorders", focused on: infertility assessment; genetic disorders and counseling (Down, Turner, Klinefelter)
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Bandura social learning; Bowlby attachment and separation anxiety
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: adolescent changes and concerns; immunization of infants and children
  - 1 situation on "At-Risk Neonates & Congenital Anomalies (Hyperbilirubinemia, CHD, Cleft, Hirschsprung & Hydrocephalus)", focused on: clubfoot; imperforate anus
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: child abuse and neglect; acute lymphocytic leukemia
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: hemophilia; Wilms tumor

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b05-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for child abuse, write pediatric ward recognition and RA 7610 reporting; NP5 slice b covers abuse from the psychiatric and elder-abuse angle.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b06-np2-a.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b06-np2-a-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
