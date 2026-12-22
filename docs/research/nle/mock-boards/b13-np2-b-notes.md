# Mock Board 13 — NP2 Slice B Writer Notes

## Per-Item Key Term & Grep Check
Searched `src/data/mockBoards/parts/b0*.json` and `src/data/mockBoards/parts/b1*.json` (excluding `b13-np2-b.json`) for the key term of each item's keyed answer.

| Item ID | Key Term | Grep Hits (Earlier Boards) | Notes |
|---|---|---|---|
| `np2-s11-1` | `crown-rump` / `redating` (>5 days <9 wks) | 1 (`b11-np2-a.json:np2-s01-1` in explanation) | Distinct case: 8-wk CRL vs 35-day cycle LMP |
| `np2-s11-2` | `Bartholomew` (rule of fourths) | 1 (`b08-np2-b.json:np2-s11-5`) | Combo SATA on 12/16/20/36-wk landmarks |
| `np2-s11-3` | `empty her urinary bladder` / `distended urinary bladder` | 3 (`b06-np2-a`, `b08-np2-b`, `b11-np2-b`) | Applied to false fundal height elevation |
| `np2-s11-4` | `quickening` + `positive sign` | 4 (`b01-np2-a`, `b03-np2-b`, `b11-np2-a`) | Further-teaching item on presumptive vs positive |
| `np2-s11-5` | `23-day` (short-cycle Naegele adjustment) | 0 | New calculation angle (-5 days) |
| `np2-s12-1` | `alert line` + `CEmONC` | 1 (`b10-np2-b.json:np2-s12-1`) | Peripheral BEmONC clinic transfer trigger |
| `np2-s12-2` | `molding` + `meconium` | 0 | Partograph 3+ molding + FHR 102 bpm |
| `np2-s12-3` | `cleansing breath` + `pant-blow` | 0 | Transition breathing combo SATA |
| `np2-s12-4` | `circumoral` (respiratory alkalosis) | 17 (mostly NP3/NP4 ABG/hypocalcemia) | Early sign during patterned-paced breathing |
| `np2-s12-5` | `sacral counterpressure` + `resting` | 0 | Further-teaching on gate-control timing |
| `np2-s13-1` | `uterine inversion` (lower segment anchor) | 7 (mixed OB contexts) | Hand placement during fundal massage |
| `np2-s13-2` | `continuous.*trickle` + `firm` (laceration) | 2 (`b10-np2-b`, `b11-np2-b`) | Immediate intervention with firm midline fundus |
| `np2-s13-3` | `subinvolution` | 10 (mostly later postpartum/infection) | Earliest sign: failure to descend 1 cm/day |
| `np2-s13-4` | `cesarean` + `scantier` / `tampons` | 5 | Post-CS lochia volume & tampon avoidance SATA |
| `np2-s13-5` | `afterpains` (multiparity + oxytocin) | 5 | Mechanism of stronger cramping in multiparas |
| `np2-s14-1` | `McRoberts` / `turtle sign` | 0 | Shoulder dystocia priority maneuver |
| `np2-s14-2` | `push.*prolapsed` / `reinsert.*cord` | 0 | Immediate intervention: never reinsert cord |
| `np2-s14-3` | `hands-and-knees` + `occiput posterior` | 0 | OP dystocia positioning combo SATA |
| `np2-s14-4` | `tachysystole` | 1 (`b09-np2-b.json:np2-s12-5`) | Earliest sign of oxytocin overstimulation |
| `np2-s14-5` | `amniotomy` + `unengaged` | 0 | Why AROM is avoided at station -3 / breech |
| `np2-s15-1` | `centration` | 4 (`b03-np2-b`, `b05-np2-b`, `b07-np2-b`) | Tall vs wide medicine cup scenario |
| `np2-s15-2` | `tertiary circular` | 1 (`b09-np2-b.json:np2-s15-3`) | 16-month-old dropping cup from varied heights |
| `np2-s15-3` | `Preconventional Stage 2` / `Instrumental Relativist` | 2 (`b05-np2-b`, `b12-np2-a`) | Sticker reward reciprocity in 6-year-old |
| `np2-s15-4` | `personal fable` | 1 (`b11-np2-b.json:np2-s15-5`) | Formal operational adolescent combo SATA |
| `np2-s15-5` | `Social Contract Orientation` | 0 | Kohlberg Stage 5 hospital policy advocacy |
| `np2-s16-1` | `hand preference` (<12 months red flag) | 0 | Priority developmental referral for hemiparesis |
| `np2-s16-2` | `myelination` + `sphincter` | 0 | Toilet training readiness combo SATA |
| `np2-s16-3` | `neat pincer grasp` | 2 (`b05-np2-b`, `b09-np2-b`) | 9–10 month fine motor + name response |
| `np2-s16-4` | `10 minutes` + `time-out` / `1 minute per year` | 0 | Further-teaching on toddler time-out rule |
| `np2-s16-5` | `early childhood caries` | 6 | Bedtime bottle caries prevention |
| `np2-s17-1` | `cast saw` (preschool demonstration) | 0 | Preparing 4-year-old for cast removal |
| `np2-s17-2` | `associative play` | 5 | Preschooler play & imaginary friends SATA |
| `np2-s17-3` | `4 feet 9 inches` / `4 ft 9` | 4 | Further-teaching: rear seat <13 yrs & booster |
| `np2-s17-4` | `Adams forward-bend` (scoliosis) | 1 (`b01-np1-b.json:np1-s15-5`) | Classification skill + preadolescent screening |
| `np2-s17-5` | `Cooperative play` | 6 | School-age team volleyball play type |
| `np2-s18-1` | `rescue benzodiazepine` / `5 minutes` + `status epilepticus` | 6 (mostly NP4/NP5 adult) | Febrile seizure >5 min rescue priority |
| `np2-s18-2` | `3 consecutive days` + `proteinuria` | 2 (`b03-np2-b`, `b11-np2-b`) | Earliest sign of nephrotic relapse |
| `np2-s18-3` | `antithrombin III` / `spontaneous bacterial peritonitis` | 7 (mostly NP3/adult) | Nephrotic complications combo SATA |
| `np2-s18-4` | `orthopnea` + `AGN` / `pulmonary edema` + `AGN` | 1 (`b05-np2-b.json:np2-s18-2`) | Acute volume overload pulmonary edema in AGN |
| `np2-s18-5` | `live MMR and varicella` | 0 | Further-teaching on steroids & live vaccines |
| `np2-s19-1` | `RA 10932` (Anti-Hospital Deposit Law) | 4 | Unaccompanied unstable minor emergency care |
| `np2-s19-2` | `dissent` + `non-therapeutic` | 0 | Binding dissent in non-therapeutic research |
| `np2-s19-3` | `ventosa` / `coining` | 0 | Cultural assessment vs abuse SATA |
| `np2-s19-4` | `Special Power of Attorney` | 0 | Adult sibling/OFW parents elective consent |
| `np2-s19-5` | `RA 9288` + `refusal` | 0 | Signed written refusal waiver for NBS |
| `np2-s20-1` | `activated charcoal` + `kerosene` | 1 (`b02-np2-b.json:np2-s19-1`) | Why both charcoal & lavage are withheld |
| `np2-s20-2` | `vin ros` (vin rosé urine) | 0 | Deferoxamine iron chelation urine color |
| `np2-s20-3` | `Stage II acetaminophen` | 0 | RUQ pain + rising AST/ALT at 24–72 hrs |
| `np2-s20-4` | `tongue thrust` + `jaw control` | 0 | Cerebral palsy feeding & AFOs combo SATA |
| `np2-s20-5` | `non-progressive` + `contractures` | 1 (`b02-np2-b.json:np2-s19-5`) | Static brain lesion vs progressive contractures |

## Items with Specific Clinical / Legal Claims Verified
| Item ID | Claim | Source |
|---|---|---|
| `np2-s11-1` | First-trimester CRL ultrasound <9 weeks differing from LMP by >5 days warrants redating. | ACOG Committee Opinion No. 700 (*Methods for Estimating the Due Date*); Pillitteri |
| `np2-s18-1` | Generalized tonic-clonic seizure lasting >5 minutes meets operational threshold for status epilepticus and warrants rescue benzodiazepine. | AAP Febrile Seizure Guidelines; Hockenberry & Wilson (*Wong's Nursing Care of Infants and Children*) |
| `np2-s19-1` | RA 10932 prohibits demanding a deposit before emergency stabilization; emergency care for an unstable minor with unreachable parents proceeds under implied emergency consent. | RA 10932 (Anti-Hospital Deposit Law, amending BP 702 and RA 8344) |
| `np2-s19-5` | Parents refusing Expanded Newborn Screening on religious grounds must sign a formal written refusal waiver after risk counseling. | RA 9288 (Newborn Screening Act of 2004) |
