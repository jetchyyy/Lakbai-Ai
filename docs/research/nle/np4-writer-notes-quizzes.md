# NP4 quiz bank: writer notes

File: `src/data/quizzes/np4.json` (`np4-001` to `np4-160`, 16 per topic across all 10 NP4 topics). Written 2026-12-15.

Mix: 103 problem (64.4%) / 57 theory (35.6%); 48 easy (30.0%) / 72 medium (45.0%) / 40 hard (25.0%); answer key A 40 (25.0%), B 40 (25.0%), C 40 (25.0%), D 40 (25.0%). `python3 scripts/validate-cert-content.py NP4 quizzes` prints `OK`.

Clinical rules, lab ranges, and Philippine statutory/DOH standards follow `docs/research/nle/overview.md` and `docs/research/nle/np4.md`. Standard adult normal lab ranges used (and stated in items/explanations): FBS 70–99 mg/dL, HbA1c <5.7%, serum ammonia 15–45 mcg/dL, serum amylase 30–110 U/L, serum lipase 0–160 U/L, serum Ca2+ 8.5–10.5 mg/dL, serum Na+ 135–145 mEq/L, serum K+ 3.5–5.0 mEq/L, PO4 2.5–4.5 mg/dL, Mg2+ 1.5–2.5 mEq/L, platelets 150,000–400,000/mm³, urine specific gravity 1.005–1.030, and intraocular pressure (IOP) 10–21 mmHg. Exact 2026 DOH PhilPEN/diabetes oral agent formulary updates (e.g., SGLT2i/GLP-1RA availability in public RHUs) are not tested, per the brief's "Do not test / unsure" list.

## Items I'm less than sure of

| Id | Claim | Source relied on |
|---|---|---|
| np4-001 | WHO Asia-Pacific BMI cutoffs (23.0–24.9 overweight, >=25.0 obese) applied in Philippine screening. | `docs/research/nle/np4.md` (section 2); WHO Western Pacific / DOH PhilPEN (primary circular not re-fetched) |
| np4-014 | Returning a 60 mL gastric residual volume (GRV) and holding thresholds of 250–500 mL; some modern critical-care protocols omit routine GRV checks. | Kozier & Erb's Fundamentals of Nursing; `docs/research/nle/np4.md` |
| np4-063 | Classic board teaching that morphine is avoided in acute pancreatitis due to sphincter of Oddi spasm concern (modern practice debates this). | `docs/research/nle/np4.md` (section 2); Brunner & Suddarth |
| np4-071 | Holding metformin around/48 hours after iodinated contrast and checking renal function; newer ACR/ADA guidelines stratify by eGFR. | `docs/research/nle/np4.md` (section 2); Brunner & Suddarth |
| np4-076 | Specific serum potassium cutoff (<3.3 mEq/L) to hold IV insulin in DKA until K+ is replaced. | ADA Standards of Care in Diabetes (from memory) |
| np4-112 | Maximum adult IV phenytoin infusion rate of 50 mg/min and incompatibility with dextrose solutions. | Brunner & Suddarth (from memory) |
| np4-130 | Post-cataract lifting restriction of >5 lbs (2.3 kg); some surgical protocols permit up to 10–15 lbs. | `docs/research/nle/np4.md` (section 2) |
| np4-156 | RA 10912 (CPD Act of 2016) mandatory CPD units for PRC PIC renewal; specific PRC/BON transitional waivers vary by period. | Philippine statute RA 10912 (from memory; primary PRC CPD resolution not re-fetched) |

## Deliberate choices

- Textbook references cite `Brunner & Suddarth's Textbook of Medical-Surgical Nursing` and `Kozier & Erb's Fundamentals of Nursing` by topic area rather than guessing specific edition chapter numbers.
- Diabetes pharmacotherapy items focus on standard insulin regimens, metformin, and sulfonylureas rather than unverified 2026 RHU formulary updates.
