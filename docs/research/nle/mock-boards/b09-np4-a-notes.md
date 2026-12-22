# Mock Board 9 NP4 Slice A (`b09-np4-a.json`) — Writer Notes

| Item ID | Claim / Threshold | Source |
|---|---|---|
| `np4-s01-1` | >10% unintentional weight loss in 3 months (16.4%) + BMI 16.9 kg/m² (<17.0 kg/m²) classifies as severe malnutrition | WHO Western Pacific / Asia-Pacific BMI Guidelines; GLIM Malnutrition Criteria; Brunner & Suddarth |
| `np4-s03-5` | Diagnostic colonoscopy deferred 6–8 weeks after acute diverticulitis resolution to minimize perforation risk and rule out malignancy | AGA / ASCRS Diverticulitis Guidelines; Brunner & Suddarth |
| `np4-s04-1` | Spontaneous bacterial peritonitis (SBP) suspected with fever, abdominal tenderness, and worsening encephalopathy in cirrhotic ascites; diagnostic paracentesis (PMN ≥250 cells/mm³) + empiric IV third-generation cephalosporin | AASLD Cirrhosis & Ascites Guidelines; Brunner & Suddarth |
| `np4-s06-2` | Tolvaptan initiated in-hospital with frequent serum sodium checks and lifted fluid restriction to avoid overly rapid Na+ correction (>8–10 mEq/L/24h) | Endocrine Society Hyponatremia Guidelines; Brunner & Suddarth |
| `np4-s09-5` | Transient metallic taste post-stapedectomy due to chorda tympani nerve stretching | Brunner & Suddarth's Textbook of Medical-Surgical Nursing |
| `np4-s10-4` | Newly licensed nurses are exempted from CPD credit units on their first PRC PIC renewal cycle; subsequent 3-year renewals require 15 CPD units | RA 10912 (CPD Act of 2016); PRC Resolution No. 1146, s. 2019 |

## Validation
`python3 scripts/validate-board-slice.py NP4 src/data/mockBoards/parts/b09-np4-a.json --hard 0.45 --hard-max 0.60 --easy-max 5` → `OK` (50 items, 56% hard, combo 10, prio 12).
