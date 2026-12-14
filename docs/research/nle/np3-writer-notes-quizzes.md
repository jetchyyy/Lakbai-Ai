# NP3 quiz bank: writer notes

File: `src/data/quizzes/np3.json` (`np3-001` to `np3-160`, 16 per topic across all 10 NP3 topics). Written 2026-12-15.

Mix: 105 problem (65.6%) / 55 theory (34.4%); 48 easy (30.0%) / 72 medium (45.0%) / 40 hard (25.0%); answer key A 40 (25.0%), B 40 (25.0%), C 40 (25.0%), D 40 (25.0%). `python3 scripts/validate-cert-content.py NP3 quizzes` prints `OK`.

Clinical standards, reference ranges, and Philippine statutory rules follow `docs/research/nle/overview.md` and `docs/research/nle/np3.md`. Standard adult reference ranges used and stated in explanations: Na+ 135–145 mEq/L, K+ 3.5–5.0 mEq/L, Ca2+ 8.5–10.5 mg/dL, Mg2+ 1.5–2.5 mEq/L, ABG pH 7.35–7.45, PaCO2 35–45 mmHg, HCO3− 22–26 mEq/L, WBC 4,500–11,000/mm³ (ANC <500 = severe neutropenia), Platelets 150,000–400,000/mm³, therapeutic warfarin INR 2.0–3.0. Items on the brief's "Do not test / unsure" list (exact 2026 DOH COVID-19 isolation durations and RA 11215 PhilHealth Z-benefit peso caps) are excluded.

## Items I'm less than sure of

| Id | Claim | Source relied on |
|---|---|---|
| np3-004, np3-014 | AORN perioperative scrub/circulating role split and WHO Surgical Safety Checklist Sign-In / Time-Out / Sign-Out phrasing. | AORN Guidelines / WHO Checklist (memory; primary PDFs not fetched) |
| np3-011, np3-057 | Textbook edition citation (`Kozier & Erb's Fundamentals of Nursing, 11th ed.`) for IV drip-rate calculation examples. | Edition number from memory; arithmetic verified directly |
| np3-013 | Modified Aldrete score discharge threshold of 9–10/10 and BP within 20% of pre-anesthetic baseline. | Brunner & Suddarth (memory; primary Aldrete paper not fetched) |
| np3-020, np3-021, np3-031 | Exact citation title `DOH National Tuberculosis Control Program (NTP) Manual of Procedures` for 2HRZE/4HR side effects. | `docs/research/nle/np3.md` §3 (primary NTP manual not fetched) |
| np3-044, np3-046 | Textbook edition (`15th ed.`) and AHA/ACC hypertensive emergency MAP reduction target (≤20%–25% in first hour). | Brunner & Suddarth / AHA-ACC guidelines (memory) |
| np3-060 | Chronic hyponatremia correction ceiling of 8–10 mEq/L per 24 hours to prevent osmotic demyelination syndrome. | Brunner & Suddarth (memory; some guidelines specify ≤8 mEq/L) |
| np3-061 | Albumin-corrected calcium rule (~0.8 mg/dL per 1 g/dL albumin drop) and ionized calcium range (~4.5–5.3 mg/dL). | Brunner & Suddarth (memory; not re-fetched) |
| np3-087 | Maintenance hemodialysis protein intake target (~1.2 g/kg/day). | KDIGO CKD Guidelines (memory) |
| np3-105 | CDC/WHO aerosol-generating procedure PPE list (N95, eye protection, gown, gloves) for COVID-19. | CDC/WHO IPC guidance (memory; avoided 2026 DOH isolation day-counts per brief) |
| np3-108 | Daily ART adherence target cited as ≥95%. | WHO Consolidated HIV Guidelines (memory) |
| np3-109 | HIV post-exposure prophylaxis (PEP) initiation window (ideally within 2 hours, up to 72 hours). | CDC/DOH PEP Guidelines (memory) |
| np3-124 | Vancomycin infusion reaction ('Red Man Syndrome') minimum infusion duration (≥60–90 minutes). | Brunner & Suddarth (memory) |
| np3-150 | ISMP 'Do Not Use' list citation for trailing zero (`4.0 mg`) and leading zero (`0.5 mg`) rules. | ISMP List of Error-Prone Abbreviations (memory) |
| np3-157 | Level I evidence hierarchy placement (systematic review/meta-analysis of RCTs) cited to Polit & Beck. | Polit & Beck, Nursing Research (memory) |

## Deliberate choices

- **No calculators allowed on NLE:** Both IV drip-rate computations (`np3-011`, `np3-057`) use clean whole-number divisors (`1,000 × 15 ÷ 480 = 31.25 → 31 gtt/min`; `1,500 × 60 ÷ 600 = 150 gtt/min`) so examinees can solve them by hand.
- **No unverified chapter/section numbers:** References cite textbook edition/section topic or statute/guideline name rather than inventing chapter or section numbers.
- **Philippine standards prioritized:** DOH NTP `2HRZE/4HR` (`np3-020`, `np3-021`, `np3-031`), RA 11166 HIV testing consent at age ≥15 (`np3-097`), and RA 9173 delegation/incident-report charting rules (`np3-145`, `np3-147`) follow local Philippine law and DOH policy.
