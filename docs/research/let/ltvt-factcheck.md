# LTVT fact-check (2026-12-23)

Scope: all 200 quiz items, 60 flashcards, 30 glossary terms and 30 true/false items in `src/data/*/ltvt.json`. All arithmetic recomputed (board feet, area, volume, power, Vernier reading, resistor code, yield, scaling, temperature, break-even, parallel resistance, hectares, markup).

## Changed items

| id | problem | fix | source |
|---|---|---|---|
| ltvt-031, 032, 045, fc-ltvt-006, lt-ltvt-004 | TR section names were non-standard ("Training Arrangements", "Assessment and Certification Rules"). TESDA TRs use Section 3 Training Standards and Section 4 National Assessment and Certification Arrangements. | Options, explanations, flashcard and true/false correction use the official names. Keys unchanged. | TESDA Training Regulations (any promulgated TR, e.g. https://www.tesda.gov.ph/Download/TrainingRegulations) |
| ltvt-005 | Stem ("stripping an electrical wire") could also be read as an Operation Sheet. | Stem now describes one basic task not tied to a machine. Key unchanged. | https://trainers-methodology-hub.blogspot.com/2018/10/competency-based-learning-materials.html (secondary, TM I) |
| ltvt-009 | "Achievement Chart" distractor is a real CBT record, so two answers were defensible. | Replaced with "Daily Attendance Chart"; explanation updated. | TESDA TM I |
| ltvt-035 | Explanation named options that are not in the item. | Explanation matches the options. | n/a |
| ltvt-058, 059 | CARS was named "Competency Assessment Summary" in the option; official name is Competency Assessment Results Summary (explanation already said so). RWAC option was truncated. | Option text corrected. | TESDA assessment procedures |
| ltvt-072 | Asked for "apparent power in watts"; apparent power is in VA. | Asks for power in watts at power factor 1. Key (2,200) unchanged. | P = V x I |
| ltvt-082 | Explanation misdescribed a distractor ("inverts the ratio"). | Explanation corrected. | n/a |
| ltvt-100 | "Digital multimeter (VOM)" mixed two instruments. | Option reads "Digital multimeter (DMM)". | n/a |
| ltvt-124 | RA 11058 Sec. 6 wording: right of refusal applies where, as determined by DOLE, an imminent danger exists and the employer has not corrected it. | Explanation now states the DOLE determination. Key unchanged. | https://lawphil.net/statutes/repacts/ra2018/ra_11058_2018.html (Sec. 6) |
| lt-ltvt-016 | Same: statement omitted the DOLE determination and employer failure to correct. | Statement and correction now match Sec. 6; stays True. | same |
| ltvt-129 | "Two branch conductors" was wrong for a Western Union splice (straight end-to-end joint). | Stem says "join two conductors end to end". | PEC / EIM |
| ltvt-136 | Stem called bulk fermentation "proofing"; proofing is the final rise. | Stem now "ferment and rise ('proof')". | Bread and Pastry NC II |
| ltvt-137 | Key did not name a side ("designated side and cleared from the right"), so the stem could not be answered from the choices. | Four left/right combinations; key is served from the left and cleared from the right. | FBS NC II table service convention (secondary) |
| ltvt-164 | "6 to 12 months" is not a safe fixed duration; DTS also fits the old stem. | Stem describes company-run training of new hires under a written agreement. Key unchanged. | Labor Code Art. 61, TESDA apprenticeship rules |
| ltvt-187, 188, fc-ltvt-057, gl-ltvt-030, lt-ltvt-028, lt-ltvt-029 | Said RA 10968 "establishes" eight PQF levels and the NC/Diploma mapping. The Act does not list levels; they come from EO 83, s. 2012, which RA 10968 institutionalized. | Wording and references corrected. Keys unchanged. | https://lawphil.net/statutes/repacts/ra2018/ra_10968_2018.html |
| ltvt-190 | Explanation said CMO 78 is BTLEd (correct) and CMO 74 is BEEd (unverified). | Explanation no longer asserts what CMO 74 covers. Key (CMO 79 for BTVTEd) confirmed. | https://legaldex.com/laws/policies-standards-and-guidelines-for-the-bachelor-of-technical-vocational-teacher |
| ltvt-194 | Explanation listed CHED and DOST as Board members. RA 7796 Sec. 7 lists DOLE (Chair), DepEd and DTI (Co-Chairs), DA, DILG and the TESDA Director-General, plus private-sector members (employers 2, labor 3, private TVET 2). | Key reworded to "Cabinet secretaries plus private-sector industry, labor, and TVET representatives"; explanation corrected. | https://lawphil.net/statutes/repacts/ra1994/ra_7796_1994.html (Sec. 7) |
| ltvt-196 | RA 12313 (Oct. 2025) added DILG and DTI to the PQF-NCC. | Stem asks for the core membership under RA 10968; explanation notes the 2025 addition. Key unchanged. | https://lawphil.net/statutes/repacts/ra2018/ra_10968_2018.html (Sec. 5); https://lawphil.net/statutes/repacts/ra2025/ra_12313_2025.html (Sec. 6) |
| ltvt-199 | Attributed the four TVL strands to RA 10533, which does not list them. | Stem cites the K to 12 SHS curriculum (RA 10533 and DO 21, s. 2019). | DepEd |
| lt-ltvt-027 | Parental-consent rule attributed only to DO 16, s. 2017. | Reference adds RA 10173. | RA 10173 |

## Flagged items verified OK

| id | result |
|---|---|
| ltvt-186 | RA 7796 Sec. 5: TESDA replaced and absorbed NMYC, BTVE, DECS regional TVET functions and the apprenticeship program of DOLE's Bureau of Local Employment. Key correct. |
| ltvt-196 | Sec. 5 membership confirmed (DepEd Chair; DOLE; CHED; TESDA; PRC; plus economic and industry representatives); updated as above for RA 12313. |
| ltvt-126 | This id is the loose-clothing/rotating-machinery item and cites no statute. The RA 11058 Sec. 6 item is ltvt-124; checked and refined above. |

## Reviewed, no change needed

ltvt-167 (SAMR) uses a combined "Modification or Redefinition" key; it is answerable but the other options are weak. Left as written. Choice-bias checks pass (longest 20%, giveaway 0%, shortest 26%).

## Unverified

- TESDA CBT workshop areas (ltvt-010, 011, 022, 027) and TM I sheet definitions rest on secondary training slides; no official TESDA text found.
- ltvt-137 side convention rests on common FBS practice; no official TESDA text found.
- ltvt-200 / fc-ltvt-060 (NC valid 5 years) not re-checked against the current TESDA circular.
