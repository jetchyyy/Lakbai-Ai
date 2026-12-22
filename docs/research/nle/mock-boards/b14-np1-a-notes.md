# Mock Board 14 — NP1 Slice A (`b14-np1-a`) Writer Notes

## Slice Summary
- **Output file:** `src/data/mockBoards/parts/b14-np1-a.json`
- **Coverage:** 10 situations (`np1-s01` to `np1-s10`), 50 items (`np1-s01-1` to `np1-s10-5`)
- **Difficulty mix:** 39 hard (78%), 11 medium (22%), 0 easy
- **Style counts:** 9 combination SATA, 5 prioritization, 3 early sign, 3 immediate intervention/action, 3 further teaching
- **Checker status:** `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b14-np1-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` -> `OK`

## Items to Double-Check (Fact-Checker Table)

| ID | Claim | Source |
|---|---|---|
| `np1-s02-4` | RA 9994 §4 grants at least 5% utility discount (up to 100 kWh / 30 m³) when metered in the senior's name; RA 11916 raised indigent senior social pension to PHP 1,000/month. | RA 9994 §§4–5; RA 11916 |
| `np1-s07-2` | DOH WIFA program prescribes 60 mg elemental iron + 400 mcg folic acid once weekly for non-pregnant adolescent females aged 10–19 years. | DOH WIFA Guidelines / WHO |
| `np1-s08-1` | RA 11223 §§34, 37 earmark 80% of incremental sin tax revenues to PhilHealth and 20% to DOH medical assistance/health facilities enhancement, and establish the HTA Council. | RA 11223 §§34, 37 |
| `np1-s08-3` | PhilHealth Konsulta covers capitation-funded primary care consultations, 13–15 essential diagnostic/lab tests, and 21 essential outpatient drugs. | RA 11223 §6 / PhilHealth Konsulta |
| `np1-s09-4` | RA 9262 §14 authorizes the Punong Barangay to issue a Barangay Protection Order (BPO) effective for 15 days. | RA 9262 §14 |

## Per-Item Keyword Grep Check (`b0*.json` and `b1*.json`, excluding `b14-np1-a.json`)

| Item ID | Key Words Searched | Grep Result |
|---|---|---|
| `np1-s01-1` | patis, 2,000 mg, calamansi | 0 hits |
| `np1-s01-2` | spacer, air-dry, static | 2 hit(s): `b06-np2-b.json:np2-s18-5`, `b13-np3-a.json:np3-s02-3` (0 NP1 hits) |
| `np1-s01-3` | silent chest, absent wheezing, lethargy | 0 hits |
| `np1-s01-4` | dry powder inhaler, Turbuhaler, moisture | 0 hits |
| `np1-s01-5` | influenza, pneumococcal, COPD | 4 hit(s): `b02-np1-a.json:np1-s02-3`, `b07-np3-a.json:np3-s02-5`, `b08-np3-b.json:np3-s12-2` (COPD focus distinct) |
| `np1-s02-1` | PHQ-2, anhedonia, two weeks | 0 hits |
| `np1-s02-2` | supine, 1 and 3 minutes, postural hypotension | 0 hits |
| `np1-s02-3` | SSRI, aspirin, gastrointestinal bleeding | 0 hits |
| `np1-s02-4` | 100 kWh, 11916, 5% | 0 hits |
| `np1-s02-5` | Amitriptyline, Beers Criteria, anticholinergic | 0 hits |
| `np1-s03-1` | lumefantrine, fatty food, bioavailability | 0 hits |
| `np1-s03-2` | HRP-2, recrudescence, thick and thin | 0 hits |
| `np1-s03-3` | primaquine, cola-colored, hemolysis | 0 hits |
| `np1-s03-4` | dying microfilariae, lymphadenitis, lymphedema | 0 hits |
| `np1-s03-5` | Aedes poecilus, leaf axils, day and night | 0 hits |
| `np1-s04-1` | APGAR, individually, perceptions | 0 hits |
| `np1-s04-2` | SCREEM, APGAR, resources | 0 hits |
| `np1-s04-3` | Facilitative, Supplemental, Developmental | 0 hits |
| `np1-s04-4` | Friedman, power structure, budget | 0 hits |
| `np1-s04-5` | measurable, timeframe, demonstrate | 5 hit(s): `b05-np1-a.json:np1-s04-3`, `b06-np1-b.json:np1-s12-4`, `b08-np1-a.json:np1-s04-4` (family-centered criterion angle) |
| `np1-s05-1` | cephalopelvic disproportion, adolescent, CEmONC | 0 hits |
| `np1-s05-2` | enabling, codependency, DATRC | 0 hits |
| `np1-s05-3` | WHO ASSIST, multi-substance, shabu | 0 hits |
| `np1-s05-4` | dysphoria, hypersomnia, hyperphagia | 2 hit(s): `b09-np5-b.json:np5-s12-2`, `b12-np5-b.json:np5-s12-2` (0 NP1 hits) |
| `np1-s05-5` | Donabedian, Process, Structure | 5 hit(s): `b03-np4-b.json:np4-s18-5`, `b04-np3-b.json:np3-s20-4`, `b05-np4-b.json:np4-s20-5` (0 NP1 hits) |
| `np1-s06-1` | empty stomach, albendazole, epigastric | 0 hits |
| `np1-s06-2` | 200 mg, two spoons, choking | 0 hits |
| `np1-s06-3` | 1 kg, facial, preeclampsia | 3 hit(s): `b03-np2-a.json:np2-s01-4`, `b06-np1-b.json:np1-s14-4`, `b08-np1-a.json:np1-s06-5` (non-dependent facial/hand edema early sign) |
| `np1-s06-4` | BPCR, blood donor, BEmONC | 0 hits |
| `np1-s06-5` | CEmONC, signal functions, blood transfusion | 0 hits |
| `np1-s07-1` | HEEADSSS, non-threatening, Home, Education | 0 hits |
| `np1-s07-2` | WIFA, 60 mg, 400 mcg | 0 hits |
| `np1-s07-3` | CycleBeads, 26 to 32, Days 8 | 1 hit(s): `b02-np2-a.json:np2-s03-5` (0 NP1 hits) |
| `np1-s07-4` | Implanon, rifampicin, CYP3A4 | 0 hits |
| `np1-s07-5` | DMPA, 6 to 12 months, sterility | 0 hits |
| `np1-s08-1` | sin tax, 80%, Health Technology Assessment | 0 hits |
| `np1-s08-2` | Point-of-Service, co-payment, ward | 0 hits |
| `np1-s08-3` | Konsulta, 21, gatekeeping | 0 hits |
| `np1-s08-4` | Inter-Local Health Zone, ILHZ, catchment | 0 hits |
| `np1-s08-5` | quorum, Local Health Board, 7160 | 0 hits |
| `np1-s09-1` | epinephrine, standing order, AEFI | 0 hits |
| `np1-s09-2` | negligent delegation, BHW, sterile | 0 hits |
| `np1-s09-3` | 9173, suturing, antenatal bleeding | 3 hit(s): `b05-np1-b.json:np1-s20-1`, `b09-np1-a.json:np1-s09-1`, `b12-np1-a.json:np1-s10-1` (combo SATA comparing all §28 functions) |
| `np1-s09-4` | 9262, Barangay Protection Order, 15 days | 5 hit(s): `b01-np5-a.json:np5-s03-3`, `b03-np5-a.json:np5-s03-3`, `b06-np5-a.json:np5-s03-2` (0 NP1 hits) |
| `np1-s09-5` | 220, informed refusal, non-blood | 1 hit(s): `b05-np1-b.json:np1-s20-5` (religious blood transfusion refusal angle) |
| `np1-s10-1` | PEEK, Emotional unreadiness, anxiety | 0 hits |
| `np1-s10-2` | Affective, Likert, Psychomotor | 0 hits |
| `np1-s10-3` | need-to-know, 5th, pictograms | 0 hits |
| `np1-s10-4` | peer-led, concrete operational, adolescents | 0 hits |
| `np1-s10-5` | Motivational Interviewing, OARS, Reflective | 0 hits |
