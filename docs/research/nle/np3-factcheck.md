# Nursing Practice III (NP3) Fact-Check Report

Audited by independent medical fact-checker on 2026-12-15.

## Files Audited
- `src/data/quizzes/np3.json` (160 questions: `np3-001` to `np3-160`; answer key balance: A=40, B=40, C=40, D=40)
- `src/data/flashcards/np3.json` (130 flashcards: `fc-np3-001` to `fc-np3-130`)
- `src/data/glossary/np3.json` (60 terms: `gl-np3-001` to `gl-np3-060`; all 1 word, 3–10 uppercase letters, no answer leaks in clues/meanings)
- `src/data/lightning/np3.json` (60 true/false statements: `lt-np3-001` to `lt-np3-060`; 29 true, 31 false)

## Findings & Fixes

| Id | File | Problem | Fix | Source Used |
|---|---|---|---|---|
| `np3-136` | `src/data/quizzes/np3.json` | Stem attributed the 9-letter `CAUTIONUS` mnemonic to the American Cancer Society (ACS uses 7-letter `CAUTION`; `CAUTIONUS` is the expanded Philippine NLE/nursing review mnemonic), and distractor `"Unexplained weight loss only"` overlapped with the second `U`/`S` in `CAUTIONUS`. | Updated stem to ask for `"the first letter 'U'"` in `"the expanded CAUTIONUS mnemonic"`, replaced distractor `"Unexplained weight loss only"` with `"Upper extremity numbness"`, and clarified the explanation. | Philippine Cancer Society / Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 15th ed. |
| `gl-np3-001`..`005`, `007`..`011`, `013`..`015`, `017`..`026`, `028`..`043`, `045`..`056` (51 items) | `src/data/glossary/np3.json` | `reference` fields contained unverified `Brunner & Suddarth, Ch. XX` chapter numbers cited from memory (chapter numbering shifts across editions). | Dropped the unverified `Ch. XX` numbers and retained `Brunner & Suddarth's Textbook of Medical-Surgical Nursing` (preserving parenthetical topic labels and co-cited sources). | `docs/research/nle/np3-writer-notes-study.md`; editorial citation standard |
| `lt-np3-001`, `003`..`004`, `006`..`011`, `013`..`029`, `031`..`036`, `038`..`043`, `045`..`047`, `049`..`054`, `056`..`058` (50 items) | `src/data/lightning/np3.json` | `reference` fields contained unverified `Brunner & Suddarth, Ch. XX` chapter numbers cited from memory. | Dropped the unverified `Ch. XX` numbers and retained `Brunner & Suddarth's Textbook of Medical-Surgical Nursing` (preserving co-cited sources). | `docs/research/nle/np3-writer-notes-study.md`; editorial citation standard |

## Re-Verified Computations & ABG Interpretations

### IV Drip-Rate Computations
- `np3-011`: 1,000 mL LR over 8 hr at 15 gtt/mL → `(1,000 × 15) ÷ (8 × 60) = 15,000 ÷ 480 = 31.25 → 31 gtt/min`. Keyed answer `[0] 31 gtt/min` **verified**.
- `np3-057`: 1,500 mL 0.9% NaCl over 10 hr at 60 gtt/mL → `(1,500 × 60) ÷ (10 × 60) = 90,000 ÷ 600 = 150 gtt/min` (microdrip `gtt/min = mL/hr = 150`). Keyed answer `[1] 150 gtt/min` **verified**.

### ABG Interpretations (Adult Reference Ranges: pH 7.35–7.45, PaCO2 35–45 mmHg, HCO3− 22–26 mEq/L)
- `np3-065`: pH 7.28 (<7.35), PaCO2 56 (>45), HCO3− 24 (normal) → **Uncompensated respiratory acidosis**. **Verified**.
- `np3-066`: pH 7.51 (>7.45), PaCO2 26 (<35), HCO3− 23 (normal) → **Uncompensated respiratory alkalosis**. **Verified**.
- `np3-067`: pH 7.24 (<7.35), PaCO2 28 (<35), HCO3− 14 (<22) → **Partially compensated metabolic acidosis**. **Verified**.
- `np3-068`: pH 7.49 (>7.45), PaCO2 48 (>45), HCO3− 34 (>26) → **Partially compensated metabolic alkalosis**. **Verified**.
- `np3-069`: pH 7.37 (normal, <7.40), PaCO2 55 (>45), HCO3− 31 (>26) → **Fully compensated respiratory acidosis**. **Verified**.
- `np3-073`: pH 7.50 (>7.45), PaCO2 29 (<35), HCO3− 24 (normal) → Uncompensated respiratory alkalosis → decrease ventilator RR or tidal volume. **Verified**.
- `np3-074`: pH 7.18 (<7.35), PaCO2 52 (>45), HCO3− 15 (<22) → **Mixed respiratory and metabolic acidosis**. **Verified**.
- `np3-076`: pH 7.36 (normal, <7.40), PaCO2 30 (<35), HCO3− 17 (<22) → **Fully compensated metabolic acidosis**. **Verified**.
- `np3-079`: pH 7.31 (<7.35), PaCO2 38 (normal), HCO3− 18 (<22) → **Uncompensated metabolic acidosis**. **Verified**.
- `np3-080`: pH 7.47 (>7.45), PaCO2 43 (normal), HCO3− 31 (>26) → **Uncompensated metabolic alkalosis**. **Verified**.
- `fc-np3-061`: pH 7.28, PaCO2 52, HCO3− 24 → **Uncompensated respiratory acidosis**. **Verified**.
- `fc-np3-062`: pH 7.31, PaCO2 29, HCO3− 16 → **Partially compensated metabolic acidosis**. **Verified**.
- `fc-np3-063`: pH 7.37, PaCO2 55, HCO3− 31 → **Fully compensated respiratory acidosis**. **Verified**.
- `lt-np3-025`: pH 7.30, PaCO2 50, HCO3− 24 stated as uncompensated metabolic acidosis → `isTrue: false` (correction: uncompensated respiratory acidosis). **Verified**.

## Writers' Uncertainty Lists Review

### Quizzes (`docs/research/nle/np3-writer-notes-quizzes.md`)
- `np3-004`, `np3-014` (AORN scrub/circulating roles; WHO Surgical Safety Checklist Time-Out): **Verified**.
- `np3-011`, `np3-057` (IV drip-rate calculations and Kozier & Erb's citation): **Verified**.
- `np3-013` (Modified Aldrete score 9–10/10, BP within 20% of baseline): **Verified**.
- `np3-020`, `np3-021`, `np3-031` (DOH NTP Manual of Procedures, `2HRZE/4HR` side effects): **Verified** (DOH NTP Manual of Procedures is the official Philippine DOH reference).
- `np3-044`, `np3-046` (ACEi + spironolactone hyperkalemia; hypertensive emergency MAP ≤20%–25% reduction in 1st hour): **Verified**.
- `np3-060` (Chronic hyponatremia correction ceiling 8–10 mEq/L in 24 hr to prevent ODS): **Verified**.
- `np3-061` (Albumin-corrected calcium ~0.8 mg/dL per 1 g/dL albumin drop; ionized Ca2+ ~4.5–5.3 mg/dL): **Verified**.
- `np3-087` (Maintenance hemodialysis protein intake ~1.2 g/kg/day per KDOQI/KDIGO): **Verified**.
- `np3-105` (COVID-19 aerosol-generating procedure PPE: N95, eye protection, gown, gloves): **Verified** (avoids prohibited 2026 DOH day-count mandates).
- `np3-108` (Daily ART adherence ≥95%): **Verified**.
- `np3-109` (HIV PEP initiation ideally within 2 hr, up to 72 hr): **Verified**.
- `np3-124` (Vancomycin infusion reaction / Red Man Syndrome, infuse ≥60–90 min): **Verified**.
- `np3-150` (ISMP 'Do Not Use' trailing zero `4.0 mg` / leading zero `0.5 mg`): **Verified**.
- `np3-157` (Systematic review/meta-analysis of RCTs as Level I evidence, Polit & Beck): **Verified**.

### Study Aids (`docs/research/nle/np3-writer-notes-study.md`)
- `fc-np3-002` (Two-physician authorization for incapacitated emergency surgery without surrogate): **Verified**.
- `fc-np3-003` (ASA NPO intervals: 2h clear liquids, 4h breast milk, 6h formula/light meal, 8h fatty/meat): **Verified**.
- `fc-np3-010`, `gl-np3-004` (Modified Aldrete score ≥8–9 for PACU discharge): **Verified**.
- `fc-np3-016` (Tracheostomy wall suction 80–120 mmHg, ≤10–15 sec): **Verified**.
- `fc-np3-028` (ACS chewed aspirin 160–325 mg; MONA priority): **Verified**.
- `fc-np3-030` (Nitroglycerin contraindicated within 24h of sildenafil / 48h of tadalafil): **Verified**.
- `fc-np3-033` (Digoxin therapeutic range 0.5–2.0 ng/mL, 0.5–0.9 ng/mL preferred in HF): **Verified**.
- `fc-np3-064` (Hold pressure ≥5 min, 10–15 min if anticoagulated, after radial ABG): **Verified**.
- `fc-np3-071` (BUN 10–20 mg/dL, Creatinine 0.6–1.2 mg/dL): **Verified**.
- `fc-np3-105` (CAUTIONUS 9th sign): **Verified** (notes variability across review centers appropriately).
- `fc-np3-108` (Brachytherapy <30 min/shift, ≥6 ft distance): **Verified**.
- `gl-np3-001`..`060`, `lt-np3-001`..`060` (Brunner & Suddarth chapter numbers from memory): **Fixed** — removed unverified `Ch. XX` numbers from 51 glossary items and 50 lightning items while keeping the textbook source.

## Do-Not-Test Compliance
Confirmed no items test exact 2026 DOH COVID-19 isolation day-count durations or RA 11215 PhilHealth Z-benefit peso caps.

## Validation
```
$ python3 scripts/validate-cert-content.py NP3 all
quizzes: 160 questions
study: 130 flashcards, 60 glossary, 60 lightning
OK
```
