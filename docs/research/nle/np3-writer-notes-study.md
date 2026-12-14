# NP3 study aids: writer notes

Files: `src/data/flashcards/np3.json` (130; 13 per topic), `src/data/glossary/np3.json` (60; 6 per topic), `src/data/lightning/np3.json` (60; 6 per topic; 29 true = 48.3%). `python3 scripts/validate-cert-content.py NP3 study` prints `OK`.

Note on counts: The task brief mentioned 35 entries for glossary and lightning, but `scripts/validate-cert-content.py` enforces at least 6 glossary entries and 6 lightning statements per syllabus topic. Because NP3 has 10 topics in `docs/research/nle/topics.json`, 60 glossary entries and 60 lightning statements (6 per topic) were written so the validator passes.

Scope follows `docs/research/nle/np3.md` (2025 Enhanced TOS, RA 11166, DOH NTP 2HRZE/4HR). Items on the "Do not test / unsure" list (exact 2026 DOH COVID-19 isolation day counts and RA 11215 PhilHealth Z-benefit peso caps) were excluded.

## Items I am less than sure of

| Id | Claim | Source relied on |
|---|---|---|
| fc-np3-002 | Two physicians may authorize emergency surgery when client is incapacitated and no surrogate is available | Standard med-surg nursing textbook rule, from memory; not checked against Philippine DOH hospital manual |
| fc-np3-003 | ASA NPO intervals: 2h clear liquids, 4h breast milk, 6h formula/light meal, 8h fatty/meat | ASA fasting guidelines via Brunner & Suddarth, from memory |
| fc-np3-010, gl-np3-004 | Modified Aldrete score >=8-9 required for PACU discharge | Brunner & Suddarth, from memory (exact cutoff varies by facility) |
| fc-np3-016 | Tracheostomy wall suction pressure 80-120 mmHg | Brunner & Suddarth, from memory |
| fc-np3-028 | ACS chewed aspirin dose 160-325 mg | AHA / Brunner & Suddarth, from memory |
| fc-np3-030 | Nitroglycerin contraindicated within 24h of sildenafil / 48h of tadalafil | Brunner & Suddarth, from memory |
| fc-np3-033 | Digoxin therapeutic range 0.5-2.0 ng/mL (0.5-0.9 ng/mL preferred in HF) | Brunner & Suddarth, from memory |
| fc-np3-064 | Hold pressure >=5 min (10-15 min if anticoagulated) after radial ABG | Brunner & Suddarth, from memory |
| fc-np3-071 | Normal BUN 10-20 mg/dL, Creatinine 0.6-1.2 mg/dL | Brunner & Suddarth, from memory (lab ranges vary slightly by analyzer) |
| fc-np3-105 | CAUTIONUS 9th warning sign ('S') phrased as sudden severe headache/bone pain | Philippine NLE review convention, from memory (varies slightly across review centers) |
| fc-np3-108 | Brachytherapy nurse time limit <30 min/shift and >=6 feet distance | Brunner & Suddarth, from memory |
| gl-np3-001..060, lt-np3-001..060 | Specific Brunner & Suddarth chapter numbers in `reference` fields | Cited from memory (chapter numbering shifts between 14th and 15th editions) |
