# Mock Board 13 — NP4 Slice A Writer Notes

- **Slice file:** `src/data/mockBoards/parts/b13-np4-a.json` (10 situations, 50 items: `np4-s01` to `np4-s10`)
- **Difficulty:** 36 hard (72%), 13 medium (26%), 1 easy (2%)
- **Styles:** 10 combination SATA items (10/10 situations), 9 prioritization items, 3 earliest-sign items, 3 requires-immediate-intervention items, 4 need-for-further-teaching items
- **Answer key balance:** A=13, B=13, C=12, D=12
- **Validator:** `python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b13-np4-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` → `OK`

## Claims Flagged for Fact-Check Review

| ID | Claim | Source |
|---|---|---|
| `np4-s01-3` | Ursodiol (ursodeoxycholic acid) prescribed for ~6 months post-RYGB to prevent cholesterol gallstones during rapid weight loss; calcium citrate separated from iron by 2 hours | ASMBS Clinical Practice Guidelines; Brunner & Suddarth |
| `np4-s04-3` | IV albumin 6–8 g per liter of ascitic fluid removed when >5 L drained during large-volume paracentesis | AASLD Ascites Practice Guidance |
| `np4-s05-1` | Effective serum osmolality = `2 × (measured Na+) + (glucose / 18)`, excluding BUN; >320 mOsm/kg confirms HHS | ADA Hyperglycemic Crises Consensus |
| `np4-s06-1` | In thyroid storm, PTU is given at least 1 hour before Lugol's iodine to block organification before iodine load and inhibit peripheral T4-to-T3 conversion | ATA Hyperthyroidism & Thyroid Storm Guidelines |
| `np4-s07-1` | Empiric bacterial meningitis coverage in adults >50 years adds IV ampicillin for *Listeria monocytogenes*; head CT precedes LP when papilledema is present without delaying antibiotics | IDSA Bacterial Meningitis Guidelines |
| `np4-s10-2` | Unauthorized EHR access by an unassigned nurse ("EHR snooping") violates RA 10173 (Sensitive Personal Information) even without printing/sharing | Republic Act No. 10173 (Data Privacy Act of 2012); NPC Guidelines |

## Per-Item Key Term Grep Results

Searched across `src/data/mockBoards/parts/b0*.json` and `src/data/mockBoards/parts/b1*.json` (note: `b1*.json` includes `b13-np4-a.json` itself, so a count of `1` means `0` earlier-board files):

| Item ID | Key Term | Matching Files (incl. self) |
|---|---|---|
| `np4-s01-1` | `internal hernia` | 1 |
| `np4-s01-2` | `triceps skinfold` | 1 |
| `np4-s01-3` | `ursodiol` | 1 |
| `np4-s01-4` | `sarcopenic` | 1 |
| `np4-s01-5` | `band slippage` | 1 |
| `np4-s02-1` | `erythroplakia` | 1 |
| `np4-s02-2` | `oral cryotherapy` | 1 |
| `np4-s02-3` | `trismus` | 2 |
| `np4-s02-4` | `terlipressin` | 1 |
| `np4-s02-5` | `nadolol` | 1 |
| `np4-s03-1` | `human globin` | 1 |
| `np4-s03-2` | `methylnaltrexone` | 1 |
| `np4-s03-3` | `melanosis coli` | 1 |
| `np4-s03-4` | `board-like` | 20 |
| `np4-s03-5` | `bismuth sulfide` | 1 |
| `np4-s04-1` | `SAAG` | 1 |
| `np4-s04-2` | `sleep-wake cycle inversion` | 1 |
| `np4-s04-3` | `inferior epigastric` | 1 |
| `np4-s04-4` | `ammoniagenesis` | 1 |
| `np4-s04-5` | `midodrine` | 2 |
| `np4-s05-1` | `effective serum osmolality` | 1 |
| `np4-s05-2` | `anion gap closes` | 7 |
| `np4-s05-3` | `hyperchloremic` | 8 |
| `np4-s05-4` | `euglycemic` | 1 |
| `np4-s05-5` | `vigorous exercise` | 7 |
| `np4-s06-1` | `peripheral conversion` | 1 |
| `np4-s06-2` | `active external rewarming` | 2 |
| `np4-s06-3` | `thyroxine-binding globulin` | 1 |
| `np4-s06-4` | `Wolff-Chaikoff` | 1 |
| `np4-s06-5` | `calcium carbonate` | 22 |
| `np4-s07-1` | `Listeria` | 2 |
| `np4-s07-2` | `early-morning headache` | 1 |
| `np4-s07-3` | `vasogenic edema` | 1 |
| `np4-s07-4` | `beta-2 transferrin` | 2 |
| `np4-s07-5` | `chemoprophylaxis` | 2 |
| `np4-s08-1` | `flexion contractures` | 5 |
| `np4-s08-2` | `mirror therapy` | 1 |
| `np4-s08-3` | `three-point gait` | 2 |
| `np4-s08-4` | `wrist crease` | 1 |
| `np4-s08-5` | `figure-of-8` | 1 |
| `np4-s09-1` | `sulfonamide` | 3 |
| `np4-s09-2` | `latanoprost` | 3 |
| `np4-s09-3` | `protective eye shield` | 4 |
| `np4-s09-4` | `hypopyon` | 1 |
| `np4-s09-5` | `Nd:YAG` | 1 |
| `np4-s10-1` | `maxims` | 4 |
| `np4-s10-2` | `audit trail` | 4 |
| `np4-s10-3` | `general hospital admission consent` | 1 |
| `np4-s10-4` | `therapeutic privilege` | 1 |
| `np4-s10-5` | `re-identification` | 1 |
