# NP5 quiz bank: writer notes

File: `src/data/quizzes/np5.json` (`np5-001` to `np5-160`, 16 per topic across all 10 NP5 topics). Written 2026-12-15.

Mix: 115 problem (71.9%) / 45 theory (28.1%); 49 easy (30.6%) / 72 medium (45.0%) / 39 hard (24.4%); answer key A 40, B 40, C 40, D 40 (25.0% each). `python3 scripts/validate-cert-content.py NP5 quizzes` prints `OK`.

Standards and legal rules follow `docs/research/nle/overview.md` and `docs/research/nle/np5.md` (BON Res. No. 10 s. 2025 Enhanced TOS, RA 11036, RA 9262, and WHO mhGAP Intervention Guide 2.0). Items on the brief's "Do not test / unsure" list (exact 2026 DOH mhGAP RHU formulary stock lists and Annex A typographical/PO-numbering artifacts) are not tested.

## Items I'm less than sure of

| Id | Claim | Source relied on |
|---|---|---|
| np5-016 | RA 11036 supported decision-making and psychiatric advance directives apply during acute crisis with emergency stabilization safeguards. | RA 11036 general rights summary in `np5.md`; statute section details from memory |
| np5-044, np5-046 | Suspected VAWC cases are referred to Women and Children Protection Units (WCPU), DSWD, and Barangay Protection Orders (BPO) under RA 9262. | RA 9262 / DOH WCPU practice (memory; not re-fetched) |
| np5-076 | NCMH Crisis Hotline cited as an example 24/7 Philippine crisis hotline in a suicide safety plan. | Philippine DOH/NCMH practice (memory) |
| np5-078 | PTSD symptom duration threshold of >1 month distinguishing it from acute stress reaction (<4 weeks). | DSM-5 / WHO mhGAP (memory) |
| np5-097 | ARDS diagnostic threshold (PaO2/FiO2 <= 300) and lung-protective tidal volume (4–6 mL/kg IBW). | Berlin ARDS definition / ARDSNet (memory; `np5.md` notes ARDS, PEEP, prone) |
| np5-101 | AHA ACS target of 12-lead ECG within 10 minutes of ER arrival. | AHA ACS guidelines (memory) |
| np5-109 | AHA ACLS 2020 initial atropine dose of 1 mg IV bolus (up to 3 mg) for unstable symptomatic bradycardia. | AHA ACLS 2020 Bradycardia Algorithm (memory) |
| np5-116 | Holding IV insulin in DKA and replacing potassium first when serum K+ < 3.3 mEq/L. | ADA DKA management guidelines (memory; `np5.md` notes "monitor K+ closely") |
| np5-121 | Urgent non-contrast head CT before IV alteplase in acute ischemic stroke. | AHA/ASA Stroke Guidelines (memory) |
| np5-131 | Glasgow Coma Scale subscores (Eye to pain = 2, Verbal confused = 4, Motor localizes pain = 5; total = 11). | Standard GCS scoring (memory) |
| np5-134 | Adult Rule of Nines percentages (anterior trunk 18%, entire arm 9%, anterior leg 9%). | Brunner & Suddarth's Burns chapter (memory) |
| np5-143 | Lightning strike "reverse triage" prioritizing pulseless/apneic victims for immediate CPR. | AHA BLS/ACLS Special Circumstances (memory) |

## Deliberate choices

- Philippine statutory and primary-care integration frameworks (RA 11036, RA 9262, WHO mhGAP in RHUs) are prioritized over US-only institutional models.
- All computations (Parkland burn fluid resuscitation, Rule of Nines %TBSA, MAP, GCS, Surviving Sepsis 30 mL/kg crystalloid bolus, ABG interpretation) show step-by-step arithmetic in `explanation` because calculators are prohibited on the NLE.
- Suicide and VAWC items emphasize direct assessment, immediate 1:1 safety/means restriction, private interviewing, and non-judgmental care without punitive or false-reassurance responses.
