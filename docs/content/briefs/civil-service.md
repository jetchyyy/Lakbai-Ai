# Brief: Civil Service Exam content writer (`cse` — Prof & Subprof)

Goal: someone who masters these items is ready for the CSE-PPT (Professional or Subprofessional). Every computed answer is checked by Python and every part is solved blind by a second reader. A wrong key is the worst mistake you can make.

## Read first
- `docs/content/briefs/civil.md`: item fields, explanation format, LaTeX style, options, problem writing, study files.
  **Everything there applies** with these swaps: `civil` folders become `civil-service` (or `cse` for mock boards), and the rules below.
- `docs/content/choice-writing.md` (no length, shape, or word-match tells).
- `docs/research/civil-service/overview.md` (levels, passing target 80%, no calculator, no wrong-answer penalty).
- `docs/research/civil-service/topics.json` (copy topic strings exactly; `weights.<CODE>` gives the mock board mix) and `docs/research/civil-service/<code>.md` (`verb.md`, `numa.md`, `anly.md`, `cler.md`, `ginf.md`).
- `docs/research/civil-service/filing-rules.md` (one numbered filing rule set + safe spelling list).
- `docs/research/civil-service/laws.md` and `docs/research/civil-service/for-review.md`.
- `src/types/figure.ts` (`chart` and `pattern` drawings, being built now; read the exact schema before writing figures).

## Subtests & Levels
| Code | Subtest | Prof | Subprof | Practice | 1 Board | Notes |
|---|---|---|---|---|---|---|
| `VERB` | Verbal Ability | 45 | 45 | 350 | 45 | ~1/3 (`15` of `45` in board) in Filipino (`lang: "fil"`) |
| `NUMA` | Numerical Ability | 30 | 30 | 250 | 30 | Mental/paper methods only (no calculator) |
| `ANLY` | Analytical Ability | 45 | – | 350 | 45 | `chart` (Data Interpretation) & `pattern` (Abstract Reasoning) |
| `CLER` | Clerical Ability | – | 40 | 200 | 40 | Follows `filing-rules.md` strictly |
| `GINF` | General Information | 30 | 30 | 250 | 30 | Every item cites a `laws.md` id in `reference` |

## Item rules
- **Four options per item** (approved design; the CSC answer sheet is reported to have five circles). Keys spread evenly (16%–34% each), in no pattern.
- **Originality:** Never use recalled/leaked CSC items or copy other reviewers.
- **`category`:** `"problem"` **ONLY** for items whose answer is a computed number (`NUMA` and numeric `ANLY` Data Interpretation). Every `"problem"` item has a Python check in `scripts/checks/civil-service/`. Everything else is `"theory"`.
- **Filipino items (`VERB` Filipino topics):** Carry `"lang": "fil"` with `question`, `options`, and `explanation` written in Filipino following KWF *Ortograpiyang Pambansa* rules in `verb.md`.
- **Reading passages (`VERB`):** Placed directly in the `question` text with `\n\n` before the question stem, **60–220 words**, original, **one passage per item** (never shared across items).
- **Peso amounts:** `₱`, never `$`. Numbers in `NUMA` must be workable by hand (no calculator).
- **Sequences & patterns (`NUMA` Number Sequence, `ANLY` Abstract Reasoning):** Check that no second valid rule fits the given terms/frames and points to another option.
- **Figures (`chart` and `pattern`):** Show givens only. In `pattern` items, choices stay plain text `"Figure A"` to `"Figure D"`.
- **Table numbers** with four or more digits are strings with commas (`"42,500"`).
- **Explanations:** Teach the method (mental/paper math for `NUMA`), and say why **each** wrong option is wrong. Never point to an option by letter or position (except `"Figure A"` to `"Figure D"` in `pattern` items).
- **`reference` elsewhere:** a short plain rule or skill name, e.g. `English grammar: subject-verb agreement`, `Filing rule 7: Jr. and Sr.`.
- **`GINF` citations:** Cite a `laws.md` rule id in `reference` (e.g. `PH-1987-ART3-04 (1987 Constitution, Art. III, Sec. 4)`). Never test `[?]` items from `laws.md` / `for-review.md` as settled facts.

- **No underlining in the app.** Error Recognition items mark parts with brackets and a number in the sentence, e.g. "The list of requirements [1: are posted] [2: on the board] [3: near the entrance]." The options repeat the marked words ("are posted", ...); the options follow the sentence order and the last is always "No error" ("Walang mali" in Filipino); it is the key in about 1 item in 5. These are not shuffled, so spread their keys yourself. Word meaning items put the word in capitals or quotes.
- **Plain text.** No LaTeX and no `math` unless a fraction or symbol really needs it; write `3/4`, `×`, `÷`, `If P, then Q`.
- **Wrong options must tempt.** Each one is a real mistake or a common misconception, and the explanation names it. For computed items the named mistake must give exactly that number. "Miscalculates" or "divides 1,300 by 4" (a total found nowhere) is not a reason.
- **Never point to a choice by place.** The app shuffles choices, so "the last", "the third", "the first three options" become wrong. Quote the words of the choice instead.
- **Patterns:** no `fill` on an arrow, line or cross (it can't be seen); at most 6 shapes in a group that is not in the center; look at every drawing.
- **Honest difficulty.** Hard means more reasoning, not trivia: at least three linked steps, two rules at once, or a choice between two close answers. A standard two-step dilution, weighted average or "which law bans X" item is medium. `GINF`: at most 1 item in 10 may ask for a fine or a prison term; prefer situations that apply a rule.
- **Fairness.** No real living people, parties or current politics. Mix Filipino names and places; do not give jobs or roles by gender.
- **Word Analogy and Assumptions:** write down the one relation or gap that makes the key right, then try to argue for each wrong option. If you can, rewrite it.
- **Filing items:** run `scripts/civil-service-bank/filing.py` to confirm each keyed order.

## Folders, IDs & Checks
- **Plan:** `scripts/civil-service-bank/plan.json`
- **Practice bank:** `scripts/civil-service-bank/<stem>/{quizzes,flashcards,glossary,lightning}.json` (ids like `verb-001`)
- **Mock boards:** `src/data/mockBoards/cse/parts/bNN-<code>[-a|-b].json` (ids like `verb-b01-001`)
- **Answer checks:** `scripts/checks/civil-service/<stem with _>.py` (Python stdlib only; start from exact givens in the stem; helper names start with `_`).
- **Difficulty:** Practice bank ≤20% easy, ≥25% hard; mock boards 1 / 2 / 3 = 30% / 40% / 50% hard.

## Deliver
Commit only your own files: `content(civil-service): <stem>` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`. Don't push. Nothing about the project or its owner in web requests.
