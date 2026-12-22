# Mock Board 15 — NP1 Slice B (`b15-np1-b`) Notes

## 1. Per-Item Grep Check Against Earlier Boards (`b01`–`b14`)

Searched `src/data/mockBoards/parts/b0*.json` and `src/data/mockBoards/parts/b1*.json` (excluding `b15-np1-b.json`) for 2–3 key words of each item's keyed fact (`stem + keyed option` match of >=2 key words).

| Item ID | Key Words Checked | Grep Result |
|---|---|---|
| `np1-s11-1` | `perforation`, `peyer`, `liver dullness` | 0 hits |
| `np1-s11-2` | `three consecutive`, `negative stool`, `food handling` | 0 hits |
| `np1-s11-3` | `hepatitis a`, `jaundice`, `14 days` | 0 hits |
| `np1-s11-4` | `vomiting stops`, `cholera`, `azithromycin` | 0 hits |
| `np1-s11-5` | `case investigation form`, `falsifying`, `11332` | 0 hits |
| `np1-s12-1` | `self-fulfillment`, `maturation`, `apgar` | 0 hits |
| `np1-s12-2` | `discordant`, `individual`, `apgar` | 1 hit (`b14-np1-a.json:np1-s04-1`, different angle) |
| `np1-s12-3` | `second-level`, `five family health tasks` | 0 hits |
| `np1-s12-4` | `behavioral objectives`, `nurse will conduct`, `family-centered` | 0 hits |
| `np1-s12-5` | `structure evaluation`, `process evaluation`, `outcome evaluation` | 0 hits |
| `np1-s13-1` | `edinburgh postnatal`, `tearful`, `three weeks` | 0 hits |
| `np1-s13-2` | `alternative learning`, `child marriage`, `11596` | 0 hits |
| `np1-s13-3` | `inhalant`, `perioral`, `solvent odor` | 0 hits |
| `np1-s13-4` | `self-efficacy`, `1-week milestone`, `contract` | 0 hits |
| `np1-s13-5` | `romanticizing`, `relapse`, `support meetings` | 0 hits |
| `np1-s14-1` | `therapeutic 3-dose`, `active measles`, `vitamin a` | 0 hits |
| `np1-s14-2` | `second trimester`, `crush albendazole`, `choking` | 0 hits |
| `np1-s14-3` | `neural tube`, `day 28`, `preconception` | 0 hits |
| `np1-s14-4` | `ultrasound`, `24 weeks`, `gestational age` | 0 hits |
| `np1-s14-5` | `gush of clear`, `bemonc`, `braxton hicks` | 0 hits |
| `np1-s15-1` | `heeadsss`, `eating domain`, `laxatives` | 0 hits |
| `np1-s15-2` | `values clarification`, `ahdp`, `non-judgmental` | 1 hit (`b08-np1-a.json:np1-s07-3`, different angle) |
| `np1-s15-3` | `week 3`, `placebo pills`, `seven days` | 0 hits |
| `np1-s15-4` | `cyclebeads`, `26-to-32-day`, `two cycles` | 0 hits |
| `np1-s15-5` | `10 to 14 days`, `miscarriage`, `ovulation` | 0 hits |
| `np1-s16-1` | `appropriate technology`, `scientifically sound`, `affordable` | 0 hits |
| `np1-s16-2` | `attendance sheet`, `tokenism`, `co-manage` | 0 hits |
| `np1-s16-3` | `dpwh`, `dswd`, `intersectoral` | 1 hit (`b07-np1-b.json:np1-s16-4`, different angle) |
| `np1-s16-4` | `back-referral`, `discharge`, `hcpn` | 3 hits (`b01-np1-b`, `b02-np1-a`, `b12-np1-b`, different angle) |
| `np1-s16-5` | `institutionalize`, `konsulta`, `ngo` | 0 hits |
| `np1-s17-1` | `magnitude of the problem`, `social concern`, `proportion` | 0 hits |
| `np1-s17-2` | `windshield survey`, `primary observational`, `key informant` | 0 hits |
| `np1-s17-3` | `depressed`, `underserved`, `unorganized` | 0 hits |
| `np1-s17-4` | `immersion`, `indigenous leaders`, `entry phase` | 1 hit (`b12-np1-b.json:np1-s17-1`, different angle) |
| `np1-s17-5` | `proportional mortality rate`, `total deaths`, `20%` | 0 hits |
| `np1-s18-1` | `walking wounded`, `forearm laceration`, `green` | 0 hits |
| `np1-s18-2` | `jumpstart`, `5 rescue breaths`, `brachial pulse` | 1 hit (`b12-np1-b.json:np1-s18-2`, different angle) |
| `np1-s18-3` | `dost`, `dilg`, `10121` | 0 hits |
| `np1-s18-4` | `risk map`, `bdrrmc`, `pre-emptive` | 0 hits |
| `np1-s18-5` | `psychological first aid`, `look, listen`, `debriefing` | 0 hits |
| `np1-s19-1` | `shred or pulverize`, `junk shop`, `10173` | 0 hits |
| `np1-s19-2` | `encrypt data at rest`, `iclinicsys`, `gida` | 0 hits |
| `np1-s19-3` | `group chat`, `unencrypted`, `10173` | 3 hits (`b05-np1-b`, `b11-np1-b`, different angle) |
| `np1-s19-4` | `disaggregate`, `gida`, `tcl defaulters` | 0 hits |
| `np1-s19-5` | `adolescent birth rate`, `15–19`, `yfhs` | 0 hits |
| `np1-s20-1` | `death certificate`, `mho`, `9173` | 0 hits |
| `np1-s20-2` | `imci`, `unlicensed bhw`, `pcv` | 0 hits |
| `np1-s20-3` | `informed refusal`, `barangay clearance`, `autonomy` | 1 hit (`b02-np4-a.json:np4-s10-3`, different domain) |
| `np1-s20-4` | `losartan`, `justice`, `political` | 0 hits |
| `np1-s20-5` | `hazard pay`, `penal sanctions`, `7305` | 3 hits (`b01-np1-a`, `b02-np1-a`, `b03-np1-b`, different angle) |

## 2. Items to Verify in Fact-Check

| ID | Claim | Source |
|---|---|---|
| `np1-s11-5` | RA 11332 §§9–10 penalizes tampering/falsifying surveillance data with PHP 20,000–50,000 fine and/or 1–6 months imprisonment | RA 11332 §§9–10 |
| `np1-s18-2` | JumpSTART pediatric triage gives 5 rescue breaths over 15 seconds for apneic child (<8 yrs) with palpable pulse | JumpSTART Pediatric MCI Triage / DOH HEMB |
| `np1-s20-5` | RA 7305 guarantees right to self-organization (§28) and penal sanctions (§39/§30) for officials willfully withholding Magna Carta benefits | RA 7305 (Magna Carta of Public Health Workers) |
