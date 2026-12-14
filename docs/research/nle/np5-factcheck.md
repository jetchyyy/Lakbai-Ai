# NP5 Fact-Check Report

Audited by independent medical fact-checker on 2026-12-15.

## Files Audited
- `src/data/quizzes/np5.json` (160 questions: `np5-001` to `np5-160`)
- `src/data/flashcards/np5.json` (130 flashcards: `fc-np5-001` to `fc-np5-130`)
- `src/data/glossary/np5.json` (120 entries: `gl-np5-001` to `gl-np5-120`)
- `src/data/lightning/np5.json` (60 statements: `lt-np5-001` to `lt-np5-060`)

Total audited: **470 items**.

## Findings & Fixes
**0 items fixed.** No factual, clinical, statutory, arithmetic, or formatting errors were found across all 470 NP5 items:
- **Quizzes (`np5.json`):** Every keyed answer is clinically and legally accurate with no second defensible option; answer key balance is exact (A: 40, B: 40, C: 40, D: 40); all 8 numerical/ABG computations are correct; suicide and VAWC items use safe, non-punitive, evidence-based responses; nothing from the brief's "Do not test / unsure" list appears.
- **Flashcards (`flashcards/np5.json`):** All 130 cards match current psychiatric, critical care, emergency, and Philippine statutory standards.
- **Glossary (`glossary/np5.json`):** All 120 answers are unique, single-word, 3–10 uppercase A–Z letters; no duplicate meanings exist; no clues or meanings give away the answer.
- **Lightning (`lightning/np5.json`):** All 60 True/False statements (30 True, 30 False) and their corrections are accurate and consistent with the quiz bank and flashcards.

| Id | Problem | Fix | Source Used |
|---|---|---|---|
| — | None found across 470 audited items | No edits required | See verified tables below |

## Verification of Writers' Uncertainty Lists

All flagged items from `docs/research/nle/np5-writer-notes-quizzes.md` and `docs/research/nle/np5-writer-notes-study.md` were independently verified against primary/standard sources:

| Id(s) | Claim Verified | Status | Source Used |
|---|---|---|---|
| `np5-016`, `fc-np5-004` | RA 11036 advance directives, supported decision-making, legal/substitute decision-making during temporary incapacity, and emergency stabilization safeguards | **Verified** | RA 11036 Secs. 3(v), 9, 10, 11, 13 (lawphil.net) |
| `np5-044`, `np5-046`, `fc-np5-038`, `lt-np5-017` | RA 9262 covers physical, sexual, psychological, and economic abuse; provides BPO, TPO, PPO; private interviewing and WCPU/DSWD referral | **Verified** | RA 9262 Secs. 3(d), 5, 8, 9 (lawphil.net) |
| `np5-076` | NCMH Crisis Hotline cited as a 24/7 Philippine crisis hotline in a suicide safety plan | **Verified** | Philippine NCMH Crisis Hotline (1553 / 0917-899-8727) |
| `np5-078` | PTSD symptom duration threshold (>1 month) distinguishing it from acute stress reaction (<4 weeks) | **Verified** | WHO mhGAP Intervention Guide 2.0 (PTSD module); DSM-5 |
| `np5-097`, `fc-np5-079` | ARDS PaO2/FiO2 <= 300 and lung-protective tidal volume (4–6 / 4–8 mL/kg IBW) with PEEP and prone positioning | **Verified** | Berlin ARDS Definition; ARDSNet / Urden |
| `np5-101`, `fc-np5-083` | AHA ACS 12-lead ECG within 10 min of ER arrival, aspirin 160–325 mg, PCI <90 min | **Verified** | AHA ACS Guidelines |
| `np5-109`, `fc-np5-088` | AHA ACLS 2020+ initial atropine dose of 1 mg IV bolus (up to 3 mg max) for unstable symptomatic bradycardia | **Verified** | AHA ACLS Bradycardia Algorithm (2020 update) |
| `np5-116`, `fc-np5-094`, `fc-np5-095`, `lt-np5-044` | Holding IV insulin in DKA and replacing potassium first when serum K+ < 3.3 mEq/L; adding dextrose around 200–250 mg/dL | **Verified** | ADA DKA/HHS Consensus Guidelines |
| `np5-121`, `fc-np5-100`, `lt-np5-048` | Urgent non-contrast head CT before IV alteplase in acute ischemic stroke to rule out hemorrhage | **Verified** | AHA/ASA Acute Ischemic Stroke Guidelines |
| `np5-124`, `np5-125`, `fc-np5-104`, `lt-np5-047` | Surviving Sepsis Hour-1 Bundle: blood cultures before antibiotics, 30 mL/kg crystalloid for hypotension or lactate >= 4 mmol/L, norepinephrine for MAP >= 65 mmHg | **Verified** | Surviving Sepsis Campaign Hour-1 Bundle |
| `np5-131` | GCS scoring: Eye to pain (2) + Verbal confused (4) + Motor localizes pain (5) = 11 | **Verified** | Standard Glasgow Coma Scale; Brunner & Suddarth's |
| `np5-134`, `fc-np5-109` | Adult Rule of Nines: anterior trunk 18%, entire arm 9%, anterior leg 9% (half of 18% leg) | **Verified** | Brunner & Suddarth's Burns Chapter |
| `np5-143` | Lightning strike "reverse triage" prioritizing pulseless/apneic victims for immediate CPR | **Verified** | AHA BLS/ACLS Special Circumstances |
| `fc-np5-074` | SSRI-to-MAOI washout of 2 weeks (5 weeks for fluoxetine) | **Verified** | Videbeck / Townsend; FDA labeling |
| `fc-np5-076` | ECT pre-medication regimen (atropine/glycopyrrolate, methohexital/propofol, succinylcholine) and 6–8 hr NPO | **Verified** | Varcarolis / Townsend |
| `fc-np5-093` | IAH defined as sustained IAP >= 12 mmHg; ACS as > 20 mmHg with new organ dysfunction | **Verified** | WSACS Consensus Definitions |
| `fc-np5-107` | AHA adult CPR depth >= 2 inches (5 cm) up to 2.4 inches (6 cm), rate 100–120/min, 1 breath q6 sec with advanced airway | **Verified** | AHA BLS/ACLS Guidelines |
| `fc-np5-115` | Antidotes: deferoxamine (iron), hydroxocobalamin (cyanide), atropine/pralidoxime (organophosphates), N-acetylcysteine (acetaminophen) | **Verified** | Brunner & Suddarth's Toxicology |
| `fc-np5-116` | Anaphylaxis IM epinephrine 0.3–0.5 mg (1:1,000) in vastus lateralis q5–15 min | **Verified** | AHA/Emergency Anaphylaxis Guidelines |
| `fc-np5-130`, `lt-np5-056` | Hanging D10W at same rate if TPN runs out to prevent rebound hypoglycemia | **Verified** | Brunner & Suddarth's Parenteral Nutrition |

## Computation Audit (`src/data/quizzes/np5.json`)
- `np5-107` (MAP): `(90 + 2 × 60) / 3 = 210 / 3 = 70 mmHg` -> Keyed C (`70 mmHg`). **Verified.**
- `np5-124` (Sepsis 30 mL/kg): `30 mL × 70 kg = 2,100 mL`; target MAP `>= 65 mmHg` -> Keyed D. **Verified.**
- `np5-131` (GCS): `2 (Eye to pain) + 4 (Confused) + 5 (Localizes pain) = 11` -> Keyed C (`GCS 11`). **Verified.**
- `np5-134` (Rule of Nines): `18% (anterior trunk) + 9% (entire right arm) + 9% (anterior right leg) = 36% TBSA` -> Keyed B (`36% TBSA`). **Verified.**
- `np5-135` (Parkland, delayed arrival): `4 mL × 70 kg × 40 = 11,200 mL` total; first half `5,600 mL` over first 8 hrs from burn time minus 2 hrs elapsed = `6 hours` remaining -> Keyed C. **Verified.**
- `np5-144` (Parkland rate): `4 mL × 50 kg × 20 = 4,000 mL` total; first half `2,000 mL / 8 hrs = 250 mL/hr` -> Keyed D (`250 mL/hr`). **Verified.**
- `np5-149` (ABG): pH 7.26 (<7.35), PaCO2 58 (>45), HCO3- 25 (22–26) -> Keyed A (`Uncompensated respiratory acidosis`). **Verified.**
- `np5-159` (ABG): pH 7.37 (7.35–7.45, <7.40), PaCO2 54 (>45), HCO3- 31 (>26) -> Keyed C (`Fully compensated respiratory acidosis`). **Verified.**

## Validation
`python3 scripts/validate-cert-content.py NP5 all` ->
```
quizzes: 160 questions
study: 130 flashcards, 120 glossary, 60 lightning
OK
```
