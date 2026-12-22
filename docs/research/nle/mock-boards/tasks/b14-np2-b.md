You are writing NLE mock-board content in the repo at the current working directory (Lakbai AI reviewer app).

Task: write mock board 14, paper NP2, slice b: 10 situations x 5 items = 50 items.
Output file: src/data/mockBoards/parts/b14-np2-b.json  (situation ids np2-s11 to np2-s20)
Difficulty tier 3 of 3: between 60% and 100% of items "hard" (30 of 50), at most 2 easy. Later boards must be harder than earlier ones, so make hard items genuinely demanding.

Follow docs/research/nle/mock-board-brief.md exactly; read it first, then the files it lists for NP2.

Your 10 situations (copy each topic string exactly; build each situation and its 5 items around its two focus sub-topics, and do not drift into other slices' sub-topics):
  - 1 situation on "Normal Pregnancy & Antepartum Care (Physiologic Changes, Prenatal Assessment & BEmONC/ANC)", focused on: prenatal visit schedule and labs; nutrition and supplements in pregnancy
  - 1 situation on "Intrapartum Care, Labor & Delivery (5 Ps, Partograph, Leopold's & Unang Yakap / EINC)", focused on: third stage and placenta delivery; signs of true vs false labor
  - 1 situation on "Postpartum Care, Puerperium & Family Planning Methods", focused on: postpartum blues vs depression; family planning methods: natural
  - 1 situation on "Intrapartum & Postpartum Complications (Dystocia, Cord Prolapse, PPH & Puerperal Sepsis)", focused on: uterine rupture; preterm labor and tocolysis
  - 1 situation on "Human Growth & Development Theories (Freud, Erikson, Piaget, Kohlberg, Bandura & Bowlby)", focused on: Sullivan and interpersonal development; applying theories to hospitalized children
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: nutrition by age group; injury and poison prevention
  - 1 situation on "Well-Child Care & Developmental Milestones (Neonate through Adolescent)", focused on: dental health in children; well-child visits and growth monitoring
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: asthma in children; type 1 diabetes in school-age
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: rheumatic fever; dengue in children
  - 1 situation on "Pediatric Acute & Chronic Illnesses, Ethico-Moral & Legal Issues in MCN", focused on: HPV and adolescent STIs; adolescent anxiety and depression

Angle notes: this is board 14; these sub-topics were used on several earlier boards and most standard textbook facts are already keyed (see used-facts.md). Build every item around a specific, less common fact: a named sign or test, a drug's specific monitoring rule or interaction, a number or time interval, a less common complication, or a specific teaching point. For Sullivan, apply him to hospitalized children; NP5 slice a covers psychiatric clients.

Facts listed in docs/research/nle/mock-boards/used-facts.md were tested on earlier boards; read it first. For every item, before you finalize it, grep src/data/mockBoards/parts/b0*.json and src/data/mockBoards/parts/b1*.json for two or three different key words of its keyed fact (not only one exact phrase). If an earlier board already keyed the same fact, choose another. In your notes file, list each item's key words and the grep result.

Earlier boards already exist in src/data/mockBoards/parts/ (files b01-... through b13-...). Do not repeat their cases or items; the checker rejects near-copies of earlier boards and repeats of other slices of this board.

Before the final checker run, renumber your combination items with `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b14-np2-b.json` (run it once); the checker fails a slice when one combination answer key covers over 40% of its combination items. It also needs each answer letter A-D to be the key for 8 to 17 of your 50 items.

When done, `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b14-np2-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` must print OK.
Commit only your slice file and docs/research/nle/mock-boards/b14-np2-b-notes.md. Do not edit any other file.
Reply with the checker's final output and your commit hash.
