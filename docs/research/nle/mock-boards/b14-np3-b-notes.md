# Mock Board 14 — NP3 Slice B (`b14-np3-b.json`) Writer Notes

## Per-Item Key Words & Grep Check
Searched all `src/data/mockBoards/parts/b0*.json` and `src/data/mockBoards/parts/b1*.json` (138 files, excluding `b14-np3-b.json`) for 3 key words/phrases per item's keyed fact. All 50 items passed `validate-board-slice.py` with zero echoes or overlaps.

| Item ID | Key Words Searched | Grep Result (File Count) |
|---|---|---|
| `np3-s11-1` | flumazenil, resedation, 2 hours | flumazenil=14, resedation=0, 2 hours=110 |
| `np3-s11-2` | head lift, 5 seconds, neuromuscular | head lift=0, 5 seconds=41, neuromuscular=42 |
| `np3-s11-3` | atelectasis, 3 to 5 seconds, hold | atelectasis=17, 3 to 5 seconds=6, hold=138 |
| `np3-s11-4` | pneumatic compression, dislodge, calf | pneumatic compression=1, dislodge=34, calf=34 |
| `np3-s11-5` | alvimopan, 7 consecutive days, mu-opioid | alvimopan=0, 7 consecutive days=0, mu-opioid=1 |
| `np3-s12-1` | pancoast, horner, anhidrosis | pancoast=0, horner=2, anhidrosis=2 |
| `np3-s12-2` | frozen shoulder, pendulum, wall-climbing | frozen shoulder=0, pendulum=0, wall-climbing=0 |
| `np3-s12-3` | three distinct layers, bronchiectasis, 15 to 20 minutes | three distinct layers=0, bronchiectasis=4, 15 to 20 minutes=4 |
| `np3-s12-4` | dornase alfa, tobramycin, airway clearance | dornase alfa=0, tobramycin=0, airway clearance=8 |
| `np3-s12-5` | cf-related diabetes, oral glucose tolerance, burkholderia | cf-related diabetes=0, oral glucose tolerance=6, burkholderia=0 |
| `np3-s13-1` | toe-brachial, 1.48, calcified | toe-brachial=0, 1.48=0, calcified=1 |
| `np3-s13-2` | cilostazol, pde-3, heart failure | cilostazol=2, pde-3=0, heart failure=50 |
| `np3-s13-3` | argatroban, heparin-induced thrombocytopenia, 50% | argatroban=0, heparin-induced thrombocytopenia=9, 50%=46 |
| `np3-s13-4` | ivc filter, contraindicated, retrievable | ivc filter=0, contraindicated=105, retrievable=0 |
| `np3-s13-5` | sclerotherapy, calf muscle pump, hot baths | sclerotherapy=0, calf muscle pump=1, hot baths=5 |
| `np3-s14-1` | passive leg raise, 300 ml, frank-starling | passive leg raise=1, 300 ml=10, frank-starling=0 |
| `np3-s14-2` | longitudinal furrows, sternal turgor, dorsal | longitudinal furrows=0, sternal turgor=0, dorsal=32 |
| `np3-s14-3` | metolazone, sequential nephron, 30 minutes | metolazone=1, sequential nephron=1, 30 minutes=108 |
| `np3-s14-4` | 25% hyperoncotic, hyperoncotic, albumin-induced | 25% hyperoncotic=0, hyperoncotic=0, albumin-induced=0 |
| `np3-s14-5` | hemodilution, abdominal girth, hematocrit | hemodilution=15, abdominal girth=22, hematocrit=31 |
| `np3-s15-1` | d5w, metabolized, free water | d5w=23, metabolized=19, free water=23 |
| `np3-s15-2` | lactated ringer, citrate, microclots | lactated ringer=36, citrate=20, microclots=0 |
| `np3-s15-3` | thiazide-induced hyponatremia, hydrochlorothiazide, diluting | thiazide-induced hyponatremia=0, hydrochlorothiazide=11, diluting=5 |
| `np3-s15-4` | 3% nacl, 4 to 6 meq/l, herniation | 3% nacl=15, 4 to 6 meq/l=1, herniation=27 |
| `np3-s15-5` | idiogenic osmoles, 10 to 12 meq/l, hypernatremia | idiogenic osmoles=0, 10 to 12 meq/l=1, hypernatremia=40 |
| `np3-s16-1` | ammoniagenesis, titratable phosphate, 4.5 | ammoniagenesis=1, titratable phosphate=0, 4.5=27 |
| `np3-s16-2` | paradoxical aciduria, hypochloremic, aldosterone | paradoxical aciduria=2, hypochloremic=4, aldosterone=31 |
| `np3-s16-3` | osmolar gap, 325 mosm/kg, toxic alcohols | osmolar gap=0, 325 mosm/kg=0, toxic alcohols=0 |
| `np3-s16-4` | salicylate, uncouple oxidative, medullary | salicylate=22, uncouple oxidative=0, medullary=12 |
| `np3-s16-5` | spot urine chloride, below 20 meq/l, chloride-responsive | spot urine chloride=1, below 20 meq/l=1, chloride-responsive=5 |
| `np3-s17-1` | user seal check, 12 air changes, fit test | user seal check=0, 12 air changes=1, fit test=0 |
| `np3-s17-2` | dexamethasone, recovery trial, supplemental oxygen | dexamethasone=10, recovery trial=0, supplemental oxygen=29 |
| `np3-s17-3` | four-fold, fta-abs, nontreponemal | four-fold=0, fta-abs=1, nontreponemal=1 |
| `np3-s17-4` | doxycycline, 7 days, 3 months | doxycycline=15, 7 days=30, 3 months=40 |
| `np3-s17-5` | fitz-hugh-curtis, perihepatitis, gallbladder ultrasound | fitz-hugh-curtis=0, perihepatitis=0, gallbladder ultrasound=0 |
| `np3-s18-1` | pemberton sign, superior vena cava, upper-extremity | pemberton sign=0, superior vena cava=7, upper-extremity=6 |
| `np3-s18-2` | radiation pneumonitis, 1 to 6 months, slow taper | radiation pneumonitis=1, 1 to 6 months=0, slow taper=0 |
| `np3-s18-3` | death rattle, glycopyrrolate, handheld fan | death rattle=1, glycopyrrolate=4, handheld fan=0 |
| `np3-s18-4` | post-embolization syndrome, tace, transaminase | post-embolization syndrome=2, tace=3, transaminase=1 |
| `np3-s18-5` | sorafenib, hand-foot skin reaction, urea | sorafenib=0, hand-foot skin reaction=0, urea=30 |
| `np3-s19-1` | cauti, urethral pull, daily necessity | cauti=101, urethral pull=0, daily necessity=3 |
| `np3-s19-2` | 36.0, neutrophil oxidative, vasoconstriction | 36.0=4, neutrophil oxidative=0, vasoconstriction=50 |
| `np3-s19-3` | donabedian, process indicator, hub scrubbing | donabedian=7, process indicator=6, hub scrubbing=1 |
| `np3-s19-4` | sentinel event, retained surgical sponge, disclosure | sentinel event=6, retained surgical sponge=0, disclosure=50 |
| `np3-s19-5` | telephone order, chemotherapy, 24 hours | telephone order=7, chemotherapy=30, 24 hours=114 |
| `np3-s20-1` | readiness to learn, ask me 3, 8/10 | readiness to learn=9, ask me 3=1, 8/10=10 |
| `np3-s20-2` | addison disease, sick-day, double or triple | addison disease=5, sick-day=13, double or triple=1 |
| `np3-s20-3` | barley malt, celiac, kamote | barley malt=0, celiac=10, kamote=5 |
| `np3-s20-4` | calcium oxalate, binds oxalate, zero calcium | calcium oxalate=5, binds oxalate=3, zero calcium=0 |
| `np3-s20-5` | linezolid, bagoong, mao-inhibiting | linezolid=2, bagoong=11, mao-inhibiting=0 |

## Fact Verification Notes (Less Common Clinical Thresholds)
| Item ID | Claim | Source |
|---|---|---|
| `np3-s11-5` | Alvimopan contraindicated if patient received therapeutic opioids for >7 consecutive days immediately prior to surgery | Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 15th ed.; FDA Entereg labeling |
| `np3-s13-1` | ABI >1.30–1.40 indicates non-compressible calcified arteries; evaluate with Toe-Brachial Index (TBI) | AHA/ACC Peripheral Artery Disease Guidelines |
| `np3-s15-4` | Acute symptomatic hyponatremia initial target is a 4–6 mEq/L rise in Na+ using 3% NaCl to reverse herniation | European/US Hyponatremia Clinical Practice Guidelines |
| `np3-s16-3` | Serum osmolar gap >10 mOsm/kg (`measured - [2×Na + glucose/18 + BUN/2.8]`) indicates unmeasured toxins such as ethylene glycol/methanol | Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 15th ed. |
| `np3-s17-1` | Airborne Infection Isolation Room (AIIR) requires ≥12 air changes per hour (ACH) in new/renovated facilities | WHO & DOH Infection Prevention and Control Guidelines |
