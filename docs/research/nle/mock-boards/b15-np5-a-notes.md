# Mock Board 15 — NP5 Slice A (`b15-np5-a.json`) Writer Notes

## Fact-Check & Source Verification Table

| ID | Claim | Source |
|---|---|---|
| `np5-s01-1` | RA 11036 establishes a facility Internal Review Board (IRB) to review involuntary treatment/confinement, rights complaints, and informed consent compliance | RA 11036 Secs. 13 & 30 |
| `np5-s01-4` | DOLE Department Order No. 208-20 (implementing RA 11036 Sec. 25) mandates workplace mental health policies, non-discrimination, and reasonable accommodation | RA 11036 Sec. 25; DOLE DO 208-20 |
| `np5-s03-1` | Under RA 9262 Sec. 14 & Sec. 33, Punong Barangay issues a BPO ex parte on the same day, effective for 15 days; barangay mediation/conciliation is prohibited | RA 9262 Secs. 14 & 33 |
| `np5-s03-2` | Under RA 9262 Sec. 26, clinically certified Battered Woman Syndrome is a justifying circumstance | RA 9262 Sec. 26 |
| `np5-s07-4` | ROX index `< 2.85` at 2h (or `< 3.85` at 12h) predicts HFNC failure; somnolence/poor airway protection contraindicates BiPAP | ATS/ERS NIV Guidelines; Roca ROX Index |
| `np5-s08-4` | CRRT citrate toxicity in hepatic failure presents with low ionized Ca2+, high-anion-gap acidosis, and total-to-ionized calcium ratio `> 2.5` | KDIGO AKI Guideline (CRRT) |
| `np5-s09-2` | Pregnancy lowers the hyperbaric oxygen threshold for CO poisoning (`COHb >= 15–20%`) because fetal hemoglobin binds CO more tightly and clears it slower | UHMS / Tintinalli's Emergency Medicine |
| `np5-s09-5` | Blunt thoracic aortic injury requires anti-impulse therapy (IV esmolol/labetalol) targeting `SBP < 100–120 mmHg` and `HR < 60–80 bpm` prior to repair | ATLS 10th ed.; EAST Guidelines |

## Per-Item Grep Check (`src/data/mockBoards/parts/b0*.json` and `b1*.json`, excluding `b15-np5-a.json`)

| Item ID | Key Words Searched | Grep Result (Hit Count) |
|---|---|---|
| `np5-s01-1` | `internal review board`, `involuntary treatment` | `internal review board` (0), `involuntary treatment` (1) |
| `np5-s01-2` | `duty-to-protect`, `identifiable third`, `statutory duty` | `duty-to-protect` (0), `identifiable third` (0), `statutory duty` (0) |
| `np5-s01-3` | `electroconvulsive therapy`, `withdraw consent`, `psychosurgery` | `electroconvulsive therapy` (0), `withdraw consent` (0), `psychosurgery` (0) |
| `np5-s01-4` | `dole department order`, `208-20`, `reasonable accommodation` | `dole department order` (0), `208-20` (0), `reasonable accommodation` (1) |
| `np5-s01-5` | `capacity returns`, `sec. 13`, `emergency stabilization` | `capacity returns` (0), `sec. 13` (0), `emergency stabilization` (2) |
| `np5-s02-1` | `gaba-a`, `nmda`, `glutamate` | `gaba-a` (0), `nmda` (0), `glutamate` (0) |
| `np5-s02-2` | `alcoholic ketoacidosis`, `beta-hydroxybutyrate` | `alcoholic ketoacidosis` (0), `beta-hydroxybutyrate` (3) |
| `np5-s02-3` | `acamprosate`, `excreted unchanged` | `acamprosate` (0), `excreted unchanged` (0) |
| `np5-s02-4` | `confabulation`, `memory gap`, `korsakoff` | `confabulation` (0), `memory gap` (0), `korsakoff` (1) |
| `np5-s02-5` | `extra doses`, `unit rules apply`, `curfew` | `extra doses` (0), `unit rules apply` (0), `curfew` (5) |
| `np5-s03-1` | `15-day bpo`, `punong barangay`, `ex parte` | `15-day bpo` (0), `punong barangay` (3), `ex parte` (0) |
| `np5-s03-2` | `battered woman syndrome`, `justifying circumstance`, `economic abuse` | `battered woman syndrome` (0), `justifying circumstance` (0), `economic abuse` (3) |
| `np5-s03-3` | `highest-lethality`, `safety plan`, `shelter referral` | `highest-lethality` (0), `safety plan` (7), `shelter referral` (1) |
| `np5-s03-4` | `erection lasting over 4 hours`, `anorgasmia`, `sildenafil` | `erection lasting over 4 hours` (0), `anorgasmia` (0), `sildenafil` (3) |
| `np5-s03-5` | `estradiol`, `hypertriglyceridemia`, `erythrocytosis` | `estradiol` (0), `hypertriglyceridemia` (0), `erythrocytosis` (0) |
| `np5-s04-1` | `defending`, `best psychiatrists` | `defending` (3), `best psychiatrists` (0) |
| `np5-s04-2` | `johari window`, `blind spot`, `pre-interaction` | `johari window` (0), `blind spot` (0), `pre-interaction` (1) |
| `np5-s04-3` | `friend request`, `social media profile`, `handmade thank-you` | `friend request` (0), `social media profile` (0), `handmade thank-you` (0) |
| `np5-s04-4` | `marital problems`, `self-disclosure`, `therapeutic goal` | `marital problems` (2), `self-disclosure` (3), `therapeutic goal` (1) |
| `np5-s04-5` | `flinches`, `ask permission before touching`, `personal space` | `flinches` (1), `ask permission before touching` (0), `personal space` (1) |
| `np5-s05-1` | `negative countertransference`, `delays answering`, `call light` | `negative countertransference` (0), `delays answering` (0), `call light` (4) |
| `np5-s05-2` | `eroticized transference`, `go on a date`, `strictly professional` | `eroticized transference` (0), `go on a date` (0), `strictly professional` (0) |
| `np5-s05-3` | `gustatory`, `rat poison`, `pre-packaged food` | `gustatory` (0), `rat poison` (1), `pre-packaged food` (0) |
| `np5-s05-4` | `subvocalization`, `speech-processing`, `earphones` | `subvocalization` (0), `speech-processing` (0), `earphones` (0) |
| `np5-s05-5` | `do you intend to obey`, `voices saying`, `something bad` | `do you intend to obey` (0), `voices saying` (0), `something bad` (0) |
| `np5-s06-1` | `psychological debriefing`, `worst moments`, `psychological first aid` | `psychological debriefing` (1), `worst moments` (0), `psychological first aid` (2) |
| `np5-s06-2` | `tf-cbt`, `emdr`, `benzodiazepines` | `tf-cbt` (0), `emdr` (0), `benzodiazepines` (12) |
| `np5-s06-3` | `congenital hypothyroidism`, `hearing or vision loss`, `reversible causes` | `congenital hypothyroidism` (2), `hearing or vision loss` (1), `reversible causes` (1) |
| `np5-s06-4` | `hidden physical pain`, `constipation`, `risperidone` | `hidden physical pain` (0), `constipation` (13), `risperidone` (6) |
| `np5-s06-5` | `task analysis`, `toothbrushing`, `isolated at home` | `task analysis` (0), `toothbrushing` (7), `isolated at home` (0) |
| `np5-s07-1` | `unexplained tachypnea`, `restlessness`, `earliest clinical sign` | `unexplained tachypnea` (4), `restlessness` (60), `earliest clinical sign` (14) |
| `np5-s07-2` | `overdistends the rv`, `bows the septum`, `1,000` | `overdistends the rv` (0), `bows the septum` (0), `1,000` (42) |
| `np5-s07-3` | `non-heparin anticoagulant`, `platelets drop`, `55%` | `non-heparin anticoagulant` (0), `platelets drop` (2), `55%` (0) |
| `np5-s07-4` | `rox index`, `bipap`, `somnolence` | `rox index` (0), `bipap` (4), `somnolence` (2) |
| `np5-s07-5` | `cisatracurium`, `train-of-four`, `tape eyelids` | `cisatracurium` (0), `train-of-four` (0), `tape eyelids` (1) |
| `np5-s08-1` | `tall peaked t waves`, `sine-wave`, `earliest ecg finding` | `tall peaked t waves` (1), `sine-wave` (2), `earliest ecg finding` (0) |
| `np5-s08-2` | `calcium chloride`, `lokelma`, `kayexalate` | `calcium chloride` (0), `lokelma` (0), `kayexalate` (2) |
| `np5-s08-3` | `nebulized albuterol`, `10–20 mg`, `myocardial ischemia` | `nebulized albuterol` (2), `10–20 mg` (0), `myocardial ischemia` (0) |
| `np5-s08-4` | `citrate toxicity`, `total-to-ionized`, `2.9` | `citrate toxicity` (2), `total-to-ionized` (0), `2.9` (11) |
| `np5-s08-5` | `uremic pericarditis`, `heparin-free`, `friction rub` | `uremic pericarditis` (0), `heparin-free` (0), `friction rub` (2) |
| `np5-s09-1` | `hydroxocobalamin`, `reddish-purple`, `hydrogen cyanide` | `hydroxocobalamin` (0), `reddish-purple` (0), `hydrogen cyanide` (0) |
| `np5-s09-2` | `fetal hemoglobin`, `cohb`, `hyperbaric oxygen` | `fetal hemoglobin` (0), `cohb` (0), `hyperbaric oxygen` (1) |
| `np5-s09-3` | `supraglottic`, `12–24 hours`, `prophylactic iv corticosteroids` | `supraglottic` (0), `12–24 hours` (0), `prophylactic iv corticosteroids` (0) |
| `np5-s09-4` | `1,650 ml`, `emergent thoracotomy`, `flat neck veins` | `1,650 ml` (1), `emergent thoracotomy` (0), `flat neck veins` (1) |
| `np5-s09-5` | `widened mediastinum`, `esmolol`, `aortic injury` | `widened mediastinum` (0), `esmolol` (0), `aortic injury` (0) |
| `np5-s10-1` | `apnea alarm`, `apnea backup`, `psv` | `apnea alarm` (0), `apnea backup` (0), `psv` (1) |
| `np5-s10-2` | `capnography`, `0 mmhg`, `flat line` | `capnography` (2), `0 mmhg` (73), `flat line` (1) |
| `np5-s10-3` | `filtration fraction`, `pre-filter`, `pre-dilution` | `filtration fraction` (0), `pre-filter` (0), `pre-dilution` (0) |
| `np5-s10-4` | `cherry-red`, `port-wine`, `42°c` | `cherry-red` (0), `port-wine` (0), `42°c` (0) |
| `np5-s10-5` | `access pressure`, `return pressure`, `forcefully flush` | `access pressure` (3), `return pressure` (0), `forcefully flush` (0) |
