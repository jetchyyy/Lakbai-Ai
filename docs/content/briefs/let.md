# Brief: LET content writer (Licensure Examination for Teachers)

`__CODE__` / `__LOW__` / `__N_Q__` etc. are filled in by the task that points here
(e.g. `LGE` / `lge`). Work only on the files named in "WRITE".

GOAL: a Filipino teacher who masters this subject is ready for the PRC LET. Write board-style items in
the Philippine teaching context. Spec: `docs/superpowers/specs/2026-12-23-let-track-design.md` section 3.

## READ FIRST
- `docs/research/let/topics.json` key `__CODE__` (the topic strings), plus any `docs/research/let/__LOW__.md`
  facts file. Skip anything tagged `[W]` unless you are sure.
- `docs/content/choice-writing.md` (no length, shape or word-match tells).
- Format examples (look at NP1; LET uses the same shapes): `src/data/quizzes/np1.json`,
  `src/data/flashcards/np1.json`, `src/data/glossary/np1.json`, `src/data/lightning/np1.json`.

## Subject codes (provisional until topics.json is final)

| Code | Subject | Language |
|---|---|---|
| LGE | General Education (English, Filipino, Math, Science, Social Science, Humanities) | English; **Filipino topics in Filipino** |
| LPE | Professional Education | English |
| LENG | Major: English | English |
| LFIL | Major: Filipino | **Filipino, every item** |
| LMAT | Major: Mathematics | English |
| LSCI | Major: Biological/General Science | English |
| LSOC | Major: Social Studies | English |
| LVAL | Major: Values Education | English |
| LPED | Major: Physical Education | English |
| LCAR | Major: Culture and Arts Education | English |
| LAFA | Major: TLE Agri-Fishery Arts | English |
| LHE | Major: TLE Home Economics | English |
| LIA | Major: TLE Industrial Arts | English |
| LICT | Major: TLE ICT | English |
| LTVT | Major: TVTEd | English |

## Targets per subject

| Subject | Questions | Flashcards | Glossary | True/False |
|---|---|---|---|---|
| LGE, LPE | 300 | 80 | 40 | 40 |
| Each major | 200 | 60 | 30 | 30 |

Spread over the topics in proportion to the TOS (Table of Specifications) in topics research; every topic
gets at least 8 questions, 5 flashcards, 3 glossary terms, 3 true/false.

## WRITE (4 files per subject)

Topics: copy the `topic` string EXACTLY from topics.json for `__CODE__`.
Ids use three digits, matching the existing banks (`np1-001`), so `lge-001`..`lge-300`.

### 1. `src/data/quizzes/__LOW__.json`: array of items
Fields exactly: `id`, `question`, `options`, `answer`, `explanation`, `difficulty`, `topic`, `reference`,
`category`, plus `lang` only on Filipino items (see Filipino rules).

```json
{
  "id": "lpe-042",
  "question": "Ms. Reyes asks her Grade 8 class to compare two poems, then to write their own using the same structure. Under Bloom's revised taxonomy, which level is the final task?",
  "options": ["Creating", "Evaluating", "Analyzing", "Applying"],
  "answer": 0,
  "explanation": "Producing an original poem from a studied structure is Creating, the highest level of the revised taxonomy (Anderson & Krathwohl). Comparing the poems is Analyzing; judging them by criteria would be Evaluating; using a given format on a new item without originality is Applying.",
  "difficulty": "medium",
  "topic": "Assessment of Learning",
  "reference": "Anderson & Krathwohl (2001), Revised Bloom's Taxonomy",
  "category": "problem"
}
```
- `answer` is 0-3; spread the key evenly across 0-3 (no letter above 35%).
- `difficulty`: easy / medium / hard; mostly medium and hard.
- `category`: `"problem"` for classroom/situation items (aim 60%+, minimum 30%), `"theory"` for recall.
- `reference`: the law, DepEd order or author you relied on (never empty).
- `explanation` (over 40 characters, aim 2-4 sentences): why the key is right AND why each wrong option is
  wrong, citing the law or theorist.

### 2. `src/data/flashcards/__LOW__.json`
```json
{"id": "fc-lpe-001", "subjectCode": "LPE", "question": "What does RA 10533 add to Philippine basic education?", "answer": "The Enhanced Basic Education Act of 2013: Kindergarten plus six years of elementary, four of junior high and two of senior high school (K to 12).", "topic": "Philippine Education Laws and Policies"}
```

### 3. `src/data/glossary/__LOW__.json` (one-word crossword answers)
```json
{"id": "gl-lpe-001", "subjectCode": "LPE", "answer": "SCAFFOLD", "clue": "Temporary teacher support that is withdrawn as the learner gains skill", "meaning": "Vygotsky's term for guided help within the zone of proximal development", "reference": "Vygotsky (1978), Mind in Society", "topic": "Facilitating Learning"}
```
`answer` is ONE word of 3-10 capital letters A-Z (no spaces, hyphens, accents or Ñ; choose another term).
`clue` max 80 chars and `meaning` max 90 chars, neither containing the answer. Answers are unique.

### 4. `src/data/lightning/__LOW__.json` (true/false)
```json
{"id": "lt-lpe-001", "subjectCode": "LPE", "statement": "Under the Code of Ethics for Professional Teachers, a teacher may accept gifts from parents as long as they are given after the grading period.", "isTrue": false, "correction": "The Code of Ethics says a teacher shall not accept favors or gifts that would influence the discharge of duty; timing does not make it acceptable.", "reference": "Code of Ethics for Professional Teachers, Art. VIII", "topic": "Professional Ethics"}
```
35-65% of statements true (aim for about half). `correction` explains the fact whether true or false.
Study files (flashcards, glossary, lightning) never carry a `lang` field; for LFIL (and the Filipino topics
of LGE) write their text in Filipino as well.

## LET item style
- Board-style multiple choice, **4 options**, one best answer. Application and analysis over recall:
  a classroom scenario ("Ms. Reyes...", a Grade 5 class in a Philippine public school) and a
  "which is the BEST/MOST appropriate action/strategy" question. About 60% scenario items.
- Philippine context: DepEd K to 12 and the MATATAG curriculum where relevant, PPST (Philippine
  Professional Standards for Teachers: 7 domains), **RA 7836** (Philippine Teachers Professionalization
  Act), **RA 10533** (Enhanced Basic Education Act), **RA 9155** (Governance of Basic Education Act),
  the Code of Ethics for Professional Teachers, DepEd Orders for assessment (e.g. DO 8 s. 2015) and
  inclusion, and LET-relevant theorists (Piaget, Vygotsky, Bruner, Bloom, Gardner, Kohlberg, Skinner...).
- Cite only what you are certain of. Law numbers, article numbers, DepEd order numbers and dates must be
  correct. If unsure, name the law without the section/number and flag the item id in your report.
- Majors: content-area items at the TOS level (grammar and literature for LENG; algebra to calculus for
  LMAT; and so on) mixed with a few teaching-the-subject items.

## Choice-writing rules (from `docs/content/choice-writing.md`)
1. All four choices in the same length band; make distractors as specific as the key.
2. Same grammatical shape and kind of thing in all four choices.
3. Plausible distractors: a real misconception, a near-miss value, a neighbouring theorist or law, the
   right idea in the wrong situation. No jokes, no absurd choices.
4. **No "all of the above" / "none of the above" / "A and B".** No negatively worded stems unless the
   negation is bolded in caps (NOT, EXCEPT) and used sparingly.
5. The key is not the only choice sharing words with the stem, and not the only hedged choice.
6. Exactly one best answer; an expert agrees without argument.

## Filipino rules
- **LFIL: every item is fully in Filipino** (stem, all four choices, explanation, and the text of
  flashcards, glossary and true/false). **LGE: items on the Filipino topics** (those whose topic name
  contains "Filipino" or is listed under `LGE_FIL` in topics.json) are fully in Filipino. Everything else
  is English.
- Every Filipino quiz item carries `"lang": "fil"` (after `category`). English items have **no** `lang`
  field. `lang` is allowed only in LFIL and LGE, and the validator enforces that.
- Use standard Filipino per the **KWF Ortograpiyang Pambansa**: modern 28-letter alphabet, *ng* vs *nang*
  used correctly, *may*/*mayroon*, *sila*/*sina*, *kung*/*kong*, hyphen rules, proper spacing of
  *sa* + noun, no English spellings for words that have established Filipino forms. No Taglish.
- Terminology: use the established Filipino term (*panaguri*, *simuno*, *pang-uri*, *kayarian ng pangungusap*,
  *tayutay*, *talinghaga*) rather than a coined one. Keep literary titles and author names as published.
- The key rules still apply: choices of similar length, no tells. Filipino is wordier (affixes, *ng/sa/ang*);
  match the lengths by character count, not word count.
- Glossary answers for LFIL are one word in capital A-Z; avoid terms needing Ñ or hyphens.
- Explanations explain in Filipino why the key is right and why each distractor is wrong.
- Filipino stems still follow the style above (scenario, application); LFIL covers language
  structure, literature (Panitikan), teaching Filipino and the K to 12 Filipino curriculum.

## CHECKS (fix until clean)
```
python3 scripts/validate-cert-content.py __CODE__ all
python3 scripts/check-choice-bias.py __LOW__          # add --list to see the offenders
python3 -m unittest discover -s scripts/tests          # only if you touched the scripts
```
Validator rules include: ids `__LOW__-001`, `fc-__LOW__-001`, `gl-__LOW__-001`, `lt-__LOW__-001`; topic in
topics.json; per-topic floors; at least 30% `problem` items; answer key at most 40% on one letter;
`lang` rules above. Then re-read every item once as a LET item writer: one best answer, no fact errors,
nothing guessable, and Filipino items read naturally to a native speaker.

## DELIVER
Commit only these 4 files per subject: `content(let): __CODE__ question bank and study cards`,
trailer `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. Final reply under 10 lines: SHA,
counts, and ids of items whose facts or Filipino wording you are unsure about (they go to the
fact-check report `docs/research/let/__LOW__-factcheck.md`).
