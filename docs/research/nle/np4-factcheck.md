# NP4 Fact-Check Report

Audited by review sub-agent on 2026-12-15.

## Files Audited
- [`src/data/quizzes/np4.json`](file:///Users/jetchmerald/.t3/worktrees/cplace-reviewer/t3-a6257813-15282d2c3a3d0061/src/data/quizzes/np4.json) — **160 questions** (`np4-001` to `np4-160`; 16 per topic across 10 topics; answer key balance: A=40, B=40, C=40, D=40)
- [`src/data/flashcards/np4.json`](file:///Users/jetchmerald/.t3/worktrees/cplace-reviewer/t3-a6257813-15282d2c3a3d0061/src/data/flashcards/np4.json) — **130 flashcards** (`fc-np4-001` to `fc-np4-130`; 13 per topic)
- [`src/data/glossary/np4.json`](file:///Users/jetchmerald/.t3/worktrees/cplace-reviewer/t3-a6257813-15282d2c3a3d0061/src/data/glossary/np4.json) — **60 terms** (`gl-np4-001` to `gl-np4-060`; 6 per topic; all ONE word, 3–10 capital letters, no clue/meaning leaks)
- [`src/data/lightning/np4.json`](file:///Users/jetchmerald/.t3/worktrees/cplace-reviewer/t3-a6257813-15282d2c3a3d0061/src/data/lightning/np4.json) — **60 true/false statements** (`lt-np4-001` to `lt-np4-060`; 6 per topic; 30 true, 30 false)

**Total items audited:** 410

## Findings & Fixes
No clinical, calculation, reference, or formatting errors were found across the 410 audited items. **0 items required fixes.**

| Id | Problem | Fix | Source Used |
|---|---|---|---|
| — | None found across all 410 items | No edits required | `docs/research/nle/overview.md`, `docs/research/nle/np4.md`, Brunner & Suddarth, Kozier & Erb, ADA Standards of Care, WHO Asia-Pacific BMI, RA 10912 |

## Computations Re-Verified
1. **`np4-001` (BMI):** $72\text{ kg} / (1.65\text{ m})^2 = 72 / 2.7225 = 26.446 \approx 26.4\text{ kg/m}^2$ → ≥25.0 kg/m² = **Obese** (WHO Asia-Pacific). Verified.
2. **`np4-006` (Tube-feeding rate):** $1{,}440\text{ mL} / 24\text{ hr} = \mathbf{60\text{ mL/hr}}$. Verified.
3. **`np4-007` (Tube-feeding kcal/hr):** $1{,}000\text{ mL} / 20\text{ hr} = 50\text{ mL/hr}$; $50\text{ mL/hr} \times 1.2\text{ kcal/mL} = \mathbf{60\text{ kcal/hr}}$. Verified.
4. **`np4-066` (Lispro peak):** Given at 07:30 AM; rapid-acting peak at 1–2 hours → **08:30 AM to 09:30 AM**. Verified.
5. **`np4-070` (IV Regular insulin drip):** $0.1\text{ units/kg/hr} \times 70\text{ kg} = 7\text{ units/hr}$; at $100\text{ units}/100\text{ mL} = 1\text{ unit/mL}$ → **7 mL/hr**. Verified.
6. **`np4-097` (GCS total):** Eye opening to pain (2) + Verbal incomprehensible sounds (2) + Motor withdrawal from pain (4) = **8**. Verified.

## Writer Uncertainty Lists Verified

### From `docs/research/nle/np4-writer-notes-quizzes.md`
| Id | Claim Checked | Status | Verification & Source |
|---|---|---|---|
| `np4-001` | WHO Asia-Pacific BMI cutoffs (23.0–24.9 overweight, ≥25.0 obese) | **Verified** | Confirmed against WHO Western Pacific / IASO / IOTF Asia-Pacific guidelines and Philippine DOH clinical screening standards. |
| `np4-014` | Returning 60 mL GRV; hold thresholds 250–500 mL | **Verified** | Consistent with Kozier & Erb and ASPEN enteral nutrition standards (small residuals below hold thresholds are returned to prevent fluid/electrolyte loss). |
| `np4-063` | Morphine avoided in acute pancreatitis on classic nursing exams due to sphincter of Oddi spasm | **Verified** | Stem explicitly frames this as classic nursing exam teaching and traditional rationale, matching `np4.md` §2 and Brunner & Suddarth. |
| `np4-071` | Holding metformin around/48 hours after iodinated contrast and checking renal function | **Verified** | Confirmed against ADA Standards of Care / FDA labeling for metformin and iodinated contrast. |
| `np4-076` | Serum potassium cutoff <3.3 mEq/L to hold IV insulin in DKA until K+ is replaced | **Verified** | Confirmed against ADA Standards of Care / DKA consensus guidelines (<3.3 mEq/L requires holding insulin and giving IV K+ first). |
| `np4-112` | Max adult IV phenytoin rate 50 mg/min; incompatible with dextrose | **Verified** | Confirmed against FDA/Pfizer phenytoin prescribing info (max 50 mg/min in adults; compatible only with 0.9% NaCl, precipitates in dextrose). |
| `np4-130` | Post-cataract lifting restriction >5 lbs (2.3 kg) | **Verified** | Consistent with `np4.md` §2; distractor option states lifting a 10-kg (22-lb) toddler, which is unsafe under any protocol. |
| `np4-156` | RA 10912 (CPD Act of 2016) mandates CPD units for PRC PIC renewal | **Verified** | Confirmed against RA 10912 and PRC CPD Council of Nursing guidelines (15 CPD units per 3-year renewal cycle, with statutory/transitional exemptions). |

### From `docs/research/nle/np4-writer-notes-study.md`
| Id(s) | Claim Checked | Status | Verification & Source |
|---|---|---|---|
| `fc-np4-001`, `lt-np4-006` | Asia-Pacific BMI cutoffs: normal 18.5–22.9, overweight ≥23.0, obese ≥25.0 | **Verified** | Confirmed against WHO Western Pacific / Asia-Pacific BMI classification. |
| `fc-np4-003` | Prealbumin half-life ~2–3 days vs. albumin ~20 days | **Verified** | Confirmed in standard clinical nutrition and nursing references. |
| `fc-np4-004` | Bedside NGT aspirate pH cutoff ≤4–5 | **Verified** | Consistent with `np4.md` §2 and Kozier & Erb. |
| `fc-np4-022` | Long-term PPI risks: *C. diff*, osteoporosis/fractures, hypomagnesemia, B12 deficiency | **Verified** | Confirmed in Brunner & Suddarth and FDA PPI safety communications. |
| `fc-np4-043` | Cirrhosis protein target 1.2–1.5 g/kg/day; brief restriction only in acute severe encephalopathy | **Verified** | Confirmed ESPEN 1.2–1.5 g/kg/day target; brief acute restriction aligns with `np4.md` §2 and `np4-051`. |
| `fc-np4-045` | Initial post-op T-tube bile output ~300–500 mL/day | **Verified** | Confirmed for first 24 hours post-op before progressively decreasing. |
| `fc-np4-048` | Acute pancreatitis pain: classic board rule avoids morphine | **Verified** | Explicitly framed as classic board rule; consistent with `np4.md` §2 and `np4-063`. |
| `fc-np4-051` | Post-liver biopsy right-side positioning for 2–4 hours | **Verified** | Confirmed in Brunner & Suddarth and consistent with `lt-np4-020`. |
| `fc-np4-054`–`057`, `gl-np4-025` | Insulin onset/peak/duration ranges | **Verified** | Consistent across all NP4 files (`np4-066`, `fc-np4-054`–`057`, `gl-np4-025`–`026`, `lt-np4-025`–`027`) and ADA/Brunner & Suddarth. |
| `fc-np4-062`, `fc-np4-064` | DKA HCO3- <15 mEq/L, K+ replacement <5.3 mEq/L, add D5W at 200–250 mg/dL | **Verified** | Confirmed against ADA DKA consensus guidelines. |
| `fc-np4-077` | Post-transsphenoidal hypophysectomy avoid nose blowing/toothbrushing for 2 weeks | **Verified** | Confirmed in post-op pituitary surgery protocols (sublabial approach avoids toothbrushing for ~2 weeks; all approaches avoid nose blowing). |
| `fc-np4-095` | Wet plaster cast air-dry time 24–72 hours | **Verified** | Confirmed in orthopedic nursing guidelines (24–48 hrs small casts, up to 72 hrs large/leg casts). |
| `fc-np4-105`, `lt-np4-054` | Post-cataract lifting limit >5 lbs | **Verified** | Consistent with `np4.md` §2 and `np4-130`. |
| `lt-np4-060` | In-use insulin vials at room temperature up to 28 days | **Verified** | Confirmed against ADA and FDA standard insulin storage guidance. |
| `fc-np4-127` | RA 10912 requires CPD units for PRC PIC renewal | **Verified** | Confirmed against RA 10912 and PRC guidelines. |

## Do-Not-Test Compliance
Checked all four NP4 files for prohibited topics from `docs/research/nle/np4.md` §5 (2026 DOH PhilPEN/RHU oral diabetes agent formulary updates such as SGLT2i/GLP-1RA availability). None are tested.

## Validation
`python3 scripts/validate-cert-content.py NP4 all` →
```
quizzes: 160 questions
study: 130 flashcards, 60 glossary, 60 lightning
OK
```
