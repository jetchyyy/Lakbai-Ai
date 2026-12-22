# Mock Board 14 — NP1 Slice B (`b14-np1-b.json`) Notes

## 1. Key Clinical & Statutory Claims Verified
| ID | Claim | Source |
|---|---|---|
| `np1-s11-1` | Rifampin induces CYP3A4 and markedly lowers praziquantel plasma levels, risking treatment failure | WHO/DOH Schistosomiasis Control Guidelines; NTP |
| `np1-s11-3` | Daily oral TDF/FTC PrEP requires ~7 days (rectal) and ~20 days (cervicovaginal) to reach protective tissue levels | DOH AO on HIV PrEP; WHO PrEP Implementation Tool |
| `np1-s11-4` | RA 11166 §29(b) permits HIV testing of minors <15 who are pregnant or at high risk with consent from a licensed social worker or healthcare provider | RA 11166 §29(b) |
| `np1-s11-5` | *Oncomelania hupensis quadrasi* closes its operculum to survive desiccation and brief molluscicide contact | DOH Schistosomiasis Control Manual; Cuevas CHN |
| `np1-s13-3` | Bailon-Maglaya score: Foreseeable crisis (1/3×1) + Not modifiable (0/2×2) + Low preventive potential (1/3×1) + Not perceived (0/2×1) = 0.67 | Bailon-Maglaya Scale; Maglaya CHN |
| `np1-s14-2` | Two live parenteral vaccines not given on the same day require a minimum 28-day (4-week) interval | WHO/DOH NIP; PPS/CDC Spacing Rules |
| `np1-s15-1` | Severe acute malnutrition (SAM) with dehydration uses ReSoMal cautiously rather than rapid standard Plan C IV boluses | WHO/DOH IMCI Chart Booklet |
| `np1-s15-2` | IMCI Plan C for <12 months: 30 mL/kg over 1 hour, then 70 mL/kg over 5 hours (8 kg → 240 mL + 560 mL) | WHO/DOH IMCI Chart Booklet |
| `np1-s18-2` | Earliest audiometric sign of noise-induced hearing loss is a bilateral sensorineural 4,000 Hz (4-kHz) notch | DOLE OSH Standards; NIOSH |
| `np1-s18-4` | RA 11058 / DOLE DO 198-18 require a joint OSH Committee, Safety Officers, OH clinic/first aid, free PPE, and WAIR reporting | RA 11058; DOLE DO 198-18 |

## 2. Per-Item Grep Check Against Earlier Boards (`b01`–`b13`)
Searched `src/data/mockBoards/parts/b0*.json` and `b1[0-3]*.json` for 3 key words per item (≥2 keyword co-occurrences in stem, keyed option, or explanation).

| Item ID | Key Words | Earlier-Board Grep Result (`b01`–`b13`) |
|---|---|---|
| `np1-s11-1` | `rifampin`, `praziquantel`, `CYP3A4` | 0 hits |
| `np1-s11-2` | `acute retroviral`, `seroconversion`, `fourth-generation` | 0 hits |
| `np1-s11-3` | `7 days`, `cervicovaginal`, `lead-in` | 0 hits |
| `np1-s11-4` | `11166`, `social worker`, `under 15` | 0 hits |
| `np1-s11-5` | `operculum`, `desiccation`, `Oncomelania` | 0 hits |
| `np1-s12-1` | `left ventricular hypertrophy`, `health deficit`, `Grade 1` | 0 hits |
| `np1-s12-2` | `second-level`, `stigma`, `conflicting` | 0 hits |
| `np1-s12-3` | `third family health task`, `turning`, `pressure` | 0 NP1 hits (16 non-NP1 turning/pressure hits) |
| `np1-s12-4` | `psychosocial`, `fourth`, `Task 4` | 0 hits |
| `np1-s12-5` | `wellness condition`, `readiness`, `complementary` | 2 hits (`b09-np2-b:np2-s16-1`, `b10-np1-a:np1-s04-2` — different angle/task) |
| `np1-s13-1` | `genogram`, `cohabitation`, `proband` | 0 hits |
| `np1-s13-2` | `ecomap`, `tenuous`, `bidirectional` | 3 hits (`b02-np1-b:np1-s13-2`, `b10-np1-a:np1-s05-3`, `b11-np1-b:np1-s13-2` — distinct energy-drain arrow angle) |
| `np1-s13-3` | `0.67`, `foreseeable crisis`, `not modifiable` | 0 hits |
| `np1-s13-4` | `skip-generation`, `matrifocal`, `Salience` | 0 hits |
| `np1-s13-5` | `Resources of the family`, `partially modifiable`, `fare` | 0 hits |
| `np1-s14-1` | `condition`, `sloshes`, `freeze-sensitive` | 2 hits (`b04-np1-a:np1-s06-3`, `b10-np1-a:np1-s06-3` — carrier packing priority) |
| `np1-s14-2` | `28 days`, `Varicella`, `immune interference` | 0 hits |
| `np1-s14-3` | `sterile water`, `matching`, `diluent` | 0 hits |
| `np1-s14-4` | `false contraindications`, `38.5`, `prematurity` | 1 hit (`b10-np2-a:np2-s07-3`) |
| `np1-s14-5` | `pre-fill`, `adsorption`, `syringes` | 0 hits |
| `np1-s15-1` | `ReSoMal`, `severe acute malnutrition`, `heart failure` | 0 hits |
| `np1-s15-2` | `240 mL`, `560 mL`, `5 hours` | 0 hits |
| `np1-s15-3` | `fermented milk`, `lactase`, `5 days` | 0 hits |
| `np1-s15-4` | `hypovolemic shock`, `tachycardia`, `capillary refill` | 0 NP1 hits (24 NP2–NP5 shock hits) |
| `np1-s15-5` | `50 to 100`, `20 mg`, `recurrence` | 2 hits (`b04-np1-a:np1-s07-2`, `b05-np1-b:np1-s15-3` — fresh Plan A stem) |
| `np1-s16-1` | `3.9`, `hazardous chemicals`, `soil pollution` | 0 hits |
| `np1-s16-2` | `PhilHealth`, `MgSO4`, `pre-eclampsia` | 0 hits |
| `np1-s16-3` | `pre-referral`, `exact time`, `omitted` | 3 hits (`b04-np1-b:np1-s16-3`, `b09-np1-b:np1-s16-2`, `b12-np1-b:np1-s16-2` — audit angle) |
| `np1-s16-4` | `counter-referral`, `stepped down`, `feedback slip` | 0 hits |
| `np1-s16-5` | `3.5`, `substance abuse`, `harmful use of alcohol` | 0 hits |
| `np1-s17-1` | `constrictive`, `narrow`, `aging` | 5 hits (e.g., `b03-np1-b:np1-s17-3`, `b07-np1-b:np1-s17-2`) |
| `np1-s17-2` | `propagated`, `successive`, `incubation period` | 1 hit (`b11-np1-b:np1-s17-4`) |
| `np1-s17-3` | `Recall bias`, `retrospective cohort`, `Relative Risk` | 2 hits (`b10-np1-a:np1-s09-2`, `b11-np1-b:np1-s17-2` — recall bias comparison) |
| `np1-s17-4` | `spot map`, `case definition`, `epidemic curve` | 2 hits (`b09-np1-b:np1-s17-5`, `b11-np1-b:np1-s17-1`) |
| `np1-s17-5` | `Sex Ratio`, `96.0`, `males per 100 females` | 0 hits |
| `np1-s18-1` | `rapid`, `antipyretics`, `overshoot` | 6 hits (e.g., `b04-np1-b:np1-s18-1`, `b05-np5-a:np5-s09-2` — cooling cutoff angle) |
| `np1-s18-2` | `4,000 Hz`, `notch`, `noise-induced` | 0 hits |
| `np1-s18-3` | `dry-cutting`, `silica`, `surgical masks` | 0 hits |
| `np1-s18-4` | `Safety and Health Committee`, `WAIR`, `198-18` | 0 hits |
| `np1-s18-5` | `PM2.5`, `alveoli`, `biomass` | 2 hits (`b04-np1-b:np1-s18-3`, `b11-np1-b:np1-s18-4` — indoor biomass angle) |
| `np1-s19-1` | `Summary Table`, `TCL`, `ITRs` | 20 hits (reconciliation sequence angle) |
| `np1-s19-2` | `A1`, `A2`, `A3` | 2 hits (`b02-np1-b:np1-s19-2`, `b02-np1-b:np1-s19-3`) |
| `np1-s19-3` | `facility-retained`, `ECCD`, `ITR` | 0 hits |
| `np1-s19-4` | `Target Client`, `defaulter`, `longitudinal` | 11 hits (`b01-np1-b`, `b04-np1-b`, etc.) |
| `np1-s19-5` | `Quarterly Report`, `Q1`, `PHO` | 2 hits (`b02-np1-b:np1-s19-2`, `b02-np1-b:np1-s19-3`) |
| `np1-s20-1` | `Perceived barriers`, `calamansi`, `bland` | 0 hits |
| `np1-s20-2` | `Maintenance`, `relapse-prevention`, `fiestas` | 0 hits |
| `np1-s20-3` | `affective domain`, `Likert`, `reflection` | 0 hits |
| `np1-s20-4` | `losartan`, `rebound`, `stop` | 0 NP1 hits on losartan/rebound (other HTN meds in earlier boards) |
| `np1-s20-5` | `Outcome evaluation`, `Process evaluation`, `6-month` | 0 hits |
