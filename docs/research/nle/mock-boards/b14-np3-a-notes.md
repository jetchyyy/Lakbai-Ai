# Mock Board 14 — NP3 Slice A Writer Notes

- **Slice file:** `src/data/mockBoards/parts/b14-np3-a.json`
- **Situations / Items:** 10 situations (`np3-s01` to `np3-s10`), 50 items (`np3-s01-1` to `np3-s10-5`)
- **Difficulty / Styles:** 78% hard (39/50), 10 medium, 1 easy; 10 combination SATA items, 14 prioritization items; `longest 4/50 (8%)`, `shortest 15/50 (30%)`, `giveaway 0/50 (0%)`
- **Validator:** `python3 scripts/validate-board-slice.py NP3 src/data/mockBoards/parts/b14-np3-a.json --hard 0.60 --hard-max 1.00 --easy-max 2` → `OK`

## Items Flagged for Source Verification

| ID | Claim | Source |
|---|---|---|
| `np3-s02-2` | Chest tube autotransfusion must be completed within 4–6 hours of initiating collection using a blood filter; enteric contamination is contraindicated | Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 15th ed. |
| `np3-s04-4` | Lithium-induced nephrogenic DI (unresponsive to desmopressin) is managed with hydrochlorothiazide, low-sodium diet, and indomethacin | Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 15th ed. |
| `np3-s06-1` | Acetazolamide promotes renal bicarbonate excretion in volume-overloaded diuretic-induced metabolic alkalosis where 0.9% NaCl cannot be given | Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 15th ed. |
| `np3-s08-2` | Natalizumab requires JC virus antibody monitoring and vigilance for progressive multifocal leukoencephalopathy (PML) | Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 15th ed. |

## Per-Item Key Words and Grep Results (`b0*.json` and `b1*.json` keyed facts)

| ID | Key Words Checked | Grep Result (≥2 key words in earlier keyed items) |
|---|---|---|
| `np3-s01-1` | farthest flap, nearest flap, table rim | 0 keyed-fact overlaps |
| `np3-s01-2` | irrigation fluid, blood loss, scrub nurse | 0 keyed-fact overlaps |
| `np3-s01-3` | axillary roll, brachial plexus, distal to the dependent axilla | 0 keyed-fact overlaps |
| `np3-s01-4` | pacemaker, grounding pad, generator | `b10-np5-b.json:np5-s19-2` (defibrillation pad distance from pacemaker; ours tests ESU grounding pad) |
| `np3-s01-5` | 4 to 6 inches, label toward the palm, lip touches | 0 keyed-fact overlaps |
| `np3-s02-1` | dry-suction, rotary dial, bellows | 0 keyed-fact overlaps |
| `np3-s02-2` | autotransfusion, 6 hours, microaggregate | 0 keyed-fact overlaps |
| `np3-s02-3` | scuba diving, air travel, apical blebs | 0 keyed-fact overlaps |
| `np3-s02-4` | reverse tidaling, mechanically ventilated, positive-pressure | 0 keyed-fact overlaps |
| `np3-s02-5` | brief clamping, rubber-tipped hemostats, air leak | 0 keyed-fact overlaps |
| `np3-s03-1` | respiratory sinus arrhythmia, vagal tone, inspiration | 0 keyed-fact overlaps |
| `np3-s03-2` | R-on-T, QTc, ondansetron | 0 keyed-fact overlaps |
| `np3-s03-3` | wandering, wavy baseline, electrode adherence | 0 keyed-fact overlaps |
| `np3-s03-4` | mid-systolic click, mitral valve prolapse, decongestant | 0 keyed-fact overlaps |
| `np3-s03-5` | aortic regurgitation, Corrigan, de Musset | 0 keyed-fact overlaps |
| `np3-s04-1` | sevelamer, osteomalacia, dialysis encephalopathy | 0 keyed-fact overlaps |
| `np3-s04-2` | IV phosphate, hypocalcemia, renal deposits | 0 keyed-fact overlaps |
| `np3-s04-3` | demeclocycline, dairy, photosensitivity | 0 keyed-fact overlaps |
| `np3-s04-4` | nephrogenic diabetes insipidus, hydrochlorothiazide, indomethacin | 0 keyed-fact overlaps |
| `np3-s04-5` | urine sodium, 1.005, 275 mOsm | 0 keyed-fact overlaps |
| `np3-s05-1` | platelets, 20–24°C, bacterial growth | 0 keyed-fact overlaps |
| `np3-s05-2` | IgA deficiency, washed packed RBCs, anti-IgA | 0 keyed-fact overlaps |
| `np3-s05-3` | cold water immersion, 29–32°C, hypothermia | 0 keyed-fact overlaps |
| `np3-s05-4` | dry lime, brush off, exothermic | 0 keyed-fact overlaps |
| `np3-s05-5` | Fresh Frozen Plasma, ABO-compatible, 24 hours of thawing | 0 keyed-fact overlaps |
| `np3-s06-1` | acetazolamide, bicarbonate excretion, volume-overloaded | 0 keyed-fact overlaps |
| `np3-s06-2` | chloride-resistant, Conn's syndrome, spironolactone | 0 keyed-fact overlaps |
| `np3-s06-3` | oxyhemoglobin curve left, tissue release, lactate | 0 keyed-fact overlaps |
| `np3-s06-4` | citrate, bicarbonate, delayed metabolic alkalosis | 0 keyed-fact overlaps |
| `np3-s06-5` | ice-slush, leukocyte oxygen, rolling | 0 keyed-fact overlaps |
| `np3-s07-1` | iliac fossa, AV fistula, native kidneys | 0 keyed-fact overlaps |
| `np3-s07-2` | mycophenolate, teratogenic, Pneumocystis | 0 keyed-fact overlaps |
| `np3-s07-3` | needleless sampling port, clamp, aspirate | `b05-np5-b.json:np5-s20-2` (unrelated clamp+aspirate context) |
| `np3-s07-4` | WBC casts, pyelonephritis, costovertebral | 0 keyed-fact overlaps |
| `np3-s07-5` | nitrofurantoin, 30 mL/min, front to back | 0 keyed-fact overlaps |
| `np3-s08-1` | Lhermitte, neck flexion, cervical | 0 keyed-fact overlaps |
| `np3-s08-2` | natalizumab, JC virus, PML | 0 keyed-fact overlaps |
| `np3-s08-3` | pseudoexacerbation, urinalysis, infection workup | 0 keyed-fact overlaps |
| `np3-s08-4` | residual streptococci, without reversing nephritis, penicillin | 0 keyed-fact overlaps |
| `np3-s08-5` | alternating eye patch, oxybutynin, tizanidine | 0 keyed-fact overlaps |
| `np3-s09-1` | Timed Up and Go, TUG, arm's reach | 0 keyed-fact overlaps |
| `np3-s09-2` | tamsulosin, 30 minutes after, orthostatic | 0 keyed-fact overlaps |
| `np3-s09-3` | Jackson-Pratt, drain, nursing attendant | `b06-np3-b.json:np3-s18-2` (Jackson-Pratt drain teaching; ours tests delegation to nursing attendant) |
| `np3-s09-4` | neutropenic, shingles, varicella-zoster | 0 keyed-fact overlaps |
| `np3-s09-5` | assisted toileting, two upper rails, four side rails | `b12-np3-b.json:np3-s19-4` (general fall precautions; ours tests full bundle with medication review) |
| `np3-s10-1` | Just Culture, near-miss, honest slip | 0 keyed-fact overlaps |
| `np3-s10-2` | forcing function, LASA, barcode hard stops | 0 keyed-fact overlaps |
| `np3-s10-3` | stratified random, strata, selection bias | 0 keyed-fact overlaps |
| `np3-s10-4` | Cronbach, internal consistency, double-blinding | 0 keyed-fact overlaps |
| `np3-s10-5` | Type II, Hawthorne effect, p-value | 0 keyed-fact overlaps |
