# Brief: Criminology content writer (`crim`)

Goal: someone who masters these items is ready for the PRC Criminologist Licensure Exam. A second reader solves everything blind. A wrong or outdated legal answer is the worst mistake; two defensible answers is the second. **No license holder will read this before students do, so an unverified fact does not go in.**

## Read first
- `docs/content/briefs/civil.md`: item fields, options and study files only. Skip its math, figure and answer-check parts.
- `docs/content/choice-writing.md` (no length, shape or word-match tells).
- `docs/research/criminology/overview.md`, `laws.md`, your subject guide (`claj.md`, `lead.md`, `cdin.md`, `fsci.md`, `crim.md`, `cora.md`) and `for-review.md`.

## Law first
`laws.md` is the only source for legal facts in items. Build it before writing.
- One line per rule: an id (`RPC-248`, `RA9165-S21`, `ROC-126-S5`), the rule in your own words, the latest amendment that touches it, and a tag. `[C]` = you opened and read the official or primary text on the date noted. `[?]` = not confirmed. **Never tag from memory or from a search summary.**
- Sources: lawphil.net, elibrary.judiciary.gov.ph, officialgazette.gov.ph, sc.judiciary.gov.ph, prc.gov.ph, doj.gov.ph and agency sites. Reviewer sites and forums are leads, never proof. Do not open OpenStax (its pages ask that the text not be fed to AI systems) or any source marked restricted or internal. Put the URLs in a table at the top.
- For every law, look for a later amendment, repeal or Supreme Court ruling. Start with the list in `overview.md` section 7. Also check whether new Rules of Criminal Procedure or Evidence have taken effect.
- **Items use `[C]` facts only.** Where PRC's blueprint names an old rule, test the current one and say in the explanation what changed. If a rule changed so recently that the exam may still use the old one, avoid the point and list it in `for-review.md`.

## Slots
`python3 scripts/blueprint.py claj-a` (or `b01-claj`) prints one slot per question. `competency`, `bloom`, `difficulty` and `topic` must match the slot exactly. Write to the level honestly:
- **remembering**: recall. **understanding**: explain, classify, recognize a paraphrase.
- **applying**: a short new situation where the reader uses the rule or procedure.
- **analyzing**: tell apart two close things in a case. **evaluating**: judge the best action against a stated standard. **creating**: put together a plan, report or framework.
A definition question is never `applying` or higher. Difficult means more reasoning, not trivia about section numbers.

## Item rules
- Four options, one best answer. Keys spread evenly (16-34% each), in no pattern. `category` is always `theory`.
- **Original only.** No recalled or leaked board questions; nothing copied from reviewers, textbooks or codals.
- **Cases:** 2 to 5 sentences, every sentence matters. State each fact an element needs (relationship, intent, time, value, who arrested whom and when) and rule out the runner-up crime inside the case. Give the date of the act if the law changed.
- **Name the author, law or agency manual** when sources differ ("Under the Revised Penal Code", "According to Conklin").
- **Penalties:** test the name or grade of a penalty only when it is `[C]` and matters to the blueprint. No trivia on peso amounts.
- **Sensitive topics** (rape, crimes against children, suicide, killings, drugs): brief and clinical. No sexual or graphic detail; no children described sexually.
- **Never teach how to commit or hide a crime.** No drug or explosive making, no ways to defeat forensics, polygraphs or security. Test recognition, procedure and law.
- **Fair:** no crime or trait tied to a region, religion, tribe, gender or income. Lombroso and similar theories are history, taught with their criticism. Use invented Filipino names. No real suspects, victims, officials or ongoing cases; cite Supreme Court cases only for doctrine and only if `[C]`.
- Say PDL (persons deprived of liberty), CICL and current agency names.
- **Wrong options must tempt:** each is a real confusion, and the explanation names it. At least two per item must be ones a half-prepared student could really pick (a neighboring term, a near-miss period, the right step at the wrong time). Nothing absurd on its face. No straw men, and no planted "only", "always", "regardless".
- **Never point to an option by letter or place**; the app shuffles them.
- **Explanation:** why the key is right, then why each wrong option is wrong. Plain English, 2 to 6 sentences.
- **`reference`:** the law and section, or author and topic: `RPC, Art. 248`, `RA 9165, Sec. 21 (as amended by RA 10640)`, `Henry system: ridge patterns`. No internal ids or page numbers.
- **No repeats by idea** across the bank and boards. Keep a one-line-per-item list in `docs/research/criminology/used-<code>.md`.

## Drawings (`fsci` mostly; `cdin` traffic items may use `road` and `picture` signs)
The `forensic` figure in `src/types/figure.ts` draws fingerprints, ridge details, a cut-open cartridge, a rifled barrel, a fired bullet and a polygraph chart; samples are in `src/components/figures/samples.ts`. At least 12% of `fsci` practice items and 10% of each `fsci` board use one, and only when the item cannot be answered without reading it.
- The drawing shows givens only. Never put the answer in the stem, caption or a label; labels are single capital letters that the stem names.
- **Loops:** the drawing shows the side the ridges enter and leave by, seen on the page. Whether that is radial or ulnar depends on the hand, so the stem states the hand and that the picture shows a plain inked impression. Work it out twice.
- **Patterns:** do not ask students to count ridges or trace whorls on a drawing; it is a diagram, not a real print.
- **Barrel and bullet:** caliber is measured between opposite lands. The bullet is drawn nose up, and its marks lean to the side of the twist.
- **Polygraph:** say what each tracing records only if the item does not ask it. Never claim a chart proves a lie.
Check: `npx vitest run src/lib/figures.test.ts --testTimeout=60000`.

## Study files
Counts and ids: `scripts/criminology-bank/plan.json`. At least 3 flashcards, 2 glossary words (one word, 3-10 capitals, unique) and 2 true/false per topic.

## Files and checks
Practice: `scripts/criminology-bank/<part>/{quizzes,flashcards,glossary,lightning}.json`. Boards: `src/data/mockBoards/crim/parts/bNN-<code>.json`.
```
python3 scripts/check-straw-options.py <file> --list
python3 scripts/build-eng-bank.py --check <part>                                                # must print PART OK
python3 scripts/validate-eng-board-slice.py <CODE> src/data/mockBoards/crim/parts/<slice>.json  # must print OK
```
When you shorten an option to fix a flag, read the whole item again: it must still be good English and still tempting. Cite cases by their exact title and G.R. number from the decision itself.

Then read every item again as an examiner: could a lawyer or criminologist argue for another option? If yes, rewrite it.

Write by hand in batches of 15 to 25; never generate items from a template script. Commit each batch: `content(criminology): <part> ...` ending with `Co-Authored-By: Claude Code <noreply@anthropic.com>`. Only your own files. Don't push. No subagents. Nothing about the project or its owner in web requests.
