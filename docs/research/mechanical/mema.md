# MEMA writer notes: Mathematics, Engineering Economics and Basic Engineering Sciences

*Written 2026-12-25.* Weights are the official table's (100 items; 50 easy, 31 moderate, 19 difficult). Untagged formulas are standard, written from general knowledge. **[W]** verify before use.

**The official table has no calculus, differential equations, statistics or numerical methods.** Review sites list them, but write none for boards or practice unless the owner decides otherwise; do not adapt such items from Civil or Electrical.

## Conventions

- SI; g = 9.81 m/s²; R̄ = 8.314 kJ/kmol·K; N_A = 6.022×10²³; c = 3.00×10⁸ m/s; h = 6.626×10⁻³⁴ J·s. Gas laws and radiation in kelvin. Print every material constant.
- Money in pesos; state rate, compounding and whether payments are at end or beginning of period. Calculator-friendly numbers.
- Law, code and ethics items only from `laws.md` and `code-rules.md`.

## Algebraic laws, polynomials, exponents and logarithms (15)

- Order of operations, factoring, special products, remainder and factor theorems, synthetic division, binomial term r+1 = C(n,r) a^(n−r) b^r, sum of coefficients (set variables to 1), partial fractions, ratio and variation; rules of exponents and radicals (rationalizing, extraneous roots); log product, quotient, power, change of base, exponential and log equations, growth and decay.
- Ideas: coefficient or term of an expansion; remainder; solve an exponential equation; simplify surds.
- Wrong: log(a+b) = log a + log b; (a+b)² without 2ab; extraneous root kept. Figure: `plot`.

## Quadratic and simultaneous equations (7)

- x = [−b ± √(b² − 4ac)]/2a; sum −b/a, product c/a; discriminant; two students each misread one coefficient; word problems (work, mixture, age, motion, digits); 2 and 3 unknowns.
- Ideas: recover an equation from two mistaken solvers; combined work rates; three unknowns.
- Wrong: sign of sum; the rejected negative root kept; rates added as times.

## Plane trigonometry (10)

- Degrees, radians, gons, mils (6400 per revolution); arc s = rθ; linear v = rω; right triangles; sine and cosine laws (ambiguous case); identities (Pythagorean, sum, double, half angle); elevation, depression, bearing; circular functions, period, amplitude, inverse functions.
- Ideas: height from two angles of elevation; third side and area; linear speed from rpm.
- Wrong: calculator in the wrong angle mode; second triangle missed; included angle mixed up. Figure: `picture`, `plot`.

## Analytic geometry and mensuration (12)

- Areas and volumes: prism, cylinder, cone, pyramid, frustum V = h(A₁ + A₂ + √(A₁A₂))/3, sphere, segment V = πh²(3r − h)/3, zone 2πrh, prismatoid, Pappus, regular polygon (1/4)ns² cot(π/n), ellipse πab.
- Distance, midpoint, division of a segment, slope, line forms, angle between lines, point-to-line |Ax₀ + By₀ + C|/√(A² + B²); plane to point; circle, parabola, ellipse, hyperbola, eccentricity, latus rectum, asymptotes.
- Ideas: volume of a frustum or spherical tank part; distance to a line; centre and radius; eccentricity.
- Wrong: slant vs vertical height; (h, k) signs; a² and b² swapped. Figures: `plot`, `picture`.

## Engineering economics (11)

- F = P(1 + i)ⁿ; effective rate (1 + r/m)^m − 1; continuous e^(rt). Annuity P = A[1 − (1+i)^−n]/i; F = A[(1+i)ⁿ − 1]/i; due ×(1+i); deferred; perpetuity A/i; gradient. Capitalized cost = FC + RC/[(1+i)^k − 1] + OM/i.
- Depreciation: straight line (C − S)/n; sinking fund; SYD; declining balance k = 1 − (S/C)^(1/n); double declining 2/n; units of output. Book value.
- Alternatives: present worth, annual worth, rate of return, B/C, payback; unequal lives use annual cost. Replacement: defender's current market value, sunk cost ignored. Break-even Q = F/(p − v). Accounting: assets = liabilities + equity, current ratio, income statement terms.
- Ideas: effective rate; loan payment; book value; break-even units; compare two machines by annual cost.
- Wrong: nominal used as effective; n in years with monthly rate; sunk cost included; salvage not subtracted. Figure: `plot` (cash flow).

## ME law, code, ethics and contracts (4)

- RA 8495, Philippine Mechanical Code, Code of Ethics, Obligations and Contracts (Civil Code: sources of obligations; elements consent, object, cause; void, voidable, unenforceable, rescissible). Use the rule sheets.

## Chemistry (12)

- Theory of atoms and molecules (6 items): atomic number, mass, isotopes, electron configuration, periodic trends, mole, empirical and molecular formula, gas laws. Energy and changes (1): balancing, stoichiometry, limiting reagent, ΔH. Bonding (2): ionic, covalent, metallic, polarity. Nuclear (3): alpha, beta, gamma, half-life, fission, fusion, binding energy (931.5 MeV/u).
- Also useful: molarity, pH, Faraday (F = 96,485 C/mol), water hardness, corrosion.
- Ideas: moles and mass from a balanced reaction; electron configuration; half-life remaining.
- Wrong: mass vs moles; limiting reagent ignored; alpha changes mass by 4, number by 2. Figure: `picture`.

## Physics (10)

- Waves (2): v = fλ, string v = √(T/μ), standing waves. Sound (2): β = 10 log(I/I₀), I₀ = 10⁻¹² W/m², inverse square, Doppler (state who moves), beats, v ≈ 331 + 0.6t. Heat (2): expansion, calorimetry, change of phase. Light (2): reflection, Snell, critical angle, 1/f = 1/d_o + 1/d_i, illumination I/d². Electricity and magnetism (2): Ohm, series and parallel, power, Coulomb, capacitance, F = BIL, Faraday, AC basics at 60 Hz.
- Ideas: level at double distance; image distance; final mixture temperature; standing-wave frequency.
- Wrong: dB from 20 log of intensity; Doppler signs; parallel rule swapped. Figures: `circuit`, `picture`.

## Strength of materials (9)

- Stress and strain (3): P/A, PL/AE, Hooke, Poisson, thermal stress, statically indeterminate bars. Torsion and bending (2): Tc/J, TL/JG, Mc/I, VQ/It, beam diagrams, standard deflections (printed). Tension and compression (2): composite members, thin cylinders. Combined (2): axial plus bending, Mohr's circle, principal stresses.
- Keep these basic; design versions belong to MDSP. Figures: `beam`, `section`.
- Ideas: bar elongation; shaft twist; maximum beam moment; Mohr's circle radius.

## Thermodynamics (6)

- Zeroth to third laws; system types; properties; pv = mRT; processes (pvⁿ = C: n = 0, 1, k, ∞); Q − W = ΔU closed; steady flow; Carnot η = 1 − T_L/T_H; entropy change; quality h = h_f + x h_fg. Sign: heat in and work out positive.
- Wrong: gage pressure, °C in gas law, c_p vs c_v. Figure: `cycle`.

## Fluid mechanics (4)

- Density, specific gravity, viscosity, surface tension, capillarity; p = γh; manometers; buoyancy; hydrostatic force γh̄A at center of pressure h̄ + I_g/(h̄A) (vertical); continuity; Bernoulli; Torricelli √(2gh); orifice C_d A√(2gh); Reynolds number; Darcy loss.
- Wrong: centroid used as center of pressure; diameter ratio not squared. Figures: hydraulic types, `picture`.
