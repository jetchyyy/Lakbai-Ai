# Mock Board 13 — NP2 Slice A Writer Notes

## Per-Item Key Term & Earlier-Board Grep Check
Searched `src/data/mockBoards/parts/b0*.json` and `src/data/mockBoards/parts/b1*.json` (excluding `b13-np2-a.json`) for each item's keyed-answer term:

| Item ID | Key Term / Angle | Grep Result (Earlier Boards) |
|---|---|---|
| `np2-s01-1` | `ambivalence` (normal 1st-trimester response in planned pregnancy) | 8 hits (`b03-np2-a.json:np2-s01-1`, `b04-np5-b.json:np5-s14-3`, `b05-np2-b.json:np2-s11-1`) |
| `np2-s01-2` | `introversion` (2nd-trimester inward focus & binding-in) | 0 hits |
| `np2-s01-3` | `hyperemesis` / `cannot keep liquids` (danger sign vs normal discomforts) | 3 hits (`b02-np2-a.json:np2-s04-1`, `b08-np2-a.json:np2-s04-1`, `b08-np2-a.json:np2-s04-5`) |
| `np2-s01-4` | `right upper quadrant` (RUQ pain + blurred vision danger sign) | 10 hits (mostly GI/med-surg; distinct OB preeclampsia angle) |
| `np2-s01-5` | `pyelonephritis` / `flank pain` (danger signs SATA) | 10 hits (distinct pregnancy danger-sign SATA) |
| `np2-s02-1` | `suboccipitobregmatic` (flexion cardinal movement diameter) | 2 hits (`b04-np2-a.json:np2-s02-4`, `b09-np2-b.json:np2-s12-3`) |
| `np2-s02-2` | `bisacromial` (external rotation / shoulder alignment) | 0 hits |
| `np2-s02-3` | `late deceleration` (left lateral + stop oxytocin priority) | 8 hits (`b02-np2-a.json:np2-s02-5`, `b05-np2-a.json:np2-s02-4`, `b07-np2-a.json:np2-s02-3`) |
| `np2-s02-4` | `sinusoidal` (Category III FHR tracing, severe fetal anemia/hypoxia) | 0 hits |
| `np2-s02-5` | `moderate baseline variability` (EFM principles SATA) | 2 hits (`b02-np2-a.json:np2-s02-5`, `b05-np2-a.json:np2-s02-4`) |
| `np2-s03-1` | `diastasis recti` (assess before abdominal curl-ups) | 1 hit (`b03-np2-a.json:np2-s03-2`) |
| `np2-s03-2` | `ovulation precedes` / `cannot ovulate` (ovulation before first postpartum menses) | 0 hits |
| `np2-s03-3` | `saturate a perineal pad` (postpartum discharge teaching SATA) | 0 hits |
| `np2-s03-4` | `conscientious objector` (RA 10354 §23(a)(3) mandatory prompt referral) | 0 hits |
| `np2-s03-5` | `conditional` (RA 10354 prohibition on coercion / conditional benefits) | 0 hits |
| `np2-s04-1` | `24 hours postpartum` (continue MgSO4 >=24h after delivery) | 1 hit (`b11-np2-b.json:np2-s12-4`) |
| `np2-s04-2` | `renal excretion` / `cleared by the kidneys` (why oliguria causes Mg toxicity) | 3 hits (`b06-np5-b.json:np5-s17-2`, `b11-np3-a.json:np3-s06-5`, `b12-np3-b.json:np3-s16-5`) |
| `np2-s04-3` | `separate antihypertensive` (MgSO4 is anticonvulsant, not antihypertensive) | 0 hits |
| `np2-s04-4` | `expedite delivery` (definitive eclampsia management after stabilization) | 0 hits |
| `np2-s04-5` | `suction secretions` (post-ictal eclampsia SATA) | 1 hit (`b01-np5-a.json:np5-s10-1`) |
| `np2-s05-1` | `LH surge` (estrogen positive feedback trigger) | 0 hits |
| `np2-s05-2` | `proliferative` (follicular estrogen rebuilding endometrium) | 0 hits |
| `np2-s05-3` | `capacitation` (ampulla fertilization + sperm capacitation) | 0 hits |
| `np2-s05-4` | `trophoblast` (implantation, chorion, hCG secretion) | 2 hits (`b05-np2-a.json:np2-s05-3`, `b05-np2-a.json:np2-s05-4`) |
| `np2-s05-5` | `decidua basalis` (menstrual & implantation SATA) | 0 hits |
| `np2-s06-1` | `safe autonomy` (Erikson toddler negativism, offering 2 choices) | 0 hits |
| `np2-s06-2` | `Initiative vs. Guilt` (preschooler curiosity and exploration) | 3 hits (`b05-np2-a.json:np2-s06-3`, `b06-np2-b.json:np2-s15-3`, `b11-np2-a.json:np2-s06-3`) |
| `np2-s06-3` | `castration anxiety` (Freud Phallic stage body-mutilation fear) | 0 hits |
| `np2-s06-4` | `Latency stage` (Freud school-age modesty and peer/sports focus) | 3 hits (`b05-np2-a.json:np2-s06-4`, `b07-np2-a.json:np2-s06-5`, `b11-np2-a.json:np2-s06-5`) |
| `np2-s06-5` | `Trust vs. Mistrust` (Erikson across childhood/adolescence SATA) | 4 hits (`b02-np2-b.json:np2-s15-5`, `b05-np2-a.json:np2-s06-3`, `b09-np2-a.json:np2-s06-3`) |
| `np2-s07-1` | `every 5 minutes up to 20` (repeat APGAR when 5-min score <7) | 0 hits |
| `np2-s07-2` | `8 hours of life` (pathologic jaundice <24h vs benign newborn findings) | 0 hits |
| `np2-s07-3` | `waiter's tip` (Erb-Duchenne brachial plexus palsy immobilization then ROM) | 0 hits |
| `np2-s07-4` | `Tonic neck` (fencing reflex disappears 4–6 months) | 6 hits (`b02-np2-b.json:np2-s19-3`, `b03-np2-a.json:np2-s07-3`, `b09-np2-a.json:np2-s07-4`) |
| `np2-s07-5` | `anterior fontanel` (fontanels & newborn reflexes SATA) | 5 hits (`b01-np2-a.json:np2-s07-2`, `b01-np2-b.json:np2-s16-3`, `b02-np2-b.json:np2-s11-1`) |
| `np2-s08-1` | `Haberman feeder` (upright cleft palate feeding & frequent burping) | 0 hits |
| `np2-s08-2` | `prone` (avoid prone positioning post-cheiloplasty) | 19 hits (general positioning; distinct cleft lip post-op angle) |
| `np2-s08-3` | `elbow restraints` (post-op cheiloplasty SATA) | 2 hits (`b01-np2-a.json:np2-s08-5`, `b05-np2-a.json:np2-s08-3`) |
| `np2-s08-4` | `Ponseti` (early newborn ligament pliability for weekly serial casting) | 1 hit (`b06-np2-a.json:np2-s08-3`) |
| `np2-s08-5` | `capillary refill of 4 seconds` (neurovascular compromise under clubfoot cast) | 1 hit (`b05-np1-b.json:np1-s18-1`) |
| `np2-s09-1` | `Erythema marginatum` (Jones major criterion accentuated by warmth) | 1 hit (`b05-np2-a.json:np2-s09-1`) |
| `np2-s09-2` | `benzathine penicillin` (secondary prophylaxis every 3–4 wks for RHD) | 8 hits (`b01-np3-b.json:np3-s17-3`, `b02-np3-b.json:np3-s17-3`, `b06-np2-b.json:np2-s19-3`) |
| `np2-s09-3` | `plasma leakage` (earliest warning signs in hospitalized dengue) | 9 hits (`b01-np1-a.json:np1-s03-2`, `b01-np2-a.json:np2-s09-2`, `b03-np2-b.json:np2-s18-3`) |
| `np2-s09-4` | `reabsorption phase` (taper/stop IV fluids to prevent pulmonary edema) | 0 hits |
| `np2-s09-5` | `salicylates` (rheumatic fever salicylates vs dengue fluid/carditis SATA) | 1 hit (`b12-np3-b.json:np3-s17-4`) |
| `np2-s10-1` | `cervical cancer screening` (HPV vaccine does not replace screening/condoms) | 3 hits (`b01-np1-a.json:np1-s02-5`, `b06-np2-b.json:np2-s20-2`, `b12-np2-a.json:np2-s05-1`) |
| `np2-s10-2` | `partner concurrently` (chlamydia concurrent partner treatment + abstinence) | 0 hits |
| `np2-s10-3` | `HEADSSS` (private interview + confidentiality limits) | 8 hits (`b06-np2-a.json:np2-s07-4`, `b06-np2-b.json:np2-s20-5`, `b08-np2-b.json:np2-s18-3`) |
| `np2-s10-4` | `fluoxetine` (earliest sign of SSRI behavioral activation/suicide risk) | 6 hits (adult psych; distinct adolescent SSRI early warning angle) |
| `np2-s10-5` | `diaphragmatic breathing` (adolescent panic, PID, SSRI, HEADSSS SATA) | 3 hits (adult/COPD; distinct adolescent panic/STI SATA) |

## Fact Verification Notes
All 50 items follow verified Philippine DOH, statutory, and standard textbook sources (`docs/research/nle/np2.md` and `docs/research/nle/np2-factcheck.md`); no uncertain or unverified facts were tested.
