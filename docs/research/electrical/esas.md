# ESAS writer notes: Engineering Sciences and Allied Subjects

*Written 2026-12-24.* Untagged formulas are standard and were written from general knowledge, not checked against a source here. **[W] memory** = verify before use. **[2]** two sources. Code questions come **only** from `pec-rules.md`; law questions from `laws.md`.

## Conventions

- SI units; g = 9.81 m/s². Temperatures in kelvin for gas laws and radiation.
- Print every material constant (resistivity, specific heat, density, modulus, Faraday constant) in the stem.
- Money in pesos; state the interest rate period and compounding.

## Chemistry and energy sources (5)

Annex A note: solar cells, energy storage, battery, photosynthesis, renewable energy.

- Faraday: m = (M I t)/(n F), F = 96,485 C/mol. Cell emf E = E_cathode − E_anode (reduction potentials, given). Terminal V = E − Ir (discharge), E + Ir (charge). Ah capacity, Wh = V·Ah, depth of discharge. Series adds voltage, parallel adds Ah.
- PV: η = P_max/(G·A); fill factor FF = V_mp I_mp/(V_oc I_sc). Cells in series raise V, in parallel raise I; rising temperature lowers V_oc.
- Battery families: lead-acid, Li-ion, NiCd, NiMH; primary vs secondary. Anode is where oxidation occurs.
- Wrong: grams without n; hours not converted; anode and cathode swapped. Figure: `circuit`.

## Physics for engineers (15)

- Kinematics, projectiles, Newton's laws, friction, work and energy, power, momentum (elastic and inelastic, e = relative separation/approach), circular motion (a = v²/r), gravitation, rotation (τ = Iα, KE = ½Iω²), SHM (T = 2π√(m/k), 2π√(L/g)), waves (v = fλ), Doppler, sound level β = 10 log(I/I₀), optics (n₁ sin θ₁ = n₂ sin θ₂; 1/f = 1/dₒ + 1/dᵢ), thermal expansion, electrostatics basics, photon E = hf.
- Statics (friction, trusses, centroids) may appear here.
- Wrong: weight and mass mixed; momentum used where energy is lost; rpm not converted to rad/s; sine and cosine swapped on an incline. Figures: `plot`, `picture`.

## Programming, microprocessors, logic circuits, switching theory (15)

- Number bases; 1's and 2's complement (range of n bits −2^{n−1} to 2^{n−1}−1); BCD; Gray code; parity.
- Boolean laws, De Morgan, SOP/POS, K-maps with don't-cares; NAND and NOR are universal. Half and full adder, mux (2ⁿ inputs, n select lines), decoder, encoder. Flip-flops SR, JK, D, T; counters (mod N needs ⌈log₂N⌉ flip-flops); ripple vs synchronous.
- Microprocessor: ALU, registers, program counter, stack pointer; address lines n reach 2ⁿ locations; microprocessor vs microcontroller; RAM, ROM families; interrupts, DMA.
- Programming: trace short language-neutral pseudocode (loops, arrays, recursion), complexity in words. State integer division behaviour.
- Wrong: off-by-one loop bounds; complement without adding 1; XOR read as OR. Figure: `logic`.

## Materials and environmental science (5)

- Conductors, semiconductors, insulators; dielectric strength and relative permittivity; ferro-, para-, diamagnetism; hysteresis (soft vs hard materials); Curie point; superconductivity; crystal structures.
- Environment: greenhouse gases, air and water pollutants, BOD, noise, hazardous waste, PCBs in old transformer oil, SF₆ as a potent greenhouse gas.
- Philippine environmental statutes were **not** read in this research: do not test their numbers.

## Fluid mechanics (5)

p = ρgh; continuity A₁v₁ = A₂v₂; Bernoulli with losses and pump head; P = ρgQH (hydro output × η; pump input ÷ η); Re = ρvD/μ; Darcy h_f = f(L/D)v²/2g; buoyancy. Wrong: η on the wrong side; diameter for radius; gage vs absolute.

## Mechanics of deformable bodies (5)

σ = P/A; ε = δ/L; σ = Eε; δ = PL/AE; thermal δ = αLΔT; Poisson ratio; shear τ = V/A; torsion τ = Tr/J (solid J = πd⁴/32), θ = TL/GJ; shaft power P = Tω; flexure σ = Mc/I; thin vessel hoop pr/t, longitudinal pr/2t. Wrong: J vs I; single vs double shear; hoop and longitudinal swapped.

## Basic thermodynamics (5)

pV = mRT; first law Q = ΔU + W (heat in and work by the system positive; say so); processes: isothermal, isobaric, isochoric, adiabatic pV^k = C; Carnot η = 1 − T_L/T_H; refrigeration COP = Q_L/W; Rankine, Brayton, Otto, Diesel in words; heat rate (kJ/kWh) = 3600/η. Wrong: Celsius in ratios; COP treated as ≤1; sign of work.

## EE laws, ethics, safety and standards (20)

- Sources: `laws.md` (RA 7920, ethics, RA 11285, 9136, 9513, 11058, OSHS 1210) and `pec-rules.md`.
- Suggested split of the 20: RA 7920 and rules 7; ethics 2; energy laws 4; OSH and electrical safety 3; PEC rules 4. This split is our choice, not official.
- Safety: hierarchy of controls (elimination, substitution, engineering, administrative, PPE); lockout/tagout; de-energise, lock, verify with a proven tester, ground. **[W]** OEP: 60 Hz current effects (let-go about 10 to 20 mA, fibrillation from about 100 mA); body current I = V/(R_body + R_contact + R_ground) with all resistances given.
- Wrong: PPE chosen as the first control; REE credited with signing plans; 500 kVA and 600 V limits swapped.

## Engineering economics (15)

- F = P(1+i)ⁿ; nominal r compounded m times: effective (1+r/m)^m − 1; continuous e^r − 1. Simple interest I = Pin (ordinary 360 days, exact 365). Discount rate d = i/(1+i).
- Annuity P = A[(1−(1+i)^{−n})/i], F = A[((1+i)ⁿ−1)/i]; due ×(1+i); deferred; perpetuity A/i. Arithmetic gradient P = (G/i)[((1+i)ⁿ−1)/(i(1+i)ⁿ) − n/(1+i)ⁿ].
- Depreciation: straight line (C−S)/n; sinking fund; declining balance rate 1−(S/C)^{1/n}; double declining 2/n; SYD fraction remaining life / [n(n+1)/2]; units of output.
- NPW, annual worth, ROR, payback, benefit-cost (B/C), break-even, capitalized cost, bonds (PV of coupons plus redemption), inflation i_c = i + f + if.
- Wrong: n in years with monthly i; annuity due treated as ordinary; salvage not subtracted; SYD years reversed.

## Technopreneurship and project management (10)

- Business model canvas blocks, market sizing, feasibility parts, forms of organisation, intellectual property kinds (patent, utility model, industrial design, trademark, copyright; Philippine terms **[W] memory**, do not test numbers unread).
- Management functions; motivation theories (Maslow, Herzberg); CPM/PERT: t_e = (a+4m+b)/6, σ² = ((b−a)/6)²; critical path = longest; total float = LS − ES; crashing cheapest critical activity first; Gantt; earned value CV = EV − AC, SV = EV − PV, CPI = EV/AC.
- Wrong: crashing a non-critical activity; summing standard deviations instead of variances. Figure: `block` or `plot`.
