# NP1 study aids: writer notes

Files: `src/data/flashcards/np1.json` (130; 13 per topic), `src/data/glossary/np1.json` (60; 6 per topic), `src/data/lightning/np1.json` (60; 6 per topic; 30 true = 50%). `python3 scripts/validate-cert-content.py NP1 study` prints `OK`.

Note on counts: `glossary` and `lightning` contain 60 entries each (6 per topic across the 10 NP1 topics in `docs/research/nle/topics.json`) rather than 35, because `scripts/validate-cert-content.py` requires at least 6 glossary entries and 6 lightning statements per topic (`10 × 6 = 60`).

Philippine DOH standards and statutes follow `docs/research/nle/np1.md` and `docs/research/nle/overview.md` (NIP/EPI under RA 10152, Unang Yakap / DOH AO 2009-0025, WHO/DOH IMCI, NTP, PhilPEN, RA 11223 UHC, RA 7160, RA 8423 PITAHC, RA 7305 Magna Carta, RA 9173, RA 9482, RA 11166, RA 11332, RA 10121, PD 856, RA 9003, RA 11058, RA 10173, FHSIS). Items on the `np1.md` §5 "Do not test / unsure" list (transient vaccine brand substitutions/stock-outs, PhilHealth Konsulta/YAKAP capitation percentage rates, FHSIS form revision serial numbers) were excluded.

## Items I am less than sure of

| Id | Claim | Source relied on |
|---|---|---|
| fc-np1-005 | Adult BP thresholds: normal <120/80 mmHg; hypertension >=140/90 mmHg on >=2 separate visits | DOH PhilPEN / WHO hypertension guidelines, from memory |
| fc-np1-006, gl-np1-004, lt-np1-004 | FBG cutoffs: <100 mg/dL normal, 100–125 mg/dL IFG, >=126 mg/dL diabetes | DOH PhilPEN / WHO diagnostic criteria, from memory |
| fc-np1-007, lt-np1-002 | VIA cervical cancer screening target age 25–55 years and 3–5% acetic acid | DOH Cervical Cancer Screening guidelines, from memory |
| fc-np1-009, fc-np1-010, lt-np1-001, lt-np1-006 | WHO Asia-Pacific BMI cutoffs (23.0–24.9 overweight, >=25.0 obese) and waist circumference (>=90 cm men, >=80 cm women) | DOH PhilPEN / WHO Asia-Pacific cutoffs, from memory |
| fc-np1-013 | Daily lifestyle targets: <5 g salt, >=5 servings (400 g) fruits/vegetables, >=150 min/week moderate activity | WHO NCD lifestyle guidelines, from memory |
| fc-np1-021 | Malaria first-line pairing: Artemether-Lumefantrine (*P. falciparum*), Chloroquine + Primaquine (*P. vivax*) | DOH Malaria Control Program, from memory (`np1.md` §2 lists drugs without species pairing) |
| fc-np1-024 | Leptospirosis prophylaxis: Doxycycline 200 mg single or weekly dose | DOH Leptospirosis guidelines, from memory (`np1.md` §2 mentions doxycycline without dose) |
| fc-np1-030, lt-np1-014 | Maglaya priority-setting weights: Nature (1), Modifiability (2), Preventive potential (1), Salience (1) | Maglaya CHN textbook, from memory |
| fc-np1-038, lt-np1-018 | Family APGAR score cutoffs: 8–10 functional, 4–7 moderately dysfunctional, 0–3 severely dysfunctional | Cuevas / Maglaya CHN textbook, from memory |
| fc-np1-044, lt-np1-022 | NIP freezer storage range (-15°C to -25°C for OPV/lyophilized measles) | DOH NIP Manual, from memory (`np1.md` §2 specifies +2°C to +8°C vs. freezer without exact freezer range) |
| fc-np1-049, lt-np1-024 | Garantisadong Pambata Vitamin A doses (100,000 IU at 6–11 mos; 200,000 IU at 12–59 mos; April & October) | DOH Garantisadong Pambata guidelines, from memory |
| fc-np1-051 | RA 8976 fortified food-micronutrient pairings (rice/iron, flour/iron+Vit A, oil & sugar/Vit A) and RA 8172 (salt iodization) | RA 8976 / RA 8172, from memory |
| fc-np1-061, lt-np1-029 | RA 7883 BHW first-grade civil service eligibility after 5 years of continuous active service | RA 7883, from memory |
| fc-np1-075, lt-np1-034 | Herbal decoction preparation: boil uncovered for 15 minutes until volume reduces by half | Cuevas CHN / DOH herbal rules, from memory |
| fc-np1-076, lt-np1-035 | SDG 3 numerical 2030 targets (MMR <70/100,000; NMR <=12/1,000; U5MR <=25/1,000) | UN SDG 3 targets, from memory |
| fc-np1-095 | PD 856 Level I (15–25 households within 250 m) and Level II (4–6 households within 25 m) water supply specs | PD 856 / Cuevas CHN, from memory |
| fc-np1-097, gl-np1-048 | Emergency water disinfection (rolling boil 1–2/3 min; 2 drops 5% bleach/L, wait 30 min) | DOH WASH emergency guidelines, from memory |
| fc-np1-099, lt-np1-045 | DOH healthcare waste bag colors (black, green, yellow, yellow w/ black band, orange, red sharps) | DOH Health Care Waste Management Manual, from memory |
| fc-np1-104, gl-np1-047, lt-np1-048 | Sharps container fill limit of 3/4 full before sealing | DOH Health Care Waste Management Manual, from memory |
| fc-np1-129 | BON Resolution No. 220 year (s. 2004) | From memory (`np1.md` §2 cites BON Res. 220 without the year) |
