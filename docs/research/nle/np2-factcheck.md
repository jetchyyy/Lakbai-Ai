# NP2 Fact-Check Report

Audited by independent medical fact-checker on 2026-12-15.

## Files Audited
- `src/data/quizzes/np2.json` (160 questions: `np2-001` to `np2-160`; answer key balanced: A=40, B=40, C=40, D=40)
- `src/data/flashcards/np2.json` (130 flashcards: `fc-np2-001` to `fc-np2-130`)
- `src/data/glossary/np2.json` (60 terms: `gl-np2-001` to `gl-np2-060`)
- `src/data/lightning/np2.json` (60 statements: `lt-np2-001` to `lt-np2-060`; 30 true / 30 false)

All items on the `docs/research/nle/np2.md` "Do not test / unsure" list (exact 2026 PhilHealth MCP peso reimbursement rates and any trick question relying on the Annex A p. 9 clerical conflation of ASD) were confirmed excluded.

---

## Findings & Fixes

| Id | Problem | Fix | Source Used |
|---|---|---|---|
| `np2-048` (`src/data/quizzes/np2.json`) | The explanation stated that under RA 10354 adult individuals do not need spousal consent to *"undergo voluntary sterilization"*, and the stem broadly asked about *"modern family planning services"*. In *Imbong v. Ochoa* (G.R. No. 204819, April 8, 2014), the Philippine Supreme Court struck down the portion of RA 10354 §23(a)(2)(i) dispensing with spousal consent for married individuals undergoing surgical reproductive health procedures (e.g., BTL or vasectomy), except in life-threatening emergencies. | Narrowed the stem and option 1 to family planning information and non-surgical contraceptives (oral contraceptive pills), and updated the explanation to accurately state the *Imbong v. Ochoa* (2014) distinction for surgical procedures. | RA 10354 §23(a)(2)(i); *Imbong v. Ochoa* (G.R. No. 204819, 2014) |
| `np2-146` (`src/data/quizzes/np2.json`) | Double-negative stem/option mismatch: the stem asked *"What should the nurse instruct the parents/caregivers NOT to do?"* while keyed option 3 read *"Do NOT induce vomiting (emesis)"*. | Changed option 3 to `"Induce vomiting (emesis)"` so it directly and grammatically answers what caregivers must NOT do. | Hockenberry & Wilson, *Wong's Nursing Care of Infants and Children* |

---

## Computations Re-Checked
All clinical and dosage computations across `quizzes/np2.json`, `flashcards/np2.json`, and `lightning/np2.json` were re-done and verified accurate:
- **Naegele's rule (`np2-001`, `np2-002`, `fc-np2-002`, `lt-np2-003`):**
  - `np2-001`: LMP July 18, 2025 → −3 mos (April) + 7 days (25) + 1 yr (2026) = **April 25, 2026** (verified).
  - `np2-002`: LMP Feb 10, 2026 → +9 mos (Nov) + 7 days (17), same year = **November 17, 2026** (verified).
  - `fc-np2-002`: LMP Oct 10, 2025 → −3 mos (July) + 7 days (17) + 1 yr (2026) = **July 17, 2026** (verified).
  - `lt-np2-003`: LMP June 10, 2025 → −3 mos (March) + 7 days (17) + 1 yr (2026) = **March 17, 2026** (`isTrue: true`, verified).
- **GTPAL (`np2-003`):** Current pregnancy (G+1) + term boy at 39 wks (T=1, L+1) + twins at 34 wks (P=1 event, L+2) + miscarriage at 10 wks (A=1) = **G4 T1 P1 A1 L3** (verified).
- **McDonald's rule (`np2-006`):** Fundal height 26 cm (within 20–31 wks) ≈ **26 weeks** (verified).
- **Menstrual cycle ovulation (`np2-082`):** 32-day cycle − 14-day luteal phase = **Day 18** (verified).
- **Genetics probabilities (`np2-092`, `np2-096`):** Autosomal recessive `Aa × Aa` → **25%** affected (`np2-092`, verified); X-linked recessive carrier mother `X^a X` × unaffected father `XY` → **50%** of sons affected (`np2-096`, verified).
- **APGAR scoring (`np2-113`, `np2-114`):**
  - `np2-113`: Acrocyanosis (1) + HR 128 (2) + cough/grimace (2) + active flexion (2) + vigorous cry (2) = **9** (verified).
  - `np2-114`: Pale/blue overall (0) + HR 88 (1) + slight grimace (1) + some flexion (1) + slow/irregular resp (1) = **4 (moderate distress)** (verified).
- **Infant weight milestones (`np2-117`):** Birth weight 3.2 kg → doubles at 5–6 mos (**6.4 kg**), triples at 12 mos (**9.6 kg**) (verified).
- **Pediatric dosage (`np2-160`):** `8 mg/kg × 22 kg = 176 mg`; `(176 mg × 5 mL) / 200 mg = 4.4 mL` (verified).

---

## Writers' Uncertainty Lists Verification

### From `docs/research/nle/np2-writer-notes-quizzes.md`
| Id | Claim | Status | Verification / Source |
|---|---|---|---|
| `np2-003` | Twins count as 1 preterm birth event (`P1`) and 2 living children (`L2`). | **Verified** | Standard Pillitteri / NLE GTPAL convention counts delivery events for T/P and individual surviving children for L. |
| `np2-008` | DOH antenatal care uses 8 ANC contacts in a 1-2-5 pattern across trimesters. | **Verified** | Matches WHO 2016 ANC model (12, 20, 26, 30, 34, 36, 38, 40 weeks) adopted by DOH; generic DOH MNCHN/ANC citation is appropriate without an invented AO number. |
| `np2-038` | RA 10028 grants paid lactation breaks of ≥40 minutes per 8-hour working period. | **Verified** | Confirmed against RA 10028 (Expanded Breastfeeding Promotion Act of 2009): compensable breaks not less than 40 minutes for every 8-hour working period, in addition to meal breaks. |
| `np2-048` | Under RA 10354, adult individuals do not require spousal consent for modern FP services. | **Fixed** | *Imbong v. Ochoa* (2014) requires spousal consent for married individuals undergoing surgical RH procedures (BTL/vasectomy) except in emergencies, while preserving access without spousal consent for FP information and non-surgical methods. Stem and explanation updated accordingly. |
| `np2-058` | Hydatidiform mole post-evacuation requires 1 year of serial hCG monitoring and avoiding pregnancy for 1 year. | **Verified** | Confirmed as the standard Pillitteri / NLE board-exam teaching. |
| `np2-116` | RA 9709 Universal Newborn Hearing Screening performed before discharge or within the first 3 months of life. | **Verified** | Confirmed against RA 9709 (Universal Newborn Hearing Screening and Intervention Act of 2009): before discharge for hospital births, within first 3 months for out-of-hospital births. |
| `np2-158` | Emergency appendectomy for a 15-year-old minor with unreachable parents proceeds under the emergency exception. | **Verified** | Confirmed under Philippine medical ethics, *parens patriae*, and RA 8344 / RA 10932 emergency stabilization principles. |

### From `docs/research/nle/np2-writer-notes-study.md`
| Id | Claim | Status | Verification / Source |
|---|---|---|---|
| `fc-np2-008` | 8 ANC contacts week schedule: up to 12, 20, 26, 30, 34, 36, 38, 40 weeks. | **Verified** | Matches WHO 2016 ANC 8-contact schedule (1-2-5 pattern across trimesters). |
| `fc-np2-010` | Hemoglobin cutoffs for anemia in pregnancy: `<11 g/dL` (1st/3rd trimester), `<10.5 g/dL` (2nd trimester). | **Verified** | Matches CDC / ACOG / classic WHO trimester-specific hemodilution thresholds. |
| `fc-np2-012` | Recommended total gestational weight gain of 11.5–16 kg for normal pre-pregnancy BMI (18.5–24.9). | **Verified** | Matches IOM / National Academy of Medicine singleton pregnancy guidelines. |
| `fc-np2-034`, `lt-np2-018` | RA 10028 paid lactation breaks ≥40 minutes per 8-hour workday. | **Verified** | Confirmed against RA 10028. |
| `fc-np2-052` | RhoGAM given at 28 weeks gestation and within 72 hours postpartum. | **Verified** | Standard Pillitteri / ACOG RhD prophylaxis schedule. |
| `fc-np2-063`, `gl-np2-029` | Puerperal sepsis/morbidity defined as fever ≥38.0°C on any 2 of the first 10 days postpartum excluding the first 24 hours. | **Verified** | Matches Joint Commission on Maternal Welfare / *Williams Obstetrics* / Pillitteri definition. |
| `fc-np2-099` | RA 9709 UNHS before discharge or within first 3 months for out-of-hospital births. | **Verified** | Confirmed against RA 9709. |
| `fc-np2-128`, `lt-np2-059` | Mandatory reporting of suspected child abuse within 48 hours under RA 7610 / child protection rules. | **Verified** | Confirmed against RA 7610 / PD 603 reporting rules (48-hour mandate to DSWD/police). |
| `fc-np2-129`, `lt-np2-060` | RA 10354 §7 minor consent exception when the minor is already a parent or has had a miscarriage. | **Verified** | Confirmed verbatim against RA 10354 Section 7. |
| `fc-np2-130` | Pediatric assent typically obtained starting at ≥7 years of age. | **Verified** | Confirmed against Hockenberry & Wilson (*Wong's Nursing Care of Infants and Children*) and AAP guidelines. |

---

## Validation
`python3 scripts/validate-cert-content.py NP2 all`:
```
quizzes: 160 questions
study: 130 flashcards, 60 glossary, 60 lightning
OK
```
