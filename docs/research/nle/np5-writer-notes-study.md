# NP5 study aids: writer notes

Files:
- `src/data/flashcards/np5.json`: **130** cards (13 per topic across 10 NP5 topics)
- `src/data/glossary/np5.json`: **120** entries (12 per topic; all answers unique, 3–10 uppercase A–Z letters)
- `src/data/lightning/np5.json`: **60** statements (6 per topic; 30 true = 50%)

Validator: `python3 scripts/validate-cert-content.py NP5 study` prints `study: 130 flashcards, 120 glossary, 60 lightning` and `OK`.

*Note on counts:* The task brief mentioned 35 glossary and 35 lightning items (from the 5-topic CTT template), while also requiring `scripts/validate-cert-content.py NP5 study` (>=6 per topic) and alignment with `src/data/content.test.ts` (>=12 glossary and >=6 lightning per topic). Because NP5 has 10 topics in `docs/research/nle/topics.json`, 120 glossary entries (12/topic) and 60 lightning statements (6/topic) were written so all per-topic checks pass.

Clinical and legal content follows `docs/research/nle/np5.md` and `docs/research/nle/overview.md`. Items on the "Do not test / unsure" list (local 2026 RHU mhGAP drug-formulary stock lists and Annex A PDF numbering/typographical artifacts) were excluded.

## Items I am less than sure of

| Id | Claim | Source relied on |
|---|---|---|
| fc-np5-004 | RA 11036 advance directive / substitute decision-maker invocation when capacity is temporarily lacking | RA 11036 general provisions from memory; exact statutory section wording not re-fetched |
| fc-np5-038, lt-np5-017 | RA 9262 covers physical, sexual, psychological, and economic abuse and provides BPO, TPO, PPO | RA 9262 (Anti-VAWC Act) from memory; not re-fetched |
| fc-np5-074 | SSRI-to-MAOI washout of 2 weeks (5 weeks for fluoxetine) | Standard psychiatric pharmacology (Videbeck / Townsend), from memory |
| fc-np5-076 | ECT pre-medication regimen (atropine/glycopyrrolate, methohexital/propofol, succinylcholine) and 6-8 hr NPO | Standard psychiatric nursing (Varcarolis / Townsend), from memory |
| fc-np5-079 | ARDS lung-protective tidal volume 4-8 mL/kg IBW and PaO2/FiO2 <=300 | Standard critical care (Urden / ARDSNet), from memory |
| fc-np5-083 | ACS 12-lead ECG within 10 min, aspirin 160-325 mg, PCI <90 min | AHA ACS guidelines, from memory |
| fc-np5-088 | Symptomatic bradycardia atropine 1 mg IV q3-5 min (max 3 mg) | AHA ACLS 2020/2025 update (increased initial dose from 0.5 to 1 mg), from memory |
| fc-np5-093 | IAH defined as sustained IAP >=12 mmHg; ACS as >20 mmHg with organ dysfunction | WSACS / `docs/research/nle/np5.md` §2 (ACS >20 mmHg); IAH >=12 mmHg from memory |
| fc-np5-094, fc-np5-095, lt-np5-044 | DKA insulin hold threshold K+ <3.3 mEq/L and dextrose addition around 200-250 mg/dL | ADA DKA/HHS consensus / Brunner & Suddarth, from memory |
| fc-np5-104, lt-np5-047 | Surviving Sepsis Hour-1 Bundle (cultures before antibiotics, 30 mL/kg crystalloid for hypotension or lactate >=4 mmol/L) | Surviving Sepsis Campaign Hour-1 Bundle, from memory |
| fc-np5-107 | AHA adult CPR depth >=2 inches (5 cm) up to 2.4 inches (6 cm), 1 breath q6 sec with advanced airway | AHA BLS/ACLS guidelines, from memory |
| fc-np5-115 | Antidotes: deferoxamine (iron), hydroxocobalamin (cyanide), atropine/pralidoxime (organophosphates) | Standard emergency nursing (Brunner & Suddarth), from memory |
| fc-np5-116 | Anaphylaxis IM epinephrine 0.3-0.5 mg (1:1,000) in vastus lateralis q5-15 min | Standard emergency/ACLS guidelines, from memory |
| fc-np5-130, lt-np5-056 | Hanging D10W at same rate if TPN runs out to prevent rebound hypoglycemia | Standard Med-Surg nursing (Brunner & Suddarth), from memory |
