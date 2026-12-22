# Mock Board 15 — NP2 Slice A Notes (`b15-np2-a`)

## Fact Verification Table
| Id | Claim | Source |
|---|---|---|
| `np2-s01-1` | Nuchal translucency (NT) ultrasound screening is performed between 11 weeks 0 days and 13 weeks 6 days (CRL 45–84 mm). | ACOG Practice Bulletin on Screening for Fetal Chromosomal Abnormalities; Pillitteri |
| `np2-s01-3` | Contraction stress test (CST) is positive when late decelerations occur with ≥50% of contractions. | ACOG Practice Bulletin on Antepartum Fetal Surveillance; Pillitteri |
| `np2-s03-1` | Rifampicin induces hepatic CYP450 enzymes and lowers efficacy of both COCs and progestin-only hormonal methods. | WHO Medical Eligibility Criteria; DOH Family Planning Clinical Standards |
| `np2-s04-2` | Normal pregnancy fibrinogen is 400–600 mg/dL; 110 mg/dL with oozing after abruptio placentae indicates DIC. | Pillitteri, *Maternal & Child Health Nursing*; *Williams Obstetrics* |
| `np2-s07-1` | NRP guidelines require repeating Apgar scoring every 5 minutes up to 20 minutes when the 5-minute score is <7. | AAP/AHA Neonatal Resuscitation Program (NRP) Guidelines |
| `np2-s09-4` | Persistent hypocomplementemia (low C3) beyond 8 weeks in PSGN warrants renal biopsy to rule out chronic glomerulonephritis/MPGN/lupus nephritis. | Hockenberry & Wilson, *Wong's Nursing Care of Infants and Children* |
| `np2-s10-2` | Under Philippine family law, a minor parent (16-year-old mother) holds parental authority to consent for her own infant's medical/surgical care. | Family Code of the Philippines (Parental Authority); *Wong's Nursing Care* |
| `np2-s10-3` | Under RA 11166 §29(b), a minor below 15 who is pregnant or engaged in high-risk behavior may undergo HIV testing with consent of a licensed social worker or health worker when parents/guardians are unavailable or refuse. | RA 11166 (Philippine HIV and AIDS Policy Act of 2018) §29 |
| `np2-s10-4` | Sharing clinical photos of a pediatric patient in a messaging group chat without written consent violates the Data Privacy Act (RA 10173), even if the face is cropped. | RA 10173 (Data Privacy Act of 2012); PRC BON Code of Ethics |

## Per-Item Grep Check (`src/data/mockBoards/parts/b0*.json` and `b1*.json`, excluding `b15-np2-a.json`)
| Item | Key Words Grepped | Result (Matching Files Count & Sample) |
|---|---|---|
| `np2-s01-1` | `nuchal translucency`, `13 weeks 6 days`, `45 to 84` | `0` \| `0` \| `0` |
| `np2-s01-2` | `type ii`, `surfactant`, `24 weeks` | `4` (`b02-np2-b`, `b06-np3-a`, `b11-np3-a`) \| `16` \| `13` (different angle: 24-week Type II surfactant + primitive alveoli SATA) |
| `np2-s01-3` | `contraction stress test`, `late decelerations`, `50%` | `3` (`b07-np2-b`, `b10-np2-a`, `b12-np2-b`) \| `11` \| `46` (positive CST >=50% late decels) |
| `np2-s01-4` | `biophysical profile`, `deepest pocket`, `chronic` | `7` \| `0` \| `129` (AFV <2 cm deepest pocket as chronic uteroplacental marker) |
| `np2-s01-5` | `fast`, `nonstress test`, `hypoglycemia` | `123` \| `3` \| `83` (further teaching: fasting 8 h before NST causes false nonreactive) |
| `np2-s02-1` | `pawlik`, `third maneuver`, `ballottable` | `2` (`b09-np2-b`, `b12-np2-a`) \| `2` (`b01-np2-b`, `b04-np2-a`) \| `2` (mobility on 3rd maneuver = floating/unengaged) |
| `np2-s02-2` | `fourth maneuver`, `converge`, `pelvic inlet` | `3` \| `1` (`b12-np2-a`) \| `8` (fingers converging beneath presenting part = not engaged) |
| `np2-s02-3` | `diagonal conjugate`, `obstetric conjugate`, `sacral promontory` | `2` (`b09-np2-b`, `b12-np2-b`) \| `1` \| `2` (only clinically measurable inlet AP diameter) |
| `np2-s02-4` | `occipitomental`, `13.5`, `brow presentation` | `2` (`b12-np2-b`, `b13-np2-a`) \| `4` \| `5` (brow presentation = 13.5 cm occipitomental diameter) |
| `np2-s02-5` | `catecholamine`, `squatting`, `supine` | `17` \| `3` \| `89` (5 Ps Powers/Position/Psyche SATA) |
| `np2-s03-1` | `rifampicin`, `cyp450`, `oral contraceptive` | `16` \| `4` \| `25` (rifampicin CYP450 induction reducing COC/POP efficacy) |
| `np2-s03-2` | `iud strings`, `missing`, `ultrasound` | `4` (`b02-np2-b`, `b05-np2-a`, `b10-np2-a`) \| `62` \| `41` (rule out pregnancy + ultrasound before manipulation) |
| `np2-s03-3` | `vasectomy`, `azoospermia`, `semen analysis` | `7` \| `5` \| `7` (further teaching: stopping condoms at 1 week before 3-mo semen analysis) |
| `np2-s03-4` | `ectopic pregnancy`, `btl failure`, `tubal ligation` | `8` \| `0` \| `10` (ectopic pregnancy risk after BTL failure) |
| `np2-s03-5` | `t380a`, `levonorgestrel`, `15 cigarettes` | `4` \| `4` \| `1` (`b13-np1-a`) (hormonal & IUD counseling SATA) |
| `np2-s04-1` | `placenta accreta`, `prior cesarean`, `anterior` | `5` \| `4` \| `58` (anterior previa over prior CS scar -> accreta spectrum) |
| `np2-s04-2` | `couvelaire`, `fibrinogen`, `110` | `0` \| `3` \| `65` (Couvelaire uterus + DIC with fibrinogen 110 mg/dL) |
| `np2-s04-3` | `concealed`, `fundal height`, `abdominal girth` | `9` \| `16` \| `23` (serial fundal height/girth for concealed abruption) |
| `np2-s04-4` | `betamethasone`, `expectant management`, `placenta previa` | `4` \| `5` \| `22` (antenatal betamethasone in stable 31-wk previa) |
| `np2-s04-5` | `pelvic rest`, `stool softeners`, `fundal massage` | `3` \| `15` \| `5` (expectant previa nursing care SATA) |
| `np2-s05-1` | `jarisch-herxheimer`, `benzathine penicillin`, `spirochete` | `4` \| `10` \| `2` (syphilis Jarisch-Herxheimer vs anaphylaxis) |
| `np2-s05-2` | `fitz-hugh-curtis`, `perihepatitis`, `ruq` | `1` (`b14-np3-b`) \| `1` (`b14-np3-b`) \| `14` (PID perihepatitis with normal LFTs/gallbladder US) |
| `np2-s05-3` | `deep vein thrombosis`, `oral estrogen`, `thromboembolism` | `25` \| `0` \| `19` (further teaching: prior DVT contraindicates oral HRT) |
| `np2-s05-4` | `fsh`, `estradiol`, `30 iu/l` | `5` \| `5` \| `0` (FSH >30 IU/L with low estradiol in menopause) |
| `np2-s05-5` | `genitourinary syndrome`, `vaginal estrogen`, `douches` | `0` \| `0` \| `1` (`b11-np2-b`) (GSM + bone health SATA) |
| `np2-s06-1` | `non-nutritive sucking`, `pacifier`, `oral stage` | `0` \| `6` \| `7` (NPO infant pacifier satisfying Freud oral stage) |
| `np2-s06-2` | `initiative`, `guilt`, `shaming` | `28` \| `27` \| `23` (Erikson Initiative vs. Guilt preschooler spill guidance) |
| `np2-s06-3` | `scoliosis`, `brace`, `identity` | `11` \| `21` \| `46` (Erikson Identity vs. Role Confusion scoliosis brace) |
| `np2-s06-4` | `genital stage`, `latency`, `repress` | `5` \| `8` \| `5` (further teaching: confusing Freud genital vs latency stage) |
| `np2-s06-5` | `medical play`, `schoolwork`, `stranger anxiety` | `5` \| `10` \| `5` (Freud/Erikson normal pediatric guidance SATA) |
| `np2-s07-1` | `5-minute apgar`, `20 minutes`, `every 5 minutes` | `4` \| `64` \| `7` (NRP repeat Apgar q5m up to 20 min if 5-min <7) |
| `np2-s07-2` | `cephalohematoma`, `suture lines`, `hyperbilirubinemia` | `1` (`b09-np2-a`) \| `2` \| `19` (cephalohematoma hemolysis -> hyperbilirubinemia) |
| `np2-s07-3` | `32 to 34 weeks`, `gavage`, `suck-swallow` | `0` \| `0` \| `0` |
| `np2-s07-4` | `asymmetric tonic neck`, `8 months`, `babinski` | `4` \| `38` \| `16` (persistent ATNR at 8 mos abnormal vs Babinski at 14 mos normal) |
| `np2-s07-5` | `epstein pearls`, `mongolian spots`, `pseudomenstruation` | `0` \| `2` \| `1` (`b13-np2-a`) (benign newborn variations SATA) |
| `np2-s08-1` | `macewen`, `cracked-pot`, `occipitofrontal` | `0` \| `0` \| `3` (Macewen cracked-pot sign + rapid OFC growth) |
| `np2-s08-2` | `over-drainage`, `sunken`, `siphoning` | `1` (`b07-np4-b`) \| `21` \| `1` (`b12-np3-a`) (sunken fontanel when upright = VP shunt siphoning) |
| `np2-s08-3` | `shunt infection`, `shunt tract`, `ventriculitis` | `0` \| `1` (`b07-np2-a`) \| `0` (VP shunt infection with tract erythema + abdominal distention) |
| `np2-s08-4` | `m-chat`, `joint attention`, `pointing` | `3` \| `0` \| `10` (early ASD red flags: joint attention, no pointing at 12m, word loss) |
| `np2-s08-5` | `idioms`, `comfort object`, `sensory` | `4` \| `3` \| `60` (ASD inpatient communication & sensory support SATA) |
| `np2-s09-1` | `meningeal signs`, `under 12 months`, `lumbar puncture` | `0` \| `6` \| `14` (LP in <12-mo infant with febrile seizure due to absent meningeal signs) |
| `np2-s09-2` | `peaked t waves`, `oliguric`, `hyperkalemia` | `32` \| `21` \| `65` (oliguric AGN hyperkalemia & peaked T waves priority) |
| `np2-s09-3` | `streptococci`, `immune-complex`, `glomerulonephritis` | `2` \| `4` \| `17` (penicillin in PSGN clears residual GAS, does not reverse glomerular injury) |
| `np2-s09-4` | `renal biopsy`, `hypocomplementemia`, `beyond 8 weeks` | `0` \| `0` \| `0` |
| `np2-s09-5` | `prednisone`, `live-virus`, `taper` | `31` \| `1` (`b12-np2-a`) \| `29` (nephrotic syndrome prednisone discharge SATA) |
| `np2-s10-1` | `life-saving`, `parental consent`, `leukemia` | `35` \| `23` \| `28` (life-saving chemotherapy with parental consent despite 9-yo resistance) |
| `np2-s10-2` | `minor parent`, `pyloromyotomy`, `parental authority` | `0` \| `0` \| `1` (`b13-np5-a`) (16-yo mother consenting for her own infant's surgery) |
| `np2-s10-3` | `11166`, `below 15`, `social worker` | `29` \| `8` \| `22` (RA 11166 §29(b) pregnant <15-yo HIV test consent) |
| `np2-s10-4` | `10173`, `group chat`, `photo` | `46` \| `5` \| `49` (RA 10173 Data Privacy Act cropped pediatric rash photo in group chat) |
| `np2-s10-5` | `veracity`, `incident report`, `near-miss` | `18` \| `36` \| `16` (pediatric ethico-legal principles SATA) |
