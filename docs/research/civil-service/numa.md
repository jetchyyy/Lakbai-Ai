# NUMA guide: Numerical Ability

Mock board weight: **30 items** (both Professional and Subprofessional). Practice bank target: **250 items**. Calculators are **strictly prohibited** on the CSE-PPT; all items must be solvable cleanly by hand or mental math.

---

## 1. Topics, item styles, and difficulty ladder

| Topic | What it asks | Common item styles |
|---|---|---|
| **Basic Operations: Whole Numbers, Fractions and Decimals** | PEMDAS/GEMDAS, fraction/decimal arithmetic, rounding, divisibility, LCM/GCF | Direct computation; comparing fractions/decimals; "Which is greatest/least?" |
| **Percent, Ratio and Proportion** | Percent of a number, percent increase/decrease, direct/inverse/partitive proportion | "X is what percent of Y?"; splitting a total in ratio $a:b:c$; scaling recipes/staffing |
| **Number Sequence** | Finding the next term or missing term in a numeric pattern | Arithmetic, geometric, alternating, second-difference, Fibonacci-like, fraction/decimal sequences |
| **Word Problems: Money, Discount and Interest** | Successive discounts, markup/margin, simple interest ($I = Prt$), commission, taxes | Net price after two discounts; finding principal or rate; salary + commission |
| **Word Problems: Work, Rate, Distance and Mixture** | Combined work ($1/t_1 + 1/t_2$), $d = rt$ (same/opposite direction), concentration mixtures | Two clerks/pipes working together; catch-up or meeting time; mixing two % solutions |
| **Word Problems: Age, Number, Average and Measurement** | Past/future age equations, consecutive integers, weighted average, metric conversions | "In 5 years, Ana will be twice..."; missing score to reach target mean; area/perimeter/unit conversion |

### Difficulty ladder
- **Easy (≤20%):** Single-step PEMDAS, simple fraction-to-percent conversion, constant-difference sequence, single-discount price, simple average of 4–5 numbers.
- **Medium (~50–55%):** Multi-step fraction/decimal expression, percent change followed by another percent change, alternating or second-difference sequence, combined work of 2 people, age problem with two time anchors.
- **Hard (≥25%):** Reverse percentage ("after a 20% discount, the price is ₱1,200; what was the original?"), inverse proportion (more workers → fewer days), mixture with two unknowns, weighted average with group sizes, two-part distance/catch-up problem.

---

## 2. Mental and paper methods (no calculator)

Keep numbers friendly for hand computation (clean factors of 2, 4, 5, 10, 12, 15, 25, 100; avoid ugly repeating decimals unless testing fraction-to-decimal equivalence). Teach these methods in `explanation`:

- **Percent shortcuts:** Break percents into $10\%$, $5\%$, $1\%$, or $25\% = 1/4$, $12.5\% = 1/8$, $33\frac{1}{3}\% = 1/3$, $16\frac{2}{3}\% = 1/6$.
- **Successive percent changes:** Never add two percents! Use multiplier $(1 + r_1)(1 + r_2)$, or start with $100$ (e.g., $100 \to 80 \to 68$ for $20\%$ then $15\%$ off = $32\%$ total discount).
- **Fractions:** Cancel common factors *before* multiplying; convert mixed numbers to improper fractions for multiplication/division; use LCD for addition/subtraction.
- **Decimals:** Count total decimal places when multiplying; shift the decimal point in both divisor and dividend when dividing so the divisor is a whole number.
- **Number sequences:** Compute first differences ($\Delta_1$), then second differences ($\Delta_2$), ratios, or split odd/even positions. Always check that no second simple rule fits the given terms!
- **Work problems:** Use LCM of times as "total units of work" (e.g., 6 h and 4 h → 12 units → rates 2/h and 3/h → combined 5/h → $12/5 = 2.4$ h) to avoid fraction arithmetic.
- **Ratio & mixture:** Use total parts for partitive proportion; use weighted-average / alligation balance for mixtures.

---

## 3. Common student mistakes (good wrong options) and traps

- **PEMDAS:** Working left-to-right instead of multiplying/dividing before adding/subtracting; forgetting negative signs when distributing.
- **Percent:** Adding successive discounts ($20\% + 10\% = 30\%$ instead of $28\%$); dividing by the new value instead of the original value (or vice versa) in percent change.
- **Ratio:** Using one part's value as the total, or forgetting to multiply by the asked part rather than the smallest part.
- **Work / Distance:** Averaging times ($(6 + 4)/2 = 5$) instead of adding rates; forgetting to convert minutes to hours in $d = rt$; using average of two speeds instead of harmonic mean for round-trip average speed.
- **Age:** Solving for current age when the stem asks for age *in 5 years* or *difference in ages*.
- **Measurement:** Confusing area conversion ($1\text{ m}^2 = 10{,}000\text{ cm}^2$, not $100\text{ cm}^2$); confusing diameter with radius.
