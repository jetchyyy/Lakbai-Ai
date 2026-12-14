# NP4 study aids: writer notes

Files: `src/data/flashcards/np4.json` (130; 13 per topic), `src/data/glossary/np4.json` (60; 6 per topic), `src/data/lightning/np4.json` (60; 6 per topic; 30 true = 50%). `python3 scripts/validate-cert-content.py NP4 study` prints `OK`.

*Count note:* The task brief listed 35 glossary and 35 lightning items (matching 5-topic certifications such as CTT), whereas NP4 has **10 topics** in `docs/research/nle/topics.json` and `scripts/validate-cert-content.py` requires at least 6 entries per topic (`10 × 6 = 60`). Both `np4.json` glossary and lightning files therefore contain 60 items (6 per topic) so the validator passes cleanly.

Content follows `docs/research/nle/np4.md`, `docs/research/nle/overview.md`, and `docs/research/nle/topics.json`. Items on the brief's "Do not test / unsure" list (exact 2026 DOH PhilPEN/RHU formulary updates for SGLT2i/GLP-1RA) were excluded.

## Items I am less than sure of

| Id | Claim | Source relied on |
|---|---|---|
| fc-np4-001, lt-np4-006 | Asia-Pacific BMI cutoffs: normal 18.5–22.9, overweight ≥23.0, obese ≥25.0 | `np4.md` §2 and WHO Asia-Pacific classification from memory; not re-fetched |
| fc-np4-003 | Prealbumin half-life ~2–3 days vs. albumin ~20 days | Brunner & Suddarth from memory; exact day ranges vary slightly across editions |
| fc-np4-004 | Bedside NGT aspirate pH cutoff ≤4–5 | `np4.md` §2 (pH <4–5) and Kozier & Erb from memory; institutional cutoffs vary (≤4 vs. ≤5.5) |
| fc-np4-022 | Long-term PPI risks include C. diff, osteoporosis/fractures, hypomagnesemia, and B12 deficiency | Brunner & Suddarth / pharmacology references from memory |
| fc-np4-043 | Stable cirrhosis protein target 1.2–1.5 g/kg/day; brief restriction only in acute severe encephalopathy | Modern ESPEN/Brunner & Suddarth guidance from memory; older NLE reviewers still teach blanket low-protein diets |
| fc-np4-045 | Initial post-op T-tube bile output ~300–500 mL/day | Brunner & Suddarth from memory; exact expected mL/day range varies by source |
| fc-np4-048 | Acute pancreatitis pain control: classic board teaching avoids morphine due to sphincter of Oddi spasm | `np4.md` §2; modern clinical guidelines allow morphine/fentanyl, so framed explicitly as classic board teaching |
| fc-np4-051 | Post-liver biopsy right-side positioning duration 2–4 hours | Brunner & Suddarth from memory; some facilities use 2–6 hours |
| fc-np4-054, fc-np4-055, fc-np4-056, fc-np4-057, gl-np4-025 | Insulin onset/peak/duration ranges (e.g., Regular duration 5–8 hrs; NPH duration 12–18 hrs; Glargine 20–24 hrs) | `np4.md` §2 and ADA / Brunner & Suddarth from memory; exact duration windows vary slightly across textbooks |
| fc-np4-062, fc-np4-064 | DKA HCO3- <15 mEq/L, K+ replacement threshold <5.3 mEq/L, and add D5W at 200–250 mg/dL | ADA DKA consensus / Brunner & Suddarth from memory; exact thresholds vary slightly (e.g., K+ <5.0–5.3, D5W at 200–250 mg/dL) |
| fc-np4-077 | Post-transsphenoidal hypophysectomy avoid nose blowing/toothbrushing for 2 weeks | Brunner & Suddarth from memory; exact restriction duration (10–14 days vs. 2–4 weeks) varies by surgeon |
| fc-np4-095 | Wet plaster cast air-dry time 24–72 hours | Brunner & Suddarth from memory; depends on cast thickness |
| fc-np4-105, lt-np4-054 | Post-cataract lifting limit >5 lbs | `np4.md` §2 and Brunner & Suddarth from memory; some guidelines state 5–10 lbs |
| lt-np4-060 | In-use insulin vials kept at room temperature up to 28 days | ADA / manufacturer standard from memory; some newer insulin analogs differ (e.g., 28–42 days) |
| fc-np4-127 | RA 10912 (CPD Act of 2016) requires CPD units for PRC PIC renewal | `np4.md` §2 and Philippine statutory memory; exact current PRC CPD unit count not cited |
