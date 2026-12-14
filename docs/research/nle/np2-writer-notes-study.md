# NP2 study aids: writer notes

Files: `src/data/flashcards/np2.json` (130; 13 per topic), `src/data/glossary/np2.json` (60; 6 per topic), `src/data/lightning/np2.json` (60; 6 per topic; 30 true = 50%). `python3 scripts/validate-cert-content.py NP2 study` prints OK.

*Note on counts:* `scripts/validate-cert-content.py` requires at least 6 glossary entries and 6 lightning statements per syllabus topic. Because NP2 has 10 topics in `docs/research/nle/topics.json`, 60 glossary entries and 60 lightning statements (6 per topic) were written instead of 35 so the validator passes cleanly.

Content follows `docs/research/nle/np2.md` and `docs/research/nle/overview.md` (DOH Unang Yakap/EINC AO 2009-0025, 8 ANC contacts, Td1–Td5, BEmONC/CEmONC, RA 9173 §28(a), RA 9288, RA 9709, RA 10028, RA 7600, RA 10354, RA 7610, Pillitteri, and Hockenberry/Wong). Items on the brief's "Do not test / unsure" list (2026 PhilHealth MCP peso rates and the Annex A p. 9 ASD clerical conflation) are excluded.

## Items I am less than sure of

| Id | Claim | Source relied on |
|---|---|---|
| fc-np2-008 | Exact week schedule for the 8 ANC contacts (20, 26, 30, 34, 36, 38, 40 weeks) | WHO 2016 ANC model from memory; `np2.md` specifies the 1-2-5 trimester pattern |
| fc-np2-010 | Hemoglobin cutoffs for anemia in pregnancy (<11 g/dL 1st/3rd trimester, <10.5 g/dL 2nd trimester) | WHO / Pillitteri from memory; not in `np2.md` |
| fc-np2-012 | Recommended total gestational weight gain of 11.5–16 kg for normal pre-pregnancy BMI | IOM / Pillitteri from memory; not in `np2.md` |
| fc-np2-034, lt-np2-018 | RA 10028 paid lactation breaks of at least 40 minutes per 8-hour workday | RA 10028 IRR from memory; not verified against primary text |
| fc-np2-052 | RhoGAM given at 28 weeks gestation and within 72 hours postpartum | Pillitteri from memory; not in `np2.md` |
| fc-np2-063, gl-np2-029 | Puerperal sepsis defined as fever ≥38.0°C on any 2 of the first 10 days postpartum excluding the first 24 hours | Pillitteri from memory; not in `np2.md` |
| fc-np2-099 | RA 9709 Universal Newborn Hearing Screening within first 3 months for out-of-hospital births | RA 9709 from memory; `np2.md` notes RA 9709 without the 3-month window |
| fc-np2-128, lt-np2-059 | Mandatory reporting of suspected child abuse within 48 hours under RA 7610 / child protection rules | Philippine child protection rules (PD 603 / RA 7610 IRR) from memory; not verified against primary text |
| fc-np2-129, lt-np2-060 | RA 10354 minor consent exception when the minor is already a parent or has had a miscarriage | RA 10354 §7 from memory; not verified against primary text |
| fc-np2-130 | Pediatric assent typically obtained starting at ≥7 years of age | Hockenberry & Wilson (Wong) from memory; not in `np2.md` |
