# Mock Board 14 — NP2 Slice A (`b14-np2-a.json`) Writer Notes

## Fact-Check / Source Notes
| Item ID | Claim | Source |
|---|---|---|
| `np2-s02-1`, `np2-s02-2` | Under DOH AO 2009-0025 (Unang Yakap / EINC), the newborn remains in uninterrupted skin-to-skin contact until spontaneous feeding cues (rooting, licking, hand-to-mouth) appear; cord clamping is delayed 1–3 min or until pulsations stop without milking; bathing is delayed ≥6 hours to preserve vernix caseosa; vitamin K, eye prophylaxis, and weighing wait until after the first complete breastfeed. | DOH AO 2009-0025 (EINC) |
| `np2-s03-1` | Puerperal morbidity is defined as oral temperature ≥38.0°C on any 2 of the first 10 postpartum days, excluding the first 24 hours. | Pillitteri, *Maternal & Child Health Nursing*; *Williams Obstetrics* |
| `np2-s04-1` | IADPSG/WHO 75-g OGTT diagnostic thresholds for GDM: fasting ≥92 mg/dL, 1-hour ≥180 mg/dL, or 2-hour ≥153 mg/dL (any 1 value). | WHO / IADPSG GDM Criteria; Pillitteri |
| `np2-s07-2` | Under RA 10354 §7, minors who are already parents or have had a miscarriage do not need parental consent for family planning; under RA 11166, adolescents aged 15 to <18 may consent to HIV testing without parental consent. | RA 10354 §7; RA 11166 |
| `np2-s07-5` | Oral rotavirus vaccine first dose must be administered before 15 weeks of age (and series completed before 8 months) due to intussusception risk; BCG (0.05 mL ID, right deltoid) ulcerates and scars over 6–12 weeks. | DOH National Immunization Program (NIP) |

## Per-Item Key Words and Grep Check (`b01`–`b13`)
| Item ID | Key Words & Grep Result (`src/data/mockBoards/parts/b0*.json`, `b1*.json` excluding `b14-np2-a.json`) |
|---|---|
| `np2-s01-1` | `hemodilution`: 14 (b01-np2-b.json, b02-np2-a.json, b02-np3-a.json); `plasma volume`: 10 (b01-np2-b.json, b02-np2-a.json, b04-np2-a.json); `32 to 34 weeks`: 0 |
| `np2-s01-2` | `PaCO2`: 43 (b01-np3-a.json, b01-np3-b.json, b01-np5-b.json); `diaphragmatic elevation`: 0; `systolic flow murmur`: 1 (b06-np2-a.json) |
| `np2-s01-3` | `pyrosis`: 3 (b04-np2-a.json, b06-np2-b.json, b11-np2-b.json); `baking soda`: 6 (b07-np5-b.json, b08-np3-b.json, b08-np4-a.json); `sodium bicarbonate`: 51 (b01-np3-a.json, b01-np3-b.json, b01-np4-a.json) |
| `np2-s01-4` | `ankle edema`: 33 (b01-np2-b.json, b01-np4-a.json, b02-np1-a.json); `lateral recumbent`: 5 (b03-np2-a.json, b06-np2-a.json, b08-np2-b.json); `varicosities`: 4 (b05-np2-b.json, b08-np3-b.json, b09-np2-a.json) |
| `np2-s01-5` | `round ligament`: 4 (b05-np2-b.json, b09-np2-a.json, b11-np2-b.json); `groin pain`: 6 (b01-np4-b.json, b06-np4-a.json, b06-np4-b.json); `flex knees`: 1 (b06-np3-a.json) |
| `np2-s02-1` | `feeding cues`: 1 (b05-np2-b.json); `hand-to-mouth`: 0; `non-separation`: 2 (b05-np2-b.json, b11-np2-a.json) |
| `np2-s02-2` | `vernix`: 7 (b02-np2-b.json, b05-np2-b.json, b07-np2-b.json); `at least 6 hours`: 8 (b03-np2-a.json, b05-np2-b.json, b08-np5-a.json); `first complete breastfeed`: 0 |
| `np2-s02-3` | `mediolateral`: 8 (b03-np2-a.json, b04-np2-a.json, b06-np2-a.json); `45 degrees`: 24 (b01-np3-a.json, b01-np4-a.json, b01-np4-b.json); `sphincter`: 33 (b01-np2-a.json, b01-np2-b.json, b01-np4-a.json) |
| `np2-s02-4` | `fourth-degree`: 4 (b03-np2-a.json, b06-np2-a.json, b08-np2-b.json); `bisacodyl`: 11 (b01-np5-b.json, b02-np3-b.json, b03-np4-a.json); `docusate`: 3 (b10-np5-a.json, b11-np3-b.json, b13-np4-a.json) |
| `np2-s02-5` | `ice pack`: 34 (b01-np2-a.json, b01-np4-a.json, b01-np4-b.json); `vasoconstriction`: 44 (b01-np1-a.json, b01-np3-a.json, b01-np3-b.json); `sitz bath`: 13 (b01-np4-b.json, b02-np4-b.json, b03-np2-a.json) |
| `np2-s03-1` | `puerperal morbidity`: 0; `38.0`: 16 (b01-np5-b.json, b02-np2-b.json, b02-np3-b.json); `first 10`: 4 (b01-np5-a.json, b04-np3-a.json, b05-np5-a.json) |
| `np2-s03-2` | `REEDA`: 4 (b04-np2-a.json, b06-np2-b.json, b09-np2-a.json); `seropurulent`: 0; `Sims`: 5 (b02-np4-a.json, b08-np4-a.json, b10-np2-a.json) |
| `np2-s03-3` | `mastitis`: 4 (b04-np2-a.json, b05-np2-b.json, b09-np2-a.json); `wedge-shaped`: 3 (b04-np2-a.json, b05-np2-b.json, b09-np2-a.json); `milk stasis`: 4 (b04-np2-a.json, b05-np2-b.json, b09-np2-a.json) |
| `np2-s03-4` | `cracked nipples`: 0; `areola`: 7 (b02-np2-a.json, b04-np2-a.json, b06-np2-b.json); `break suction`: 3 (b04-np2-a.json, b06-np2-b.json, b09-np2-a.json) |
| `np2-s03-5` | `tachycardia`: 87 (b01-np2-a.json, b01-np2-b.json, b01-np3-a.json); `hypovolemia`: 41 (b01-np3-b.json, b01-np5-b.json, b02-np2-a.json); `puerperal bradycardia`: 3 (b01-np2-a.json, b04-np2-a.json, b09-np2-a.json) |
| `np2-s04-1` | `75-g OGTT`: 5 (b02-np2-a.json, b09-np2-b.json, b12-np1-b.json); `153`: 2 (b02-np3-a.json, b07-np5-b.json); `180`: 28 (b01-np1-a.json, b01-np3-b.json, b01-np4-b.json) |
| `np2-s04-2` | `insulin requirement`: 0; `placental insufficiency`: 11 (b01-np2-a.json, b02-np2-a.json, b05-np2-a.json); `hPL`: 1 (b13-np2-a.json) |
| `np2-s04-3` | `polycythemia`: 14 (b02-np2-a.json, b02-np4-a.json, b03-np2-a.json); `surfactant`: 13 (b01-np3-a.json, b02-np2-b.json, b05-np2-a.json); `hypocalcemia`: 50 (b01-np3-a.json, b01-np3-b.json, b01-np4-a.json) |
| `np2-s04-4` | `hyperemesis`: 5 (b02-np2-a.json, b03-np2-a.json, b08-np2-a.json); `thiamine`: 20 (b01-np5-a.json, b02-np2-a.json, b02-np4-a.json); `Wernicke`: 15 (b01-np5-a.json, b02-np2-a.json, b02-np4-a.json) |
| `np2-s04-5` | `dry crackers`: 2 (b02-np2-a.json, b03-np4-a.json); `separate liquids`: 2 (b05-np4-a.json, b09-np4-a.json); `high-carbohydrate`: 2 (b10-np4-a.json, b13-np3-b.json) |
| `np2-s05-1` | `mid-luteal`: 0; `day 21`: 3 (b02-np2-a.json, b07-np2-a.json, b08-np2-b.json); `corpus luteum`: 5 (b02-np2-a.json, b05-np2-a.json, b06-np2-a.json) |
| `np2-s05-2` | `hysterosalpingography`: 5 (b01-np2-a.json, b02-np2-a.json, b06-np2-a.json); `days 6 to 10`: 2 (b05-np2-a.json, b13-np2-a.json); `iodine`: 19 (b01-np2-a.json, b02-np3-a.json, b04-np1-a.json) |
| `np2-s05-3` | `Turner`: 7 (b01-np4-a.json, b02-np2-a.json, b03-np5-b.json); `coarctation`: 4 (b02-np2-a.json, b05-np2-a.json, b06-np2-a.json); `femoral pulses`: 2 (b05-np2-a.json, b13-np5-b.json) |
| `np2-s05-4` | `Klinefelter`: 3 (b02-np2-a.json, b06-np2-a.json, b10-np2-a.json); `47,XXY`: 3 (b02-np2-a.json, b06-np2-a.json, b10-np2-a.json); `testosterone`: 3 (b02-np2-a.json, b07-np3-b.json, b10-np2-a.json) |
| `np2-s05-5` | `atlantoaxial`: 1 (b06-np2-a.json); `Trisomy 21`: 3 (b02-np2-a.json, b06-np2-a.json, b10-np2-a.json); `somersaults`: 0 |
| `np2-s06-1` | `reciprocal determinism`: 0; `Bandura`: 26 (b01-np2-a.json, b01-np2-b.json, b02-np2-a.json); `triadic`: 0 |
| `np2-s06-2` | `self-efficacy`: 14 (b03-np1-a.json, b04-np2-a.json, b04-np2-b.json); `mastery experience`: 0; `spacer`: 16 (b02-np2-a.json, b03-np2-a.json, b04-np3-a.json) |
| `np2-s06-3` | `clear-cut`: 0; `pre-attachment`: 0; `reciprocal relationship`: 0 |
| `np2-s06-4` | `sneaking out`: 6 (b02-np2-a.json, b06-np2-a.json, b06-np2-b.json); `transitional object`: 8 (b02-np2-b.json, b04-np2-a.json, b06-np2-a.json); `naptime`: 1 (b10-np2-b.json) |
| `np2-s06-5` | `secure base`: 1 (b06-np2-a.json); `internal working model`: 0; `Bowlby`: 26 (b01-np2-a.json, b01-np2-b.json, b02-np2-a.json) |
| `np2-s07-1` | `peak height velocity`: 4 (b02-np2-a.json, b04-np2-a.json, b08-np2-a.json); `Tanner stage 3`: 2 (b02-np2-a.json, b12-np2-a.json); `menarche`: 7 (b02-np2-a.json, b04-np2-a.json, b06-np2-a.json) |
| `np2-s07-2` | `HEADSSS`: 8 (b06-np2-a.json, b06-np2-b.json, b08-np2-b.json); `RA 10354`: 25 (b01-np2-a.json, b01-np2-b.json, b02-np1-a.json); `RA 11166`: 26 (b01-np1-b.json, b01-np3-b.json, b02-np1-a.json) |
| `np2-s07-3` | `IVIG`: 4 (b07-np3-b.json, b10-np4-b.json, b11-np3-b.json); `28 days`: 15 (b01-np4-b.json, b02-np1-b.json, b03-np2-b.json); `interferon`: 3 (b06-np3-a.json, b10-np3-a.json, b12-np4-b.json) |
| `np2-s07-4` | `vasovagal`: 5 (b06-np3-a.json, b09-np3-a.json, b09-np3-b.json); `anaphylaxis`: 29 (b01-np3-a.json, b02-np2-a.json, b02-np3-a.json); `stridor`: 41 (b01-np1-a.json, b01-np1-b.json, b01-np3-a.json) |
| `np2-s07-5` | `BCG`: 18 (b01-np1-a.json, b01-np1-b.json, b02-np1-b.json); `rotavirus`: 1 (b12-np1-b.json); `intussusception`: 0 |
| `np2-s08-1` | `meconuria`: 0; `rectourethral`: 1 (b06-np2-a.json); `rectal thermometer`: 8 (b01-np2-b.json, b03-np2-a.json, b04-np2-b.json) |
| `np2-s08-2` | `anoplasty`: 0; `Hegar`: 3 (b03-np2-b.json, b08-np2-b.json, b11-np2-a.json); `stenosis`: 12 (b02-np3-a.json, b04-np2-a.json, b04-np2-b.json) |
| `np2-s08-3` | `enterocolitis`: 4 (b01-np2-a.json, b07-np2-a.json, b08-np2-a.json); `saline rectal irrigation`: 0; `HAEC`: 0 |
| `np2-s08-4` | `suction biopsy`: 0; `transition zone`: 0; `ganglion`: 5 (b01-np2-a.json, b04-np4-a.json, b07-np2-a.json) |
| `np2-s08-5` | `squirt sign`: 0; `empty rectal`: 0; `aganglionic`: 1 (b01-np2-a.json) |
| `np2-s09-1` | `subdural`: 2 (b04-np4-b.json, b11-np4-a.json); `retinal hemorrhage`: 0; `abusive head`: 0 |
| `np2-s09-2` | `stocking-glove`: 5 (b02-np4-b.json, b09-np5-a.json, b10-np2-b.json); `posterior rib`: 1 (b12-np2-b.json); `Mongolian`: 1 (b13-np2-a.json) |
| `np2-s09-3` | `tumor lysis`: 11 (b01-np3-b.json, b02-np2-b.json, b04-np2-b.json); `potassium-free`: 1 (b11-np3-b.json); `allopurinol`: 14 (b01-np3-b.json, b02-np2-b.json, b02-np4-b.json) |
| `np2-s09-4` | `lymphoblast`: 8 (b04-np2-b.json, b05-np2-b.json, b07-np2-b.json); `pancytopenia`: 3 (b04-np2-b.json, b06-np4-a.json, b12-np3-a.json); `bone marrow`: 24 (b02-np2-a.json, b02-np4-b.json, b03-np3-a.json) |
| `np2-s09-5` | `methotrexate`: 6 (b03-np3-a.json, b04-np2-a.json, b07-np3-a.json); `alkalinizing`: 0; `leucovorin`: 2 (b04-np3-b.json, b09-np3-b.json) |
| `np2-s10-1` | `hemarthrosis`: 7 (b03-np2-a.json, b04-np2-b.json, b06-np2-a.json); `ankylosis`: 1 (b13-np4-a.json); `passive ROM`: 6 (b02-np3-b.json, b03-np2-a.json, b04-np2-b.json) |
| `np2-s10-2` | `desmopressin`: 17 (b01-np4-a.json, b01-np4-b.json, b02-np3-a.json); `hemophilia B`: 1 (b04-np2-b.json); `subcutaneous`: 65 (b01-np1-a.json, b01-np3-a.json, b01-np3-b.json) |
| `np2-s10-3` | `head trauma`: 6 (b01-np5-a.json, b03-np2-a.json, b08-np5-a.json); `before transporting`: 2 (b04-np3-a.json, b04-np4-a.json); `100%`: 41 (b01-np2-a.json, b01-np2-b.json, b01-np3-a.json) |
| `np2-s10-4` | `Wilms`: 9 (b01-np2-a.json, b01-np2-b.json, b03-np2-a.json); `renin`: 8 (b03-np3-b.json, b04-np2-b.json, b06-np2-a.json); `WAGR`: 1 (b12-np2-b.json) |
| `np2-s10-5` | `solitary kidney`: 1 (b11-np2-a.json); `paralytic ileus`: 21 (b01-np4-a.json, b01-np4-b.json, b01-np5-b.json); `nephrectomy`: 8 (b01-np2-b.json, b01-np3-a.json, b03-np2-a.json) |
