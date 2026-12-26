# PQAQC writer notes: Quality Assurance / Quality Control (Module 6)

*Written 2026-12-26.* PRC PhLE weight: **15%**. Covers QA/QC, USP Compendial Tests, Drug Testing & Instrumentation, and Microbiology & Public Health.

## Analytical Chemistry & Titrimetry (QA/QC)

- **Normality ($N$) & Equivalents:** $N = M \times f$ ($f$ = $\text{H}^+/\text{OH}^-$ transferred or $e^-$ transferred in redox).
  - Titration: $N_1 V_1 = N_2 V_2$; $\% \text{ Purity} = \frac{V_{\text{titrant}} \times N_{\text{titrant}} \times \text{mEq wt}}{\text{Sample wt (g)}} \times 100$.
  - **Primary Standards:** KHP (potassium hydrogen phthalate, for bases), $\text{Na}_2\text{CO}_3$ (for acids), $\text{As}_2\text{O}_3$ / $\text{K}_2\text{Cr}_2\text{O}_7$ / $\text{Na}_2\text{C}_2\text{O}_4$ (redox), $\text{CaCO}_3$ (EDTA).
- **Titration Types & Indicators:**
  - **Acid-Base:** Methyl orange ($\text{pH } 3.1\text{–}4.4$, strong acid–weak base), Phenolphthalein ($\text{pH } 8.3\text{–}10.0$, weak acid–strong base).
  - **Non-aqueous:** For very weak acids/bases; glacial acetic acid + perchloric acid ($\text{HClO}_4$) with crystal violet for weak bases; DMF/ethylenediamine + sodium methoxide for weak acids.
  - **Argentometric (Precipitation):** **Mohr** ($\text{AgNO}_3$, $\text{K}_2\text{CrO}_4$ indicator, brick-red $\text{Ag}_2\text{CrO}_4$, neutral pH); **Volhard** (back titration with $\text{KSCN}$, $\text{Fe}^{3+}$ indicator, acidic pH); **Fajans** (adsorption indicator, e.g., dichlorofluorescein).
  - **Complexometric (EDTA):** $\text{Ca}^{2+}/\text{Mg}^{2+}$ with Eriochrome Black T (wine-red → blue) at pH 10 ($\text{NH}_4\text{Cl}/\text{NH}_4\text{OH}$ buffer).
  - **Redox:** Permanganometry ($\text{KMnO}_4$ self-indicating), Iodimetry (direct with $\text{I}_2$) vs Iodometry (indirect, liberated $\text{I}_2$ titrated with $\text{Na}_2\text{S}_2\text{O}_3$, starch indicator added near endpoint).
  - **Karl Fischer (Water Content):** $\text{I}_2 + \text{SO}_2 + \text{CH}_3\text{OH} + \text{base}$ ($1\text{ mol }\text{I}_2 : 1\text{ mol }\text{H}_2\text{O}$).
  - **Kjeldahl (Nitrogen/Protein):** Digestion ($\text{H}_2\text{SO}_4$) → Distillation ($\text{NH}_3$ into boric acid) → Titration.

## USP Compendial Tests (Exact Limits & Sample Sizes)

- **USP <905> Uniformity of Dosage Units (Weight Variation / Content Uniformity):**
  - Acceptance Value: $\text{AV} = |M - \bar{X}| + k \cdot s$.
  - **Stage 1 ($n = 10$):** $k = 2.4$, pass if $\text{AV} \le L_1$ ($L_1 = 15.0$).
  - **Stage 2 ($n = 30$, add 20):** $k = 2.0$, pass if $\text{AV} \le 15.0$ AND no individual unit outside $[1 \pm 0.01 L_2]M$ ($L_2 = 25.0$, i.e., $0.75M\text{–}1.25M$).
- **USP <1216> Tablet Friability:**
  - Sample: $\approx 6.5\text{ g}$ whole tablets if unit mass $\le 650\text{ mg}$; **10 whole tablets** if $> 650\text{ mg}$.
  - Drum: $25 \pm 1\text{ rpm}$ for **100 revolutions** (4 min).
  - Limit: Weight loss $\mathbf{\le 1.0\%}$, no cracked/cleaved/broken tablets.
- **USP <701> Disintegration:**
  - Basket-rack assembly, $37 \pm 2\,^\circ\text{C}$, 29–32 cycles/min.
  - Uncoated tablets: 6 tablets (if 1–2 fail, test 12 more; $\ge 16/18$ must pass), typically $\le 30\text{ min}$. Enteric-coated: intact in simulated gastric fluid (1 h), disintegrates in simulated intestinal fluid.
- **USP <711> Dissolution:**
  - Apparatus 1 (Basket, usually capsules/floating) vs Apparatus 2 (Paddle, usually tablets).
  - **S1 ($n = 6$):** Every unit $\ge Q + 5\%$.
  - **S2 ($n = 12$ cumulative):** Average $\ge Q$, no unit $< Q - 15\%$.
  - **S3 ($n = 24$ cumulative):** Average $\ge Q$, $\le 2$ units $< Q - 15\%$, no unit $< Q - 25\%$.
- **USP <85> Bacterial Endotoxins (LAL):** *Limulus* amebocyte lysate (gel-clot, turbidimetric, chromogenic); replaces rabbit pyrogen test <151>.
- **Classic Traps:** Friability 100 revolutions (NOT 100 rpm); Dissolution S1 requires $Q + 5\%$ for *each* unit (NOT average $\ge Q$); Content uniformity vs Weight variation ($\ge 25\text{ mg}$ and $\ge 25\%$ drug ratio allows weight variation for uncoated/film-coated tablets).

## Instrumentation & Drug Testing

- **Beer-Lambert Law (UV-Vis Spectrophotometry):**
  $$A = \varepsilon b c = \log_{10}\left(\frac{I_0}{I}\right) = 2 - \log_{10}(\%T)$$
  ($\varepsilon$ = molar absorptivity $\text{L/mol}\cdot\text{cm}$, $b$ = path length cm, $c$ = concentration mol/L; or $A_{1\%}^{1\text{ cm}}$). Valid only at low concentrations (deviations at high $c$ or polychromatic light).
- **Chromatography (HPLC / GC / TLC):**
  - **TLC Retention Factor:** $R_f = \frac{\text{distance traveled by solute}}{\text{distance traveled by solvent front}}$ ($0 < R_f < 1$).
  - **HPLC Resolution ($R_s$):** $R_s = \frac{2(t_{R2} - t_{R1})}{W_1 + W_2}$ (target $R_s \ge 1.5\text{–}2.0$); Capacity factor $k' = \frac{t_R - t_0}{t_0}$; Theoretical plates $N = 16\left(\frac{t_R}{W}\right)^2$; Tailing factor $T = \frac{W_{0.05}}{2f}$ (USP $\le 2.0$).
  - **Normal-phase** (polar stationary [silica], nonpolar mobile; nonpolar elutes first) vs **Reversed-phase** (nonpolar stationary [C18/ODS], polar mobile [water/MeOH/ACN]; polar elutes first).
- **Spectroscopy:** **IR** (functional groups: $-\text{OH}$ broad $3200\text{–}3600\text{ cm}^{-1}$, $\text{C=O}$ sharp $1680\text{–}1750\text{ cm}^{-1}$); **AAS** (elemental/heavy metals); **MS** ($m/z$ molecular weight & fragmentation); **NMR** (chemical shift $\delta$, spin-spin splitting $n+1$ rule).
- **Drug Testing (Dangerous Drugs Screening vs Confirmatory):** Screening = Immunoassay (EMIT, ELISA, lateral flow); Confirmatory = **GC-MS** or **LC-MS/MS**.

## Microbiology & Public Health

- **Gram-Positive vs Gram-Negative:** Gram+ (thick peptidoglycan, teichoic acid → **purple** with crystal violet); Gram− (thin peptidoglycan + outer LPS/endotoxin membrane → **pink/red** with safranin).
- **Key Pathogens & Sterility:** *Staphylococcus aureus* (catalase+, coagulase+, MRSA); *Streptococcus pyogenes* (catalase−, $\beta$-hemolytic, bacitracin-sensitive); *Pseudomonas aeruginosa* (oxidase+, blue-green pyocyanin, contaminant in eye drops); *Clostridium botulinum/tetani* (obligate anaerobe, spore-forming); *Mycobacterium tuberculosis* (acid-fast, Ziehl-Neelsen).
- **Public Health & Epidemiology:**
  - **Incidence** (new cases / population at risk) vs **Prevalence** (existing cases / total population).
  - **Sensitivity** $= \frac{\text{TP}}{\text{TP} + \text{FN}}$ (rule out: SNOUT); **Specificity** $= \frac{\text{TN}}{\text{TN} + \text{FP}}$ (rule in: SPIN).
  - **Vaccination / Cold Chain:** Store most vaccines at **$2\text{–}8\,^\circ\text{C}$** (do NOT freeze toxoids/Hep B/IPV—shake test detects freeze damage); OPV/varicella/MMR freezer-stable.

## Recommended Visual / Figure Types

- `plot`: UV-Vis Beer-Lambert calibration curve ($A$ vs $c$), HPLC chromatogram (calculating $R_s$, $N$, or $k'$), or acid-base titration curve with indicator pH range.
- `table`: USP <711> dissolution S1/S2/S3 pass/fail decision table with raw unit % dissolved data.
- `diagram`: Gram-staining step sequence or 2×2 epidemiology contingency table (Sensitivity, Specificity, PPV, NPV).
