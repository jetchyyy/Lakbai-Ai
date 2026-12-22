# Mock Board 15 — NP4 Slice B (`b15-np4-b`) Notes

## Fact Verification Notes
All 50 items were checked against `docs/research/nle/np4.md`, `docs/research/nle/np4-factcheck.md`, `docs/research/nle/mock-boards/used-facts.md`, and standard Philippine/international clinical references (ASPEN, ADA, ACR, AAN, AAO-HNS, RA 9173, RA 10173, RA 10912, EO 212).

| Item ID | Claim | Source |
|---|---|---|
| `np4-s11-3` | Reconstituted powdered open-system enteral formula has a 4-hour room-temperature hang time | ASPEN Enteral Nutrition Practice Recommendations |
| `np4-s11-5` | Propofol (10% lipid emulsion) delivers 1.1 kcal/mL and can contribute to hypertriglyceridemia (>400 mg/dL) with TNA lipids | ASPEN Clinical Guidelines; Brunner & Suddarth |
| `np4-s13-3` | Corrected serum sodium in hyperglycemia adds 1.6 mEq/L per 100 mg/dL glucose above 100 mg/dL | ADA Hyperglycemic Crises Consensus Statement |
| `np4-s15-5` | Ocrelizumab (anti-CD20) requires HBsAg and anti-HBc screening prior to initiation due to HBV reactivation risk | FDA Ocrelizumab Prescribing Information; AAN DMT Guidelines |
| `np4-s18-3` | RA 10912 / PRC Res. 2019-1146: 15 CPD units per 3-year cycle (after first renewal); OFWs are not exempt; SDL credits evaluated via CPDAS | RA 10912; PRC Resolution No. 2019-1146 |
| `np4-s19-3` | RA 10173 / NPC Circular 16-03: 72-hour breach notification to NPC; EHR errors corrected via dated/timed addendum preserving audit trail | RA 10173; NPC Circular 16-03 |

## Per-Item Key Words & Grep Results Across `b01`–`b14`
Each item was checked against `src/data/mockBoards/parts/b0*.json` and `src/data/mockBoards/parts/b1[0-4]-*.json` (140 earlier slice files) using 3 key words/phrases from its keyed fact:

| Item ID | Key Words & Hit Counts in `b01`–`b14` |
|---|---|
| `np4-s11-1` | `cranberry` (0), `curdle` (0), `warm water` (10) |
| `np4-s11-2` | `phenytoin` (11), `bioavailability` (0), `jejunostomy` (5) |
| `np4-s11-3` | `reconstituted` (9), `powdered` (0), `4 hours` (142) |
| `np4-s11-4` | `cracking` (1), `oil layer` (0), `1.2-micron` (3) |
| `np4-s11-5` | `propofol` (3), `hypertriglyceridemia` (0), `400 mg/dl` (1) |
| `np4-s12-1` | `colonography` (0), `age 45` (0), `every 3 years` (1) |
| `np4-s12-2` | `split-dose` (0), `purple` (4), `4 to 6 hours` (9) |
| `np4-s12-3` | `loperamide` (6), `megacolon` (6), `clindamycin` (1) |
| `np4-s12-4` | `psyllium` (4), `opioid` (27), `impaction` (7) |
| `np4-s12-5` | `biofeedback` (0), `dyssynergia` (0), `manometry` (1) |
| `np4-s13-1` | `acarbose` (1), `sucrose` (0), `dextrose` (43) |
| `np4-s13-2` | `glimepiride` (2), `24 to 48 hours` (9), `sulfonylurea` (3) |
| `np4-s13-3` | `1.6 meq/l` (3), `144 meq/l` (0), `free-water` (1) |
| `np4-s13-4` | `anion gap` (19), `relapse` (17), `185 mg/dl` (0) |
| `np4-s13-5` | `unawareness` (1), `neuroglycopenic` (6), `2 to 3 weeks` (1) |
| `np4-s14-1` | `igf-1` (0), `75-g ogtt` (6), `acromegaly` (4) |
| `np4-s14-2` | `beta-2 transferrin` (1), `transsphenoidal` (15), `csf leak` (2) |
| `np4-s14-3` | `cabergoline` (0), `prolactinoma` (0), `impulse-control` (0) |
| `np4-s14-4` | `avascular necrosis` (1), `femoral head` (1), `groin` (13) |
| `np4-s14-5` | `live mmr` (1), `varicella` (8), `subcapsular` (0) |
| `np4-s15-1` | `gentamicin` (6), `myasthenic crisis` (4), `aminoglycosides` (0) |
| `np4-s15-2` | `ice-pack` (0), `ptosis` (3), `acetylcholinesterase` (1) |
| `np4-s15-3` | `plasmapheresis` (3), `bradykinin` (0), `ionized calcium` (20) |
| `np4-s15-4` | `post-void residual` (3), `oxybutynin` (2), `bladder scan` (7) |
| `np4-s15-5` | `ocrelizumab` (0), `hepatitis b` (19), `anti-cd20` (0) |
| `np4-s16-1` | `10 to 14 days` (3), `plain radiograph` (0), `osteomyelitis` (8) |
| `np4-s16-2` | `sequestrum` (0), `avascular bone` (0), `debridement` (2) |
| `np4-s16-3` | `arthrocentesis` (0), `birefringent` (0), `needle-shaped` (0) |
| `np4-s16-4` | `febuxostat` (0), `probenecid` (1), `urate-lowering` (1) |
| `np4-s16-5` | `azathioprine` (2), `xanthine oxidase` (0), `pancytopenia` (0) |
| `np4-s17-1` | `schwartze` (0), `paracusis` (0), `stapedectomy` (9) |
| `np4-s17-2` | `cochlear implant` (0), `electrocautery` (1), `magnet` (0) |
| `np4-s17-3` | `epley` (0), `dix-hallpike` (0), `otoconia` (0) |
| `np4-s17-4` | `vertical nystagmus` (0), `central vertigo` (0), `truncal ataxia` (0) |
| `np4-s17-5` | `betahistine` (0), `peptic ulcer` (4), `bronchial asthma` (4) |
| `np4-s18-1` | `read-back` (4), `verbatim` (13), `telephone order` (5) |
| `np4-s18-2` | `i-pass` (1), `contingency planning` (0), `systolic bp` (13) |
| `np4-s18-3` | `15 cpd` (5), `cpdas` (1), `ofws` (1) |
| `np4-s18-4` | `expired` (3), `ra 9173` (12), `pic` (217) |
| `np4-s18-5` | `pico(t)` (0), `timeframe` (3), `turning protocol` (0) |
| `np4-s19-1` | `intuitive grasp` (0), `advanced beginner` (7), `benner` (15) |
| `np4-s19-2` | `midazolam` (7), `capacity` (23), `deferred` (2) |
| `np4-s19-3` | `72 hours` (23), `addendum` (0), `national privacy commission` (1) |
| `np4-s19-4` | `cloning` (0), `copy-paste` (0), `falsified` (0) |
| `np4-s19-5` | `gunshot` (0), `medical records` (2), `police reporting` (0) |
| `np4-s20-1` | `veracity` (7), `withhold` (41), `family-physician` (0) |
| `np4-s20-2` | `dnr` (2), `comfort care` (1), `cardiopulmonary arrest` (0) |
| `np4-s20-3` | `moral distress` (1), `ethics committee` (3), `conference` (28) |
| `np4-s20-4` | `special-cause` (2), `run chart` (1), `median` (5) |
| `np4-s20-5` | `pareto` (1), `80/20` (1), `cumulative percentage` (0) |
