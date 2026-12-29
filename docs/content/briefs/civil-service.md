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
- **Four options (`A–D`) per item.** Keys spread evenly (16%–34% each), in no pattern.
- **Originality:** Never use recalled/leaked CSC items or copy other reviewers.
- **`category`:** `"problem"` **ONLY** for items whose answer is a computed number (`NUMA` and numeric `ANLY` Data Interpretation). Every `"problem"` item has a Python check in `scripts/checks/civil-service/`. Everything else is `"theory"`.
- **Filipino items (`VERB` Filipino topics):** Carry `"lang": "fil"` with `question`, `options`, and `explanation` written in Filipino following KWF *Ortograpiyang Pambansa* rules in `verb.md`.
- **Reading passages (`VERB`):** Placed directly in the `question` text with `\n\n` before the question stem, **60–220 words**, original, **one passage per item** (never shared across items).
- **Peso amounts:** `₱`, never `$`. Numbers in `NUMA` must be workable by hand (no calculator).
- **Sequences & patterns (`NUMA` Number Sequence, `ANLY` Abstract Reasoning):** Check that no second valid rule fits the given terms/frames and points to another option.
- **Figures (`chart` and `pattern`):** Show givens only. In `pattern` items, choices stay plain text `"Figure A"` to `"Figure D"`.
- **Explanations:** Teach the method (mental/paper math for `NUMA`), and say why **each** wrong option is wrong. Never point to an option by letter or position (except `"Figure A"` to `"Figure D"` in `pattern` items).
- **`GINF` citations:** Cite a `laws.md` rule id in `reference` (e.g. `PH-1987-ART3-04 (1987 Constitution, Art. III, Sec. 4)`). Never test `[?]` items from `laws.md` / `for-review.md` as settled facts.

## Folders, IDs & Checks
- **Plan:** `scripts/civil-service-bank/plan.json`
- **Practice bank:** `scripts/civil-service-bank/<stem>/{quizzes,flashcards,glossary,lightning}.json` (ids like `verb-001`)
- **Mock boards:** `src/data/mockBoards/cse/parts/bNN-<code>[-a|-b].json` (ids like `verb-b01-001`)
- **Answer checks:** `scripts/checks/civil-service/<stem with _>.py` (Python stdlib only; start from exact givens in the stem; helper names start with `_`).
- **Difficulty:** Practice bank ≤20% easy, ≥25% hard; mock boards 1 / 2 / 3 = 30% / 40% / 50% hard.

## Deliver
Commit only your own files: `content(civil-service): <stem>` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`. Don't push. Nothing about the project or its owner in web requests.
