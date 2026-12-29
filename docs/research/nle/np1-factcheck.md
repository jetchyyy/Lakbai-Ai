# NP1 Fact-Check Report

Audited by independent medical fact-checker on 2026-12-15 against `docs/research/nle/overview.md`, `docs/research/nle/np1.md`, Philippine statutes (lawphil.net), DOH program guidelines, and WHO standards.

## Files Audited
- `src/data/quizzes/np1.json` (160 questions: `np1-001` to `np1-160`)
- `src/data/flashcards/np1.json` (130 flashcards: `fc-np1-001` to `fc-np1-130`)
- `src/data/glossary/np1.json` (60 terms: `gl-np1-001` to `gl-np1-060`)
- `src/data/lightning/np1.json` (60 statements: `lt-np1-001` to `lt-np1-060`)

## Findings & Fixes (5 items fixed)

| ID | File | Problem | Fix | Source Used |
|---|---|---|---|---|
| `fc-np1-061` | `src/data/flashcards/np1.json` | Stated accredited BHWs receive **first-grade** civil service eligibility after 5 years of continuous active service under RA 7883. | Corrected to **second-grade** civil service eligibility (for first-level positions). | RA 7883 §6(d) (lawphil.net); CSC Res. No. 992845 |
| `lt-np1-029` | `src/data/lightning/np1.json` | `correction` field stated RA 7883 grants **first-grade** civil service eligibility after 5 years of active service. | Corrected to **second-grade** civil service eligibility and cited RA 7883 §6(d). | RA 7883 §6(d) (lawphil.net); CSC MC No. 01, s. 2000 |
| `fc-np1-024` | `src/data/flashcards/np1.json` | Conflated low- and moderate-risk leptospirosis post-exposure prophylaxis as a "single dose for low/moderate single exposure." | Clarified dosing by risk tier: single 200 mg dose within 24–72 hours for low-risk exposure without wounds; 200 mg once daily for 3–5 days for moderate-risk exposure with wounds; 200 mg once weekly for continuous high-risk exposure. | DOH / PSMID Leptospirosis Prevention and Control Guidelines |
| `np1-084` | `src/data/quizzes/np1.json` | Explanation listed Niyog-niyogan seed dosage as "6–7 seeds for ages 8–9, 8–10 seeds for ages 10–12 and adults." | Updated explanation to "6 seeds for ages 8–9, 7 seeds for ages 10–12, and 8–10 seeds for adults." | DOH-PITAHC 10 Herbal Medicines Guidelines |
| `np1-117` | `src/data/quizzes/np1.json` | Stem/explanation described a single communal faucet supplying ~100 households within 25 meters, blurring the system-level vs. per-faucet distinction. | Clarified that a Level II piped water system serves ~100 households overall with **4–6 households per communal faucet** within 25 meters. | PD 856 / NEDA & DOH Water Supply Classification |

## Verification of Writers' Uncertainty Lists

### Quiz Bank (`docs/research/nle/np1-writer-notes-quizzes.md`)
| ID | Claim | Status | Verification / Notes |
|---|---|---|---|
| `np1-003` | VIA uses 3%–5% acetic acid; positive = distinct opaque acetowhite lesion near SCJ | **Verified** | Confirmed by WHO/IARC & DOH cervical cancer screening protocols. |
| `np1-004` | Premenopausal BSE performed 7–10 days after onset of menstruation | **Verified** | Confirmed by DOH Breast Cancer Control / Cuevas CHN. |
| `np1-008` | RA 9211 prohibits selling tobacco within 100 m of school/playground perimeter | **Verified** | Confirmed in RA 9211 §10 (lawphil.net). |
| `np1-022` | Low-risk single floodwater exposure without wounds: doxycycline 200 mg single dose within 24–72 hrs | **Verified** | Confirmed by DOH/PSMID leptospirosis PEP guidelines. |
| `np1-024` | RA 11166: minors aged 15 to <18 may give written consent for HIV testing without parental consent | **Verified** | Confirmed in RA 11166 §29(a) (lawphil.net). |
| `np1-026` | Leprosy MDT: >5 lesions = Multibacillary (12 mos R, Clofazimine, Dapsone); ≤5 = Paucibacillary (6 mos R, Dapsone) | **Verified** | Confirmed by WHO/DOH National Leprosy Control Program. |
| `np1-028` | RA 11332 Category I immediately notifiable diseases reported within 24 hours | **Verified** | Confirmed by RA 11332 / DOH PIDSR guidelines. |
| `np1-029` | *Wuchereria bancrofti* peripheral blood smears collected 10:00 PM–2:00 AM | **Verified** | Confirmed by DOH National Filariasis Elimination Program (nocturnal periodicity). |
| `np1-031` | G6PD screening required before primaquine in *P. vivax* malaria | **Verified** | Confirmed by DOH Malaria Control Program / WHO guidelines. |
| `np1-037` | Maglaya weights: Nature (1), Modifiability (2), Preventive potential (1), Salience (1); max 5.0 | **Verified** | Re-computed: `(3/3×1) + (2/2×2) + (3/3×1) + (1/2×1) = 1.0 + 2.0 + 1.0 + 0.5 = 4.5`. |
| `np1-056` | IMCI diarrhea Plan A zinc dose for ≥6 mos: 20 mg once daily for 10–14 days | **Verified** | Confirmed by WHO/DOH IMCI guidelines (10 mg for <6 mos; 20 mg for ≥6 mos). |
| `np1-057` | Garantisadong Pambata Vitamin A: 200,000 IU (12–59 mos), 100,000 IU (6–11 mos) every 6 mos | **Verified** | Confirmed by DOH Garantisadong Pambata / Micronutrient guidelines. |
| `np1-062` | RA 9994 grants senior citizens 20% discount and 12% VAT exemption on medicines | **Verified** | Confirmed in RA 9994 §4 (lawphil.net). |
| `np1-084` | Niyog-niyogan dried mature seeds taken orally 2 hours after supper | **Fixed** | Timing verified; explanation seed-count brackets corrected (see Findings). |
| `np1-085` | DOH herbal decoction: boil one plant at a time in uncovered clay/enamel pot for 15 minutes | **Verified** | Confirmed by DOH-PITAHC herbal preparation rules. |
| `np1-117` | Level II water supply: ~100 households overall, 4–6 per communal faucet within 25 m | **Fixed** | Clarified system-wide (~100) vs. per-faucet (4–6) wording (see Findings). |
| `np1-125` | PD 856: pit latrines/septic tanks ≥25 m away and downhill from shallow wells | **Verified** | Confirmed in PD 856 Chapters II & XVII (lawphil.net). |
| `np1-147` | Longevity pay (5% per 5 years continuous service) cited as RA 7305 Sec. 23 | **Verified** | Confirmed verbatim in RA 7305 §23 (lawphil.net). |
| `np1-156` | Scope of nursing practice cited as RA 9173 Sec. 28 | **Verified** | Confirmed verbatim in RA 9173 §28 (lawphil.net). |

### Study Aids (`docs/research/nle/np1-writer-notes-study.md`)
| ID(s) | Claim | Status | Verification / Notes |
|---|---|---|---|
| `fc-np1-005` | Adult BP thresholds: normal <120/80; HTN ≥140/90 on ≥2 separate visits | **Verified** | Confirmed by DOH PhilPEN / WHO hypertension guidelines. |
| `fc-np1-006`, `gl-np1-004`, `lt-np1-004` | FBG cutoffs: <100 normal, 100–125 IFG, ≥126 mg/dL diabetes | **Verified** | Confirmed by DOH PhilPEN / WHO diagnostic criteria. |
| `fc-np1-007`, `lt-np1-002` | VIA target age 25–55 yrs and 3–5% acetic acid | **Verified** | Confirmed by DOH Cervical Cancer Screening guidelines. |
| `fc-np1-009`, `fc-np1-010`, `lt-np1-001`, `lt-np1-006` | WHO Asia-Pacific BMI (23.0–24.9 overweight, ≥25.0 obese) and waist (≥90 cm men, ≥80 cm women) | **Verified** | Confirmed by WHO WPRO Asia-Pacific / DOH PhilPEN cutoffs. |
| `fc-np1-013` | Daily targets: <5 g salt, ≥5 servings (400 g) fruits/veg, ≥150 min/wk moderate activity | **Verified** | Confirmed by WHO NCD lifestyle guidelines. |
| `fc-np1-021` | Malaria first-line: Artemether-Lumefantrine (*P. falciparum*), Chloroquine + Primaquine (*P. vivax*) | **Verified** | Confirmed by DOH Malaria Control Program guidelines. |
| `fc-np1-024` | Leptospirosis prophylaxis: Doxycycline 200 mg single or weekly | **Fixed** | Separated low-risk (single dose) from moderate-risk (daily × 3–5 days) (see Findings). |
| `fc-np1-030`, `lt-np1-014` | Maglaya weights: Nature (1), Modifiability (2), Preventive potential (1), Salience (1) | **Verified** | Confirmed in Bailon-Maglaya prioritization scale. |
| `fc-np1-038`, `lt-np1-018` | Family APGAR: 8–10 functional, 4–7 moderately dysfunctional, 0–3 severely dysfunctional | **Verified** | Confirmed in Smilkstein Family APGAR / Cuevas & Maglaya. |
| `fc-np1-044`, `lt-np1-022` | NIP freezer storage range (-15°C to -25°C for OPV/lyophilized measles) | **Verified** | Confirmed by DOH NIP Cold Chain guidelines. |
| `fc-np1-049`, `lt-np1-024` | Garantisadong Pambata Vitamin A doses (100,000 IU 6–11 mos; 200,000 IU 12–59 mos; Apr & Oct) | **Verified** | Confirmed by DOH Garantisadong Pambata guidelines. |
| `fc-np1-051` | RA 8976 pairings (rice/iron, flour/iron+Vit A, oil & sugar/Vit A) & RA 8172 (salt iodization) | **Verified** | Confirmed in RA 8976 §6 and RA 8172. |
| `fc-np1-061`, `lt-np1-029` | RA 7883 BHW civil service eligibility after 5 years | **Fixed** | Changed "first-grade" to **second-grade** eligibility per RA 7883 §6(d) (see Findings). |
| `fc-np1-075`, `lt-np1-034` | Herbal decoction: boil uncovered 15 min until volume reduces by half | **Verified** | Confirmed by DOH-PITAHC herbal preparation rules. |
| `fc-np1-076`, `lt-np1-035` | SDG 3 2030 targets: MMR <70/100,000; NMR ≤12/1,000; U5MR ≤25/1,000 | **Verified** | Confirmed by UN SDG Targets 3.1 and 3.2. |
| `fc-np1-095` | PD 856 Level I (15–25 households within 250 m) and Level II (4–6 households/faucet within 25 m) | **Verified** | Confirmed by PD 856 / NEDA water supply standards. |
| `fc-np1-097`, `gl-np1-048` | Emergency water disinfection (rolling boil 1–2/3 min; 2 drops 5% bleach/L, wait 30 min) | **Verified** | Confirmed by DOH emergency WASH guidelines. |
| `fc-np1-099`, `lt-np1-045` | DOH healthcare waste bag colors (black, green, yellow, yellow w/ black band, orange, red sharps) | **Corrected 2026-12-29** | 4th ed. (2020), Table 4: sharps yellow, chemical and pharmaceutical brown (older editions: red, yellow with black band). |
| `fc-np1-104`, `gl-np1-047`, `lt-np1-048` | Sharps container fill limit of 3/4 full before sealing | **Verified** | Confirmed by DOH Health Care Waste Management Manual. |
| `fc-np1-129` | BON Resolution No. 220 year (s. 2004) | **Verified** | Confirmed: promulgated July 14, 2004 (PRC BON Res. No. 220, s. 2004). |

### Computations Re-Verified (`src/data/quizzes/np1.json`)
- `np1-037`: Maglaya score = `(3/3×1) + (2/2×2) + (3/3×1) + (1/2×1) = 4.5`. (Key: `4.5`)
- `np1-097`: IMR = `(10 / 500) × 1,000 = 20.0 per 1,000 live births`. (Key: `20.0 per 1,000 live births`)
- `np1-098`: MMR = `(2 / 500) × 100,000 = 400 per 100,000 live births`. (Key: `400 per 100,000 live births`)
- `np1-100`: Swaroop's Index = `(80 / 120) × 100 = 66.7%`. (Key: `66.7%`)
- `np1-101`: Attack Rate = `(45 / 150) × 100 = 30%`. (Key: `30%`)
- `np1-105`: Case Fatality Rate = `(12 / 200) × 100 = 6.0%`. (Key: `6.0%`)
- `np1-108`: Dependency Ratio = `[(4,500 + 500) / 10,000] × 100 = 50%`. (Key: `50%`)
- `np1-111`: NMR = `(16 / 2,000) × 1,000 = 8.0 per 1,000 live births`. (Key: `8.0 per 1,000 live births`)
- `np1-147`: Longevity Pay (10 years) = `5% × (10 / 5) = 10%` of monthly basic pay. (Key: `5% per 5 years (10% total at 10 years)`)

### Additional Statutory & Clinical Checks
- RA 7305 §15 (Normal Hours of Work: 8 hrs/day, 40 hrs/week) and §18 (Night-Shift Differential: 10% for 10:00 PM–6:00 AM) verified.
- WHO/DOH IMCI oral amoxicillin duration for non-severe pneumonia (5 days for ages 2–59 months) verified.
- All 60 glossary entries verified: single uppercase word, 3–10 letters, clues/meanings do not reveal the answer word.
- No items from `docs/research/nle/np1.md` §5 ("Do not test / unsure") are present.

## Validation
`python3 scripts/validate-cert-content.py NP1 all` -> `OK`.
