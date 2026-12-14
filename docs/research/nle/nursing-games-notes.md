# Nursing Games Reference Notes — Lab Values & Priority Call

This note documents the clinical reference sources used in [`src/data/nursing/labValues.ts`](../../../src/data/nursing/labValues.ts) and [`src/data/nursing/priorityScenarios.ts`](../../../src/data/nursing/priorityScenarios.ts), and highlights laboratory reference ranges where standard nursing/medical textbooks differ.

---

## Primary Sources Used

1. **Brunner & Suddarth's *Textbook of Medical-Surgical Nursing*, 15th ed.** (Appendix A & disease chapters) — primary source for adult CBC, serum electrolytes, ABGs, coagulation, cardiac markers, and acute medical-surgical prioritization.
2. **Pagana's *Manual of Diagnostic and Laboratory Tests*, 7th ed.** — primary source for renal panels, lipids, liver function tests, coagulation (PT/INR), BNP, and HbA1c.
3. **Videbeck's *Psychiatric-Mental Health Nursing*, 9th ed.** — lithium therapeutic range (0.6–1.2 mEq/L), suicide safety cues, and alcohol withdrawal thiamine priority.
4. **Pillitteri's *Maternal & Child Health Nursing*, 9th ed.** — magnesium sulfate toxicity, placenta previa triage, umbilical cord prolapse, pediatric epiglottitis, and post-tonsillectomy hemorrhage.
5. **Karch's *Focus on Nursing Pharmacology*, 9th ed.** — therapeutic drug monitoring for digoxin, phenytoin, and theophylline.
6. **Kozier & Erb's *Fundamentals of Nursing*, 11th ed.** — Maslow's hierarchy and ADPIE prioritization principles.
7. **AHA BLS / ACLS Guidelines & ADA Standards of Care** — shockable vs. non-shockable arrest rhythms, jaw-thrust in suspected C-spine trauma, and fasting blood glucose cutoffs.

---

## Ranges Where Textbooks Differ (and Choices Made)

Philippine hospital laboratories commonly report both **conventional** (US) and **SI** units (notably mmol/L for glucose, g/L for hemoglobin, volume fraction for hematocrit, and µmol/L for creatinine/bilirubin). Where textbooks or analyzers vary slightly, the commonly taught Philippine NLE board-exam range was selected and noted in each item's `note` field:

| Test | Chosen NLE Range | Alternate Textbook / Lab Variants | Notes |
|---|---|---|---|
| **WBC Count** | `4,500–11,000 /mm³` (`4.5–11.0 × 10⁹/L`) | `4,000–10,000` or `5,000–10,000 /mm³` | Brunner & Suddarth uses `4,500–11,000 /mm³`. |
| **Hemoglobin (Male)** | `14.0–17.5 g/dL` (`140–175 g/L`) | `13.5–17.5 g/dL` | Philippine CBCs often report `g/L` (×10). |
| **Hematocrit (Male)** | `42%–52%` (`0.42–0.52`) | `40%–52%` | SI volume fraction `0.42–0.52` is standard in PH labs. |
| **Potassium (K⁺)** | `3.5–5.0 mEq/L` | `3.5–5.1` or `3.5–5.2 mEq/L` | `3.5–5.0 mEq/L` is the classic NLE board cutoff. |
| **Calcium (Total Ca²⁺)** | `8.5–10.5 mg/dL` (`2.12–2.62 mmol/L`) | Pagana: `9.0–10.5 mg/dL` | Brunner & Suddarth cites `8.5–10.5 mg/dL`. |
| **Magnesium (Mg²⁺)** | `1.5–2.5 mEq/L` | `1.3–2.1 mEq/L` or `1.6–2.6 mg/dL` | `1.5–2.5 mEq/L` is standard in NLE review. |
| **Chloride (Cl⁻)** | `96–106 mEq/L` | `98–106` or `98–107 mEq/L` | `96–106 mEq/L` matches Brunner & Suddarth. |
| **BUN** | `10–20 mg/dL` (`3.6–7.1 mmol/L`) | `7–20 mg/dL` | Pagana cites `10–20 mg/dL`. |
| **Creatinine (Adult)** | `0.6–1.2 mg/dL` (`53–106 µmol/L`) | Female `0.5–1.1`, Male `0.6–1.2` or `0.7–1.3 mg/dL` | Composite adult range `0.6–1.2 mg/dL` used for general drill. |
| **Urine Specific Gravity** | `1.005–1.030` | `1.010–1.025` | `1.005–1.030` is standard in Pagana. |
| **Fasting Blood Glucose** | `70–99 mg/dL` (`3.9–5.5 mmol/L`) | Older texts cite `70–110 mg/dL` | Modern ADA cutoff is `< 100 mg/dL` normal; `100–125` impaired fasting glucose; `≥ 126` diabetes. |
| **Prothrombin Time (PT)** | `11.0–12.5 sec` | `11.0–13.5 sec` (reagent-dependent) | INR (`0.8–1.1` normal; `2.0–3.0` on warfarin) standardizes across reagents. |
| **aPTT** | `25–35 sec` | `30–40 sec` | Brunner & Suddarth cites `25–35 sec`; therapeutic heparin target is `1.5–2.5×` control. |
| **ALT (SGPT)** | `7–56 U/L` | Pagana: `4–36 U/L` | Philippine hospital automated analyzers commonly use `7–56 U/L`. |
| **Total Bilirubin** | `0.2–1.2 mg/dL` (`3.4–20.5 µmol/L`) | `0.1–1.0` or `0.3–1.0 mg/dL` | `0.2–1.2 mg/dL` reflects common clinical lab intervals. |
| **Digoxin (Therapeutic)** | `0.5–2.0 ng/mL` | `0.5–0.9 ng/mL` (modern HF target) | Classic NLE board toxicity threshold remains `> 2.0 ng/mL`; modern HF guidelines prefer `0.5–0.9 ng/mL`. |
