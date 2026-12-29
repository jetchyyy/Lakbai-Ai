# Brief: Psychometrician content writer (`pmle`)

Goal: someone who masters these items is ready for the PRC Psychometricians Licensure Examination. A second reader solves everything blind. A wrong key is the worst mistake; two defensible answers is the second.

## Read first
- `docs/content/briefs/civil.md`: item fields, options, study files. **It applies** with `civil` read as `psychometrician` (or `pmle` for mock boards), except where this brief differs.
- `docs/content/choice-writing.md` (no length, shape or word-match tells).
- `docs/research/psychometrician/overview.md`, your subject guide (`devp.md`, `abnp.md`, `iops.md`, `psas.md`), `laws.md`, `for-review.md`.
- `scripts/checks/civil/README.md` if you write computations (`PSAS` only).

## Parts
| Part | Practice | Board slices (3 boards) |
|---|---|---|
| `devp-a` | 250 | `bNN-devp` (100) |
| `abnp-a` | 250 | `bNN-abnp` (100) |
| `iops-a` | 250 | `bNN-iops` (100) |
| `psas-a` | 205 | `bNN-psas-a` (59) |
| `psas-b` | 245 | `bNN-psas-b` (71) |

Practice: `scripts/psychometrician-bank/<part>/{quizzes,flashcards,glossary,lightning}.json`. Boards: `src/data/mockBoards/pmle/parts/<slice>.json`.

## Slots
Every question fills a slot fixed by the official PRC table. Print them first:
`python3 scripts/blueprint.py devp-a` (or `b01-devp`, `b01-psas-a`).
Each question carries the usual fields plus `competency` and `bloom`, and its `competency`, `bloom`, `difficulty` and `topic` must match its slot exactly. Write to the level honestly:
- **remembering**: recall a fact. **understanding**: explain, classify, recognize a paraphrase.
- **applying**: a short new situation where the reader uses the concept or method.
- **analyzing**: tell apart, find the cause, compare two close things in a case.
- **evaluating**: judge the best option against a stated criterion. **creating**: put together a plan or battery.
A definition question is never `applying` or higher. Difficult means more reasoning, not trivia.

## Item rules
- Four options, one best answer. Keys spread evenly (16-34% each), in no pattern.
- **Original only.** No recalled or leaked board questions, nothing copied from reviewers or textbooks.
- **No real test content:** no actual items, plates, scoring keys or norm tables of any published test. Describe purpose and use; invent scores.
- **DSM:** own words, never the manual's sentences. Right under both DSM-5 and DSM-5-TR when possible; if they differ, name the edition in the stem.
- **Name the author or model** whenever sources differ ("According to Erikson", "In Tuckman's model"). Facts tagged `[?]` in the guides or listed in `for-review.md` may be used only when the guide says naming the author or model settles it, and the stem does so; otherwise leave them out. `B2.6` items name Nadler and Tushman's congruence model. Facts tagged `[T]` come from memory of standard textbooks: if you doubt one, look it up or skip it.
- **Psychometrician's role:** never write an item whose key depends on whether a psychometrician may give intelligence or aptitude tests (the law does not settle it); let a supervising psychologist or "the assessment team" do it.
- **Cases:** 2 to 5 sentences, and every sentence matters. Give duration, onset and functioning whenever a diagnosis depends on it. Rule out the runner-up diagnosis inside the case, not only in the explanation.
- **Sensitive topics** (suicide, abuse, sexual disorders, death): clinical, brief, respectful; no methods or graphic detail; no victims described sexually; paraphilic disorders by definition and criteria only, never through a story about a child.
- **Ethics items:** the key follows a rule in `laws.md`; the wrong options are what a well-meaning professional might really do. Keep to what a psychometrician may do under supervision.
- **Fair:** no jobs, disorders or personality traits tied to gender, region, religion or income. Mix Filipino names and settings (school, HR, hospital, LGU). No real living people except as authors of theories.
- **Wrong options must tempt:** each is a real confusion, and the explanation names it. No straw men: a wrong option states its own concept correctly, or is something a competent professional would do in another situation, and fails because of one fact in the case. No planted "only", "exclusively", "regardless". In hard items at least two options survive a first reading.
- **No definitions inside options** in case items ("Avoidant, marked by ..."), and no stem that names the answer's defining words. Show behavior; let the reader infer.
- **Never point to an option by letter or place** ("the last option"); the app shuffles. Quote its words.
- **Explanation:** why the key is right, then why each wrong option is wrong. Plain English, 2 to 6 sentences.
- **`reference`:** source and topic a student can look up, e.g. `Papalia: attachment`, `Cohen & Swerdlik: reliability`, `DSM-5: panic disorder`, `RA 10029, Sec. 18`. No page numbers, no internal ids.
- **`category`:** `problem` only when the answer is a computed number, with a Python check in `scripts/checks/psychometrician/<part or slice with _ or as named>.py` (`psas_a.py`, `b01-psas-a.py`). Everything else is `theory`. `psas-a`: at least 40% of practice and 35% of each board slice are `problem`. Give every value needed; nobody has a z-table, so print any area or critical value in the stem.
- **`math: true`** on any item with `$...$`. Figures: only `plot` (a curve) or `chart` (score table, profile) from `src/types/figure.ts`, when the item really reads it. Givens only.
- **No repeats by idea.** Across bank and boards, the same fact may come back only from a clearly different angle. Keep a one-line-per-item list in `docs/research/psychometrician/used-<part>.md` and read it before each batch.

## Study files
Flashcards, glossary (one word, 3-10 capitals, unique) and true/false: counts and ids are in `scripts/psychometrician-bank/plan.json`. At least 3 flashcards, 2 glossary words and 2 true/false per topic. `psas-a` and `psas-b` must not use the same glossary words: `psas-a` takes statistics and measurement words, `psas-b` tests, settings and ethics words.

## Checks (fix until clean)
```
python3 scripts/check-straw-options.py <file> --list                              # options that give themselves away
python3 scripts/build-eng-bank.py --check <part>                                  # must print PART OK
python3 scripts/validate-eng-board-slice.py <CODE> src/data/mockBoards/pmle/parts/<slice>.json   # must print OK
npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts     # only if you used math or figures
```
Then read every item again as an examiner: could a psychology professor argue for another option? If yes, rewrite it.

Write by hand in batches of 15 to 25; never generate items from a template script. Commit each batch: `content(psychometrician): <part> ...` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`. Only your own files. Don't push. Nothing about the project or its owner in web requests.
