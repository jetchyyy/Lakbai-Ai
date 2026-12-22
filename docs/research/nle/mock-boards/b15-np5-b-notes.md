# Mock Board 15 — NP5 Slice B Notes (`b15-np5-b`)

## 1. Facts Flagged for Verification

| Item ID | Claim | Source |
|---|---|---|
| `np5-s11-2` | Erikson's maladaptive extreme of Generativity vs. Stagnation is *overextension* (vs. malignant *rejectivity*) | Townsend & Morgan, *Psychiatric Mental Health Nursing* (Erikson's Developmental Model) |
| `np5-s12-3` | Buprenorphine given before mild-to-moderate withdrawal (COWS >= 8–12) displaces full agonists and causes precipitated withdrawal | WHO / SAMHSA Opioid Agonist Treatment Guidelines |
| `np5-s12-4` | Positive Hoover's sign (involuntary downward heel pressure on contralateral hip flexion) supports functional neurological symptom (conversion) disorder | DSM-5-TR / Videbeck, *Psychiatric-Mental Health Nursing* |
| `np5-s13-2` | TEN-4-FACESp clinical decision rule: any bruise in an infant <= 4 months or torso/ear/neck bruising in children <= 4 years is a sentinel injury | Pierce et al., TEN-4-FACESp Clinical Decision Rule; RA 7610 |
| `np5-s14-1` | Project BETA de-escalation: single verbal lead, realistic choices, concise sentences, avoid intense continuous eye contact | Richmond et al., Project BETA Verbal De-escalation Consensus |
| `np5-s14-4` | Joiner's Interpersonal Theory of Suicide: *perceived burdensomeness* and *thwarted belongingness* | Joiner, *Interpersonal Theory of Suicide* |
| `np5-s15-1` | Valproate-induced hyperammonemic encephalopathy can occur with normal LFTs | Stahl / Videbeck, *Psychiatric-Mental Health Nursing* |
| `np5-s15-3` | HLA-B*1502 allele screening in Southeast Asian/Filipino patients before carbamazepine to reduce SJS/TEN risk | FDA / CPIC Carbamazepine & HLA-B*1502 Guidelines |
| `np5-s16-5` | Cuff-leak test (<110 mL or <10–15% leak) predicts post-extubation laryngeal edema and stridor | ATS/CHEST Liberation from Mechanical Ventilation Guidelines |
| `np5-s17-2` | Avoid digital rectal disimpaction without 2% lidocaine jelly in autonomic dysreflexia | Consortium for Spinal Cord Medicine (Autonomic Dysreflexia) |
| `np5-s18-4` | Vasopressin added to norepinephrine in septic shock at a fixed, non-titrated rate of 0.03 units/min | Surviving Sepsis Campaign International Guidelines |
| `np5-s19-3` | Prolonged ice-slurry storage (>30 min) of plastic ABG syringes allows ambient O2 diffusion across plastic, falsely raising PaO2 | CLSI C46-A2 / AARC Clinical Practice Guideline |
| `np5-s19-5` | Extreme leukocytosis (WBC > 50,000–100,000/mm³) causes leukocyte larceny (pseudohypoxemia) at room temperature | AARC / Brunner & Suddarth's |
| `np5-s20-2` | Subclavian CVC pinch-off syndrome (compression between clavicle and 1st rib) risks catheter transection/embolization | INS Infusion Therapy Standards of Practice |

## 2. Per-Item Keyword Grep Check (`b01`–`b14`)

Each item's 3 keyed-fact keywords were grepped across `src/data/mockBoards/parts/b0*.json` and `b1[0-4]*.json` (prior boards):

| Item ID | Key Words & Grep Result Across `b01`–`b14` |
|---|---|
| `np5-s11-1` | `sublimation` (11: b01-np2-b, b03-np5-b, ...); `isolation of affect` (1: b13-np5-b); `vaillant` (0 hits) |
| `np5-s11-2` | `overextension` (0 hits); `rejectivity` (0 hits); `generativity` (7: b03-np5-b, b05-np5-b, ...) |
| `np5-s11-3` | `introjection` (0 hits); `melancholia` (0 hits); `ambivalent` (3: b03-np2-a, b05-np2-b, b14-np1-a) |
| `np5-s11-4` | `primary gain` (0 hits); `secondary gain` (3: b03-np5-b, b06-np5-b, b12-np5-b); `intrapsychic` (0 hits) |
| `np5-s11-5` | `moratorium` (0 hits); `fidelity` (12: b02-np4-a, b04-np2-a, ...); `role confusion` (14: b03-np2-b, b03-np5-b, ...) |
| `np5-s12-1` | `formication` (0 hits); `bruxism` (1: b05-np1-a); `rhabdomyolysis` (23: b01-np3-b, b03-np1-a, ...) |
| `np5-s12-2` | `yawning` (7: b01-np5-b, b03-np5-b, ...); `lacrimation` (7: b01-np5-b, b03-np5-b, ...); `rhinorrhea` (18: b01-np1-b, b01-np4-a, ...) |
| `np5-s12-3` | `buprenorphine` (0 hits); `precipitated withdrawal` (0 hits); `cows` (2: b01-np5-b, b12-np5-b) |
| `np5-s12-4` | `hoover` (0 hits); `conversion` (23: b02-np1-b, b03-np5-a, ...); `functional neurological` (4: b03-np5-b, b06-np5-b, b09-np5-b, b12-np5-b) |
| `np5-s12-5` | `illness anxiety` (1: b09-np5-b); `somatic symptom` (8: b02-np2-a, b03-np5-b, ...); `6 months` (71: b01-np1-a, ...) |
| `np5-s13-1` | `subtherapeutic` (6: b02-np3-b, b04-np1-b, ...); `exploitation` (10: b02-np2-b, b02-np5-a, ...); `elder abuse` (4: b03-np5-b, b06-np5-b, b09-np5-b, b12-np5-b) |
| `np5-s13-2` | `ten-4` (1: b10-np2-b); `sentinel` (9: b02-np3-a, b05-np4-b, ...); `wcpu` (12: b01-np5-a, b01-np5-b, ...) |
| `np5-s13-3` | `worden` (0 hits); `tasks of mourning` (0 hits); `task iii` (0 hits) |
| `np5-s13-4` | `anticipatory grief` (0 hits); `detachment` (47: b01-np2-a, ...); `hospice` (1: b10-np1-b) |
| `np5-s13-5` | `good faith` (1: b12-np2-b); `conclusive proof` (0 hits); `wcpu` (12: b01-np5-a, b01-np5-b, ...) |
| `np5-s14-1` | `project beta` (0 hits); `eye contact` (17: b01-np2-b, b01-np5-b, ...); `verbal lead` (0 hits) |
| `np5-s14-2` | `de-escalation` (21: b01-np5-b, b02-np5-a, ...); `validate` (56: b01-np1-a, ...); `power struggles` (15: b02-np2-b, ...) |
| `np5-s14-3` | `stanley` (0 hits); `safety planning` (7: b01-np5-a, b03-np5-a, ...); `lethal-means` (2: b08-np5-a, b14-np5-a) |
| `np5-s14-4` | `burdensomeness` (0 hits); `joiner` (0 hits); `belongingness` (0 hits) |
| `np5-s14-5` | `stillness` (0 hits); `prodromal` (9: b03-np1-a, b04-np5-a, ...); `jaw clenching` (0 hits) |
| `np5-s15-1` | `hyperammonemic` (0 hits); `pancreatitis` (31: b01-np4-a, ...); `thrombocytopenia` (39: b01-np2-a, ...) |
| `np5-s15-2` | `lamotrigine` (2: b04-np5-b, b09-np5-b); `glucuronidation` (2: b10-np2-a, b12-np5-a); `stevens-johnson` (6: b04-np5-b, b06-np3-b, ...) |
| `np5-s15-3` | `hla-b*1502` (0 hits); `carbamazepine` (7: b01-np5-a, b02-np4-a, ...); `filipino` (40: b01-np1-a, ...) |
| `np5-s15-4` | `flumazenil` (15: b02-np4-b, b03-np5-b, ...); `co-ingestion` (1: b03-np5-b); `intractable` (8: b02-np2-a, b03-np4-a, ...) |
| `np5-s15-5` | `buspirone` (1: b14-np5-a); `cross-tolerance` (0 hits); `grapefruit` (12: b01-np3-a, ...) |
| `np5-s16-1` | `predicted body weight` (2: b01-np5-b, b12-np5-b); `permissive hypercapnia` (3: b03-np5-b, b06-np5-b, b09-np5-a); `volutrauma` (2: b01-np5-b, b03-np5-b) |
| `np5-s16-2` | `plateau pressure` (2: b03-np5-b, b09-np5-a); `gradient` (6: b01-np3-a, ...); `airway resistance` (9: b01-np5-a, ...) |
| `np5-s16-3` | `barotrauma` (11: b01-np5-a, ...); `subcutaneous emphysema` (6: b01-np3-b, ...); `crepitus` (6: b01-np3-b, ...) |
| `np5-s16-4` | `water-seal` (13: b01-np3-a, ...); `continuous bubbling` (9: b01-np3-a, ...); `air leak` (13: b01-np3-a, ...) |
| `np5-s16-5` | `cuff-leak` (0 hits); `laryngeal edema` (11: b01-np3-a, ...); `stridor` (45: b01-np1-a, ...) |
| `np5-s17-1` | `permissive hypertension` (5: b02-np5-b, b04-np4-a, ...); `penumbra` (7: b02-np5-b, b04-np4-a, ...); `220/120` (1: b13-np5-a) |
| `np5-s17-2` | `autonomic dysreflexia` (15: b01-np4-a, ...); `lidocaine jelly` (3: b05-np4-a, b11-np4-b, b14-np4-b); `disimpaction` (2: b03-np4-a, b14-np4-b) |
| `np5-s17-3` | `bulbocavernosus` (3: b02-np5-b, b11-np2-b, b14-np4-b); `spinal shock` (5: b02-np5-b, b09-np5-a, ...); `spasticity` (19: b02-np2-b, ...) |
| `np5-s17-4` | `central cord` (0 hits); `hyperextension` (10: b01-np5-a, ...); `spondylosis` (0 hits) |
| `np5-s17-5` | `days 2 to 5` (1: b13-np2-b); `hemicraniectomy` (1: b14-np4-a); `mca` (3: b05-np2-a, b11-np2-a, b14-np4-a) |
| `np5-s18-1` | `burst suppression` (0 hits); `fosphenytoin` (5: b02-np4-a, ...); `levetiracetam` (6: b03-np4-b, ...) |
| `np5-s18-2` | `purple glove` (0 hits); `dry heat` (1: b07-np3-a); `d5w` (27: b01-np3-b, ...) |
| `np5-s18-3` | `propofol infusion syndrome` (0 hits); `pris` (6: b01-np1-a, ...); `tea-colored` (27: b01-np3-b, ...) |
| `np5-s18-4` | `vasopressin` (8: b03-np3-b, ...); `0.03 units/min` (0 hits); `non-titrated` (0 hits) |
| `np5-s18-5` | `hydrocortisone` (22: b01-np3-a, ...); `200 mg/day` (2: b04-np2-b, b12-np2-a); `hyperchloremic` (9: b04-np3-a, ...) |
| `np5-s19-1` | `transcutaneous pacing` (5: b01-np5-b, ...); `mechanical capture` (1: b13-np5-b); `false capture` (0 hits) |
| `np5-s19-2` | `lucas` (20: b01-np2-a, ...); `xiphoid` (6: b03-np5-b, ...); `suction cup` (5: b03-np5-b, ...) |
| `np5-s19-3` | `plastic` (39: b01-np1-a, ...); `ice slurry` (8: b01-np5-b, ...); `diffuses` (3: b06-np3-b, b12-np3-b, b13-np4-b) |
| `np5-s19-4` | `square-wave` (3: b09-np5-a, b12-np5-b, b14-np5-a); `overdamped` (2: b02-np5-b, b12-np5-b); `dicrotic notch` (3: b09-np5-a, b12-np5-b, b14-np5-a) |
| `np5-s19-5` | `leukocyte larceny` (0 hits); `pseudohypoxemia` (0 hits); `125,000` (0 hits) |
| `np5-s20-1` | `needleless` (10: b03-np3-b, ...); `15 seconds` (24: b01-np1-a, ...); `cavoatrial` (2: b05-np5-b, b12-np5-b) |
| `np5-s20-2` | `pinch-off` (0 hits); `clavicle` (12: b03-np2-a, ...); `transection` (1: b11-np5-b) |
| `np5-s20-3` | `10-ml` (3: b04-np4-a, b07-np5-b, b12-np4-a); `pascal` (0 hits); `psi` (121: b01-np1-a, ...) |
| `np5-s20-4` | `60-cycle` (0 hits); `ungrounded` (1: b04-np5-a); `somatic tremor` (0 hits) |
| `np5-s20-5` | `shark-fin` (0 hits); `capnography` (3: b03-np3-b, b08-np5-a, b12-np3-b); `rosc` (46: b01-np2-a, ...) |
