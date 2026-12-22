# Mock Board 15 — NP3 Slice A Notes (`b15-np3-a`)

All 50 items in [b15-np3-a.json](file:///Users/jetchmerald/.t3/worktrees/cplace-reviewer/t3-7b88a5aa-98537f81d437f6ec/src/data/mockBoards/parts/b15-np3-a.json) are grounded in standard Philippine and international references (Brunner & Suddarth 15th ed., Kozier & Erb 11th ed., KDIGO, AHA/ACC, GINA/GOLD, ISMP, DOH NTP) and avoid the `do not test` items in `docs/research/nle/np3.md`. No facts are unverified.

## Per-Item Used-Fact Grep Log (`b0*.json`, `b1*.json`)

| Item ID | Keyed Fact | Grepped Key Words | Grep Result (Earlier Boards) |
|---|---|---|---|
| `np3-s01-1` | NPWT suction off >2 hr: remove foam, cleanse, apply saline-moistened gauze | `negative-pressure`, `npwt`, `2 hours` | 0 hits for `negative-pressure`/`npwt`; `2 hours` only in unrelated OB/med items |
| `np3-s01-2` | Meperidine normeperidine metabolite neurotoxicity/seizures not reversed by naloxone | `normeperidine`, `meperidine`, `myoclonus` | 0 hits for `normeperidine` |
| `np3-s01-3` | Tertiary (delayed primary) intention; remodeled scar max ~80% tensile strength | `tertiary intention`, `tensile strength`, `80%` | 0 hits for `tertiary intention`/`tensile strength` |
| `np3-s01-4` | POSS score 3 (drifts off during conversation) precedes respiratory depression -> hold opioid | `pasero`, `poss`, `drowsy` | 0 hits for `pasero` |
| `np3-s01-5` | Hydrogen peroxide / povidone-iodine cytotoxic to fibroblasts in granulating wounds | `granulating`, `fibroblast`, `hydrogen peroxide` | 0 hits |
| `np3-s02-1` | Passy-Muir speaking valve over inflated cuff causes complete airway obstruction | `passy`, `speaking valve`, `deflated` | 0 hits for `passy`/`speaking valve`; 1 unrelated ETT cuff leak hit (`b08-np5-b`) |
| `np3-s02-2` | Posterior nasal packing: SpO2 monitoring, open-mouth sneeze, toxic shock syndrome | `epistaxis`, `posterior`, `packing` | No posterior epistaxis/TSS item in earlier NP3 slices |
| `np3-s02-3` | Total laryngectomy end-tracheostoma: ventilate/O2 at neck stoma, anosmia, no Valsalva/swimming | `laryngectomy`, `end-tracheostoma`, `anosmia` | 0 hits for `anosmia`/`end-tracheostoma` |
| `np3-s02-4` | Post-op D-dimer low specificity; positive result requires CTPA to confirm PE | `d-dimer`, `ctpa`, `specificity` | 0 hits for `d-dimer`/`ctpa` |
| `np3-s02-5` | Tracheostomy cuff manometer target 20–25 mmHg to prevent tracheal ischemia/necrosis | `manometer`, `20 and 25`, `cuff` | 0 hits for cuff manometer target |
| `np3-s03-1` | HIT (>50% platelet drop day 5–10): stop all heparin/flushes, start non-heparin anticoagulant | `heparin-induced`, `flushes`, `non-heparin` | No HIT management item keyed |
| `np3-s03-2` | Radial cath TR Band: progressive forearm tenseness/pain on extension = compartment syndrome | `tr band`, `patent hemostasis`, `compartment` | 1 hit for `tr band` (`b13-np3-a`), 0 hits for `patent hemostasis`/radial compartment syndrome |
| `np3-s03-3` | Enoxaparin: keep air bubble, 90° abdomen, no aspirate/massage, no routine aPTT | `enoxaparin`, `air bubble`, `aptt` | No LMWH air-bubble/no-aPTT combo keyed |
| `np3-s03-4` | Sacubitril/valsartan raises BNP; use NT-proBNP to monitor heart failure | `sacubitril`, `nt-probnp`, `neprilysin` | 0 hits |
| `np3-s03-5` | Dabigatran: keep in blister pack, never open/crush (+75% bioavailability), idarucizumab reversal | `idarucizumab`, `dabigatran`, `bioavailability` | 0 hits for `idarucizumab`; 1 unrelated dabigatran hit (`b12-np3-a`) |
| `np3-s04-1` | Early hypokalemia GI/neuromuscular signs: hypoactive bowel sounds/ileus and ascending leg weakness | `hypoactive bowel`, `ascending`, `hypokalemia` | No GI-ileus + ascending leg weakness item keyed |
| `np3-s04-2` | Ward KCl: dilute liquid with meals, never crush ER, max 40 mEq/L & 10 mEq/hr, 0.9% NaCl carrier | `40 meq`, `d5w`, `crushed` | No ward KCl dilution/carrier combo keyed |
| `np3-s04-3` | Prolonged tourniquet + fist clenching causes spurious hyperkalemia with normal ECG -> redraw | `fist`, `tourniquet`, `spurious` | 0 hits for fist-clenching pseudohyperkalemia |
| `np3-s04-4` | Trimethoprim blocks ENaC in collecting duct, causing hyperkalemia with ACEi in CKD | `trimethoprim`, `sulfamethoxazole`, `enac` | 0 hits |
| `np3-s04-5` | Patiromer must be separated from other oral medications by at least 3 hours | `patiromer`, `3 hours`, `binder` | 0 hits for `patiromer` |
| `np3-s05-1` | Hungry bone syndrome post-thyroidectomy: low Ca2+, low PO4, low Mg2+ with normal/high PTH | `hungry bone`, `hypophosphatemia`, `parathyroidectomy` | 0 hits for `hungry bone` |
| `np3-s05-2` | Severe hypermagnesemia with oliguria/CKD requires urgent hemodialysis alongside IV Ca gluconate | `hypermagnesemia`, `hemodialysis`, `oliguria` | 0 hits for oliguric hypermagnesemia hemodialysis |
| `np3-s05-3` | Hypomagnesemia: chronic PPI impairs absorption, torsades de pointes, hyperactive DTRs, oral Mg diarrhea | `omeprazole`, `torsades`, `hypomagnesemia` | No PPI + torsades + osmotic diarrhea combo keyed |
| `np3-s05-4` | Zoledronic acid in malignancy hypercalcemia: check renal function & dental status (ONJ), watch hypocalcemia | `zoledronic`, `osteonecrosis`, `dental` | 0 hits for `zoledronic` |
| `np3-s05-5` | Separate oral calcium carbonate from levothyroxine by >=4 hours; take carbonate with meals | `levothyroxine`, `calcium carbonate`, `4 hours` | 0 hits for Ca-levothyroxine 4-hour separation |
| `np3-s06-1` | Acute vs chronic respiratory acidosis: 1 mEq/L vs 3.5–4 mEq/L HCO3- rise per 10 mmHg PaCO2 | `10 mmhg`, `acute respiratory acidosis`, `chronic` | Distinct ABG math item (`pH 7.26, PaCO2 64, HCO3- 26`) |
| `np3-s06-2` | PaCO2 cerebral effects: hypocapnia -> vasoconstriction; hypercapnia -> vasodilation/increased ICP | `vasoconstriction`, `vasodilation`, `cerebral` | No direct PaCO2 cerebral vascular comparison in NP3 |
| `np3-s06-3` | Respiratory alkalosis: leftward Bohr shift, intracellular PO4 uptake (hypophosphatemia), chronic pH normalization | `bohr`, `hypophosphatemia`, `minute ventilation` | 0 hits for `minute ventilation`/hypophosphatemia in resp alkalosis |
| `np3-s06-4` | Avoid NaHCO3 in pure respiratory acidosis (generates CO2, worsens CNS acidosis); ventilate + naloxone | `bicarbonate`, `naloxone`, `cns acidosis` | 0 hits for NaHCO3 worsening respiratory acidosis |
| `np3-s06-5` | Record FiO2 and body temperature on ABG requisition (temperature alters gas solubility) | `requisition`, `solubility`, `fio2` | 0 hits for temperature/solubility on ABG requisition |
| `np3-s07-1` | FEUrea (<35% prerenal vs >50% ATN) remains reliable during loop diuretic therapy when FENa is raised | `feurea`, `furosemide`, `prerenal` | 0 hits for `feurea` |
| `np3-s07-2` | Post-obstructive diuresis (>200 mL/hr x2h after Foley): monitor orthostatic vitals, I&O, electrolytes; no clamping | `post-obstructive`, `200 ml`, `clamping` | 0 hits for `post-obstructive` |
| `np3-s07-3` | Oral sodium bicarbonate in Stage 4 CKD when HCO3- <22 mEq/L slows progression and bone loss | `sodium bicarbonate`, `22 meq`, `stage 4` | 0 hits for oral bicarbonate slowing CKD progression |
| `np3-s07-4` | Epoetin alfa: verify ferritin and transferrin saturation first, monitor BP, avoid Hgb >11.5–12 g/dL | `ferritin`, `transferrin`, `epoetin` | No iron-stores + BP pre-EPO item keyed |
| `np3-s07-5` | Uremic platelet dysfunction: prolonged bleeding time despite normal platelet count -> DDAVP | `bleeding time`, `uremic`, `ddavp` | 0 hits for `bleeding time`/`uremic platelet` |
| `np3-s08-1` | Acute kidney transplant rejection (fever, graft tenderness, oliguria, rising Cr): T-cell mediated, reversible with steroids | `graft tenderness`, `acute rejection`, `t-cell` | 0 hits |
| `np3-s08-2` | Tacrolimus: pre-dose trough, avoid grapefruit/pomelo (CYP3A4), hyperkalemia/hypomagnesemia, no live vaccines | `grapefruit`, `pomelo`, `tacrolimus` | No tacrolimus trough + grapefruit + electrolyte combo keyed |
| `np3-s08-3` | Methotrexate in RA: once-weekly dosing (daily is fatal error), daily folic acid reduces toxicity | `once weekly`, `folic acid`, `methotrexate` | No weekly MTX + folic acid safety item in earlier NP3 |
| `np3-s08-4` | RA atlantoaxial (C1–C2) subluxation: occipital pain/hand tingling on neck flexion -> airway/intubation risk | `atlantoaxial`, `c1`, `intubation` | 0 hits in NP3 (only pediatric Down syndrome in NP2) |
| `np3-s08-5` | Pre-adalimumab (TNF-alpha inhibitor) screening for latent TB and Hepatitis B | `adalimumab`, `latent tb`, `hepatitis b` | 0 hits for `adalimumab` |
| `np3-s09-1` | Metallic-backed transdermal nitroglycerin patch: remove before MRI/defibrillation; 10–12 hr nitrate-free window | `nitrate-free`, `mri`, `patch` | 0 hits for `nitrate-free` / MRI patch burn |
| `np3-s09-2` | Post-CABG sternal precautions: no lifting >2.5–5 kg or arm pushing x6–8 wk, hug pillow, stop for angina/dizziness | `sternal precaution`, `sternotomy`, `pillow` | 0 hits for `sternal precaution` |
| `np3-s09-3` | Dry-powder inhaler (DPI) requires fast, deep inhalation without a spacer (vs MDI slow inhalation) | `dry-powder`, `dpi`, `valved` | 0 hits for DPI fast-deep vs MDI technique |
| `np3-s09-4` | Heavy isometric exercise + Valsalva spikes SVR and afterload in hypertension; prefer aerobic talk test | `isometric`, `valsalva`, `svr` | Distinct hypertension/SVR mechanism item |
| `np3-s09-5` | Omeprazole inhibits CYP2C19, reducing clopidogrel activation and raising stent thrombosis risk | `cyp2c19`, `clopidogrel`, `omeprazole` | 0 hits for `cyp2c19` |
| `np3-s10-1` | Independent double-check: two nurses separately compute rate and verify order before comparing (prevents confirmation bias) | `confirmation bias`, `separately`, `double-check` | Distinct workflow-validity item |
| `np3-s10-2` | Just Culture: at-risk behavior (BCMA workaround for smudged label) -> coach clinician and fix system | `just culture`, `at-risk`, `bcma` | 0 hits for `just culture` |
| `np3-s10-3` | All four side rails raised on confused client = physical restraint, increases fall height/injury severity | `physical restraint`, `four side rails`, `climb` | Distinct night-shift restraint-paradox item |
| `np3-s10-4` | Brown bag medication review: inspect all Rx, OTC, and herbal bottles to catch duplications/omissions | `brown bag`, `duplication`, `herbal` | 0 hits for `brown bag` |
| `np3-s10-5` | Orthostatic hypotension (>=20 SBP or >=10 DBP drop within 3 min) + walker height (15–30° elbow flexion) | `elbow flexed`, `15–30`, `orthostatic` | 0 hits for `elbow flexed` |
