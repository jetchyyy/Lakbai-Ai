# CHGE writer notes: hydraulics and geotechnical

*Researched 2026-12-24.*

**Tags.** **[2]** two independent secondary sources; **[W]** one secondary source, or "[W] memory": not checked against any source in this research. Verify every [W] memory value before an item depends on it. Untagged formulas are standard fluid and soil mechanics. Source **OEP** = chapters under https://open-exam-prep.com/study-guides/ph-prc-civil-engineering . Item counts are from the TOS as reported by OEP **[W]**.

**Editions.** Mostly code-free. Soil tests and classification follow ASTM and AASHTO (D2487, M145, D698/T99, D1557) **[W]** OEP; fairly sure. Foundation loads under NSCP 2015 ch. 3 **[W]** memory. Philippine water-demand design values: **not found**, so give them in the stem. γw = 9.81 kN/m³.

## Fluid properties (1)
- γ = ρg; SG; τ = μ du/dy; ν = μ/ρ; capillary rise h = 4σ cos θ/(γd); bulk modulus Ev = −Δp/(ΔV/V); P_abs = P_gage + P_atm.
- **Wrong:** radius for diameter; μ and ν swapped; gage and absolute mixed. **Figure:** none.

## Hydrostatic pressure, gates and dams (8)
- p = γh; F = γ·h̄·A; y_cp = ȳ + I_cg/(A·ȳ), measured along the plane; rectangle I = bL³/12. Curved surface: horizontal = force on projection, vertical = weight of liquid above (real or imaginary); circular arc resultant passes through the centre. Manometry: add γh going down.
- Pipe or tank hoop stress S = pD/2t.
- Gravity dam: FS overturning = RM/OM; FS sliding = μΣV/ΣH; e = B/2 − x̄; q = (ΣV/B)(1 ± 6e/B) if e ≤ B/6, else q_max = 2ΣV/3x̄. Uplift varies linearly heel to toe unless stated.
- **Wrong:** force at centroid; h/2 for h/3; slope length vs depth; arms from the heel; uplift ignored.
- **Figure:** `hydraulic` (`gate`), `wall`.

## Flow in pipes and open channels (6)
- Re = vD/ν; laminar f = 64/Re (Re < 2000). h_f = f(L/D)v²/2g = 0.0826fLQ²/D⁵. Manning v = (1/n)R^(2/3)S^(1/2). Hazen-Williams v = 0.849C·R^0.63·S^0.54; h_f = 10.67LQ^1.852/(C^1.852·D^4.87) **[W]** OEP. Minor h = Kv²/2g. Series: same Q, add h_f; parallel: same h_f, add Q.
- Most efficient: rectangle b = 2y; trapezoid half hexagon; triangle 90°. Specific energy E = y + Q²/2gA²; critical Q²T/gA³ = 1; rectangle yc = (q²/g)^(1/3). Jump y2/y1 = ½(√(1 + 8F1²) − 1); ΔE = (y2 − y1)³/4y1y2.
- Weirs and orifices: Q = Cd·A√2gh; rectangular weir Q = (2/3)Cd√2g·L·H^1.5; V-notch (8/15)Cd√2g·tan(θ/2)·H^2.5.
- **Wrong:** Darcy vs Fanning; wetted perimeter with depth for slant; R = y; trapezoid treated as rectangle; 2 missing in 2g.
- **Figure:** `hydraulic` (`pipes`, `channel`).

## Buoyancy, flotation and relative equilibrium (4)
- F_B = γ·V_displaced. MB = I/V_d; MG = MB ∓ GB (stable if M above G); righting moment W·MG·sin θ.
- Horizontal acceleration tan θ = a/g; inclined: tan θ = a_x/(g ± a_y); vertical p = γh(1 ± a/g). Rotation y = ω²r²/2g; paraboloid volume is half the cylinder.
- **Wrong:** total depth instead of draft; wrong axis in I; rpm not converted; sign of a_y.
- **Figure:** none (no floating-body type; `wall` only for a simple tank).

## Hydrodynamics (3)
- Force on a jet: F = ρQΔv; flat plate normal ρAv²; moving vane ρA(v − u)²(1 − cos θ) for one vane, ρQ(v − u)(1 − cos θ) for a series. Pipe bend: include pressure forces. Drag F = Cd·ρv²A/2. Water hammer: Δp = ρ·c·Δv, c = √(E_c/ρ), rapid if closure time < 2L/c.
- **Wrong:** absolute for relative velocity; deflection angle cosine sign; pressure term dropped. **Figure:** none.

## Water supply (4)
- Average demand = population × per capita; max day and peak hour = factor × average (give factors); fire flow added to max day. Population projection: arithmetic, geometric, decreasing-rate. Storage from the cumulative supply−demand curve. Pump power P = γQH/η; 1 hp = 746 W. Pipe networks: Hardy Cross ΔQ = −Σh_f/(n·Σ|h_f/Q|), n = 2 or 1.852.
- Basic hydrology: Q = CiA/360 (mm/h, ha) **[W]** OEP.
- **Wrong:** efficiency multiplied for input power; L/s and m³/day mixed; peak factor stacked on the wrong base.
- **Figure:** `hydraulic` (`pipes`), `plot`.

## Soil properties and phase relations (4)
- e = Vv/Vs; n = e/(1 + e); S·e = w·Gs; γ = Gs(1 + w)γw/(1 + e) = (Gs + Se)γw/(1 + e); γd = γ/(1 + w); γsat = (Gs + e)γw/(1 + e); γ' = γsat − γw. Relative density (e_max − e)/(e_max − e_min). PI = LL − PL; LI = (w − PL)/PI; activity = PI/% clay.
- **Wrong:** water content on total mass; n for e; moist mass used for solids volume.
- **Figure:** `soil`.

## Soil classification (2)
- USCS: ≥ 50% passing No. 200 → fine-grained; No. 4 (4.75 mm) splits gravel and sand; 5–12% fines → dual symbol; A-line PI = 0.73(LL − 20); LL 50 splits L and H. Cu = D60/D10; Cc = D30²/(D10·D60); well graded Cu ≥ 4 gravel, ≥ 6 sand, with 1 ≤ Cc ≤ 3 **[W]** OEP (Cu/Cc limits: [W] memory).
- AASHTO: granular A-1 to A-3 (≤ 35% passing No. 200), silt-clay A-4 to A-7; group index GI = (F − 35)[0.2 + 0.005(LL − 40)] + 0.01(F − 15)(PI − 10) (formula: [W] memory) **[W]** OEP.
- **Wrong:** gravel/sand decided on total instead of coarse fraction; A-line side; negative GI kept.
- **Figure:** `plot` (gradation or plasticity chart).

## Permeability and seepage (3)
- v = ki, seepage v_s = v/n; constant head k = QL/(Aht); falling head k = (aL/At)ln(h1/h2). Layers: parallel k = Σk_iH_i/ΣH; normal k = ΣH/Σ(H_i/k_i). Flow net q = kH·N_f/N_d. Critical gradient i_c = (Gs − 1)/(1 + e); FS = i_c/i_exit. Wells: unconfined Q = πk(h2² − h1²)/ln(r2/r1); confined Q = 2πkb(h2 − h1)/ln(r2/r1).
- **Wrong:** porosity omitted; series and parallel swapped; N_f and N_d inverted; log10 for ln.
- **Figure:** `soil`; `wall` for seepage under a dam.

## Stresses in soil and lateral earth pressure (6)
- σ' = σ − u; capillary zone u = −S·γw·h; upward seepage reduces σ'.
- Boussinesq point Δσ = (3Q/2πz²)[1 + (r/z)²]^(−5/2); 2:1 Δσ = P/((B + z)(L + z)); circle centre q[1 − (1 + (R/z)²)^(−3/2)]; rectangle corner by superposition (give influence factor) **[W]** OEP.
- K0 = 1 − sin φ; Ka = (1 − sin φ)/(1 + sin φ); Kp = 1/Ka (smooth vertical wall, level fill) **[W]** OEP. Cohesion: σa = Ka·γz − 2c√Ka; crack depth 2c/(γ√Ka). Coulomb for friction, batter or slope. Water below the table: add γw·h separately, soil part uses γ'.
- **Wrong:** total for effective; surcharge as a triangle; water multiplied by Ka; K0 used for Ka; 2c√Ka sign.
- **Figure:** `soil`, `wall`.

## Soil strength and slope stability (2)
- τ = c' + σ' tan φ'; σ1 = σ3·tan²(45 + φ/2) + 2c·tan(45 + φ/2); failure plane 45 + φ/2 from the major principal plane. UU: su = (σ1 − σ3)/2; unconfined su = qu/2. Vane shear su from torque. Tests: ASTM D3080, D2850, D2166 **[W]** OEP.
- Slopes: infinite dry FS = tan φ/tan β (+ c term); with seepage parallel to slope ≈ (γ'/γsat) tan φ/tan β; planar wedge (Culmann) Hcr = (4c/γ)·sin β cos φ/(1 − cos(β − φ)); stability number c/(γH).
- **Wrong:** plane angle 45 − φ/2; deviator stress used as σ1; total stress with effective parameters.
- **Figure:** `soil`, `plot` (Mohr circle).

## Compaction, consolidation and settlement (6)
- γd = γ/(1 + w); relative compaction = field γd/max γd; zero-air-voids γ = Gsγw/(1 + wGs); Proctor energy 593 (standard) and 2 693 kJ/m³ (modified) **[W]** OEP. Borrow volume: keep the mass of solids constant.
- NC: S = Cc·H/(1 + e0)·log((σ0 + Δσ)/σ0). OC below σc: use Cs; crossing σc: Cs part to σc then Cc part. Cc ≈ 0.009(LL − 10) **[W]** memory. Time t = Tv·H_dr²/cv; H_dr = H/2 if doubly drained; Tv ≈ (π/4)U² (U ≤ 60%), 1.781 − 0.933 log(100 − U%) above. mv = av/(1 + e0). Secondary Cα.
- Elastic settlement qB(1 − μ²)I/Es.
- **Wrong:** Cs/Cc swapped; total stress for σ0; full H as drainage path; ln for log.
- **Figure:** `soil`, `plot` (e–log p, compaction curve).

## Bearing capacity and foundations (1)
- Terzaghi strip cNc + qNq + 0.5γBNγ; square 1.3cNc + qNq + 0.4γBNγ; circle 1.3cNc + qNq + 0.3γBNγ **[W]** OEP (give N factors). Water table: adjust q and/or γ in the third term. q_all = q_ult/FS (state gross or net).
- Piles: Q = q_p·A_p + Σf_s·A_s; clay q_p = 9cu, f_s = α·cu **[W]** OEP. Group = smaller of n·Q·efficiency (Converse-Labarre E = 1 − θ[(n−1)m + (m−1)n]/90mn, θ = atan(d/s) in degrees) and block capacity.
- **Wrong:** strip formula for a square; FS applied to net as gross; perimeter for tip area; θ in radians.
- **Figure:** `soil` with `footing` or `pile`.
