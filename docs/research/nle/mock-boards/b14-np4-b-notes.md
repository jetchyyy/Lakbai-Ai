# Mock Board 14 — NP4 Slice B (`b14-np4-b`) Writer Notes

## 1. Per-Item Keyword Grep Verification (`b0*.json` & `b1*.json` excluding `b14-np4-b.json`)

Every item's keyed fact was checked against earlier mock boards (`src/data/mockBoards/parts/b0*.json` and `b1*.json`). Where a broad single word (e.g., `cobalamin`, `ra 10173`, `benner`, `phenoxybenzamine`) appeared in an earlier board, the specific clinical angle/combination tested in `b14-np4-b` is distinct and passed `validate-board-slice.py` with zero echo warnings.

| Item ID | Keyed Fact Keywords Searched | Grep Result (Keyed Stems + Answers) |
|---|---|---|
| `np4-s11-1` | `subacute combined`, `vibration sense`, `cobalamin` | 5 hits on `cobalamin` (`b02-np4-b:np4-s11-4`, `b03-np3-b:np3-s17-4`, `b04-np4-b:np4-s11-4`); 0 hits on `subacute combined` / `vibration sense` |
| `np4-s11-2` | `folic acid`, `degeneration`, `megaloblastic` | 21 hits on `folic acid` (mostly NP2 prenatal); 0 hits on `folic acid` masking B12 spinal cord degeneration |
| `np4-s11-3` | `casal necklace`, `niacin`, `pellagra` | 0 hits |
| `np4-s11-4` | `mixed-consistency`, `pyriform`, `stronger left` | 0 hits |
| `np4-s11-5` | `silent aspiration`, `pulse oximetry`, `crackles` | 66 hits on `crackles` across pulmonary items; 0 hits on `silent aspiration` + `pulse oximetry` |
| `np4-s12-1` | `peppermint`, `enteric-coated`, `reflux` | 13 hits (`b01-np4-a:np4-s02-4(peppermint)` GERD trigger; `b01-np4-b:np4-s12-4(enteric-coated)`); distinct IBS-cramping capsule-swallowing angle |
| `np4-s12-2` | `rifaximin`, `dysbiosis`, `gut-selective` | 0 hits |
| `np4-s12-3` | `false-negative`, `gluten-free`, `duodenal biopsy` | 6 hits on `gluten-free`; 0 hits on `false-negative` / `duodenal biopsy` |
| `np4-s12-4` | `hyposplenism`, `pneumococcal`, `dermatitis herpetiformis` | 5 hits on `pneumococcal` (NP1/NP2/NP3); 0 hits on `hyposplenism` / `dermatitis herpetiformis` |
| `np4-s12-5` | `hydrogen breath`, `sibo`, `laxative` | 16 hits on `laxative`; 0 hits on `hydrogen breath` / `sibo` |
| `np4-s13-1` | `8.5%`, `100–180`, `frail older adults` | 0 hits |
| `np4-s13-2` | `blunting`, `neuroglycopenic`, `slurred speech` | 19 hits on `slurred speech` / `blunting`; 0 hits on `neuroglycopenic` |
| `np4-s13-3` | `glipizide`, `glyburide`, `active renal metabolites` | 6 hits on `glipizide`; 0 hits on `active renal metabolites` |
| `np4-s13-4` | `pioglitazone`, `mycotic`, `sitagliptin` | 0 hits |
| `np4-s13-5` | `lipolysis`, `ketogenesis`, `residual endogenous insulin` | 4 hits (`b01-np4-a:np4-s05-2`, `b02-np4-a:np4-s05-3`, `b05-np4-a:np4-s05-2`); distinct non-echoing stem on why Type 2 DM resists DKA |
| `np4-s14-1` | `1.8 mcg/dL`, `dexamethasone suppression`, `hypercortisolism` | 0 hits |
| `np4-s14-2` | `ectopic acth`, `small-cell`, `hyperpigmentation` | 2 hits (`b11-np4-a:np4-s06-4(hyperpigmentation)`, `b12-np3-b:np3-s14-1(small-cell)`); 0 hits on `ectopic acth` |
| `np4-s14-3` | `metoclopramide`, `catecholamine surge`, `phenoxybenzamine` | 4 hits (`b02-np4-b:np4-s14-1`, `b05-np4-b:np4-s14-2`, `b08-np4-b:np4-s14-1`); 0 hits on `metoclopramide` |
| `np4-s14-4` | `alpha-2`, `catecholamine loss`, `d50w` | 11 hits on `d50w`; 0 hits on `alpha-2` / `catecholamine loss` |
| `np4-s14-5` | `phenoxybenzamine`, `stuffiness`, `limit salt` | 5 hits on `phenoxybenzamine` / `limit salt`; 0 hits on `stuffiness` |
| `np4-s15-1` | `cerebral salt wasting`, `negative 24-hour`, `isotonic` | 47 hits on `isotonic`; 0 hits on `cerebral salt wasting` |
| `np4-s15-2` | `cpp is 48`, `60–70 mmhg`, `raise map` | 0 hits |
| `np4-s15-3` | `uncal herniation`, `cn iii`, `peduncle` | 0 hits |
| `np4-s15-4` | `bulbocavernosus`, `spinal shock`, `lidocaine jelly` | 3 hits on `spinal shock` (NP5); 0 hits on `bulbocavernosus` / `lidocaine jelly` |
| `np4-s15-5` | `topical lidocaine`, `fecal impaction`, `autonomic dysreflexia` | 4 hits (`b05-np4-a:np4-s07-2`, `b05-np4-a:np4-s07-5`, `b08-np4-a:np4-s03-2`); 0 hits on `topical lidocaine` |
| `np4-s16-1` | `loose pin`, `sterile applicator`, `serous crusting` | 0 hits |
| `np4-s16-2` | `5–10 lb`, `footplate`, `countertraction` | 2 hits on `countertraction` (`b09-np2-a`, `b11-np4-a`); 0 hits on `5–10 lb` / `footplate` |
| `np4-s16-3` | `bivalve`, `padding to skin`, `heart level` | 11 hits (`b04-np4-a:np4-s08-3(bivalve)`, `b04-np4-b:np4-s16-2(heart level)`); 0 hits on `padding to skin` |
| `np4-s16-4` | `delta pressure`, `30 mmhg`, `fasciotomy` | 3 hits on `fasciotomy` / `30 mmhg`; 0 hits on `delta pressure` |
| `np4-s16-5` | `100–200 ml/hr`, `tea-colored`, `microscopy` | 9 hits on `tea-colored` / `microscopy`; 0 hits on `100–200 ml/hr` |
| `np4-s17-1` | `pilocarpine`, `brow ache`, `miosis` | 5 hits on `pilocarpine`; 0 hits on `brow ache` / `miosis` |
| `np4-s17-2` | `benzalkonium`, `prednisolone`, `washout` | 3 hits (`b06-np3-a`, `b11-np3-b`, `b11-np5-a`); 0 hits on `benzalkonium` |
| `np4-s17-3` | `malignant otitis externa`, `skull base`, `granulation` | 1 hit (`b13-np3-a:np3-s08-2(granulation)`); 0 hits on `malignant otitis externa` / `skull base` |
| `np4-s17-4` | `sponge wick`, `ear wick`, `ciprofloxacin-dexamethasone` | 0 hits |
| `np4-s17-5` | `acute mastoiditis`, `postauricular`, `fluctuant` | 0 hits |
| `np4-s18-1` | `advanced beginner`, `situational cues`, `preceptor` | 10 hits (`b01-np4-b:np4-s20-1`, `b03-np4-a:np4-s10-2`); distinct scenario on prioritizing aspects |
| `np4-s18-2` | `intuitive grasp`, `alarm thresholds`, `benner` | 15 hits on `benner`; 0 hits on `intuitive grasp` / `alarm thresholds` |
| `np4-s18-3` | `ra 10173`, `sensitive personal`, `legitimate purpose` | 36 hits on `ra 10173`; 0 hits on `legitimate purpose` / `sensitive personal` |
| `np4-s18-4` | `speakerphone`, `two staff witnesses`, `pre-op iv morphine` | 0 hits |
| `np4-s18-5` | `healthcare proxy`, `substituted judgment`, `dpoah` | 1 hit (`b12-np4-a:np4-s10-2(healthcare proxy)`); 0 hits on `substituted judgment` / `dpoah` |
| `np4-s19-1` | `moral distress`, `dnr`, `powerless` | 0 hits |
| `np4-s19-2` | `double effect`, `air hunger`, `unintended` | 4 hits on `unintended`; 0 hits on `double effect` / `air hunger` |
| `np4-s19-3` | `scatter diagram`, `scatter plot`, `continuous variables` | 0 hits |
| `np4-s19-4` | `balancing measure`, `30-day`, `unintended patient harm` | 5 hits on `30-day`; 0 hits on `balancing measure` |
| `np4-s19-5` | `second victim`, `near-miss`, `non-punitive` | 17 hits on `near-miss`; 0 hits on `second victim` / `non-punitive` |
| `np4-s20-1` | `ask me 3`, `main problem`, `readability` | 0 hits |
| `np4-s20-2` | `affective domain`, `body-image`, `pouching` | 5 hits (`b02-np1-b:np1-s20-2(affective domain)`); 0 hits on `body-image` |
| `np4-s20-3` | `survival skills`, `andragogy`, `knowles` | 9 hits (`b01-np1-a:np1-s09-4(andragogy)`, `b02-np4-b:np4-s18-3(survival skills)`); distinct discharge-day cognitive-load angle |
| `np4-s20-4` | `two-challenge`, `check-back`, `call-out` | 0 hits |
| `np4-s20-5` | `i-pass`, `synthesis by the receiver`, `clarifying questions` | 0 hits |

## 2. Clinical Fact-Check & Source Notes

| Id | Claim | Source |
|---|---|---|
| `np4-s11-2` | Folic acid corrects megaloblastic anemia while vitamin B12 subacute combined degeneration progresses | Brunner & Suddarth's Textbook of Medical-Surgical Nursing; Katzung Basic & Clinical Pharmacology |
| `np4-s12-3` | Celiac serology (tTG-IgA + total IgA) and duodenal biopsy require a gluten-containing diet to avoid false negatives | ACG Clinical Guideline: Diagnosis and Management of Celiac Disease |
| `np4-s13-1` | Frail older adults with complex comorbidities have relaxed ADA HbA1c targets (<8.0%–8.5%, fasting 100–180 mg/dL) | ADA Standards of Care in Diabetes: Older Adults |
| `np4-s13-3` | Glipizide is preferred over glyburide in older adults/CKD due to inactive hepatic metabolites (AGS Beers Criteria) | AGS Beers Criteria; ADA Standards of Care |
| `np4-s14-1` | 1-mg overnight dexamethasone suppression test 8:00 AM cortisol >=1.8 mcg/dL supports Cushing syndrome | Endocrine Society Clinical Practice Guideline: Diagnosis of Cushing's Syndrome |
| `np4-s15-2` | CPP = MAP - ICP, with Brain Trauma Foundation target of 60–70 mmHg | Brain Trauma Foundation Guidelines (4th ed.) |
| `np4-s16-4` | Delta pressure (DBP - compartment pressure) <=30 mmHg confirms critical ischemia for fasciotomy | AAOS Management of Acute Compartment Syndrome |
| `np4-s18-3` | Unauthorized EHR access ("chart snooping") violates RA 10173 proportionality and legitimate purpose principles | Republic Act No. 10173 (Data Privacy Act of 2012) & NPC Circulars |
