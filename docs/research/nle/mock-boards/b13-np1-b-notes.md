# Mock Board 13 — NP1 Slice B Notes

- **Slice file:** `src/data/mockBoards/parts/b13-np1-b.json` (10 situations `np1-s11` to `np1-s20`, 50 items)
- **Difficulty mix:** 40 hard (80%), 10 medium (20%), 0 easy
- **Answer distribution:** A = 12, B = 13, C = 13, D = 12
- **Combo SATA items:** 10 (renumbered via `scripts/shuffle-combo-statements.py`)

## Fact-Check / Source Notes

| ID | Claim | Source |
|---|---|---|
| `np1-s11-3` | Saliva contamination of mucous membranes (lip mucosa) is a Category III rabies exposure requiring both RIG and vaccine; licking of intact skin is Category I (wash with soap and water only). | DOH National Rabies Prevention and Control Program / RA 9482 |
| `np1-s11-4` | WHO/DOH 1-week 2-site intradermal rabies PEP schedule is Days 0, 3, and 7 using separate sterile syringes/needles per site; gluteal injection is contraindicated. | WHO / DOH Rabies PEP Guidelines |
| `np1-s13-1` | Freeman & Heinrich Family Coping Index uses a 1–5 scale where 1 = no competence, 3 = moderate competence, and 5 = complete competence. | Freeman & Heinrich / Maglaya CHN |
| `np1-s14-3` | IMCI fast-breathing cutoff for 12–59 months is >=40 breaths/min; RR 36/min at 18 months without chest indrawing or danger signs classifies as No Pneumonia: Cough or Cold; paracetamol given for fever >=38.5 C. | WHO / DOH IMCI Chart Booklet |
| `np1-s15-2` | RA 8172 (ASIN Law) mandates salt iodization to prevent iodine deficiency disorders including fetal congenital hypothyroidism (cretinism). | RA 8172 / DOH Micronutrient Program |
| `np1-s15-3` | EO 51 (Philippine Milk Code) prohibits advertising/displaying infant formula brand posters or accepting formula-company sponsorships in health facilities. | EO 51 (Philippine Milk Code) |
| `np1-s18-1` | PD 856 requires septic tanks and pit latrines to be >=25 meters away and downhill from any shallow well. | PD 856 (Sanitation Code) |
| `np1-s18-2` | RA 9003 mandates source segregation into four streams using a Materials Recovery Facility (MRF) and prohibits open burning. | RA 9003 (Ecological Solid Waste Management Act) |
| `np1-s19-5` | FHSIS immunization dropout rate = [(Penta 1 - Penta 3) / Penta 1] x 100; >10% signals access or utilization barriers. | DOH FHSIS / NIP Manual |
| `np1-s20-5` | RA 7305 §§8, 22, 24 grant subsistence allowance (full-time clinic/hospital/RHU service), laundry allowance (when uniforms are required), right to self-organization, and non-discrimination. | RA 7305 (Magna Carta of Public Health Workers) |

## Per-Item Key Term Grep Check (`b0*.json` & `b1*.json`)

| Item ID | Key Term | Grep Result (Keyed Answers in `b0*`–`b1*`) |
|---|---|---|
| `np1-s11-1` | `conjunctival suffusion` | 0 keyed hits |
| `np1-s11-2` | `pulmonary hemorrhage` | 0 keyed hits |
| `np1-s11-3` | `lip mucosa` | 0 keyed hits |
| `np1-s11-4` | `Days 0, 3, and 7` | 0 keyed hits |
| `np1-s11-5` | `wait 14 days` | 0 keyed hits |
| `np1-s12-1` | `interrupted intensive-phase` | 0 keyed hits |
| `np1-s12-2` | `level of nursing need` | 0 keyed hits |
| `np1-s12-3` | `disinfect the thermometer` | 0 keyed hits |
| `np1-s12-4` | `pre-visit phase` | 0 keyed hits |
| `np1-s12-5` | `unwashed hands` | 1 keyed hit (`b09-np1-a.json:np1-s04-2`, different scenario) |
| `np1-s13-1` | `No competence` | 0 keyed hits |
| `np1-s13-2` | `insulin errors` | 0 keyed hits |
| `np1-s13-3` | `shifting household roles` | 0 keyed hits |
| `np1-s13-4` | `Emotional competence` | 1 keyed hit (`b09-np1-a.json:np1-s05-4`) |
| `np1-s13-5` | `eldest child` | 0 keyed hits |
| `np1-s14-1` | `Very Severe Febrile Disease` | 1 keyed hit (`b12-np1-a.json:np1-s06-3`) |
| `np1-s14-2` | `chronic undernutrition` | 1 keyed hit (`b09-np1-a.json:np1-s06-3`) |
| `np1-s14-3` | `No Pneumonia: Cough or Cold` | 0 keyed hits |
| `np1-s14-4` | `0–59-month-old` | 0 keyed hits |
| `np1-s14-5` | `pediatric aspirin` | 0 keyed hits |
| `np1-s15-1` | `Bitot` | 0 keyed hits |
| `np1-s15-2` | `congenital hypothyroidism` | 0 keyed hits |
| `np1-s15-3` | `formula brand posters` | 0 keyed hits |
| `np1-s15-4` | `responsive feeding` | 0 keyed hits |
| `np1-s15-5` | `yellowish first milk` | 0 keyed hits |
| `np1-s16-1` | `Intersectoral linkages` | 0 keyed hits |
| `np1-s16-2` | `appropriate technology` | 0 keyed hits |
| `np1-s16-3` | `dole-out` | 0 keyed hits |
| `np1-s16-4` | `ELEMENTS of Primary Health Care` | 0 keyed hits |
| `np1-s16-5` | `simply attend lectures` | 0 keyed hits |
| `np1-s17-1` | `Secondary Attack Rate` | 0 keyed hits |
| `np1-s17-2` | `Swaroop` | 0 keyed hits |
| `np1-s17-3` | `Prevalence increases` | 0 keyed hits |
| `np1-s17-4` | `July 1 mid-year` | 0 keyed hits |
| `np1-s17-5` | `old and new cases` | 0 keyed hits |
| `np1-s18-1` | `downhill from any shallow well` | 0 keyed hits |
| `np1-s18-2` | `Materials Recovery Facility` | 0 keyed hits |
| `np1-s18-3` | `orthopedic evaluation` | 0 keyed hits |
| `np1-s18-4` | `Snellen chart` | 1 keyed hit (`b10-np1-b.json:np1-s18-1`) |
| `np1-s18-5` | `Level III sewerage` | 0 keyed hits |
| `np1-s19-1` | `zero-reporting` | 0 keyed hits |
| `np1-s19-2` | `de-identified data` | 1 keyed hit (`b05-np1-b.json:np1-s19-1`) |
| `np1-s19-3` | `mask low-coverage pockets` | 0 keyed hits |
| `np1-s19-4` | `denominator` | 2 keyed hits (`b10-np1-b.json:np1-s17-2`, `b12-np1-b.json:np1-s19-2`) |
| `np1-s19-5` | `dropout rate` | 0 keyed hits |
| `np1-s20-1` | `free RHU medications` | 0 keyed hits |
| `np1-s20-2` | `anonymity` | 0 keyed hits |
| `np1-s20-3` | `Belmont Report` | 0 keyed hits |
| `np1-s20-4` | `Ethics Review Board` | 4 keyed hits (`b01-np1-a.json:np1-s09-3`, `b01-np1-b.json:np1-s20-3`, `b03-np3-a.json:np3-s10-4`, `b11-np1-b.json:np1-s20-4`) |
| `np1-s20-5` | `subsistence and laundry allowances` | 0 keyed hits |
