# Brief: NLE situations to the PRC Table of Specifications

The task gives you __CODE__ (NP1..NP5), __LOW__ (np1..np5), __PART__ (a or b), the situations to rewrite
(__FROM__..__TO__) and the NEW situations to add (ids and topics).

WHY: A board-exam reviewer (tester) compared our NLE mock with the PRC Board of Nursing "Enhanced Table of
Specifications" (Res. 2025-16, Annex A). Its Bloom columns put most items at Applying/Analyzing (about 12%
remembering, 14% understanding, 42% applying, 20% analyzing, 9% evaluating, 3% creating). She found our
items "mostly objective type". On the real NLE each situation MIXES item types: a recall item, SATA-style
combination items, prioritization, and above all APPLICATION items (the nurse decides what to do for this
client). Measured: about a third of our situation items are pure recall. Fix that.

READ FIRST: src/data/situations/__LOW__.json (your situations), docs/content/choice-writing.md,
docs/research/nle/__LOW__.md and __LOW__-factcheck.md (facts; Philippine DOH guidelines win),
src/data/nursing/nleBlueprint.json (topic weights from the TOS).

OUTPUT: ONE file, src/data/situations/parts/__LOW__-__PART__.json: a JSON array with your rewritten
situations (same ids and topics, in order) followed by your new situations. Do NOT edit
src/data/situations/__LOW__.json; the orchestrator merges the parts.

EACH SITUATION (rewritten or new): {"id","topic","text","questions":[5 items]}
- text: 150-600 chars, a real client/community case with the data an application item needs (age,
  setting, findings, vital signs, labs, what the client says). Keep the theme of the old text; enrich it.
  Philippine settings and names where they fit (RHU, barangay, DOH programs, PhilHealth).
- 5 items, logical order (assess -> analyze -> prioritize/act -> teach -> evaluate). Item ids
  <situation id>-1..-5. Each item tests a different point.
- At least 3 of 5 items at applying level or higher; at most 1 remembering item.
- Item mix across your file: a SATA-style COMBINATION item in at least 75% of situations; a PRIORITIZATION
  item ("priority", "first", "initial", "most important", "immediate", "best") in at least 65%.
- COMBINATION (how SATA appears on the PRC answer sheet, a-d): numbered statements in the stem as
  "1) ... 2) ... 3) ... 4) ..." (5 statements allowed), e.g. ending "Which of these should the nurse
  include? Select all that apply." Options are 4 distinct combinations ("1, 2 & 4 only", "1 & 3 only",
  "2, 3 & 4 only", "1, 2, 3 & 4"). Vary which combination is the key; don't always key "all".
- APPLICATION means a decision about THIS client: what to do, what to say, which finding matters, which
  order to question, which response shows learning. "What is the drug of choice for X?" is recall; turn it
  into "The nurse is to give X's first dose to this client. Which assessment comes first?" etc.
- Item fields exactly: id, question, options (4 distinct), answer (0-3), explanation (why the key is right
  and why each distractor is wrong), difficulty (easy at most 15%; mostly medium/hard), topic (= the
  situation's topic), reference, category ("problem" for client-decision items, else "theory"),
  bloom (one of remembering, understanding, applying, analyzing, evaluating, creating; label honestly:
  recall of a fact = remembering; explain/classify = understanding; act on this client's data = applying;
  compare/interpret/prioritize findings = analyzing; judge outcomes or the best of several valid actions =
  evaluating; plan/sequence a new program or care plan = creating).
- Choices: hard to guess. Same length band and grammatical shape; distractors are real misconceptions or
  correct-but-not-first actions; the key is not the only one echoing the stem; spread keys over 0-3.
- You may rewrite any item of your situations completely (answer index may change); keep ids.

CHECKS (fix until clean):
  python3 scripts/validate-cert-content.py __CODE__ situations src/data/situations/parts/__LOW__-__PART__.json
  python3 scripts/check-choice-bias.py __LOW__ --situations --file src/data/situations/parts/__LOW__-__PART__.json
Then re-read every item once as a PRC item writer: exactly one best answer, no fact errors, nothing
guessable, the bloom label true.

COMMIT only your part file: "content(nle): __CODE__ situations to the Table of Specifications (part __PART__)"
Final reply under 8 lines: commit SHA, counts (situations, items, % applying+, % combination, % priority)
and any facts you were unsure about (item ids).
