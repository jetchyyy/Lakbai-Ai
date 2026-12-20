You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 8, paper NP2, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b08-np2-b.json  (situation ids np2-s11 to np2-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: signs of pregnancy; Naegele rule and AOG
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: Unang Yakap / EINC; episiotomy and perineal care
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: involution and fundal checks; lochia changes
  - 1 situation on "Intrapartum & Postpartum Complications (Dystocia, Cord Prolapse, PPH & Puerperal Sepsis)", focused on: uterine rupture; preterm labor and tocolysis
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Sullivan and interpersonal development; applying theories to hospitalized children
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: nutrition by age group; injury and poison prevention
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: dental health in children; well-child visits and growth monitoring
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: HPV and adolescent STIs; adolescent anxiety and depression
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: febrile seizures; nephrotic syndrome and AGN
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: informed consent and assent of minors; pediatric legal and ethical issues

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b07-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Angle notes: for Sullivan, apply his stages to child development; NP5 slice a covers Sullivan in psychiatric nursing.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b08-np2-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b08-np2-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
