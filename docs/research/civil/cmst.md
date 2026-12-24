# CMST writer notes: math, surveying, transportation, construction

*Researched 2026-12-24.*

**Tags.** **[2]** two independent secondary sources; **[W]** one secondary source, or "[W] memory": not checked against any source in this research. Verify every [W] memory value before an item depends on it. Untagged formulas are standard mathematics. Source **OEP** = chapters under https://open-exam-prep.com/study-guides/ph-prc-civil-engineering .

**Editions.** No source says which AASHTO or DPWH editions the Board uses; **low confidence**. OEP writes highway items on AASHTO policy, which Philippine guidelines draw on **[W]**. DPWH Standard Specifications (Blue Book) Vol. II, 2013 is the usual construction reference **[W]** memory; the Highway Safety Design Standards and DPWH design guidelines were not read. Give every design constant in the stem.

Each topic is 5 items. SI units unless said.

## Calculus and analytic geometry
- Area ∫(y_top − y_bot)dx; disk π∫y²dx; shell 2π∫xy dx; Pappus V = 2πr̄A. Max/min: y' = 0, sign of y''. Related rates: differentiate, then substitute.
- Lines: m1·m2 = −1; distance |Ax1+By1+C|/√(A²+B²). Conic: B² − 4AC. Law of sines and cosines; clock hands gain 5.5°/min.
- **Types:** optimisation, related rates, area or volume, locus. **Wrong:** wrong limits; degrees in calculus; lower curve not subtracted; substituting before differentiating. **Figure:** `plot`.

## Differential equations
- Separable; linear y' + Py = Q with μ = e^∫P dx; exact if ∂M/∂y = ∂N/∂x. Growth/decay x = x0·e^kt; cooling T = Tm + (T0 − Tm)e^−kt; mixing dQ/dt = in − out·Q/V(t).
- Constant coefficients: roots of the auxiliary equation (real, repeated e^rx(C1+C2x), complex e^αx(C1cos βx + C2 sin βx)). Laplace basics.
- **Wrong:** constant volume assumed; constant of integration dropped; wrong sign of k; repeated root without x. **Figure:** none or `plot`.

## Probability and statistics
- Mean, median; sample s uses n − 1. Binomial C(n,k)p^k q^(n−k); Poisson e^−λ λ^k/k!; normal z = (x − μ)/σ (give table values); standard error σ/√n. Regression b = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²); r, R².
- **Wrong:** "at least" vs "exactly"; n vs n−1; complement missed; one vs two tails. **Figure:** `plot`.

## Numerical methods
- Bisection; Newton x1 = x − f/f'; secant; Gauss elimination and Gauss-Seidel; Lagrange interpolation; trapezoidal h/2(y0 + 2Σ + yn); Simpson 1/3 h/3(y0 + 4Σodd + 2Σeven + yn), even number of intervals; central difference error O(h²).
- **Wrong:** 4 and 2 weights swapped; one extra or missing iteration; intervals counted as points. **Figure:** `plot`.

## Physics for engineers
- v² = v0² + 2as; incline sliding down a = g(sin θ − μ cos θ); pulled up T = mg(sin θ + μ cos θ) + ma; W = ½k(x2² − x1²); KE ½mv²; impulse–momentum; restitution e; projectile; simple harmonic T = 2π√(m/k); Archimedes; heat Q = mcΔT.
- **Wrong:** sin/cos swapped; friction or ma term dropped; km/h not converted. **Figure:** `plot` (no free-body type; `beam`/`truss` only if it truly fits).

## Engineering economy
- F = P(1+i)^n; effective rate (1 + r/m)^m − 1. F/A = ((1+i)^n − 1)/i; P/A = ((1+i)^n − 1)/(i(1+i)^n); (A/P) = (A/F) + i. Annuity due ×(1+i). Gradient P = (G/i)[((1+i)^n − 1)/(i(1+i)^n) − n/(1+i)^n].
- EUAC = P(A/P) − S(A/F) + O&M; capitalised cost P + A/i + R/((1+i)^k − 1); B/C (incremental); rate of return; break-even.
- Depreciation: straight line (C − S)/n; sum-of-years; double declining 2/n on book value, not below salvage; sinking fund.
- **Wrong:** salvage sign; A/P used on salvage; nominal used as effective; off-by-one period. **Figure:** none or `plot`.

## Surveying and layout
- Taping: temperature αL(T − Ts), α ≈ 11.6×10⁻⁶/°C; pull (P − Ps)L/AE; sag w²L³/24P² (subtract); slope ≈ h²/2s. Tape too long: add when measuring, subtract when laying out **[W]** OEP.
- Levelling: HI = elev + BS; elev = HI − FS. Curvature and refraction h = 0.0675K² m (K km) **[W]** OEP. Weighted mean, weights ∝ 1/distance for level lines.
- Traverse: lat = D cos θ, dep = D sin θ; compass rule proportional to length; transit rule proportional to |lat|, |dep|; DMD: 2A = |Σ DMD·lat|. Coordinates: ½|Σ(x_i·y_{i+1} − x_{i+1}·y_i)|.
- Stadia: H = K·s·cos²θ + C cos θ; V = ½K·s·sin 2θ + C sin θ.
- Simple curve: T = R tan(I/2), E = R(sec(I/2) − 1), M = R(1 − cos(I/2)), long chord 2R sin(I/2), length πRI/180 = 20I/D. 20 m arc basis D = 1145.916/R **[W]** OEP; chord basis R = 10/sin(D/2). Compound and reverse curves: PCC, PRC.
- Vertical parabola: y = elev PC + g1x + (g2 − g1)x²/2L; high/low point x = g1L/(g1 − g2); offset at PI (g2 − g1)L/8 (grades as decimals).
- Spiral: θs = Ls/2R; offset x³/(6R·Ls); shift Ls²/24R; Ls = 0.036K³/R (K km/h) **[W]** memory.
- Earthwork: average end area L(A1 + A2)/2; prismoidal L(A1 + 4Am + A2)/6; prismoidal correction L(c1 − c2)(w1 − w2)/12; borrow pit A(Σh1 + 2Σh2 + 3Σh3 + 4Σh4)/4. Mass diagram: freehaul, overhaul.
- **Wrong:** correction sign; lat/dep swapped; area not halved; arc vs chord degree; percent grade not divided by 100; Am taken as the mean of end areas.
- **Figure:** `survey` (`traverse`, `horizontal-curve`, `vertical-curve`).

## Highway engineering
- SSD = vt + v²/(2g(a/g ± G)) = 0.278Vt + V²/(254(f ± G)) (V km/h). t = 2.5 s **[2]** OEP and US DOT manuals; a = 3.4 m/s² **[W]** OEP (AASHTO value). PH problems often give f instead.
- Superelevation e + f = V²/127R; R_min = V²/127(e_max + f_max) **[W]** OEP.
- Crest curve, S < L: L = A·S²/(100(√2h1 + √2h2)²), A in percent **[W]** memory; sag headlight rule L = AS²/(120 + 3.5S) **[W]** memory. Give eye and object heights.
- Flexible pavement SN = a1D1 + a2D2m2 + a3D3m3 (D in inches) **[W]** OEP. Load equivalence ≈ (axle/80 kN)⁴ **[W]** OEP. Rigid: Westergaard, radius of relative stiffness l = [Eh³/12(1 − μ²)k]^¼.
- Drainage, rational method Q = CiA/360 (i mm/h, A ha) **[W]** OEP.
- **Wrong:** grade sign; reaction distance left out; km/h not converted; friction and superelevation confused; layer depth in mm with inch coefficients. **Figure:** `survey` (curves), `plot`.

## Transportation engineering
(Planning, traffic, airports, ports, bridges.)
- q = u·k; Greenshields u = uf(1 − k/kj), q_max = uf·kj/4; space-mean speed = harmonic mean ≤ time-mean speed; PHF = V/(4·V15); LOS A–F **[W]** OEP (PHF: [W] memory).
- Four steps: generation, distribution, mode choice, assignment; gravity model; logit share e^U_m/Σe^U; Wardrop user equilibrium **[W]** OEP. M/M/1: ρ = λ/μ, Lq = ρ²/(1 − ρ).
- Runway length corrections (ICAO): +7% per 300 m elevation, +1% per °C above standard, +10% per 1% effective gradient **[W]** memory.
- Road classes under PD 17; right of way RA 10752, amended by RA 12289 (2025) **[W]** OEP.
- **Wrong:** time-mean used for space-mean; kj/2 and uf/2 mixed; correction factors added instead of compounded. **Figure:** `plot`.

## Construction materials
- Deformed bar mass ≈ d²/162 kg/m; 400×200 CHB: 12.5 per m² before waste; cement ASTM C150, admixtures C494, rebar A615 **[W]** OEP. PNS 49 is the Philippine rebar standard **[W]** memory.
- Water–cement ratio up → strength down; curing; admixture types; steel, wood, asphalt properties. 1 board foot = t(in)·w(in)·L(ft)/12.
- **Wrong:** waste factor forgotten; nominal vs dressed lumber; diameter squared omitted. **Figure:** none.

## Quantity surveying
- Concrete m³, formwork m² of contact, rebar kg, masonry m² or pieces; unit price = direct cost + indirect costs and profit + VAT **[W]** OEP.
- Philippine take-off factors per m³ by mix class (40 kg bags: AA 12, A 9, B 7.5, C 6, with about 0.5 m³ sand and 1.0 m³ gravel) **[W]** memory; prefer to give factors in the stem.
- **Wrong:** both faces of formwork missed; laps and waste ignored; VAT on the wrong base. **Figure:** `section`.

## Construction management and principles
- CPM: forward and backward pass; TF = LS − ES = LF − EF; FF = ES_successor − EF. PERT te = (a + 4m + b)/6, σ² = ((b − a)/6)², add variances on the critical path **[W]** OEP. Crashing: cheapest cost slope on the critical path first.
- Earned value: CPI = EV/AC, SPI = EV/PV **[W]** OEP.
- Contracts and ethics: RA 544; Civil Code art. 1723 (15-year collapse liability, action within 10 years of collapse) **[W]** OEP; government procurement is now RA 12009 (2024), replacing RA 9184 **[W]** OEP; building permit PD 1096 **[W]** OEP; contractor licence PCAB (RA 4566) **[W]** memory.
- **Wrong:** total and free float swapped; adding standard deviations; crashing a non-critical activity. **Figure:** none (describe the network in words).

## Construction trades and specialties
- Traps and vents; uPVC cold water and drainage, CPVC/PPR hot water; tempered vs laminated glass; paint system order **[W]** OEP. Plumbing RA 1378, electrical RA 7920, Fire Code RA 9514 **[W]** OEP.
- **Types:** pick the material, sequence or trade. **Wrong:** near-miss materials and steps in the wrong order. **Figure:** none.

## Construction equipment and methods
- Trucks needed = truck cycle / loading time. Output per hour = capacity × fill factor × 60 × efficiency / cycle (min). Bank, loose, compacted: swell and shrinkage factors. Crane capacity from the load chart at the working radius, including hook block and rigging **[W]** OEP.
- Formwork, falsework, balanced cantilever, incremental launching, vertical drains **[W]** OEP.
- **Wrong:** bank and loose volume mixed; efficiency omitted; fraction of a truck rounded the wrong way. **Figure:** none or `plot`.

## Construction safety and health
- RA 11058 (2018): employer duties, free PPE, right to refuse unsafe work; fines up to ₱100,000 per day until corrected **[W]** OEP. Implementing rules DO 198-18, revised by DO 252 s. 2025 **[W]** OEP: check which text an item follows.
- DOLE DO 13 (1998), construction: safety and health program per project; harness and lifeline at 6 m or more on unguarded surfaces; program cost as a separate pay item; 40-hour basic course plus 16 hours yearly **[W]** OEP.
- **Wrong:** cost shared with the worker; wrong height or hours. **Figure:** none.
