# PCEUT writer notes: Pharmaceutics & Jurisprudence (Module 5)

*Written 2026-12-26.* PRC PhLE weight: **17.5%**. Covers Manufacturing Pharmacy, Pharmaceutical Dosage Forms, Physical Pharmacy, Excipients, and Pharmaceutical Jurisprudence & Ethics.

## Physical Pharmacy (Formulas & Concepts)

- **Noyes-Whitney (Dissolution Rate):**
  $$\frac{dC}{dt} = \frac{D \cdot S}{h}(C_s - C)$$
  ($D$ = diffusion coefficient, $S$ = surface area, $h$ = diffusion layer thickness, $C_s$ = saturation solubility). Micronization increases $S$.
- **Stokes' Law (Sedimentation Rate in Suspensions):**
  $$v = \frac{d^2 (\rho_s - \rho_0) g}{18 \eta}$$
  Reduce sedimentation by decreasing particle diameter $d$ (most effective, $d^2$), increasing viscosity $\eta$ of suspending medium, or matching densities.
- **Shelf-Life & Arrhenius Equation (Stability):**
  - Zero-order: $C = C_0 - k_0 t$; $t_{1/2} = \frac{C_0}{2k_0}$; $t_{90} = \frac{0.1 C_0}{k_0}$.
  - First-order: $\ln C = \ln C_0 - k_1 t$; $t_{1/2} = \frac{0.693}{k_1}$; $t_{90} = \frac{0.105}{k_1}$.
  - **Arrhenius:** $k = A e^{-E_a / (RT)}$ or $\log\frac{k_2}{k_1} = \frac{E_a}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ ($R = 8.314\text{ J/mol}\cdot\text{K} = 1.987\text{ cal/mol}\cdot\text{K}$).
  - **Q10 rule:** $t_{90(T_2)} = t_{90(T_1)} / Q_{10}^{\Delta T / 10}$ (typical $Q_{10} \approx 2\text{–}4$).
- **HLB System (Griffin):** Scale 1–20. Antifoaming (1–3), W/O emulsifiers (3–6), Wetting agents (7–9), O/W emulsifiers (8–18), Detergents (13–15), Solubilizers (15–18).
  - $\text{HLB}_{\text{mix}} = f_A \text{HLB}_A + f_B \text{HLB}_B$ (where $f_A + f_B = 1$).
  - Spans (sorbitan esters) = lipophilic (low HLB, W/O); Tweens (polysorbates) = hydrophilic (high HLB, O/W).
- **Rheology:** Newtonian (water, simple syrups; constant viscosity) vs Non-Newtonian: Pseudoplastic (shear-thinning: gums/polymers), Dilatant (shear-thickening: high-solid pastes), Plastic (Bingham bodies: requires yield value—flocculated suspensions, ointments), Thixotropic (isothermal gel-sol-gel recovery on standing).
- **Colligative Properties & Osmolality:** Vapor pressure lowering, boiling point elevation, freezing point depression ($\Delta T_f = K_f m i$, water $K_f = 1.86\,^\circ\text{C}\cdot\text{kg/mol}$), osmotic pressure ($\Pi = M R T i$).
- **Classic Traps:** Using $t_{1/2}$ formula for $t_{90}$ ($0.105/k_1$, NOT $0.693/k_1$); forgetting $^\circ\text{C} \rightarrow \text{K}$ in Arrhenius; Span (low HLB) vs Tween (high HLB); flocculated suspensions settle *fast* to a *high* sediment volume and are *easily redispersed* (deflocculated settle slowly and form a hard cake).

## Dosage Forms, Excipients & Manufacturing

- **Tablets & Excipients:**
  - **Diluents/Fillers:** Lactose (Maillard browning with primary amines!), MCC (Avicel—also dry binder/disintegrant), mannitol (chewables, negative heat of solution).
  - **Binders:** PVP (povidone), HPMC, starch paste, acacia.
  - **Disintegrants:** Starch (5–10%), superdisintegrants (croscarmellose sodium, sodium starch glycolate, crospovidone).
  - **Lubricants vs Glidants:** Lubricants (Mg stearate—hydrophobic, **over-blending delays dissolution**, reduces die-wall friction); Glidants (colloidal $\text{SiO}_2$/Cab-O-Sil, talc—improve powder flow).
- **Tablet Defects:** **Capping** (top separates—air entrapment, worn punch, insufficient binder), **Lamination** (horizontal layers), **Picking** (sticking to punch face—excess moisture/low melting point), **Mottling** (unequal color distribution), **Chipping** (edges break).
- **Tablet Coating:** Sugar coating steps (*Seal → Subcoat → Syrup/Smooth → Color → Polish*); Film coating (HPMC/HPC for immediate release; CAP, PVAP, Eudragit L/S for **enteric** coating—insoluble in gastric pH, dissolves at $\text{pH} \ge 5.5\text{–}7$).
- **Capsules:** Hard gelatin (#000 largest to #5 smallest; #00–#5 common for humans; #0 $\approx 0.68\text{ mL}$); Soft gelatin (plasticizer: glycerin/sorbitol; for oils/liquids).
- **Semisolids & Suppositories:** Ointment bases—Oleaginous (petrolatum, white ointment), Absorption (lanolin, Aquaphor), Emulsion (W/O cold cream; O/W hydrophilic ointment), Water-soluble (PEG). Suppository bases—Cocoa butter (*Theobroma oil*, melts at $30\text{–}35\,^\circ\text{C}$, **polymorphism** $\alpha, \beta, \beta', \gamma$—overheating yields unstable low-melting $\alpha$ form; chloral hydrate/phenol lower melting point), PEG/glycerinated gelatin (dissolve in rectal fluid).
- **Parenterals & Sterilization:**
  - **Moist heat (autoclave):** $121\,^\circ\text{C}$ ($250\,^\circ\text{F}$), 15 psi, 15–20 min (*Geobacillus stearothermophilus* biological indicator).
  - **Dry heat:** $160\text{–}170\,^\circ\text{C}$ for 2 h (*Bacillus atrophaeus*); **depyrogenation** at $250\,^\circ\text{C}$ for 30–60 min.
  - **Filtration:** $0.22\,\mu\text{m}$ for bacteria (*Brevundimonas diminuta*); **Gas (EtO):** *B. atrophaeus*; **Radiation:** *Bacillus pumilus*.
  - **Containers:** Type I (borosilicate glass, parenterals), Type II (treated soda-lime, acidic/neutral parenterals), Type III (regular soda-lime, dry powders/oils), Type NP (non-parenteral).

## Philippine Pharmacy Jurisprudence & Ethics

- **RA 10918 (Philippine Pharmacy Act of 2016, repealed RA 5921):** Defines scope of pharmacy practice, requires RLP presence in Category A/B establishments, 3-strikes rule/refresher course after 3 failed PhLE attempts, CPD requirement for PIC/renewal.
- **RA 9165 (Comprehensive Dangerous Drugs Act of 2002):** PDEA enforcement; **S-licenses** (S1 = retailer, S2 = prescriber, S3 = wholesaler/distributor, S4 = manufacturer, S5 = importer/exporter); **Yellow Prescription (DOH Triplicate)**—original to pharmacy, duplicate to patient, triplicate to prescriber; valid for 30 days, **no refills**, partial filling rules, record in Dangerous Drugs Book (retained 1–2 yr per PDEA/DOH).
- **RA 6675 (Generics Act of 1988):** Mandatory generic name on prescriptions (brand optional). **Violative** (generic missing → do NOT fill), **Erroneous** (brand & generic don't match → do NOT fill), **Impossible** (generic illegible/non-existent → do NOT fill).
- **RA 9502 (Cheaper Medicines Act of 2008):** Parallel importation, compulsory licensing, Maximum Retail Price (MRP/MDRP).
- **RA 3720 as amended by RA 9711 (FDA Act of 2009):** LTO (establishment) & CPR (product); **RA 8203** (Special Law on Counterfeit Drugs).
- **RA 10611 (Food Safety)**, **RA 7432 / 9994 (Expanded Senior Citizens Act: 20% discount + 12% VAT exemption)**, **RA 10754 (PWD: 20% discount + 12% VAT exemption)**, **RA 8423 (TAMA—PITAHC)**.
- **Classic Traps:** Violative vs Erroneous vs Impossible prescriptions under RA 6675 (all three must NOT be dispensed, report/inform); Biological indicator for autoclave (*G. stearothermophilus*) vs dry heat/EtO (*B. atrophaeus*); Type I vs Type II glass; S2 (prescriber) vs S1 (retail pharmacy).

## Recommended Visual / Figure Types

- `plot`: Rheograms (shear stress vs shear rate for Newtonian, pseudoplastic, dilatant, plastic/Bingham, thixotropic) or zero- vs first-order degradation curves.
- `diagram`: Tablet defect illustrations (capping, lamination, picking) or sterile cleanroom ISO air-pressure cascade.
- `prescription`: Sample Philippine prescription with RA 6675 / RA 9165 compliance flaws for legal-dispensing decision questions.
