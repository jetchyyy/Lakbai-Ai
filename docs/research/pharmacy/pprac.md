# PPRAC writer notes: Practice of Pharmacy (Module 3)

*Written 2026-12-26.* PRC PhLE weight: **17.5%**. Covers Compounding & Dispensing Pharmacy, Clinical/Hospital Pharmacy, and Pharmaceutical Calculations.

## Conventions & Unit Conversions

- **Apothecary / Household / Metric (standard PhLE values):**
  - $1\text{ gr (grain)} = 64.8\text{ mg}$ (or $65\text{ mg}$; $60\text{ mg}$ often used for nitroglycerin/phenobarbital/codeine—check stem or options).
  - $1\text{ oz (avoirdupois)} = 28.35\text{ g}$; $1\text{ oz (apothecary)} = 31.1\text{ g}$; $1\text{ lb (avoirdupois)} = 454\text{ g} = 16\text{ oz}$; $1\text{ kg} = 2.2\text{ lb}$.
  - $1\text{ fl oz} = 29.57\text{ mL}$ ($\approx 30\text{ mL}$); $1\text{ pt} = 473\text{ mL}$ ($\approx 480\text{ mL}$); $1\text{ gal} = 3{,}785\text{ mL}$.
  - $1\text{ tsp} = 5\text{ mL}$; $1\text{ tbsp} = 15\text{ mL}$.
  - **Temperature:** $^\circ\text{F} = 1.8(^\circ\text{C}) + 32$; $\text{K} = ^\circ\text{C} + 273.15$.

## Pharmaceutical Calculations (High-Yield Formulas)

- **Percentage & Ratio Strength:**
  - $\% \text{ w/v} = \frac{\text{g solute}}{100\text{ mL solution}}$; $\% \text{ w/w} = \frac{\text{g solute}}{100\text{ g total}}$; $\% \text{ v/v} = \frac{\text{mL solute}}{100\text{ mL solution}}$.
  - Ratio $1:X$ means $1\text{ g}$ (or $1\text{ mL}$) in $X\text{ mL}$ (or $X\text{ g}$). E.g., $1:1000 = 0.1\% = 1\text{ mg/mL}$; $1:10{,}000 = 0.01\% = 0.1\text{ mg/mL}$.
  - $\text{ppm} = \text{mg/L} = \mu\text{g/mL} = 1\text{ g per }10^6\text{ mL}$.
- **Dilution & Alligation:**
  - $C_1 V_1 = C_2 V_2$ (for w/v or v/v; for w/w use $Q_1 C_1 = Q_2 C_2$).
  - **Alligation alternate:** Place higher % ($H$) top-left, lower % ($L$) bottom-left, desired % ($D$) center → parts of $H = D - L$, parts of $L = H - D$. (For pure water/diluent base, $L = 0\%$).
- **Pediatric Dosing Formulas:**
  - **Young's Rule** (ages 1–12 yr): $\text{Dose} = \frac{\text{Age (yr)}}{\text{Age (yr)} + 12} \times \text{Adult Dose}$.
  - **Fried's Rule** (infants < 2 yr): $\text{Dose} = \frac{\text{Age (months)}}{150} \times \text{Adult Dose}$.
  - **Clark's Rule** (weight): $\text{Dose} = \frac{\text{Weight (lb)}}{150} \times \text{Adult Dose}$ (or $\frac{\text{Weight (kg)}}{68\text{ or }70} \times \text{Adult Dose}$—use lb/150 unless metric specified).
  - **BSA Rule (Mosteller):** $\text{BSA (m}^2) = \sqrt{\frac{\text{Height (cm)} \times \text{Weight (kg)}}{3600}}$; $\text{Pediatric Dose} = \frac{\text{Child BSA (m}^2)}{1.73\text{ m}^2} \times \text{Adult Dose}$.
- **Isotonicity Calculations:**
  - **Freezing point depression:** Blood/tears $\Delta T_f = 0.52\,^\circ\text{C}$ ($\equiv 0.9\%\text{ NaCl}$). $\%\text{ NaCl needed} = \frac{0.52 - (\Delta T_{f,1\%} \times C_{\%})}{0.58}$ (since $1\%\text{ NaCl}$ has $\Delta T_f = 0.58\,^\circ\text{C}$).
  - **Sodium Chloride Equivalent ($E$-value):**
    - Grams of NaCl equivalent to drug $= W_{\text{drug}} \times E$.
    - Grams of NaCl to add $= (0.009 \times V_{\text{mL}}) - \sum (W_i \times E_i)$.
    - If another agent (e.g., boric acid, dextrose) is used to adjust tonicity: $\text{Grams agent} = \frac{\text{NaCl deficit}}{E_{\text{agent}}}$.
  - **White-Vincent Method:** $V_{\text{iso (mL)}} = W_{\text{drug (g)}} \times E \times 111.1$ (since $1\text{ g NaCl}$ makes $111.1\text{ mL}$ isotonic solution). Dissolve drug in $V_{\text{iso}}$ purified water, then q.s. to final volume with isotonic vehicle.
  - **Sprowls Method:** Uses pre-calculated $V_{\text{iso}}$ for $0.3\text{ g}$ of drug (to make $30\text{ mL}$ of $1\%$ solution).
- **Milliequivalents (mEq), Millimoles (mmol) & Milliosmoles (mOsmol):**
  - $\text{mEq} = \frac{\text{mg} \times \text{valence}}{\text{MW (g/mol)}}$.
  - $\text{mOsmol} = \frac{\text{mg}}{\text{MW}} \times i$ (where $i$ = number of dissociated particles; e.g., $\text{NaCl } i \approx 2$, $\text{CaCl}_2\ i \approx 3$, dextrose $i = 1$).
- **IV Flow Rate & Infusion:**
  - $\text{Rate (gtt/min)} = \frac{\text{Volume (mL)} \times \text{Drop factor (gtt/mL)}}{\text{Time (min)}}$. Standard macrodrip = 10, 15, or 20 gtt/mL; microdrip = 60 gtt/mL.
- **Classic Traps:** Mixing lb and kg in Clark's rule; forgetting valence in mEq ($\text{Ca}^{2+} = 2$, $\text{Mg}^{2+} = 2$, $\text{SO}_4^{2-} = 2$); forgetting $i$ in mOsmol; using $V_{\text{total}}$ instead of remaining volume in alligation; applying $0.9\%$ NaCl to *total* volume instead of subtracting drug's NaCl equivalent.

## Compounding & Dispensing Pharmacy

- **Prescription Parts:** Superscription ($\text{R}_\text{x}$), Inscription (ingredients & quantities), Subscription (compounding instructions to pharmacist, e.g., *M. ft. ung.*), Signatura (Sig: directions to patient), Prescriber info (name, address, PRC/PTR/S2 if applicable).
- **Common Latin Abbreviations:** *a.c.* (before meals), *p.c.* (after meals), *h.s.* (at bedtime), *q.d.* / *o.d.* (once daily—avoid *q.d.* on ISMP Do-Not-Use list!), *b.i.d.* (2×/day), *t.i.d.* (3×/day), *q.i.d.* (4×/day), *q.o.d.* (every other day), *p.r.n.* (as needed), *stat* (immediately), *aa* (of each), *q.s. ad* (sufficient quantity up to), *o.u.* (both eyes), *o.d.* (right eye), *o.s.* (left eye), *a.u./a.d./a.s.* (ears).
- **Dispensing & Counseling:** Auxiliary labels ("Shake well" for suspensions, "Take with food" for NSAIDs/metformin/itraconazole, "Empty stomach" for levothyroxine/alendronate/PPIs/ampicillin, "Avoid alcohol" for metronidazole/tinidazole/cefotetan, "Photosensitivity" for tetracyclines/fluoroquinolones/amiodarone).
- **Compounding Techniques:** Trituration (comminution + mixing), Levigation (wetting powder with non-solvent liquid like mineral oil/glycerin on ointment slab), Pulverization by intervention (camphor/menthol + alcohol/ether), Geometric dilution (potent drug + equal bulk of diluent, doubling each step).
- **USP <795> Nonsterile & <797> Sterile Compounding:** BUD (Beyond-Use Date) for nonsterile: nonaqueous $\le 6\text{ months}$ (or earliest ingredient exp), water-containing oral $\le 14\text{ days}$ refrigerated, water-containing topical/dermal $\le 30\text{ days}$ (per classic USP <795> rules; note 2023 revision uses water activity $a_w$—state basis if tested). ISO Class 5 (LAFW/BSC) inside ISO Class 7 buffer room.

## Clinical & Hospital Pharmacy

- **Hospital Pharmacy & Formulary:** P&T (Pharmacy and Therapeutics) Committee manages the hospital formulary (PNF—Philippine National Formulary). Distribution systems: Unit-dose (24-h supply, lowest medication error rate), Individual prescription, Floor stock (ward stock—highest error/pilferage risk).
- **Clinical Monitoring & Labs:**
  - **Cockcroft-Gault CrCl:** $\text{CrCl (mL/min)} = \frac{(140 - \text{Age}) \times \text{IBW (kg)}}{72 \times \text{SCr (mg/dL)}} \times (0.85\text{ if female})$.
  - **IBW:** Male $= 50 + 2.3(\text{height in inches} - 60)$; Female $= 45.5 + 2.3(\text{height in inches} - 60)$.
  - **INR:** Warfarin target usually $2.0\text{–}3.0$ ($2.5\text{–}3.5$ for mechanical heart valves).
  - **HbA1c:** $< 5.7\%$ normal, $5.7\text{–}6.4\%$ prediabetes, $\ge 6.5\%$ diabetes; target $< 7.0\%$ for most nonpregnant adults.
- **Medication Errors & Look-Alike/Sound-Alike (LASA):** Tall Man lettering (e.g., *hydrALAZINE* vs *hydrOXYzine*, *predniSONE* vs *prednisoLONE*); ISMP High-Alert meds (insulin, heparin/warfarin, concentrated electrolytes like $\text{KCl}$, opioids, chemotherapy).

## Recommended Visual / Figure Types

- `prescription` / `label`: Sample Philippine prescription (checking RA 6675 generic compliance, Latin sig translation, or error detection) or auxiliary/dispensing label.
- `table`: TPN/IV electrolyte order table for mEq, mOsmol, and drip-rate calculations, or alligation grid diagram.
- `flow_diagram`: Hospital unit-dose dispensing workflow or sterile compounding ISO classification layout.
