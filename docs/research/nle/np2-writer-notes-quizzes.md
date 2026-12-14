# NP2 quiz bank: writer notes

File: `src/data/quizzes/np2.json` (np2-001 to np2-160, 16 per topic across 10 topics). Written 2026-12-15.

Mix: 117 problem (73.1%) / 43 theory (26.9%); 48 easy (30.0%) / 73 medium (45.6%) / 39 hard (24.4%); answer key A 40 (25.0%), B 40 (25.0%), C 40 (25.0%), D 40 (25.0%). `python3 scripts/validate-cert-content.py NP2 quizzes` prints `OK`.

Philippine DOH standards and statutes take precedence over foreign/NCLEX defaults per `docs/research/nle/overview.md` and `docs/research/nle/np2.md`: Unang Yakap / EINC (DOH AO 2009-0025), 8 ANC contacts (1-2-5 pattern), Td1–Td5 schedule, BEmONC/CEmONC signal functions, RA 9173 §28(a) OB scope, RA 9288 (Expanded NBS 24–72 hrs), RA 9709, RA 10028, RA 7600, RA 10354, RA 7610, DOH Dengue guidelines (Paracetamol only; avoid aspirin/NSAIDs), and DOH Grade 4 School-Based HPV immunization.

## Items I'm less than sure of

| Id | Claim | Source relied on |
|---|---|---|
| np2-003 | GTPAL twin convention counts twins as 1 preterm birth event (`P1`) and 2 living children (`L2`, totaling `L3` with prior term birth). | Pillitteri (*Maternal & Child Health Nursing*), standard NLE convention (memory; some clinical charts count infants rather than birth events) |
| np2-008 | DOH antenatal care uses 8 ANC contacts in a 1-2-5 pattern across trimesters; cited generically to DOH MNCHN/ANC Guidelines without an AO number. | `docs/research/nle/np2.md` §2 (exact DOH AO number for 8-contact ANC not verified) |
| np2-038 | RA 10028 grants nursing employees paid lactation breaks of not less than 40 minutes per 8-hour working period. | `docs/research/nle/np2.md` §2 (RA 10028); statutory text not re-fetched this session |
| np2-048 | Under RA 10354 (RH Law), adult individuals do not require spousal consent to access modern family planning services. | `docs/research/nle/np2.md` §2 (RA 10354); statutory text not re-fetched this session |
| np2-058 | Post-evacuation follow-up for hydatidiform mole requires 1 year of serial hCG monitoring and avoiding pregnancy for 1 year. | Pillitteri (*Maternal & Child Health Nursing*) traditional NLE standard (some newer clinical protocols shorten low-risk follow-up to 6 months) |
| np2-116 | RA 9709 Universal Newborn Hearing Screening is performed before discharge or within the first 3 months of life. | `docs/research/nle/np2.md` §2 (RA 9709); 3-month window from memory |
| np2-158 | Emergency appendectomy for a 15-year-old minor with unreachable parents may proceed under the emergency exception to parental consent. | Standard Philippine bioethics and pediatric legal principles (memory; specific statutory citation not fetched) |

## Deliberate choices

- Items on the `docs/research/nle/np2.md` "Do not test / unsure" list were excluded: exact 2026 PhilHealth Maternal Care Package (MCP) peso reimbursement rates and any trick question relying on the Annex A p. 9 clerical listing of Autism Spectrum Disorder (ASD) under neonatal/infancy congenital anomalies (np2-143 tests ASD screening/red flags accurately as a neurodevelopmental condition).
- Textbook references cite the standard textbook title without unverified chapter numbers.
- No "all of the above" or "none of the above" options are used.
