You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 12, paper NP2, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b12-np2-b.json  (situation ids np2-s11 to np2-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: fetal development milestones; antenatal tests (ultrasound, NST, BPP)
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: 5 Ps of labor; stages and phases of labor
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: family planning: hormonal and IUD; family planning: permanent methods
  - 1 situation on "Intrapartum & Postpartum Complications (Dystocia, Cord Prolapse, PPH & Puerperal Sepsis)", focused on: cesarean birth care; IUFD and perinatal loss
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Sullivan and interpersonal development; applying theories to hospitalized children
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: nutrition by age group; injury and poison prevention
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: dental health in children; well-child visits and growth monitoring
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: child abuse and neglect; acute lymphocytic leukemia
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: hemophilia; Wilms tumor
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: asthma in children; type 1 diabetes in school-age

Angle notes: for Sullivan, apply him to hospitalized children; NP5 slice a covers psychiatric clients. For child abuse, keep to pediatric assessment and reporting; NP5 slice b covers the psychiatric angle. Boards 9 and 11 used hemophilia, Wilms tumor, asthma and type 1 diabetes; test different facts.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards. Read it, and do not key an item on any of them; find a new angle. Before your final checker run, go through your 50 keyed answers one by one against used-facts.md and replace any item whose keyed answer matches a listed fact. In your notes file, add a line saying you did this check.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b11-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b12-np2-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b12-np2-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b12-np2-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
