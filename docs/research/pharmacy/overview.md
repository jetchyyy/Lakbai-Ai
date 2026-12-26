# Pharmacist Licensure Examination (PhLE): official exam facts

Researched on 2026-12-26. `prc.gov.ph` refuses our direct connections and Internet Archive was temporarily offline during research, so PRC documents other than RA 10918 were verified via search summaries. Tags: **[PRC]** official statute or PRC document read in full; **[S]** search summary of a named PRC document/page (document itself not read in full); **[2]** two independent secondary sources; **[W]** one secondary source.

| Document | URL |
|---|---|
| RA 10918 (Philippine Pharmacy Act, 2016) **[PRC]** | https://lawphil.net/statutes/repacts/ra2016/ra_10918_2016.html |
| Board of Pharmacy Resolution No. 10, s. 2013 (17 Dec 2013), Tables of Specifications **[S]** | https://www.prc.gov.ph/sites/default/files/2013-10%20TOS%20pharmacy.pdf |
| PRC Commission Resolution No. 1809, s. 2024, allowed non-programmable calculators **[S]** | https://www.prc.gov.ph/pharmacy |
| PRC Resolution No. 2113, s. 2025 (2026 exam schedule) & No. 2270, s. 2026 (2027 schedule) **[S]** | https://www.prc.gov.ph/2027-schedule-examination |

## 1. Modules, days, time, weights **[S, 2]**

Two-day examination, **600 multiple-choice items total** (100 items per module).

| Day | Code | Module | Time | Weight | Items |
|---|---|---|---|---|---|
| 1 | `PCHEM` | Module 1: Pharmaceutical Chemistry (Inorganic, Organic, Qualitative) | 8:00–10:00 (2 h) | 20% | 100 |
| 1 | `PCOG` | Module 2: Pharmacognosy & Biochemistry (incl. Plant Chemistry) | 11:00–12:30 (1.5 h) | 15% | 100 |
| 1 | `PPRAC` | Module 3: Practice of Pharmacy (Compounding-Dispensing, Clinical/Hospital, Calculations) | 1:30–3:30 (2 h) | 17.5% | 100 |
| 2 | `PCOL` | Module 4: Pharmacology & Pharmacokinetics (Toxicology, Incompatibilities, ADRs) | 8:00–9:30 (1.5 h) | 15% | 100 |
| 2 | `PCEUT` | Module 5: Pharmaceutics (Manufacturing, Dosage Forms, Physical Pharmacy, Jurisprudence & Ethics) | 10:30–12:30 (2 h) | 17.5% | 100 |
| 2 | `PQAQC` | Module 6: Quality Assurance / Quality Control (Drug Testing with Instrumentation, Microbiology, Public Health) | 1:30–3:30 (2 h) | 15% | 100 |

- Day 1 opens with 7:00–7:45 A.M. general instructions and filling out of forms **[S]**.
- Module names, time blocks, 100-item counts, and percentage weights (20 / 15 / 17.5 / 15 / 17.5 / 15): **[S]** PRC exam program summaries + **[2]** `bukas.ph`, `tigertest.io`, `philippinepassers.com`.

## 2. Passing and retake rules **[PRC]**

- **RA 10918, Sec. 17** (read in full on Lawphil): a candidate must obtain a **general weighted average of 75%**, with **no rating lower than 50% in any of the subjects**. *(Note: some secondary review blogs misstate this as "no rating below 50% in more than two subjects"; the statute requires >= 50% in every subject.)*
- **Refresher requirement (RA 10918, Sec. 17)** **[PRC]**: an applicant who fails the licensure examination for the **third (3rd) time** shall not be allowed to take the next succeeding examinations without having undertaken a **refresher program** in a duly accredited institution.
- **Frequency & release (RA 10918, Sec. 16 & 18)** **[PRC]**: given twice a year; Board submits ratings to PRC within 3 working days after the last day of the examination unless extended for just cause.

## 3. Calculators **[S, 2]**

- **Commission Resolution No. 1809, s. 2024** **[S, 2]**: PRC enforces an exclusive list of allowed non-programmable calculators (`prc.gov.ph` + `topnotcher.ph`, `prepph.com`). Only **one (1) calculator** is permitted per examinee; proctors inspect and reset calculators before the exam, and sharing is prohibited.
- **Explicitly banned** **[S, 2]**: **Casio fx-991ES**, **fx-991ES Plus**, and **fx-570ES Plus** (even with transparent/smoked casing), plus unlisted newer variants (e.g., fx-991EX/CW).
- **Commonly listed allowed models** **[S, 2]**: Casio `fx-82ES PLUS`, `fx-82EX`, `fx-350ES PLUS`, `fx-350EX`, `fx-570MS`, `fx-991S`, `fx-991W`; Canon `F-502`, `F-604`, `F-710`, `F-718SGA` (transparent); Sharp `EL-501X`, `EL-506W`, `EL-520W`, `EL-531XH`.
- **Program note** **[S]**: older/some Board of Pharmacy programs historically restricted *Practice of Pharmacy* to basic calculators; examinees should check the specific sitting's official PRC program notice.

## 4. Table of specifications (TOS) and `topics.json` **[S]**

- **Board of Pharmacy Resolution No. 10, s. 2013** (17 December 2013) **[S]**: adopts the outcomes-based TOS across all six modules, classifying items into Easy (Knowledge), Moderate (Understanding/Comprehension), and Difficult (Analysis/Synthesis/Evaluation).
- **Module 1 (`PCHEM`) official split** **[S]**: Inorganic Pharmaceutical and Medicinal Chemistry **45%** (45 items), Organic Pharmaceutical and Medicinal Chemistry **45%** (45 items), Qualitative Pharmaceutical Chemistry **10%** (10 items).
- **Modules 2–6**: the official TOS sub-areas are verified from PRC summaries, but exact item counts per sub-area were not printed in accessible summaries. **Per-topic weights in `topics.json` for `PCOG`, `PPRAC`, `PCOL`, `PCEUT`, and `PQAQC` are our estimates** (summing to 100 per module; `practice` counts sum to 1,000 proportional to module weights: 200 / 150 / 175 / 150 / 175 / 150).

## 5. Visual and calculation items on the PhLE **[S, 2]**

The PhLE is a paper-and-pencil MCQ exam where calculations must be solved quickly with basic/non-programmable scientific functions, and visual/data-interpretation items test applied recognition rather than pure recall:

- **Pharmaceutical Calculations (`PPRAC`, `PCHEM`, `PCEUT`, `PCOL`)**:
  - *Compounding & dispensing (`PPRAC`)*: alligation alternate and medial, ratio/proportion, percentage strength (w/w, w/v, v/v), density/specific gravity conversions, pediatric/BSA dosing, IV drip rates (`gtt/min`, `mL/h`), milliequivalents (`mEq`), osmolarity (`mOsmol/L`), and isotonicity (sodium chloride equivalents / `E`-values).
  - *Physical & chemical calculations (`PCHEM`, `PCEUT`)*: pH/pOH, Henderson-Hasselbalch buffer ratios, equilibrium constants ($K_a$, $K_{sp}$), HLB (Hydrophile-Lipophile Balance) surfactant blending, chemical kinetics / shelf-life ($t_{90}$, $t_{1/2}$ for zero- and first-order degradation).
  - *Pharmacokinetics (`PCOL`)*: elimination rate constant ($k_e$), half-life ($t_{1/2}$), volume of distribution ($V_d$), total/renal clearance ($Cl = k_e \times V_d$), AUC/bioavailability ($F$), loading and maintenance doses, and Cockcroft-Gault creatinine clearance adjustments.
  - *Assay stoichiometry (`PQAQC`, `PCHEM`)*: titrimetric back-titrations, normality/molarity assay percent purity, and Beer-Lambert law ($A = \varepsilon bc$) absorbance-concentration problems.
- **Visual, structural, and data-interpretation items**:
  - *Chemical structures (`PCHEM`, `PCOG`)*: functional group identification, structure-activity relationships (SAR) of drug scaffolds (e.g., $\beta$-lactams, sulfonamides, steroids, sympathomimetics), Phase I/II metabolic site prediction, and natural product classification (alkaloids, glycosides, terpenoids).
  - *Prescriptions & labels (`PPRAC`, `PCEUT`)*: interpreting Latin abbreviations (`sig.`), spotting therapeutic/physical/chemical incompatibilities, identifying invalid or incomplete dangerous-drug prescriptions (RA 9165), and auxiliary label selection.
  - *Spectra, chromatograms, and curves (`PQAQC`, `PCEUT`, `PCOL`)*: interpreting UV-Vis/IR absorption bands, HPLC/GC/TLC chromatograms (retention time, $R_f$, peak area/resolution), dissolution profiles, phase diagrams, and plasma concentration-time curves ($C_{\max}$, $T_{\max}$, MEC/MTC).
  - *Qualitative & microbiological tests (`PCHEM`, `PQAQC`)*: colorimetric/precipitate outcomes of cation/anion group separations, compendial limit tests (heavy metals, arsenic, chloride/sulfate), and Gram-stain/culture/sterility test interpretations.

## 6. 2024–2026 schedules & pass rates (and 2027 schedule) **[S, 2]**

Every 2024–2026 figure below is cross-checked against at least two sources (PRC release summaries + news/board-exam trackers such as `inquirer.net`, `mb.com.ph`, `prcboard.com`, `boardexams.ph`, `thesummitexpress.com`, `examspinas.com`):

| Sitting | Exam dates | Results released | Passers / Examinees | Pass rate | Top 1 |
|---|---|---|---|---|---|
| April 2024 | Apr 16–17, 2024 | Apr 23, 2024 | 1,185 / 2,147 | 55.19% | 92.85% |
| November 2024 | Nov 4–5, 2024 | Nov 8, 2024 | 2,905 / 3,778 | 76.89% | 95.47% |
| April 2025 | Apr 10–11, 2025 | Apr 15, 2025 | 1,150 / 1,907 | 60.30% | 93.50% |
| November 2025 | Nov 15–16, 2025 | Nov 21, 2025 | 3,670 / 4,555 | 80.57% | 95.47% |
| April 2026 | Apr 18–19, 2026 | Apr 22, 2026 | 1,085 / 1,895 | 57.26% | 94.65% |
| October 2026 | Oct 15–16, 2026 | Oct 21, 2026 | 3,830 / 4,944 | 77.47% | 95.97% |

*(Note: June 2025 Special Professional Licensure Examination [SPLE] in Middle East/Taiwan had 1 of 5 pass **[S]**; October 2026 also had 10 examinees withheld pending evaluation **[S]**.)*

**2027 schedule (PRC Resolution No. 2270, s. 2026)** **[2]**:
- **April 2027**: Exam **April 17–18, 2027**; filing **Jan 15 – Mar 18, 2027**; target results **April 22, 2027**.
- **October 2027**: Exam **October 25–26, 2027**; filing **Jul 27 – Sep 27, 2027**; target results **November 4, 2027**.

## 7. Still open

1. Read the full text of **Board Resolution No. 10, s. 2013** (`2013-10%20TOS%20pharmacy.pdf`) when `prc.gov.ph` or Internet Archive is reachable, to replace our estimated sub-area weights in `topics.json` for Modules 2–6 (`PCOG`, `PPRAC`, `PCOL`, `PCEUT`, `PQAQC`).
2. Confirm whether the latest PhLE sitting program explicitly cites Commission Resolution No. 1809, s. 2024 across all 6 modules or retains a basic-calculator restriction for `PPRAC`.
