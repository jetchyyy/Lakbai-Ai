# Mock Board 6 — NP1 Slice B (`b06-np1-b`) Writer Notes

All 50 items (`np1-s11` to `np1-s20`) were written against `docs/research/nle/np1.md`, `docs/research/nle/np1-factcheck.md`, and `docs/research/nle/overview.md`, avoiding all items on the NP1 "do not test / unsure" list.

## Claims Flagged for Fact-Check Verification

| Item ID | Claim | Source |
|---|---|---|
| `np1-s11-4` | Suspected cholera is Category I (immediately notifiable within 24 hours) under RA 11332 / PIDSR, whereas typhoid/paratyphoid fever is Category II (weekly notifiable). | RA 11332 / DOH PIDSR Manual of Procedures |
| `np1-s14-1` | With 2 prior Td doses 3 years ago, a pregnant client receives Td3 (never restarting the series), conferring at least 5 years of maternal protection. | DOH National Immunization Program (NIP) Maternal Td Schedule |
| `np1-s14-2` | Garantisadong Pambata dosing: 100,000 IU Vitamin A only for 6–11 months; 200,000 IU Vitamin A + Albendazole 400 mg single dose for 12–59 months. | DOH Garantisadong Pambata Guidelines |
| `np1-s15-1` | Under RA 10354 §7, minors (<18 years) require written parental/guardian consent to access modern family planning methods unless already a parent or having had a miscarriage. | RA 10354 (RPRH Act) §7 |
| `np1-s15-5` | Progestin-only pills (POPs) have a strict 3-hour window; taking a pill >3 hours late requires a backup contraceptive method for 48 hours. | DOH Family Planning Clinical Standards / WHO SPR |
| `np1-s18-1` | Under PD 856, pit latrines and septic tanks must be sited at least 25 meters away and downhill from any shallow well or drinking water source. | PD 856 (Sanitation Code of the Philippines) |

## Validation
- `python3 scripts/validate-board-slice.py NP1 src/data/mockBoards/parts/b06-np1-b.json --hard 0.45 --hard-max 0.60 --easy-max 5` -> `OK` (10 situations, 50 items, 54% hard, combo 10, prio 9).
