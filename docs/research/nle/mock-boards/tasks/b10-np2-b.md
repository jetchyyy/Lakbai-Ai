You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 10, paper NP2, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b10-np2-b.json  (situation ids np2-s11 to np2-s20)
Difficulty tier 2 of 3: between 45% and 60% of items "hard" (22-30 of 50), at most 5 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: psychological adaptation in pregnancy; danger signs of pregnancy
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: fetal heart monitoring patterns; partograph interpretation
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: postpartum exercise and discharge teaching; RA 10354 and informed choice
  - 1 situation on "Intrapartum & Postpartum Complications (Dystocia, Cord Prolapse, PPH & Puerperal Sepsis)", focused on: postpartum hemorrhage (4 Ts); puerperal sepsis
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Sullivan and interpersonal development; applying theories to hospitalized children
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: nutrition by age group; injury and poison prevention
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: dental health in children; well-child visits and growth monitoring
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: informed consent and assent of minors; pediatric legal and ethical issues
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: poisoning (kerosene, iron, acetaminophen); cerebral palsy
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: child abuse and neglect; acute lymphocytic leukemia

Angle notes: board 9 NP2 slice a used poisoning, cerebral palsy, child abuse and ALL; use new cases and test different facts. For Sullivan, apply him to hospitalized children; NP5 slice a covers Sullivan in psychiatric nursing. For consent, keep to minors and assent; NP3 slice a covers pre-op consent and NP4 slice b adult legal consent.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b09-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b10-np2-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b10-np2-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b10-np2-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
