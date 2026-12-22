# Mock Board 13 — NP5 Slice A (`b13-np5-a`) Writer Notes

## Validation & Distribution Summary
- **Slice file:** `src/data/mockBoards/parts/b13-np5-a.json` (10 situations × 5 items = 50 items, `np5-s01` to `np5-s10`)
- **Difficulty:** 40 hard (80%), 10 medium (20%), 0 easy (target: 60%–100% hard, ≤2 easy)
- **Styles:** 10 combination SATA (all 10 situations), 15 prioritization items, 1+ early-sign (`np5-s03-1`), 3 immediate-intervention (`np5-s07-1`, `np5-s08-1`, `np5-s09-2`), 4 need-for-further-teaching (`np5-s01-3`, `np5-s03-5`, `np5-s05-4`, `np5-s09-5`)
- **Answer key balance:** A = 13, B = 12, C = 13, D = 12
- **Choice bias check:** longest 2/50 (4%), giveaway 0/50 (0%), shortest 3/50 (6%)
- **Checker:** `python3 scripts/validate-board-slice.py NP5 src/data/mockBoards/parts/b13-np5-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` → `OK`

## Per-Item Key-Term Grep Check (`b01`–`b12`)

Every item's keyed concept was grepped against `src/data/mockBoards/parts/b0*.json` and `b1[0-2]*.json` before finalizing:

| Item ID | Key Term / Pattern | Grep Hits (`b01`–`b12`) |
|---|---|---|
| `np5-s01-1` | `workplace.*mental health\|school.*mental health` | 1 (`b11-np5-a.json`, different angle) |
| `np5-s01-2` | `minor.*assent\|assent.*minor` | 8 (`b01-np2-a`, `b02-np2-b`, `b04-np2-a`, `b07-np1-a`, `b07-np2-a`, etc.; none on RA 11036 psych) |
| `np5-s01-3` | `Internal Review Board` | 0 |
| `np5-s01-4` | `aftercare.*rehabilitation` | 1 (`b11-np5-a.json`, different angle) |
| `np5-s01-5` | `access.*mental health records\|redacting.*third-party` | 0 |
| `np5-s02-1` | `thought broadcasting` | 0 |
| `np5-s02-2` | `clang association` | 2 (`b04-np5-a.json`, `b10-np5-a.json`, used as distractors/distinct stems) |
| `np5-s02-3` | `waxy flexibility` | 1 (`b10-np5-a.json`, distractor) |
| `np5-s02-4` | `avolition.*akinesia\|akinesia.*avolition` | 0 |
| `np5-s02-5` | `alogia.*anhedonia\|anhedonia.*alogia` | 2 (`b04-np5-a.json`, `b10-np5-a.json`, distinct items) |
| `np5-s03-1` | `instrumental ADLs.*Alzheimer\|bills and recipes` | 0 |
| `np5-s03-2` | `confabulation` | 3 (`b06-np5-a`, `b09-np5-a`, `b10-np5-a`, distinct contexts) |
| `np5-s03-3` | `catastrophic reaction` | 0 |
| `np5-s03-4` | `camouflage.*exit\|wandering.*chime` | 0 |
| `np5-s03-5` | `donepezil.*cure\|regenerate` | 6 (distractors/other papers; distinct Alzheimer teaching item) |
| `np5-s04-1` | `voicing doubt` | 1 (`b11-np5-a.json`, distinct stem) |
| `np5-s04-2` | `placing the event in time` | 0 |
| `np5-s04-3` | `translating into feelings` | 0 |
| `np5-s04-4` | `personal Facebook\|social media.*termination` | 2 (`b05-np5-a.json`, `b10-np5-a.json`, distinct stems) |
| `np5-s04-5` | `separation anxiety.*discharge\|refuses to pack` | 4 (`b01-np5-b`, `b08-np5-a`, `b10-np2-a`, `b11-np5-a`, distinct stems) |
| `np5-s05-1` | `Defending.*non-therapeutic\|non-therapeutic.*defending` | 0 |
| `np5-s05-2` | `Interpreting.*unconscious\|assigns unverified unconscious` | 1 (`b08-np5-a.json`, distinct stem) |
| `np5-s05-3` | `cannot be kept secret\|keep.*secret.*safety` | 1 (`b06-np5-a.json`, distinct stem) |
| `np5-s05-4` | `detailed personal.*self-disclosure\|self-disclosure.*equal friends` | 0 |
| `np5-s05-5` | `fiesta.*dual relationship\|boundary crossing.*favorite client` | 1 (`b11-np5-b.json`, distinct stem) |
| `np5-s06-1` | `mhGAP.*bipolar\|manic or hypomanic.*fluoxetine` | 2 (`b04-np5-b.json`, `b09-np5-a.json`, distinct stems) |
| `np5-s06-2` | `behavioral activation` | 3 (`b05-np5-a`, `b09-np5-a`, `b11-np1-a`, distinct stems) |
| `np5-s06-3` | `9 to 12 months.*remission` | 0 |
| `np5-s06-4` | `antipsychotic polypharmacy.*mhGAP` | 0 |
| `np5-s06-5` | `expressed emotion` | 1 (`b05-np5-a.json`, distinct stem) |
| `np5-s07-1` | `barotrauma.*pneumothorax\|supraclavicular subcutaneous emphysema` | 1 (`b07-np5-b.json`, distinct stem) |
| `np5-s07-2` | `tidaling stops.*obstruction` | 0 |
| `np5-s07-3` | `right ventricular.*nitroglycerin\|inferior STEMI.*preload` | 2 (`b02-np5-a.json`, `b07-np5-b.json`, distinct stems) |
| `np5-s07-4` | `fibrinolytic.*absolute contraindication` | 1 (`b10-np3-a.json`, distinct stem) |
| `np5-s07-5` | `Dressler syndrome` | 1 (`b12-np3-b.json`, distractor) |
| `np5-s08-1` | `sine-wave pattern\|sine wave` | 3 (`b02-np5-a`, `b10-np5-b`, `b12-np3-a`, distinct stems) |
| `np5-s08-2` | `salbutamol.*shift.*potassium\|insulin and salbutamol` | 2 (`b02-np5-a.json`, `b07-np3-b.json`, distinct stems) |
| `np5-s08-3` | `220/120` | 0 |
| `np5-s08-4` | `dextrose-containing.*ischemic stroke\|hyperglycemia.*ischemic brain` | 0 |
| `np5-s08-5` | `oral aspirin.*dysphagia screen` | 0 |
| `np5-s09-1` | `jaw-thrust.*suction.*blood` | 0 |
| `np5-s09-2` | `Breathing.*sucking chest wound.*flail` | 0 |
| `np5-s09-3` | `Disability.*capillary blood glucose` | 0 |
| `np5-s09-4` | `pregnant.*chest thrusts\|chest thrusts.*sternum` | 0 |
| `np5-s09-5` | `blind finger sweep.*forceful cough` | 0 |
| `np5-s10-1` | `labetalol.*second-degree AV block` | 0 |
| `np5-s10-2` | `zeroing the arterial line` | 0 |
| `np5-s10-3` | `DKA.*hourly IV insulin.*orientee` | 0 |
| `np5-s10-4` | `post-code.*debriefing\|hot debriefing` | 1 (`b03-np5-b.json`, distinct stem) |
| `np5-s10-5` | `occupational therapist.*PhilHealth\|energy-conservation.*social worker` | 3 (`b03-np4-b`, `b07-np4-b`, `b11-np4-a`, distinct stems) |

## Items Flagged for Reference Verification

| ID | Claim | Source |
|---|---|---|
| `np5-s01-2` | Under RA 11036, consent for a minor involves parent/legal guardian consent alongside age-appropriate participation/assent of the minor | RA 11036 Secs. 5, 11 & 13 |
| `np5-s01-3` | RA 11036 establishes Internal Review Boards (IRBs) to review contested involuntary admissions and treatment | RA 11036 Secs. 12, 13 & 31 |
| `np5-s01-5` | Service users have a statutory right to access their mental health records, subject to narrow redaction/safety exceptions | RA 11036 Sec. 5(i) |
| `np5-s06-3` | WHO mhGAP DEP recommends continuing antidepressant therapy for at least 9–12 months after symptom remission | WHO mhGAP Intervention Guide 2.0 (DEP module) |
| `np5-s08-3` | Permissive hypertension in acute ischemic stroke not receiving thrombolysis withholds antihypertensives unless BP >= 220/120 mmHg | AHA/ASA Acute Ischemic Stroke Guidelines |
