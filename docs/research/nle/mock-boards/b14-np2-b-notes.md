# Mock Board 14 — NP2 Slice B Notes (`b14-np2-b`)

## Per-item keyword grep check (against `b01`–`b13` NP2 files, 26 files)

| Item ID | Key Words Tested | Grep Result (NP2 files) |
|---|---|---|
| `np2-s11-1` | `retinol`; `10,000 iu`; `beef liver` | `retinol` (0); `10,000 iu` (1: `b12-np2-a`); `beef liver` (0) |
| `np2-s11-2` | `4,000 mcg`; `spina bifida`; `standalone` | `4,000 mcg` (0); `spina bifida` (0); `standalone` (0) |
| `np2-s11-3` | `asymptomatic bacteriuria`; `msafp`; `indirect coombs` | `asymptomatic bacteriuria` (3: `b02-np2-a`, `b09-np2-a`, `b12-np2-a`); `msafp` (0); `indirect coombs` (2: `b05-np2-a`, `b11-np2-a`) |
| `np2-s11-4` | `listeria`; `refrigerator temperatures`; `kesong puti` | `listeria` (1: `b02-np2-a`); `refrigerator temperatures` (0); `kesong puti` (0) |
| `np2-s11-5` | `underweight`; `452 kcal`; `12.5 to 18` | `underweight` (3: `b04-np2-b`, `b07-np2-a`, `b12-np2-a`); `452 kcal` (0); `12.5 to 18` (2: `b07-np2-a`, `b12-np2-a`) |
| `np2-s12-1` | `lightening`; `bishop score`; `50%` | `lightening` (5); `bishop score` (0); `50%` (13) |
| `np2-s12-2` | `bloody show`; `mucoid`; `cervical capillaries` | `bloody show` (3: `b07-np2-b`, `b09-np2-a`, `b12-np2-a`); `mucoid` (5); `cervical capillaries` (0) |
| `np2-s12-3` | `cord pulsations`; `milking`; `iron stores` | `cord pulsations` (1: `b03-np2-b`); `milking` (3: `b01-np2-a`, `b05-np2-b`, `b11-np2-a`); `iron stores` (2: `b05-np2-b`, `b11-np2-a`) |
| `np2-s12-4` | `placenta accreta`; `retroplacental`; `cleavage plane` | `placenta accreta` (2: `b04-np2-a`, `b10-np2-a`); `retroplacental` (4); `cleavage plane` (0) |
| `np2-s12-5` | `quantitative blood loss`; `calibrated`; `underestimates` | `quantitative blood loss` (0); `calibrated` (1: `b04-np2-a`); `underestimates` (1: `b10-np2-a`) |
| `np2-s13-1` | `ego-dystonic`; `intrusive thoughts`; `command delusions` | `ego-dystonic` (0); `intrusive thoughts` (1: `b09-np2-b`); `command delusions` (0) |
| `np2-s13-2` | `sertraline`; `epds`; `pump and discard` | `sertraline` (0); `epds` (1: `b04-np2-b`); `pump and discard` (0) |
| `np2-s13-3` | `symptothermal`; `peak day`; `0.2°c` | `symptothermal` (1: `b09-np2-b`); `peak day` (2: `b02-np2-a`, `b12-np2-a`); `0.2°c` (0) |
| `np2-s13-4` | `standard days`; `cyclebeads`; `26 to 32` | `standard days` (4); `cyclebeads` (3); `26 to 32` (2: `b02-np2-a`, `b07-np2-a`) |
| `np2-s13-5` | `twoday method`; `two consecutive dry days`; `secretions` | `twoday method` (0); `two consecutive dry days` (0); `secretions` (7) |
| `np2-s14-1` | `uterine rupture`; `fetal bradycardia`; `tolac` | `uterine rupture` (9); `fetal bradycardia` (7); `tolac` (1: `b12-np2-b`) |
| `np2-s14-2` | `misoprostol`; `tolac`; `foley balloon` | `misoprostol` (3); `tolac` (1: `b12-np2-b`); `foley balloon` (0) |
| `np2-s14-3` | `neuroprotection`; `indomethacin`; `nifedipine` | `neuroprotection` (2: `b02-np2-b`, `b08-np2-b`); `indomethacin` (0); `nifedipine` (5) |
| `np2-s14-4` | `fetal fibronectin`; `lubricant`; `false-positive` | `fetal fibronectin` (0); `lubricant` (7); `false-positive` (1: `b11-np2-a`) |
| `np2-s14-5` | `terbutaline`; `pulmonary edema`; `basilar crackles` | `terbutaline` (2: `b07-np2-b`, `b09-np2-b`); `pulmonary edema` (11); `basilar crackles` (5) |
| `np2-s15-1` | `sullivan`; `chum`; `preadolescence` | `sullivan` (6); `chum` (5); `preadolescence` (5) |
| `np2-s15-2` | `not-me`; `good-me`; `dissociation` | `not-me` (1: `b08-np2-b`); `good-me` (1: `b08-np2-b`); `dissociation` (0) |
| `np2-s15-3` | `animism`; `detachment`; `juvenile era` | `animism` (5); `detachment` (14); `juvenile era` (3: `b04-np2-b`, `b06-np2-b`, `b12-np2-b`) |
| `np2-s15-4` | `bandura`; `vicarious`; `self-efficacy` | `bandura` (26); `vicarious` (8); `self-efficacy` (4) |
| `np2-s15-5` | `kohlberg`; `stage 3`; `good boy` | `kohlberg` (26); `stage 3` (10); `good boy` (7) |
| `np2-s16-1` | `3 to 5 days`; `renal solute`; `100% fruit juice` | `3 to 5 days` (2: `b02-np2-b`, `b04-np2-b`); `renal solute` (1: `b02-np2-b`); `100% fruit juice` (0) |
| `np2-s16-2` | `button`; `liquefactive`; `endoscopic` | `button` (2: `b10-np2-b`, `b12-np2-b`); `liquefactive` (1: `b12-np2-b`); `endoscopic` (1: `b12-np2-b`) |
| `np2-s16-3` | `120°f`; `timba`; `5 cm` | `120°f` (0); `timba` (5); `5 cm` (16) |
| `np2-s16-4` | `milk anemia`; `32 oz`; `480` | `milk anemia` (5); `32 oz` (1: `b10-np2-b`); `480` (0) |
| `np2-s16-5` | `lead`; `45 mcg`; `wet-mopping` | `lead` (20); `45 mcg` (0); `wet-mopping` (0) |
| `np2-s17-1` | `rice-grain`; `early childhood caries`; `12 months` | `rice-grain` (5); `early childhood caries` (6); `12 months` (19) |
| `np2-s17-2` | `weight-for-height`; `wasting`; `bmi-for-age` | `weight-for-height` (1: `b06-np2-b`); `wasting` (3); `bmi-for-age` (0) |
| `np2-s17-3` | `sealants`; `toothbrush`; `leukocoria` | `sealants` (0); `toothbrush` (15); `leukocoria` (0) |
| `np2-s17-4` | `intruded`; `tooth bud`; `re-erupt` | `intruded` (0); `tooth bud` (0); `re-erupt` (0) |
| `np2-s17-5` | `setting-sun`; `two major percentile`; `hydrocephalus` | `setting-sun` (0); `two major percentile` (2: `b08-np2-b`, `b10-np2-b`); `hydrocephalus` (16) |
| `np2-s18-1` | `red zone`; `250 l/min`; `46%` | `red zone` (3); `250 l/min` (2: `b09-np2-b`, `b11-np2-a`); `46%` (4) |
| `np2-s18-2` | `pulsus paradoxus`; `ipratropium`; `oral candidiasis` | `pulsus paradoxus` (0); `ipratropium` (0); `oral candidiasis` (3) |
| `np2-s18-3` | `240`; `moderate ketones`; `lipolysis` | `240` (3); `moderate ketones` (0); `lipolysis` (0) |
| `np2-s18-4` | `honeymoon phase`; `beta-cell`; `endogenous insulin` | `honeymoon phase` (0); `beta-cell` (0); `endogenous insulin` (0) |
| `np2-s18-5` | `lipohypertrophy`; `one anatomical region`; `abdomen` | `lipohypertrophy` (1: `b06-np2-b`); `one anatomical region` (1: `b06-np2-b`); `abdomen` (24) |
| `np2-s19-1` | `within 9 days`; `aso`; `subcutaneous nodules` | `within 9 days` (0); `aso` (26); `subcutaneous nodules` (4) |
| `np2-s19-2` | `salicylism`; `tinnitus`; `benzathine` | `salicylism` (1: `b11-np2-b`); `tinnitus` (2: `b09-np2-b`, `b11-np2-b`); `benzathine` (5) |
| `np2-s19-3` | `rumpel-leede`; `tourniquet`; `petechiae` | `rumpel-leede` (1: `b13-np2-a`); `tourniquet` (4); `petechiae` (7) |
| `np2-s19-4` | `occult internal hemorrhage`; `hematocrit`; `packed rbc` | `occult internal hemorrhage` (1: `b09-np2-b`); `hematocrit` (12); `packed rbc` (1: `b04-np2-b`) |
| `np2-s19-5` | `herman`; `isles of white`; `reabsorbs` | `herman` (0); `isles of white` (0); `reabsorbs` (0) |
| `np2-s20-1` | `3 doses`; `immunocompromised`; `deferred until postpartum` | `3 doses` (2: `b10-np2-a`, `b11-np2-b`); `immunocompromised` (0); `deferred until postpartum` (0) |
| `np2-s20-2` | `ceftriaxone`; `doxycycline`; `reinfection` | `ceftriaxone` (1: `b12-np2-a`); `doxycycline` (4); `reinfection` (5) |
| `np2-s20-3` | `irritability`; `somatic`; `1 to 4 weeks` | `irritability` (13); `somatic` (5); `1 to 4 weeks` (0) |
| `np2-s20-4` | `headsss`; `absolute confidentiality`; `ra 7610` | `headsss` (6); `absolute confidentiality` (2: `b02-np2-a`, `b13-np2-a`); `ra 7610` (14) |
| `np2-s20-5` | `chandelier sign`; `48 to 72 hours`; `copper iud` | `chandelier sign` (0); `48 to 72 hours` (2: `b03-np2-a`, `b11-np2-b`); `copper iud` (5) |

## Fact-Check & Source Notes

| Item ID | Claim | Source |
|---|---|---|
| `np2-s11-2` | Prior NTD-affected pregnancy requires 4 mg (4,000 mcg) standalone folic acid daily from ≥1 month preconception through 12 weeks AOG. | ACOG Practice Bulletin on Neural Tube Defects; DOH MNCHN Manual |
| `np2-s11-5` | Underweight pre-pregnancy BMI (<18.5 kg/m²) target gain is 12.5–18 kg; +340 kcal/day in 2nd trimester, +452 kcal/day in 3rd trimester. | IOM Gestational Weight Gain Guidelines; Pillitteri |
| `np2-s13-3` | Symptothermal BBT thermal shift is ≥0.2°C (0.4°F) above the previous 6 days for 3 consecutive days. | DOH Family Planning Clinical Standards; WHO Global Handbook |
| `np2-s17-4` | Intruded primary teeth are not pulled back down manually; dental radiograph checks for permanent tooth bud impingement. | AAPD Dental Trauma Guidelines; Wong's Nursing Care of Infants and Children |
| `np2-s19-3` | WHO dengue tourniquet test: inflate cuff midway between SBP and DBP for 5 min; ≥10–20 petechiae per 2.5-cm² square is positive. | WHO Dengue Guidelines; DOH Dengue Clinical Management Guidelines |
| `np2-s20-5` | In PID with an IUD in place, initiate antibiotics immediately and remove IUD only if no clinical improvement in 48–72 hours. | CDC STI Treatment Guidelines (Pelvic Inflammatory Disease) |
