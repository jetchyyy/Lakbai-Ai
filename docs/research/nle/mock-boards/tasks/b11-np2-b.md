You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 11, paper NP2, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b11-np2-b.json  (situation ids np2-s11 to np2-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: physiologic changes by system; minor discomforts and relief
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: episiotomy and perineal care; third stage and placenta delivery
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: postpartum vital signs and REEDA; breastfeeding and breast care
  - 1 situation on "Intrapartum & Postpartum Complications (Dystocia, Cord Prolapse, PPH & Puerperal Sepsis)", focused on: mastitis; thrombophlebitis
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Piaget cognitive stages; Kohlberg moral stages
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: infant motor and language milestones; toddler development and toilet training
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: preschooler fears and play; school-age development and safety
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: rheumatic fever; dengue in children
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: HPV and adolescent STIs; adolescent anxiety and depression
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: febrile seizures; nephrotic syndrome and AGN

Angle notes: board 10 NP2 slice a used febrile seizures, nephrotic syndrome and AGN, and board 9 NP2 slice b used rheumatic fever and dengue; test different facts.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b10-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b11-np2-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b11-np2-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b11-np2-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
