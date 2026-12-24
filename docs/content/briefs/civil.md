# Brief: Civil Engineering content writer (license exam)

`__CODE__` / `__LOW__` / `__N_Q__` / `__FILE__` etc. are filled in by the task that points here
(e.g. `CSTR` / `cstr`). Work only on the files your task names.

GOAL: someone who masters these items is ready for this paper of the PRC Civil Engineering license exam.
Every answer is computed and checked. A wrong key is the worst mistake you can make.

## READ FIRST
- `docs/research/civil/topics.json` key `__CODE__` (copy topic strings exactly; `weights.__CODE__` gives the mix).
- `docs/research/civil/__LOW__.md` (facts, code editions). Never state an exam fact that is not there.
- `docs/content/choice-writing.md` (no length, shape or word-match tells).
- `src/types/figure.ts` (the only drawings that exist, with every field).
- `scripts/checks/civil/README.md` (how to write answer checks).
- `scripts/civil-pilot/__LOW__.json` and `scripts/checks/civil/pilot___LOW__.py` (copy this quality).

## Writing one part of the practice bank

Your part is a key of `scripts/civil-bank/plan.json` (its stem, e.g. `cstr-a`): topics with the exact number of
questions each, and the exact id range per file. Files, all yours alone:

- `scripts/civil-bank/<stem>/quizzes.json`, `flashcards.json`, `glossary.json`, `lightning.json` (JSON lists)
- `scripts/checks/civil/<stem with _>.py` (e.g. `cstr_a.py`), one function per `problem` item. It is loaded together
  with the other parts, so name only item functions `__LOW___NNN`; start helper names with `_`.

Write in batches of about 15 items: items, then their checks, run the checks, fix, commit, next batch. Never write
the whole part with a script that fills numbers into a template: every item is its own problem. Vary what is asked
(find the load, the size, the depth, the factor of safety, the governing case), not only the numbers.

Read the pilot items first and do not repeat their setups. Overall shares: CSTR and CHGE parts at least 65% `problem`
and 25% with a figure; `cmst-a` 85% `problem`, `cmst-b` 65%, `cmst-c` 35% (computation in quantity surveying, CPM,
PERT, equipment production; the rest concept items). Values tagged "[W] memory" in the notes are unverified: put the
value in the stem as a given, or leave the item out.

Check command (must print `PART OK`): `python3 scripts/build-civil-bank.py --check <stem>`
Drawings and formulas: `npx vitest run src/lib/figures.test.ts src/components/common/RichText.test.ts`

## Targets per subject (practice bank)

| | CSTR | CMST | CHGE |
|---|---|---|---|
| Questions | 375 | 375 | 250 |
| Flashcards / Glossary / True-False | 80 / 40 / 40 | 80 / 40 / 40 | 60 / 30 / 30 |
| `problem` items at least | 60% | 50% | 60% |
| Items with a figure | 20%+ | where it helps | 20%+ |

Each topic gets at least 8 questions, 3 flashcards, 2 glossary terms, 2 true/false. Answer letters A-D are
each the key for 16% to 34% of items. Difficulty: mostly medium and hard. Meet the same shares in your own
part, so the merged file passes.

## Question items

Fields: `id`, `question`, `options` (4), `answer` (0-3), `explanation`, `difficulty` (easy/medium/hard),
`topic`, `reference`, `category` (`problem` = a number is computed; `theory` = concept), and, when needed,
`math` and `figure`. Nothing else. Ids: `__LOW__-001` (three digits).

`math: true` is required on any item whose text has `$...$` or LaTeX. `figure` goes on question items only.

**Beam figure** (cstr-001 from the pilot):

```json
{
  "id": "cstr-001",
  "question": "Beam AB has a span of $8\\text{ m}$, a pin at A and a roller at B. It carries a uniform load of $12\\text{ kN/m}$ over the first $5\\text{ m}$ from A and a $30\\text{ kN}$ concentrated load $6\\text{ m}$ from A. Neglect the beam's self-weight. What is the vertical reaction at B?",
  "options": [
    "$48.75\\text{ kN}$",
    "$60.00\\text{ kN}$",
    "$41.25\\text{ kN}$",
    "$45.00\\text{ kN}$"
  ],
  "answer": 2,
  "explanation": "Given: $L = 8\\text{ m}$; $w = 12\\text{ kN/m}$ on $0$ to $5\\text{ m}$; $P = 30\\text{ kN}$ at $6\\text{ m}$\nFormula: $\\Sigma M_A = 0$: $R_B L = w(5)(2.5) + P(6)$\nSubstitution: $R_B (8) = 12(5)(2.5) + 30(6) = 330$\nAnswer: $R_B = 41.25\\text{ kN}$\n48.75 kN is the reaction at A. 60.00 kN places the uniform load's resultant 5 m from A instead of 2.5 m. 45.00 kN splits the total 90 kN equally between the supports.",
  "difficulty": "easy",
  "topic": "Beam reactions, shear and moment",
  "reference": "Statics: equations of equilibrium",
  "category": "problem",
  "math": true,
  "figure": {
    "type": "beam",
    "length": 8,
    "supports": [
      {
        "at": 0,
        "kind": "pin",
        "label": "A"
      },
      {
        "at": 8,
        "kind": "roller",
        "label": "B"
      }
    ],
    "loads": [
      {
        "kind": "distributed",
        "from": 0,
        "to": 5,
        "w1": 12,
        "label": "12 kN/m"
      },
      {
        "kind": "point",
        "at": 6,
        "value": 30,
        "label": "30 kN"
      }
    ],
    "dims": [
      0,
      5,
      6,
      8
    ]
  }
}
```

**Section figure** (cstr-006 from the pilot):

```json
{
  "id": "cstr-006",
  "question": "The singly reinforced beam section shown has $b = 300\\text{ mm}$, $h = 500\\text{ mm}$, $d = 440\\text{ mm}$ and three $25\\text{ mm}$ diameter tension bars. Use $f'_c = 28\\text{ MPa}$, $f_y = 415\\text{ MPa}$ and $E_s = 200\\text{ GPa}$, with NSCP 2015 strength design ($\\phi = 0.90$ for a tension-controlled section). What is the design moment strength $\\phi M_n$?",
  "options": [
    "$218.5\\text{ kN}\\cdot\\text{m}$",
    "$242.8\\text{ kN}\\cdot\\text{m}$",
    "$251.5\\text{ kN}\\cdot\\text{m}$",
    "$194.9\\text{ kN}\\cdot\\text{m}$"
  ],
  "answer": 0,
  "explanation": "Given: $A_s = 3(\\pi)(25)^2/4 = 1472.6\\text{ mm}^2$; $b = 300$, $d = 440\\text{ mm}$; $f'_c = 28$, $f_y = 415\\text{ MPa}$\nFormula: $a = \\dfrac{A_s f_y}{0.85 f'_c b}$; $\\phi M_n = \\phi A_s f_y (d - a/2)$\nSubstitution: $a = 85.6\\text{ mm}$, $c = a/0.85 = 100.7\\text{ mm}$, $\\epsilon_t = 0.0101 > 0.005$ (tension-controlled); $\\phi M_n = 0.90(1472.6)(415)(440 - 42.8)$\nAnswer: $\\phi M_n = 218.5\\text{ kN}\\cdot\\text{m}$\n242.8 is $M_n$ without $\\phi$. 251.5 uses $h$ in place of $d$. 194.9 uses a lever arm of $d - a$ instead of $d - a/2$.",
  "difficulty": "medium",
  "topic": "Reinforced concrete beams: flexure",
  "reference": "NSCP 2015 (ACI 318-14 based), flexural strength",
  "category": "problem",
  "math": true,
  "figure": {
    "type": "section",
    "unit": "mm",
    "shape": {
      "kind": "rect",
      "b": 300,
      "h": 500
    },
    "bars": [
      {
        "count": 3,
        "dia": 25,
        "y": 60,
        "label": "3-25 mm"
      }
    ],
    "d": 440
  }
}
```

**Soil figure** (chge-007 from the pilot):

```json
{
  "id": "chge-007",
  "question": "A soil profile has $5\\text{ m}$ of sand over $4\\text{ m}$ of saturated clay. The water table is $2\\text{ m}$ below the ground surface. The sand weighs $17.0\\text{ kN/m}^3$ above the water table and $19.5\\text{ kN/m}^3$ saturated; the clay weighs $18.5\\text{ kN/m}^3$ saturated. With hydrostatic pore pressure and $\\gamma_w = 9.81\\text{ kN/m}^3$, what is the vertical effective stress at a depth of $7\\text{ m}$?",
  "options": [
    "$60.8\\text{ kPa}$",
    "$130\\text{ kPa}$",
    "$85.5\\text{ kPa}$",
    "$80.5\\text{ kPa}$"
  ],
  "answer": 3,
  "explanation": "Given: sand $0$ to $5\\text{ m}$, clay below; water table at $2\\text{ m}$; point at $7\\text{ m}$.\nFormula: $\\sigma' = \\sigma - u$, $\\sigma = \\sum \\gamma h$, $u = \\gamma_w h_w$.\nSubstitution: $\\sigma = 17(2) + 19.5(3) + 18.5(2) = 129.5\\text{ kPa}$; $u = 9.81(5) = 49.05\\text{ kPa}$.\nAnswer: $\\sigma' = 80.5\\text{ kPa}$.\n$60.8\\text{ kPa}$ measures the water head from the ground surface; $85.5\\text{ kPa}$ uses the saturated unit weight for the sand above the water table; $130\\text{ kPa}$ is the total stress.",
  "difficulty": "medium",
  "topic": "Effective stress",
  "reference": "Terzaghi effective stress principle",
  "category": "problem",
  "math": true,
  "figure": {
    "type": "soil",
    "layers": [
      {
        "thickness": 5,
        "name": "Sand",
        "kind": "sand",
        "props": [
          "γ = 17.0 kN/m³ above water table",
          "γsat = 19.5 kN/m³"
        ]
      },
      {
        "thickness": 4,
        "name": "Clay",
        "kind": "clay",
        "props": [
          "γsat = 18.5 kN/m³"
        ]
      }
    ],
    "waterTable": 2,
    "points": [
      {
        "depth": 7,
        "label": "Point at 7 m"
      }
    ]
  }
}
```

## Explanation format

Real newlines (`\n` in JSON), one line each, in this order:

```
Given: the data, with units
Formula: the equation(s) used
Substitution: the numbers put in, with intermediate values
Answer: the result with unit (and direction or state if it matters)
Then one or two sentences: which mistake gives EACH of the three wrong options.
```

`theory` items: why the key is right, then why each wrong option is wrong.

## LaTeX style
- Inline `$...$` only, `$$...$$` only for a long formula. No space just inside the dollars.
- Units upright inside the formula: `$12\text{ kN/m}$`, `$200\text{ mm}^2$`, `$\text{kN}\cdot\text{m}$`.
- Every command and symbol (`\phi`, `\frac`, `^\circ`) sits inside `$...$`.
- In JSON every backslash is doubled (`"$\\frac{a}{b}$"`). A single one turns `\t`, `\f`, `\b` into junk.
- `$` is never money: write `₱1,200,000`.
- Thousands: `80\,000` or `1{,}650` inside formulas.

## Options
- All four in the same unit, written the same way, each starting with the number. Same number of
  significant figures. A direction ("to the left") goes in the stem or explanation, not in one option.
- Each wrong option comes from a real mistake (missed factor, wrong unit, wrong formula, wrong arm), and
  you compute it. No made-up filler numbers.
- All four more than 2% apart (the checker fails anything within 1% of the answer).

## Writing the problem
- SI units. Metric bar sizes, MPa, kN, m.
- State every assumption needed for one answer: code and edition (e.g. NSCP 2015), `f'_c`, `f_y`, `E`,
  `g = 9.81 m/s²`, water `9.81 kN/m³`, self-weight included or neglected, the method or theory to use.
- Never copy code text, review-center problems, textbook problems or past exam items. Invent the situation
  and the numbers; paraphrase rules in your own words. Unsure of a code value or clause? Do not use it.
- No repeats: not the same setup with new numbers, in your part, the bank, or a board.
- Numbers should be realistic (a 300 mm beam, not a 3 mm one).

## Figures
- Only the types in `src/types/figure.ts`: beam, truss, frame, section, connection, wall, soil, hydraulic,
  survey, plot. If the drawing you need does not fit, describe it in words.
- The figure agrees with the text exactly: every length, load, support, layer and label. Same letters.
- It shows givens only. Never draw or label the answer, a reaction, the governing path or a computed value.
- The stem must still read correctly without seeing the drawing's styling (no "the red member").
- Labels are plain text (`12 kN/m`, `γ = 17 kN/m³`), not LaTeX.

## Picture items
`{"type": "picture", "src": "/civil/<name>.webp", "alt": "..."}` (or `.svg`) shows a picture or drawing, for `theory` items only
("Which equipment is shown?"). Never use a picture for anything with a dimension, value, label or text. The file name
and `alt` must not name the answer (`/civil/cmst-376.webp`; alt: "A tracked machine with a long boom and a bucket").

## Answer checks
Every `problem` item gets `def __LOW___NNN():` in `scripts/checks/civil/__FILE__.py`, computed from the
givens. See the README. Derive it again from the question instead of copying your substitution line.

## Study files (same folders as other tracks; `math: true` when needed, no figures)
- `src/data/flashcards/__LOW__.json`: `{"id": "fc-__LOW__-001", "subjectCode": "__CODE__", "question", "answer", "topic"}`
- `src/data/glossary/__LOW__.json`: `id` `gl-__LOW__-001`, `subjectCode`, `answer` (ONE word, 3-10 capitals, unique),
  `clue` (80 chars max), `meaning` (90 max), neither containing the answer, `reference`, `topic`.
- `src/data/lightning/__LOW__.json`: `id` `lt-__LOW__-001`, `subjectCode`, `statement`, `isTrue`, `correction`,
  `reference`, `topic`. About half true. Concepts only, no long computations.

## Mock board slices
`src/data/mockBoards/civil/parts/bNN-__LOW__[-a|-b].json`, ids `__LOW__-bNN-NNN`, checks in
`scripts/checks/civil/<same stem>.py` with `def __LOW___bNN_NNN():`. All new items. Hard share 30% / 40% / 50%
for boards 1 / 2 / 3.

## CHECKS (fix until clean)
```
python3 scripts/check-civil-answers.py __CODE__ --items <your items> --checks scripts/checks/civil/__FILE__.py
python3 scripts/validate-cert-content.py __CODE__ quizzes <your part>      # one part: per-item rules
python3 scripts/validate-cert-content.py __CODE__ all                      # the full merged files
python3 scripts/check-choice-bias.py __CODE__ --file <your items> --list
python3 scripts/validate-civil-board-slice.py __CODE__ <your slice>        # board slices only
```
Then re-read every item as an examiner: one best answer, all data given, figure matches, nothing guessable.

## DELIVER
Commit only your files: `content(civil): __CODE__ ...`. Final reply under 10 lines: SHA, counts, and ids of
items whose setup, code value or assumption you are unsure about.
