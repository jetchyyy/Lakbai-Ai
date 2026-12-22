# Mock Board 15 — NP4 Slice A Writer Notes

## 1. Specific Clinical Claims Verified Against References

| Id | Claim | Source |
|---|---|---|
| `np4-s01-3` | Defer pregnancy 12–18 months after Roux-en-Y gastric bypass | ACOG / ASMBS Clinical Practice Guidelines for Bariatric Care |
| `np4-s02-1` | Glasgow-Blatchford Score = 0 identifies very low-risk upper GI bleed | ACG / ESGE Upper GI Bleeding Guidelines |
| `np4-s03-1` | Colostomy irrigation bag hung 18 inches (45 cm) above stoma; clamp if cramping | WOCN Ostomy Guidelines; Brunner & Suddarth |
| `np4-s05-1` | Acarbose-associated hypoglycemia must be treated with pure glucose (dextrose), not sucrose | ADA Standards of Care; Katzung Pharmacology |
| `np4-s06-1` | Tolvaptan started inpatient with Na+ checks q6–8h, drink to thirst, <=30 days | FDA Tolvaptan Prescribing Info; Endocrine Society Guidelines |
| `np4-s08-3` | Raloxifene stopped >=72 hours before elective surgery/immobilization (VTE risk) | FDA Raloxifene Prescribing Info; Endocrine Society Osteoporosis Guidelines |
| `np4-s09-2` | Betahistine (H1 agonist/H3 antagonist) requires caution/avoidance in active PUD and asthma | AAO-HNS Ménière Guideline; Pharmacology references |

## 2. Per-Item Keyword Grep Results (Earlier Boards `b01`–`b14`)

Each item's 2–3 key words were grepped across `src/data/mockBoards/parts/b0*.json` and `b1*.json` (counts below subtract the self-match in `b15-np4-a.json`; `validate-board-slice.py` also confirmed 0 echoes/overlaps against all prior boards and practice bank).

| Item ID | Key Words & Earlier-Board File Match Counts (`b01`–`b14`) |
|---|---|
| `np4-s01-1` | `triceps skinfold` (0), `subcutaneous fat` (9), `ascites` (29) |
| `np4-s01-2` | `orlistat` (0), `steatorrhea` (15), `fat-soluble` (12) |
| `np4-s01-3` | `12 to 18 months` (3), `bariatric` (7), `pregnancy` (53) |
| `np4-s01-4` | `koilonychia` (0), `bitot` (8), `flag sign` (3) |
| `np4-s01-5` | `anastomotic leak` (3), `tachycardia` (94), `120 bpm` (5) |
| `np4-s02-1` | `blatchford` (0), `glasgow-blatchford` (0), `low-risk` (9) |
| `np4-s02-2` | `ewald` (0), `room-temperature` (10), `iced saline` (4) |
| `np4-s02-3` | `bun/creatinine` (2), `bun-to-creatinine` (3), `protein digestion` (2) |
| `np4-s02-4` | `blue air-vent` (1), `salem sump` (2), `low intermittent suction` (11) |
| `np4-s02-5` | `bright red blood` (30), `rebleeding` (6), `clots` (37) |
| `np4-s03-1` | `18 inches` (0), `colostomy irrigation` (1), `clamp` (78) |
| `np4-s03-2` | `parastomal` (0), `ostomy belt` (0), `valsalva` (29) |
| `np4-s03-3` | `enteric-coated` (15), `extended-release` (20), `ileostomy` (9) |
| `np4-s03-4` | `sitz bath` (14), `hemorrhoidectomy` (4), `urinary retention` (32) |
| `np4-s03-5` | `rubber band` (2), `perianal` (5), `dentate` (1) |
| `np4-s04-1` | `nasojejunal` (0), `infected pancreatic necrosis` (1), `mucosal barrier` (0) |
| `np4-s04-2` | `pseudocyst` (0), `deep abdominal palpation` (1), `rupture` (59) |
| `np4-s04-3` | `trousseau syndrome` (0), `migratory thrombophlebitis` (0), `paraneoplastic` (0) |
| `np4-s04-4` | `whipple` (3), `pancrelipase` (5), `pancreatic fistula` (2) |
| `np4-s04-5` | `ards` (129), `tachypnea` (60), `pancreatitis` (30) |
| `np4-s05-1` | `acarbose` (1), `sucrase` (0), `dextrose` (75) |
| `np4-s05-2` | `repaglinide` (0), `meglitinide` (0), `skip the dose` (3) |
| `np4-s05-3` | `liraglutide` (0), `medullary thyroid` (0), `men 2` (8) |
| `np4-s05-4` | `glargine` (10), `5 to 15 minutes` (2), `anatomical region` (4) |
| `np4-s05-5` | `metformin` (30), `vitamin b12` (15), `macrocytic` (6) |
| `np4-s06-1` | `tolvaptan` (4), `drink to thirst` (1), `30 days` (13) |
| `np4-s06-2` | `demeclocycline` (3), `milk` (90), `photosensitivity` (3) |
| `np4-s06-3` | `water deprivation` (2), `osmolality` (33), `nephrogenic` (7) |
| `np4-s06-4` | `hydrochlorothiazide` (12), `indomethacin` (4), `low-protein` (4) |
| `np4-s06-5` | `3% nacl` (16), `4 to 6 meq/l` (2), `hypertonic` (34) |
| `np4-s07-1` | `lamotrigine` (2), `stevens-johnson` (5), `valproic` (0) |
| `np4-s07-2` | `valproic acid` (0), `neural tube` (6), `teratogenic` (11) |
| `np4-s07-3` | `oxcarbazepine` (0), `siadh` (26), `hyponatremia` (46) |
| `np4-s07-4` | `pramipexole` (0), `entacapone` (0), `livedo reticularis` (1) |
| `np4-s07-5` | `freezing of gait` (2), `visual line` (0), `step over` (3) |
| `np4-s08-1` | `fat embolism` (8), `restlessness` (66), `12 to 72 hours` (0) |
| `np4-s08-2` | `immobilization` (22), `gentle` (83), `marrow` (29) |
| `np4-s08-3` | `raloxifene` (0), `72 hours` (57), `venous thromboembolism` (10) |
| `np4-s08-4` | `teriparatide` (0), `denosumab` (1), `zoledronic` (3) |
| `np4-s08-5` | `500 to 600 mg` (0), `calcium carbonate` (26), `gastric acid` (35) |
| `np4-s09-1` | `tumarkin` (0), `drop attacks` (0), `driving` (28) |
| `np4-s09-2` | `betahistine` (0), `peptic ulcer` (12), `bronchospasm` (45) |
| `np4-s09-3` | `schwartze` (0), `paracusis` (1), `otosclerosis` (9) |
| `np4-s09-4` | `chorda tympani` (1), `stapedectomy` (5), `metallic taste` (7) |
| `np4-s09-5` | `perilymph fistula` (1), `stapedectomy` (5), `sensorineural` (12) |
| `np4-s10-1` | `lpn/lvn` (0), `enoxaparin` (17), `predictable outcomes` (3) |
| `np4-s10-2` | `floated nurse` (3), `cellulitis` (12), `oral antibiotics` (21) |
| `np4-s10-3` | `ama form` (0), `against medical advice` (2), `witness` (24) |
| `np4-s10-4` | `torb` (0), `read back` (1), `do-not-use` (0) |
| `np4-s10-5` | `chain of command` (5), `escalation` (40), `ra 9173` (49) |
