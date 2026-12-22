# Mock Board 15 — NP3 Slice B (`b15-np3-b`) Notes

## Fact-Check & Source Notes

| Item ID | Clinical Claim / Angle | Source |
|---|---|---|
| `np3-s11-1` | Bethanechol contraindicated in bronchial asthma and mechanical bladder outlet obstruction (BPH) | Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 15th ed. |
| `np3-s11-3` | MH recrudescence 24–48 h; dantrolene + CCBs (verapamil/diltiazem) cause hyperkalemia/collapse; alkaline pH (~9.5) phlebitis; avoid LR for cooling | MHAUS Emergency Therapy Guidelines |
| `np3-s11-4` | Hyperventilate with 100% O2 at >=10 L/min and place activated charcoal filters on inspiratory/expiratory limbs | MHAUS Perioperative Protocol |
| `np3-s12-1` | ATS/ERS spirometry prep: avoid smoking >=1 h, loose clothing, withhold SABA 4–6 h, avoid caffeine | ATS/ERS Standardization of Spirometry |
| `np3-s12-2` | HFNC washes out nasopharyngeal dead space and generates ~2–5 cmH2O PEEP | Brunner & Suddarth, 15th ed. |
| `np3-s13-3` | Beta-blockers blunt chronotropic response; use Borg RPE (11–14) and talk test | AACVPR Guidelines |
| `np3-s14-2` | Calciphylaxis (Ca x PO4 > 55 mg2/dL2): stop warfarin (matrix Gla protein inhibition) and calcium binders; switch to sevelamer | KDIGO CKD-MBD Guideline |
| `np3-s14-5` | Tolvaptan initiated inpatient, lift fluid restriction, monitor Na+ q6–8h, max 30 days (hepatotoxicity) | FDA Drug Safety Communication |
| `np3-s15-5` | Massive transfusion lethal triad: blood warmer, 1:1:1 PRBC:FFP:platelets, monitor ionized Ca2+ for citrate chelation | ATLS Massive Transfusion Guidelines |
| `np3-s18-3` | Oxaliplatin acute cold-induced laryngopharyngeal dysesthesia: warm liquids, avoid cold 3–5 days | ONS Chemotherapy & Immunotherapy Guidelines |
| `np3-s20-2` | Therapeutic misconception in clinical trials vs equipoise and voluntary withdrawal | Belmont Report; Polit & Beck |

## Per-Item Grep Check (`src/data/mockBoards/parts/b0*.json` and `b1*.json`, excluding `b15-np3-b.json`)

Every item's core keyed fact was checked with 3 keywords across all prior board slices (`b01`–`b14`). Validator (`validate-board-slice.py`) confirmed 0 echoes and 0 overlaps.

| Item ID | Key Words & Hit Counts in `b01`–`b14` |
|---|---|
| `np3-s11-1` | `bethanechol` (0), `bronchial asthma` (4), `bladder outlet` (1) |
| `np3-s11-2` | `suprapubic dullness` (1), `overflow dribbling` (0), `sacral` (12) |
| `np3-s11-3` | `recrudescence` (3), `verapamil` (1), `alkaline ph` (2) |
| `np3-s11-4` | `charcoal filters` (0), `10 l/min` (3), `residual volatile` (0) |
| `np3-s11-5` | `caffeine-halothane` (0), `contracture test` (0), `ryr1` (0) |
| `np3-s12-1` | `ats/ers` (0), `short-acting bronchodilators` (0), `caffeine` (11) |
| `np3-s12-2` | `high-flow nasal cannula` (0), `nasopharyngeal dead space` (0), `low-level peep` (0) |
| `np3-s12-3` | `partial rebreather` (0), `one-third` (5), `dead-space air` (0) |
| `np3-s12-4` | `absent radial pulse` (1), `arterial occlusion` (1), `pale, numb hand` (0) |
| `np3-s12-5` | `active cycle of breathing` (0), `open-glottis huffing` (0), `closed-glottis` (0) |
| `np3-s13-1` | `svo2` (0), `distributive shock` (0), `microvascular shunting` (0) |
| `np3-s13-2` | `obstructive shock` (4), `pericardiocentesis` (8), `clear lung fields` (3) |
| `np3-s13-3` | `borg` (0), `chronotropic` (0), `age-predicted maximum` (0) |
| `np3-s13-4` | `180/110` (0), `hot sauna` (0), `postprandial` (7) |
| `np3-s13-5` | `arm ergometer` (0), `upper-extremity exercise` (0), `leg work` (0) |
| `np3-s14-1` | `2,3-dpg` (2), `oxyhemoglobin` (4), `tissue hypoxia` (2) |
| `np3-s14-2` | `calciphylaxis` (0), `matrix gla protein` (0), `warfarin` (28) |
| `np3-s14-3` | `sevelamer` (3), `levothyroxine` (9), `ciprofloxacin` (9) |
| `np3-s14-4` | `nephrogenic di` (2), `amiloride` (1), `lithium` (12) |
| `np3-s14-5` | `tolvaptan` (2), `lift fluid restriction` (0), `30 days` (2) |
| `np3-s15-1` | `oncotic pressure` (0), `hemoconcentration` (9), `loop diuretic` (9) |
| `np3-s15-2` | `platelet bag` (0), `room temperature` (9), `bacterial sepsis` (0) |
| `np3-s15-3` | `pre-storage leukoreduction` (0), `fnhtr` (0), `donor leukocytes` (0) |
| `np3-s15-4` | `group ab plasma` (0), `universal donor for plasma` (0), `anti-a` (0) |
| `np3-s15-5` | `lethal triad` (0), `1:1:1` (0), `blood warmer` (0) |
| `np3-s16-1` | `osmolar gap` (1), `fomepizole` (0), `ethylene glycol` (2) |
| `np3-s16-2` | `distal (type 1)` (0), `renal tubular acidosis` (0), `alkaline urine` (1) |
| `np3-s16-3` | `urine chloride` (2), `saline-responsive` (0), `potassium chloride` (27) |
| `np3-s16-4` | `milk-alkali` (1), `calcium carbonate` (12), `too alkaline` (0) |
| `np3-s16-5` | `paradoxical cns acidosis` (1), `blood-brain barrier` (1), `ionized calcium` (20) |
| `np3-s17-1` | `albuminocytologic dissociation` (0), `csf protein` (1), `normal wbc` (0) |
| `np3-s17-2` | `miller fisher` (0), `anti-gq1b` (0), `ophthalmoplegia` (1) |
| `np3-s17-3` | `vagal hyperreactivity` (0), `gabapentin` (3), `ivig` (4) |
| `np3-s17-4` | `tpmt` (0), `thiopurine methyltransferase` (0), `azathioprine` (2) |
| `np3-s17-5` | `smoking` (26), `stricturing` (0), `low-residue diet` (5) |
| `np3-s18-1` | `dark purple, dusky` (0), `loop transverse colostomy` (0), `plastic rod` (0) |
| `np3-s18-2` | `abdominoperineal resection` (0), `phantom rectum` (0), `rectal thermometers` (0) |
| `np3-s18-3` | `oxaliplatin` (2), `laryngopharyngeal dysesthesia` (0), `warm liquids` (0) |
| `np3-s18-4` | `capecitabine` (0), `palmar-plantar erythrodysesthesia` (0), `hand-foot` (1) |
| `np3-s18-5` | `flush twice` (0), `48 hours` (49), `toilet lid` (0) |
| `np3-s19-1` | `hppd` (1), `skill mix` (5), `failure-to-rescue` (1) |
| `np3-s19-2` | `float nurse` (5), `resource nurse` (0), `validated competencies` (0) |
| `np3-s19-3` | `five rights of delegation` (2), `uap` (13), `first 15 minutes` (3) |
| `np3-s19-4` | `swiss cheese` (1), `latent system conditions` (0), `look-alike` (9) |
| `np3-s19-5` | `photocopy` (0), `incident report` (26), `honest clinical disclosure` (0) |
| `np3-s20-1` | `donabedian` (5), `process indicator` (3), `vte prophylaxis` (1) |
| `np3-s20-2` | `therapeutic misconception` (0), `equipoise` (0), `experimental drug` (0) |
| `np3-s20-3` | `number needed to treat` (0), `absolute risk reduction` (0), `25 patients` (0) |
| `np3-s20-4` | `cluster randomization` (0), `cross-contamination` (1), `entire units` (0) |
| `np3-s20-5` | `nursing practice committee` (0), `needleless connector` (3), `15-second scrub` (0) |
