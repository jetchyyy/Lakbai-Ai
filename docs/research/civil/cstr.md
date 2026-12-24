# CSTR writer notes: structural analysis and design

*Researched 2026-12-24.*

**Tags.** Code values are tagged **[2]** (two independent secondary sources) or **[W]** (one secondary source, or "[W] memory": not checked against any source in this research). Verify every [W] memory value before an item depends on it. Untagged formulas are standard mechanics. No code text was read; everything is paraphrased.

**Editions.** NSCP 2015 (7th ed., Vol. 1); concrete follows ACI 318M-14, steel follows AISC 360-10 **[W]**. Fairly sure this is what exam practice uses; **not confirmed** that the Board says so. Do not use ACI 318-19 shear equations. Older review problems use NSCP 2001/2010 working-stress or 0.75ρb limits, so name the code and method in the stem. SI units: N, mm, MPa; kN, m.

Sources: **OEP** = chapters under https://open-exam-prep.com/study-guides/ph-prc-civil-engineering ; **GERTC** = https://sites.google.com/view/gertcvideos/home/gertc-online-reference/structural-engineering/steel-design/tension-members

## Statics and dynamics of rigid bodies (9)

- ΣFx = 0, ΣFy = 0, ΣM = 0 (kN, kN·m). Varignon: M of resultant = Σ moments of parts.
- Friction F ≤ μN; wedge; belt T1/T2 = e^(μβ) (β in rad).
- Centroid x̄ = ΣAx/ΣA; parallel axis I = Ī + Ad². Cable with horizontal uniform load: H = wL²/8d, T_max = √(H² + (wL/2)²).
- Dynamics: v² = v0² + 2as; ΣF = ma; work–energy; impulse = change in momentum; curved path an = v²/r.
- **Types:** reactions, cable tension, block on incline or ladder, centroid and I of a built-up shape, projectile.
- **Wrong options:** sin/cos swapped; moment arm along the member instead of perpendicular; load resultant at the wrong point; kg used as N (g = 9.81); I transferred between two non-centroidal axes.
- **Figure:** `beam`, `truss` (cables), `section` (composite shape).

## Stress, strain and mechanics of materials (9)

- σ = P/A; bearing = P/(d·t); δ = PL/AE (mm); thermal δ = αLΔT; E steel = 200 000 MPa.
- Torsion τ = Tr/J, J = πd⁴/32; θ = TL/JG (rad); shaft power P = 2πfT (W, rev/s, N·m).
- Thin cylinder: hoop pD/2t, longitudinal pD/4t.
- Bending σ = Mc/I = M/S; shear τ = VQ/Ib; rectangle τmax = 1.5V/A, solid circle 4V/3A.
- σ = P/A ± Mc/I; principal σ = (σx+σy)/2 ± √[((σx−σy)/2)² + τxy²].
- **Types:** composite bar, temperature stress, shaft design, maximum flexural or shear stress, principal stresses.
- **Wrong options:** diameter used as radius; d³ for d⁴; kN with mm without ×10³; θ left in degrees; hoop and longitudinal swapped; gross for net bearing area.
- **Figure:** `section`; `beam` for stress-in-beam items.

## Loads, beams, frames and trusses (9)

- dV/dx = −w, dM/dx = V; M max where V = 0.
- Truss: joints, or a section cutting at most 3 unknown members; determinate when m + r = 2j. Zero-force members by inspection.
- Three-hinged frame: whole-frame equilibrium plus ΣM = 0 at the internal hinge.
- NSCP 2015 strength combinations: 1.4D; 1.2D + 1.6L + 0.5(Lr or R); 1.2D + 1.6(Lr or R) + (1.0L or 0.5W); 1.2D + 1.0W + 1.0L + 0.5(Lr or R); 1.2D + 1.0E + 1.0L; 0.9D + 1.0W; 0.9D + 1.0E **[W]** OEP.
- Reinforced concrete 23.6 kN/m³ (problems often give 24: state it). Live loads: residential 1.9, office 2.4, corridor above ground floor 3.8 kPa **[W]** OEP.
- Live load reduction L = L0(0.25 + 4.57/√(K_LL·A_T)), K_LL·A_T ≥ 37.2 m² **[W]** OEP.
- Wind qz = 0.613·Kz·Kzt·Kd·V² (N/m², V m/s) **[W]** OEP.
- Static seismic base shear V = Cv·I·W/(R·T) ≤ 2.5·Ca·I·W/R; zone 4 floor 0.8·Z·Nv·I·W/R; Z = 0.4 (zone 4), 0.2 (zone 2) **[W]** OEP. Also V ≥ 0.11·Ca·I·W **[W]** memory.
- **Types:** reactions, V and M, truss member force and sense, frame reactions, governing factored load, seismic base shear.
- **Wrong options:** wrong moment centre; forgotten load on the free body; panel length used for truss height; tension/compression reversed; 1.2 and 1.6 swapped; upper or lower seismic limit not checked.
- **Figure:** `beam`, `truss`, `frame`.

## Deflection and indeterminate structures (6)

- Simple span: 5wL⁴/384EI (uniform), PL³/48EI (midspan). Cantilever: wL⁴/8EI, PL³/3EI. Fixed-fixed: wL⁴/384EI, PL³/192EI.
- Methods: double integration, moment-area, conjugate beam, virtual work.
- FEM: wL²/12 (uniform); Pab²/L², Pa²b/L² (point). Propped cantilever uniform load: prop 3wL/8, fixed moment wL²/8.
- Slope deflection: M_nf = (2EI/L)(2θn + θf − 3ψ) + FEM_nf. Moment distribution: DF = k/Σk, carry-over 1/2, far pin 3/4 stiffness.
- Degree of indeterminacy: trusses b + r − 2j; frames 3m + r − 3j − c.
- Portal method: hinges at mid-height and midspan; interior column takes twice the exterior shear.
- **Types:** superposition deflection, prop reaction, two-span support moment, portal-method forces.
- **Wrong options:** 5 dropped; fixed-end formula for simple span; L in m with I in mm⁴; DF inverted; carry-over skipped.
- **Figure:** `beam`, `frame`.

## Influence lines, moving loads and pattern loading (3)

- Müller-Breslau: remove the restraint, give a unit displacement, the shape is the influence line. Determinate: straight segments.
- Response = Σ(P·ordinate) + w·area under the line.
- Absolute maximum moment on a simple span: midspan bisects the distance between the resultant and the critical wheel.
- Pattern loading: place live load only on spans with same-sign ordinates.
- **Wrong options:** maximum taken at midspan; negative-area spans loaded; shear and moment lines confused.
- **Figure:** `beam`; `plot` for an influence line.

## Reinforced concrete: flexure (6)

- a = As·fy/(0.85f'c·b); Mn = As·fy(d − a/2); c = a/β1; εt = 0.003(dt − c)/c.
- β1 = 0.85 for f'c ≤ 28 MPa, minus 0.05 per 7 MPa above, not below 0.65 **[W]** OEP.
- φ = 0.90 when εt ≥ 0.005; 0.65 (tied) or 0.75 (spiral) when compression-controlled; linear between **[2]** OEP and search excerpts of NSCP 421.2. Transition, tied: 0.65 + 0.25(εt − εty)/(0.005 − εty), εty = fy/Es (ACI 318-14 form, [W] memory); with εty = 0.002 it matches OEP.
- As,min = max(√f'c/4fy, 1.4/fy)·bw·d **[W]** OEP.
- ρb = (0.85f'c·β1/fy)·600/(600 + fy). Design: Rn = Mu/(φbd²); ρ = (0.85f'c/fy)(1 − √(1 − 2Rn/0.85f'c)).
- T-beam flange overhang each side of an interior beam: least of 8hf, half the clear distance, ln/8 **[W]** OEP.
- Doubly reinforced: f's = 600(c − d')/c ≤ fy.
- **Types:** φMn, required As, a or εt, T-beam, compression steel yield check.
- **Wrong options:** φ omitted; h for d; lever arm d − a; a used as c; β1 not reduced; f's assumed to yield.
- **Figure:** `section` with `bars` and `d`.

## Reinforced concrete: shear, torsion and development (3)

- φ = 0.75 **[2]** OEP, search excerpts of NSCP 421.2.
- Vc = 0.17λ√f'c·bw·d (N), Vs = Av·fyt·d/s **[2]** OEP and the ACI 318-14 form reported by other pages; λ = 1.0 normal weight.
- s_max = min(d/2, 600) when Vs ≤ 0.33√f'c·bw·d, else min(d/4, 300); Vs ≤ 0.66√f'c·bw·d; fyt ≤ 420 MPa; Av,min = 0.062√f'c·bw·s/fyt ≥ 0.35·bw·s/fyt **[W]** OEP.
- Critical section d from the face of support when the reaction compresses the end **[W]** OEP.
- Torsion threshold Tth = 0.083λ√f'c·Acp²/pcp; At/s = Tu/(φ·2Ao·fyt), Ao = 0.85Aoh; spacing ≤ ph/8, 300 **[W]** OEP.
- Development, tension, clear spacing and cover met: ld = fy·ψt·ψe·db/(2.1λ√f'c) for ≤ 20 mm bars, /1.7 for ≥ 22 mm; ≥ 300; ψt = 1.3 for top bars. Hook ldh = 0.24fy·ψe·db/(λ√f'c) ≥ max(8db, 150) **[W]** OEP.
- **Wrong options:** one stirrup leg; Vs = Vu − Vc (φ forgotten); Vc ignored; s_max not applied; top-bar factor missed.
- **Figure:** `section` with `stirrups`; `beam` for Vu.

## Reinforced concrete: columns and footings (9)

- Tied: φPn,max = 0.80φ[0.85f'c(Ag − Ast) + fy·Ast], φ = 0.65. Spiral: 0.85, φ = 0.75. 0.01 ≤ ρg ≤ 0.08 **[W]** OEP (spiral factor 0.85: [W] memory).
- Tie spacing ≤ 16db, 48d_tie, least dimension **[W]** OEP.
- Spiral ρs ≥ 0.45(Ag/Ach − 1)f'c/fyt **[W]** memory.
- Footing area from service load and net allowable pressure; strength checks use factored pressure qu **[W]** OEP.
- One-way shear at d from the column face; two-way at d/2. Two-way vc = least of 0.33, 0.17(1 + 2/β), 0.083(2 + αs·d/bo), each × λ√f'c; αs = 40/30/20 **[W]** memory.
- Piles under a cap: P_i = P/n ± Mx·y_i/Σy² ± My·x_i/Σx².
- **Types:** axial capacity, tie or spiral spacing, footing size, punching shear, pile loads.
- **Wrong options:** 0.80 omitted; gross area not reduced by Ast; factored load used for footing size; two-way checked at d; self-weight and soil not deducted.
- **Figure:** `section` (column), `soil` with `footing`, `connection`-style plan is not suitable for piles (describe in words).

## Prestressed concrete (6)

- f = −P/A ± P·e·y/I ∓ M·y/I (state the sign convention). Load balancing: w = 8Pe/L² (parabolic tendon).
- Immediate losses: elastic shortening, anchorage seating, friction. Time-dependent: creep, shrinkage, relaxation **[W]** OEP.
- ES = n·fcgp (pretensioned, n = Es/Eci); slip loss = Es·Δ/L; friction P = P0·e^−(μα + Kx).
- Strand Grade 270: fpu = 1860 MPa **[W]** OEP.
- Concrete stress limits (ACI 318-14): transfer compression 0.60f'ci, tension 0.25√f'ci (higher at simple-span ends); service compression 0.45f'c sustained, 0.60f'c total; uncracked class tension ≤ 0.62√f'c **[W]** memory.
- **Wrong options:** sign of the eccentricity term; immediate vs long-term loss mixed; e measured from the bottom face; span not squared.
- **Figure:** `beam`, `section`.

## Steel and timber beams and columns (6)

- Columns: Fe = π²E/(KL/r)²; if KL/r ≤ 4.71√(E/Fy), Fcr = 0.658^(Fy/Fe)·Fy, else 0.877Fe; φc = 0.90, Ω = 1.67 **[W]** OEP.
- K (theory): fixed-fixed 0.5, fixed-pin 0.7, pin-pin 1.0, fixed-free 2.0 (design values are higher, 0.65/0.8/1.0/2.1: [W] memory).
- Compact braced beam Mn = Fy·Zx, φb = 0.90; Lp = 1.76ry√(E/Fy); Vn = 0.6Fy·Aw·Cv **[W]** memory.
- Beam-column: if Pr/Pc ≥ 0.2, Pr/Pc + (8/9)(Mrx/Mcx + Mry/Mcy) ≤ 1; else Pr/2Pc + ΣM ratios ≤ 1 **[W]** memory.
- Older ASD problems (NSCP 2001): Fb = 0.66Fy compact, Fv = 0.40Fy **[W]** memory. Name the code.
- Timber (NSCP 2015 ch. 6, allowable stress) **[W]** OEP: fb = 6M/bd², fv = 1.5V/bd (shear may be taken d from support), Δ by elastic formulas; give all allowable stresses in the stem.
- **Wrong options:** weak-axis r ignored; wrong K; S for Z; elastic/inelastic branch swapped; 8/9 omitted.
- **Figure:** `section` (`wide-flange`, `box`, `rect`).

## Tension members and connections (6)

- φPn = min(0.90Fy·Ag, 0.75Fu·Ae); Ae = U·An; ASD Ω = 1.67 and 2.00 **[2]** OEP, GERTC and search excerpts.
- NSCP 2015: for net area, hole width = **nominal hole + 2 mm** **[2]** GERTC, OEP. For standard holes up to 24 mm bolts the hole is bolt + 2 mm, so deduct bolt + 4 mm **[W]** OEP. State in the stem which width is given. (1.6 mm belongs to the older code.)
- Zigzag: wn = w − Σdh + Σs²/4g **[2]** GERTC, OEP. U = 1 − x̄/L; flat plate bolted across its whole width U = 1.0 **[W]** OEP. Splice plates: An ≤ 0.85Ag **[W]** GERTC (NSCP 510.4).
- Block shear Rn = 0.6Fu·Anv + Ubs·Fu·Ant ≤ 0.6Fy·Agv + Ubs·Fu·Ant, φ = 0.75 **[W]** OEP.
- Bolt Rn = Fnv·Ab; A325 Fnv = 372 (threads in shear plane), 469 (excluded); φ = 0.75 **[W]** OEP. Bearing/tearout 1.2lc·t·Fu ≤ 2.4d·t·Fu **[W]** OEP.
- Fillet weld φRn = 0.75(0.60F_EXX)(0.707w)L, × (1 + 0.5 sin^1.5 θ) **[W]** OEP.
- Eccentric bolt group (elastic): Rd = P/n; Rtx = M·y/Σr², Rty = M·x/Σr²; add as vectors.
- A36: Fy = 248, Fu = 400 MPa **[W]** OEP.
- **Wrong options:** s²/4g omitted; only the straight path; only one limit state; φ values swapped; double shear missed; torsion and direct shear added as scalars; leg size used as throat.
- **Figure:** `connection`.

## Construction materials testing and mix design (3)

- Slump cone 300 mm high, 200 base, 100 top, 3 layers × 25 strokes (ASTM C143) **[W]** OEP.
- Cylinder f'c = P/A; splitting T = 2P/(πLD) (ASTM C496); beam modulus of rupture PL/bd² (third-point) (**[W]** OEP for C496).
- Cores adequate: average of 3 ≥ 0.85f'c, none < 0.75f'c **[W]** OEP. Strength acceptance: every average of 3 consecutive tests ≥ f'c, no test below f'c − 3.5 MPa (f'c ≤ 35) **[W]** OEP.
- Mix: absolute volume = mass/(SG × 1000); adjust water for aggregate moisture and absorption.
- Fineness modulus = Σ cumulative % retained (150 µm up)/100 **[W]** OEP.
- **Wrong options:** radius/diameter slip; moisture correction with the wrong sign; pan included in fineness modulus.
- **Figure:** usually none.

## Check of the NSCP provisions in pilot items (2026-12-24)

| Item | Provision used | Result |
|---|---|---|
| cstr-006 | a, φMn; φ = 0.90; εt ≥ 0.005 tension-controlled | **Consistent [2].** εt = 0.0101, φMn = 218.5 kN·m recomputed. |
| cstr-007 | φ = 0.75; Vc = 0.17λ√f'c·bw·d; s = Av·fyt·d/Vs; s_max = d/2 | φ and Vc **consistent [2]**; spacing limit **[W]**. Vc = 121.4 kN, s = 113 mm recomputed; Vs = 171.9 kN < 0.33√f'c·bw·d = 235.7 kN, so d/2 applies. |
| cstr-008 | 0.90FyAg, 0.75FuAe, s²/4g, hole width | **Consistent [2].** 571 kN recomputed. The stem gives the 24 mm width, so no hole rule is assumed. An = 1904 mm² is under 0.85Ag = 2244 mm². |

No pilot item needs a change. None of this was read in the NSCP itself.

Second sources (besides OEP): φ = 0.90, 0.75 and the 0.005 limit come from search-result excerpts of pages quoting NSCP 421.2, not opened. Vc: the ACI 318-14 row (2λ√f'c·bw·d in US units) in https://docs.google.com/document/d/e/2PACX-1vQ14igzUIJ-Rxcv_bWcSHK2WUS2TUzLHekB-_v5JgeKt5s7MUguuLAg_u0DTw5EKy-EnHgJVlFQaeqc/pub . Net area and tension limit states: GERTC, opened.
