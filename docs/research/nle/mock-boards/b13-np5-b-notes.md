# Mock Board 13 — NP5 Slice b (`b13-np5-b`) Writer Notes

- **Output file:** `src/data/mockBoards/parts/b13-np5-b.json` (`np5-s11` to `np5-s20`, 50 items)
- **Difficulty distribution:** 40 hard (80%), 10 medium (20%), 0 easy
- **Answer distribution:** A = 13, B = 11, C = 13, D = 13
- **Validation:** `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b13-np5-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` -> `OK`

## Key-Term Grep Check (`src/data/mockBoards/parts/b0*.json` and `b1*.json`)

| Item ID | Key Term | Grep Result (earlier boards) | Angle / Verification Note |
|---|---|---|---|
| `np5-s11-1` | `isolation of affect` | 0 files | Distinct psychoanalytic defense mechanism |
| `np5-s11-2` | `ego integrity` | 4 files (`b03-np5-b`, `b05-np5-b`, `b07-np5-b`, `b09-np5-b`) | Combo SATA on life-review interventions in late-life depression |
| `np5-s11-3` | `role confusion` | 11 files (e.g., `b03-np2-b`, `b03-np5-b`, `b04-np5-a`) | Applied to 19-year-old with new-onset bipolar disorder |
| `np5-s11-4` | `reaction formation` | 8 files (e.g., `b01-np5-b`, `b03-np5-b`, `b05-np5-a`) | Further-teaching item distinguishing unconscious defense vs conscious lying |
| `np5-s11-5` | `undoing` | 3 files (`b05-np5-b`, `b07-np5-b`, `b09-np5-b`) | Applied to OCD handwashing ritual and punitive superego |
| `np5-s12-1` | `finger foods` | 8 files (e.g., `b01-np2-b`, `b01-np5-a`, `b02-np2-b`) | Prioritizing nutrition/stimulus reduction in acute mania |
| `np5-s12-2` | `diurnal` | 3 files (`b02-np2-a`, `b10-np5-b`, `b12-np4-b`) | Scheduling ADLs around morning-worse diurnal mood variation |
| `np5-s12-3` | `low-stimulation` | 10 files (e.g., `b01-np5-a`, `b03-np5-b`, `b04-np5-b`) | Combo SATA on acute mania milieu & limit-setting |
| `np5-s12-4` | `decreased need for sleep` | 4 files (`b04-np5-b`, `b07-np5-b`, `b09-np5-a`, `b11-np1-a`) | Earliest prodromal sign of manic relapse |
| `np5-s12-5` | `catatonic stupor` | 0 files | Immediate intervention for anuria/dehydration in catatonic depression |
| `np5-s13-1` | `520 ms` | 0 files | QTc prolongation with flattened T waves in anorexia nervosa |
| `np5-s13-2` | `after voiding` | 16 files (e.g., `b01-np2-b`, `b01-np3-b`, `b03-np2-a`) | Combo SATA on inpatient anorexia nervosa protocol |
| `np5-s13-3` | `esophageal tear` | 1 file (`b10-np5-b`) | Mallory-Weiss / Boerhaave presentation after violent retching in bulimia |
| `np5-s13-4` | `stimulant laxatives` | 10 files (e.g., `b01-np5-b`, `b03-np4-a`, `b04-np4-a`) | Further-teaching item: colonic laxatives do not block small-bowel calorie absorption |
| `np5-s13-5` | `water loading` | 0 files | Detecting covert water loading via abrupt weight jump + USG 1.002 |
| `np5-s14-1` | `transference` | 17 files (e.g., `b02-np5-a`, `b02-np5-b`, `b03-np5-a`) | Therapeutic boundary response to sibling transference |
| `np5-s14-2` | `command hallucinations` | 8 files (e.g., `b02-np5-a`, `b03-np5-b`, `b04-np5-a`) | Assessing command content when client fixates on sharp utensil |
| `np5-s14-3` | `rescue urges` | 0 files | Combo SATA recognizing countertransference behaviors |
| `np5-s14-4` | `blister pack` | 4 files (`b03-np1-a`, `b06-np1-a`, `b09-np1-a`, `b12-np1-a`) | Non-coercive transparency to support antipsychotic adherence |
| `np5-s14-5` | `countertransference` | 13 files (e.g., `b02-np5-a`, `b03-np5-a`, `b03-np5-b`) | Further-teaching item: countertransference includes over-positive/rescue feelings |
| `np5-s15-1` | `myocarditis` | 0 files | Clozapine-induced myocarditis in week 3 of therapy (FDA REMS warning) |
| `np5-s15-2` | `CYP1A2` | 0 files | Combo SATA on clozapine monitoring including smoking cessation interaction |
| `np5-s15-3` | `QRS widening` | 4 files (`b02-np5-a`, `b02-np5-b`, `b06-np3-a`, `b10-np5-b`) | TCA lethality via sodium-channel blockade & limited dispensing |
| `np5-s15-4` | `brain zaps` | 0 files | Early sign of SSRI discontinuation syndrome (abrupt paroxetine stop) |
| `np5-s15-5` | `pseudoephedrine` | 2 files (`b08-np5-b`, `b12-np3-b`) | Sympathomimetic-induced MAOI hypertensive crisis & IV phentolamine |
| `np5-s16-1` | `cardiac index` | 1 file (`b08-np5-a`) | Interpreting CI 1.6, PAWP 24, SVR 1,650 as cardiogenic shock |
| `np5-s16-2` | `preload overload` | 0 files | Avoiding large crystalloid boluses in wet cardiogenic shock |
| `np5-s16-3` | `20% to 25%` | 4 files (`b01-np5-b`, `b02-np5-b`, `b05-np5-b`, `b09-np3-b`) | Combo SATA on critical care hypertensive emergency MAP target |
| `np5-s16-4` | `aortic dissection` | 3 files (`b02-np5-b`, `b08-np5-a`, `b11-np5-a`) | Avoiding pure vasodilator before beta-blockade in acute aortic dissection |
| `np5-s16-5` | `left radial pulse` | 0 files | Early sign of proximal IABP balloon migration occluding left subclavian |
| `np5-s17-1` | `paradoxical` | 12 files (e.g., `b01-np3-a`, `b02-np4-b`, `b03-np3-a`) | Ascending C5 SCI phrenic nerve compromise requiring intubation |
| `np5-s17-2` | `autonomic dysreflexia` | 10 files (e.g., `b01-np4-a`, `b02-np5-b`, `b04-np5-b`) | Next action after HOB 90°: loosen clothing & check Foley/bladder |
| `np5-s17-3` | `fosphenytoin` | 3 files (`b02-np4-a`, `b04-np5-b`, `b09-np5-a`) | Combo SATA on status epilepticus sequence |
| `np5-s17-4` | `phenytoin` | 8 files (e.g., `b02-np4-a`, `b02-np5-b`, `b04-np5-b`) | Stopping rapid IV phenytoin for bradycardia/QRS widening/hypotension |
| `np5-s17-5` | `horizontal nystagmus` | 3 files (`b03-np4-b`, `b04-np4-b`, `b09-np5-a`) | Earliest sign of phenytoin toxicity |
| `np5-s18-1` | `hyperdynamic` | 3 files (`b02-np5-b`, `b08-np3-b`, `b08-np5-b`) | Recognizing early warm distributive septic shock |
| `np5-s18-2` | `Hour-1 Bundle` | 5 files (`b01-np5-a`, `b02-np5-b`, `b05-np5-a`, `b07-np5-a`, `b09-np5-b`) | Combo SATA on Surviving Sepsis Hour-1 Bundle |
| `np5-s18-3` | `pulse-pressure variation` | 0 files | Starting norepinephrine when MAP <65 and fluid-unresponsive |
| `np5-s18-4` | `disseminated intravascular coagulation` | 10 files (e.g., `b01-np2-a`, `b01-np3-b`, `b03-np2-a`) | Recognizing DIC as MODS hematologic complication |
| `np5-s18-5` | `tachypnea` | 54 files (e.g., `b01-np1-a`, `b01-np1-b`, `b01-np2-a`) | Acute confusion + tachypnea as early sepsis in older adult |
| `np5-s19-1` | `auto-triggering` | 0 files | Condensate in ventilator tubing causing false high-RR/VE alarms |
| `np5-s19-2` | `ionized calcium` | 21 files (e.g., `b03-np3-a`, `b03-np3-b`, `b03-np5-b`) | Combo SATA on CRRT regional citrate & fluid warming safety |
| `np5-s19-3` | `hypophosphatemia` | 22 files (e.g., `b01-np4-a`, `b01-np4-b`, `b01-np5-a`) | CRRT-induced severe hypophosphatemia impairing ventilator weaning |
| `np5-s19-4` | `intermittent hemodialysis` | 2 files (`b08-np5-b`, `b10-np5-a`) | Further-teaching item distinguishing CRRT vs intermittent HD |
| `np5-s19-5` | `22 cm` | 1 file (`b01-np2-a`) | Right mainstem bronchus migration of ET tube (22 cm -> 27 cm) |
| `np5-s20-1` | `SYNC` | 29 files (e.g., `b01-np5-a`, `b01-np5-b`, `b02-np3-a`) | Verifying SYNC mode & R-wave markers for unstable VT with pulse |
| `np5-s20-2` | `visceral injury` | 0 files | Preventing inferior migration of mechanical CPR piston device |
| `np5-s20-3` | `arteriovenous fistula` | 1 file (`b12-np3-a`) | Combo SATA on ABG site selection, FiO2/temp entry, and equilibration |
| `np5-s20-4` | `co-oximetry` | 2 files (`b03-np5-a`, `b09-np5-a`) | Standard SpO2 vs co-oximetry ABG analyzer in CO poisoning |
| `np5-s20-5` | `pacemaker generator` | 1 file (`b10-np5-b`) | Further-teaching item on defibrillator pad clearance from pacemaker |
