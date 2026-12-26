# PCHEM writer notes: Pharmaceutical Chemistry (Module 1)

*Written 2026-12-26.* PRC PhLE weight: **20%** (highest single-module weight). Covers Inorganic Pharmaceutical/Medicinal Chemistry, Organic Pharmaceutical/Medicinal Chemistry, and Qualitative Pharmaceutical Chemistry. Passing rule (RA 10918): GWA ≥ 75%, no module < 50%.

## Conventions & Core Constants

- **pH / pOH / $K_w$:** $\text{pH} + \text{pOH} = 14.00$ at $25\,^\circ\text{C}$ ($K_w = 1.0 \times 10^{-14}$). Strong acids/bases: complete dissociation; weak acids/bases: $\text{pH} = \frac{1}{2}(\text{p}K_a - \log C)$ for weak acid, $\text{pOH} = \frac{1}{2}(\text{p}K_b - \log C)$ for weak base.
- **Henderson-Hasselbalch:**
  - Weak acid: $\text{pH} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{HA}]}$; fraction ionized $f_i = \frac{1}{1 + 10^{\text{p}K_a - \text{pH}}}$.
  - Weak base: $\text{pH} = \text{p}K_a + \log\frac{[\text{B}]}{[\text{BH}^+]}$ (using $\text{p}K_a$ of conjugate acid, $\text{p}K_a + \text{p}K_b = 14$); $f_i = \frac{1}{1 + 10^{\text{pH} - \text{p}K_a}}$.
- **pH-partition hypothesis:** Un-ionized (lipophilic) form crosses membranes. Weak acids absorb better in stomach (low pH), trap/excrete in alkaline urine ($\text{NaHCO}_3$ alkalinizes urine for salicylate/phenobarbital toxicity); weak bases absorb better in intestine, excrete in acidic urine ($\text{NH}_4\text{Cl}$/ascorbic acid).
- **Redox & Nernst:** $E = E^\circ - \frac{0.0592}{n}\log Q$ at $25\,^\circ\text{C}$; $\Delta G^\circ = -nFE^\circ$ ($F = 96{,}485\text{ C/mol}$).

## Inorganic Pharmaceutical Chemistry

- **Group IA (Alkali Metals):** $\text{Li}^+$ (bipolar disorder, narrow TI $0.6\text{–}1.2\text{ mEq/L}$, nephrogenic DI, teratogen Ebstein anomaly); $\text{Na}^+$ (extracellular cation, fluid retention); $\text{K}^+$ (intracellular cation, cardiac arrest if IV bolus); $\text{NH}_4^+$ (systemic acidifier, expectorant, diuretic).
- **Group IIA (Alkaline Earth):** $\text{Mg}^{2+}$ (antacid $\text{Mg(OH)}_2$ causes diarrhea; $\text{MgSO}_4$ cathartic PO, anticonvulsant IV for eclampsia); $\text{Ca}^{2+}$ (antacid $\text{CaCO}_3$ causes constipation + acid rebound + milk-alkali syndrome); $\text{BaSO}_4$ (radiopaque GI contrast, insoluble—soluble $\text{Ba}^{2+}$ salts are toxic).
- **Group IIIA–VA & Transition Metals:** $\text{Al(OH)}_3$ (constipating antacid, binds phosphate/tetracyclines/fluoroquinolones); Simethicone (antifoaming, not antacid); $\text{Bi}$ subsalicylate (black tongue/stools, Reye syndrome risk); $\text{Fe}^{2+}$ (ferrous sulfate/fumarate/gluconate—absorbed better with vitamin C, black stools); $\text{ZnO}$ (astringent, topical protectant, calamine = $\text{ZnO} + 0.5\%\text{ Fe}_2\text{O}_3$); $\text{AgNO}_3$ (ophthalmia neonatorum, stains skin black); $\text{Au}$ (auranofin/gold sodium thiomalate for RA); $\text{Pt}$ (cisplatin/carboplatin—nephrotoxicity, ototoxicity).
- **Nonmetals & Halogens:** $\text{H}_3\text{BO}_3$ (boric acid—toxic if ingested/applied to abraded skin, "boiled lobster" rash); $\text{I}_2$ (Lugol's = $5\%\text{ I}_2 + 10\%\text{ KI}$ aqueous; Tincture = $2\%\text{ I}_2 + 2.4\%\text{ NaI}$ in alcohol; Povidone-iodine iodophor); $\text{NaClO}$ (Dakin's solution $0.4\text{–}0.5\%$); $\text{H}_2\text{O}_2$ (10 vol = $3\%$, 20 vol = $6\%$, catalase effervescence).
- **Antacids & Buffers:** Acid-neutralizing capacity (ANC) in mEq HCl; $\text{NaHCO}_3$ (systemic alkalosis, fast onset); $\text{Al(OH)}_3 + \text{Mg(OH)}_2$ combo balances bowel effects.
- **Classic Traps:** Confusing Lugol's (aqueous) vs iodine tincture (alcoholic); $\text{BaSO}_4$ (safe, insoluble) vs $\text{BaCl}_2$ (toxic); $\text{Fe}^{2+}$ vs $\text{Fe}^{3+}$ (ferrous is absorbed); $\text{Al}^{3+}$ constipation vs $\text{Mg}^{2+}$ diarrhea; calamine color from $\text{Fe}_2\text{O}_3$, not $\text{ZnO}$.

## Organic & Medicinal Chemistry (SARs & Functional Groups)

- **Stereochemistry & Isomerism:** Enantiomers (R/S, D/L; e.g., $S$-warfarin 3–5× more potent than $R$-warfarin; $S$-ibuprofen active; $R$-thalidomide sedative vs $S$-thalidomide teratogen—racemizes in vivo); geometric ($E/Z$, *cis/trans*, e.g., *cis*-platin active, *trans*-platin inactive); bioisosteres (tetrazole for $-\text{COOH}$ in losartan; $-\text{F}$ for $-\text{H}$ in 5-FU).
- **CNS & Autonomic SARs:**
  - **Sympathomimetics ($\beta$-phenylethylamine):** Catechol ($3,4\text{-di-OH}$) = direct $\alpha/\beta$, inactivated by COMT; resorcinol ($3,5\text{-di-OH}$, terbutaline/metaproterenol) = COMT-resistant, $\beta_2$-selective; $\alpha$-methyl (ephedrine) = MAO-resistant, oral activity; bulky $N$-alkyl (isoproterenol, salbutamol) = $\beta$-selective.
  - **Local Anesthetics:** Ester (procaine, tetracaine, benzocaine—metabolized by plasma esterases to PABA → allergy) vs Amide (lidocaine, bupivacaine, mepivacaine—2 "i"s in name, hepatic CYP metabolism, lower allergy).
  - **Opioids (4-phenylpiperidine / morphinan):** Tertiary amine + aromatic ring + quaternary carbon separated by 2-carbon chain; $N$-allyl/cyclopropylmethyl → antagonist (naloxone, naltrexone); 3-OH methylation (codeine) reduces first-pass; 3,6-diacetylation (heroin) increases BBB penetration.
  - **Benzodiazepines:** 1,4-benzodiazepine + electron-withdrawing group at C7 ($\text{-Cl}$, $\text{-NO}_2$) increases potency; 3-OH (oxazepam, lorazepam, temazepam = "LOT") undergoes direct glucuronidation (safe in liver disease); triazolo ring (alprazolam, triazolam) → short $t_{1/2}$, CYP3A4.
- **Anti-infectives & Cardiovascular SARs:**
  - **$\beta$-Lactams:** Penicillins (thiazolidine + $\beta$-lactam; bulky acyl side chain = penicillinase-resistant like methicillin/oxacillin; $\alpha$-amino = extended spectrum like ampicillin/amoxicillin); Cephalosporins (dihydrothiazine + $\beta$-lactam; 3rd gen ceftriaxone/ceftazidime cross BBB; cefotetan/cefamandole have MTT side chain → disulfiram reaction & hypoprothrombinemia).
  - **Sulfonamides:** PABA antimetabolites; para-$\text{NH}_2$ essential, $N^1$-heterocycle modulates $\text{p}K_a$ & solubility (avoid crystalluria via hydration/alkalinization).
  - **Fluoroquinolones:** 6-F (gyrase potency) + 7-piperazine (anti-Pseudomonal, CNS/GABA binding) + 3-COOH/4-keto (chelate $\text{Ca}^{2+}/\text{Mg}^{2+}/\text{Fe}^{2+}/\text{Al}^{3+}$).
  - **Statins:** HMG-CoA mimic ($\beta$-hydroxy acid; simvastatin/lovastatin are inactive lactone prodrugs).
- **Phase I & Phase II Metabolism:** Phase I (CYP450 oxidation, reduction, hydrolysis—functionalization); Phase II (glucuronidation [UGT, neonates lack → Gray baby syndrome with chloramphenicol], sulfation, acetylation [NAT2 slow vs fast acetylators → isoniazid/hydralazine/procainamide], GSH conjugation [NAPQI in acetaminophen]).
- **Classic Traps:** "Two i's" rule for amide local anesthetics (lidocaine, bupivacaine); prodrugs requiring activation (enalapril, losartan, clopidogrel, codeine, simvastatin, acyclovir, valacyclovir); Phase II reactions that increase lipophilicity (acetylation, methylation).

## Qualitative Pharmaceutical Chemistry (Identification & Spot Tests)

- **Flame Tests:** $\text{Na}^+$ (intense persistent yellow), $\text{K}^+$ (violet/lilac, masked by $\text{Na}^+$—view through cobalt glass), $\text{Li}^+$ (carmine red), $\text{Ca}^{2+}$ (brick red), $\text{Ba}^{2+}$ (apple/yellowish green), $\text{Cu}^{2+}$ (blue-green), $\text{Sr}^{2+}$ (crimson).
- **Cation/Anion Group Precipitation & Classic Tests:**
  - Group I ($\text{Ag}^+, \text{Pb}^{2+}, \text{Hg}_2^{2+}$) precipitated by dil. $\text{HCl}$.
  - $\text{Fe}^{3+} + \text{K}_4[\text{Fe(CN)}_6] \rightarrow$ Prussian blue; $\text{Fe}^{2+} + \text{K}_3[\text{Fe(CN)}_6] \rightarrow$ Turnbull's blue; $\text{Fe}^{3+} + \text{SCN}^- \rightarrow$ blood-red.
  - $\text{NH}_4^+$ + Nessler's reagent ($\text{K}_2\text{HgI}_4$) $\rightarrow$ brown/orange precipitate; $\text{NO}_3^-$ brown-ring test ($\text{FeSO}_4 + \text{H}_2\text{SO}_4$).
  - Halides with $\text{AgNO}_3$: $\text{AgCl}$ (white, soluble in $\text{NH}_4\text{OH}$), $\text{AgBr}$ (pale yellow, sparingly soluble), $\text{AgI}$ (yellow, insoluble).
- **Organic Functional Group Spot Tests:**
  - **Aldehydes vs Ketones:** Tollens' ($\text{Ag}^+/\text{NH}_3 \rightarrow$ silver mirror for aldehydes), Fehling's/Benedict's (brick-red $\text{Cu}_2\text{O}$ for reducing sugars/aliphatic aldehydes); 2,4-DNP (yellow/orange/red precipitate for both).
  - **Methyl Ketones / $2^\circ$ Methyl Alcohols:** Iodoform test ($\text{I}_2/\text{NaOH} \rightarrow \text{CHI}_3$ yellow crystals, antiseptic odor).
  - **Phenols & Enols:** $\text{FeCl}_3$ test (violet/blue/purple—e.g., salicylates, morphine, acetaminophen).
  - **Unsaturation:** $\text{Br}_2/\text{CCl}_4$ (decolorization of reddish-brown), Baeyer's ($\text{KMnO}_4$ purple → brown $\text{MnO}_2$).
  - **Primary Aromatic Amines (Sulfonamides, Procaine):** Diazotization + Bratton-Marshall (pink/magenta azo dye).
  - **Alcohols:** Lucas test ($\text{ZnCl}_2/\text{HCl}$): $3^\circ$ immediate turbidity, $2^\circ$ 5–10 min, $1^\circ$ no reaction at RT.
- **Classic Traps:** Cobalt glass filters yellow $\text{Na}^+$ flame to reveal violet $\text{K}^+$; sucrose is a **non-reducing** sugar (negative Benedict's); salicylates give violet $\text{FeCl}_3$ *without* hydrolysis, whereas aspirin needs hydrolysis first.

## Recommended Visual / Figure Types

- `structure` / `reaction_scheme`: Functional group identification, chiral center (R/S) assignment, ester vs amide local anesthetic, or prodrug activation pathway.
- `plot`: Henderson-Hasselbalch ionization fraction (% ionized vs pH) or acid-base titration curve (equivalence point, buffer region $\text{pH} = \text{p}K_a \pm 1$).
- `table` / `spot_test_card`: Flame test colors, halide solubility in $\text{NH}_4\text{OH}$, or unknown cation/functional-group qualitative flowchart.
