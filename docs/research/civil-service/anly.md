# ANLY guide: Analytical Ability

Mock board weight: **45 items** (Professional level only). Practice bank target: **350 items**.

---

## 1. Topics, item styles, and difficulty ladder

| Topic | What it asks | Common item styles |
|---|---|---|
| **Word Analogy** | Identifying the exact relationship between a pair of words | Single-pair (`A : B :: C : ?`) or double-pair (`A : B :: ? : ?`); synonyms, antonyms, part-whole, cause-effect, worker-tool, degree, category |
| **Symbolic Logic** | Deductive validity from conditional, categorical, or relational statements | Syllogisms ("All A are B. Some B are C..."); if-then chains ($P \to Q$); seating/ranking order puzzles |
| **Abstract Reasoning** | Visual pattern sequences and odd-one-out | `pattern` figure showing 4–5 frames in a sequence + 4 choices drawn as "Figure A" to "Figure D" |
| **Assumptions and Conclusions** | Distinguishing necessary assumptions, valid conclusions, and strengthening/weakening | Short 2–4 sentence argument followed by "Which assumption is necessary?", "Which conclusion follows?", or "Which weakens the argument?" |
| **Data Interpretation** | Reading and computing from tables, bar, line, or pie charts | `chart` figure (`table`, `bar`, `line`, `pie`) with 1–2 step percentage, ratio, trend, or comparison questions |

### Difficulty ladder
- **Easy (≤20%):** Direct synonym/tool analogy, basic modus ponens ($P \to Q, P \vdash Q$), single-attribute visual rotation, simple table lookup/sum.
- **Medium (~50–55%):** Degree/function analogy, 2-premise syllogism or contrapositive ($P \to Q \equiv \neg Q \to \neg P$), 2-attribute visual pattern (e.g., rotation + shading/count), distinguishing a valid inference from a plausible overstatement, percent-of-total from a pie/bar chart.
- **Hard (≥25%):** Subtle secondary-relationship analogy (both part-whole and order must match), 3–4 constraint ordering puzzle or formal fallacy trap, 3-attribute pattern with alternating rules, hidden unstated assumption ("bridge" between premise and conclusion), multi-step percent change across two chart categories.

---

## 2. Symbolic logic: valid vs invalid forms

Every deductive logic item must be strictly valid (no hidden real-world assumptions). Use these standard forms:

### Valid forms
- **Modus Ponens:** $P \to Q$, $P$ $\implies$ $Q$.
- **Modus Tollens (Contrapositive):** $P \to Q$, $\neg Q$ $\implies$ $\neg P$.
- **Hypothetical Syllogism:** $P \to Q$, $Q \to R$ $\implies$ $P \to R$.
- **Disjunctive Syllogism:** $P \lor Q$, $\neg P$ $\implies$ $Q$.
- **Categorical Barbara:** All $A$ are $B$; All $B$ are $C$ $\implies$ All $A$ are $C$.
- **Categorical Darii:** All $A$ are $B$; Some $C$ are $A$ $\implies$ Some $C$ are $B$.

### Classic invalid forms (great wrong options, never key as valid!)
- **Affirming the consequent:** $P \to Q$, $Q$ $\not\implies$ $P$.
- **Denying the antecedent:** $P \to Q$, $\neg P$ $\not\implies$ $\neg Q$.
- **Undistributed middle:** All $A$ are $B$; All $C$ are $B$ $\not\implies$ All $A$ are $C$.
- **Illicit conversion of "All":** All $A$ are $B$ $\not\implies$ All $B$ are $A$ (only *Some $B$ are $A$*, assuming non-empty).

---

## 3. Ruling out a second valid rule in sequences and patterns

A major risk in Abstract Reasoning (and NUMA Number Sequence) is ambiguity—two different rules fitting the given frames. To prevent this:
1. **Give enough frames:** Use at least **4 frames** (or 5) before the missing frame so a periodic or alternating rule is forced.
2. **Track independent attributes:** Vary 2–3 attributes cleanly (e.g., outer shape rotation $+45^\circ$ CW, inner dot count $+1 \bmod 4$, fill alternating black/white).
3. **Test for a second rule:** Before finalizing, check if an alternating rule, reflection instead of rotation, or opposite direction could also produce the given sequence and match a *different* option. If so, add a frame or adjust one attribute so only one option fits.
4. **In `pattern` items:** Options stay plain text `"Figure A"`, `"Figure B"`, `"Figure C"`, `"Figure D"`, matching the labels drawn inside the figure.

---

## 4. Building `chart` data sets for Data Interpretation

- Use `chart` figures (`table`, `bar`, `line`, `pie` in `src/types/figure.ts`).
- Keep numbers readable without a calculator (multiples of 5, 10, 25, 100, or clean fractions).
- For `pie` charts, verify all slices sum to **100%** (or state the total explicitly so slices sum to the total).
- Never print the computed answer (e.g., percentage share or total) on the chart if the question asks the examinee to compute it.
- Items that compute a numeric answer from the chart have `category: "problem"` and a Python check; items that only read a trend or qualitative comparison have `category: "theory"`.

---

## 5. Common student mistakes and traps

- **Word Analogy:** Reversing the order of the pair (`worker : tool` vs `tool : worker`); matching category instead of exact relationship.
- **Logic:** Confusing *necessary* vs *sufficient* conditions ("If it rains, the ground is wet" $\neq$ "If the ground is wet, it rained"); importing real-world beliefs when premises are hypothetical.
- **Assumptions vs Conclusions:** Picking a statement that is true in general or merely restates a premise instead of bridging a logical gap; confusing a *conclusion* (follows from premises) with a *necessary assumption* (must be true for the argument to hold).
- **Data Interpretation:** Reading percentage points as percent change (e.g., 20% to 30% is +10 percentage points, but a **+50%** relative increase); using the wrong denominator (total vs subgroup).
