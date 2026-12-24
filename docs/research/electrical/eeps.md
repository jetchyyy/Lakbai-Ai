# EEPS writer notes: Electrical Engineering Professional Subjects

*Written 2026-12-24.* Untagged formulas are standard and written from general knowledge, not checked against a source here. **[W] memory** = verify before use. **[2]** two sources. About 25 to 30% of items carry a figure.

## Conventions (fix these in every item)

- **60 Hz** unless stated; ω = 2πf = 377 rad/s. Phasors and given voltages/currents are **rms** unless "peak" or a sinusoid expression is given. Low voltage examples: 230 V single phase, 400/230 V or 230 V delta three phase.
- Three-phase "voltage" means line-to-line; power means three-phase total. Sequence abc (positive) unless stated.
- Always say **lagging** (current behind voltage, inductive) or **leading** (capacitive) with a power factor. S = V I*, so inductive Q is positive.
- Passive sign convention; say which terminal is positive. Impedances R + jX in ohms.
- Per unit: state S_base (three phase) and V_base (line-to-line).
- 1 hp = 746 W. Efficiency = output/input.
- Constants printed in the stem. μ₀ = 4π×10⁻⁷ H/m; ε₀ = 8.854×10⁻¹² F/m.

## Electromagnetism (10)

- Coulomb F = Q₁Q₂/(4πεr²); E = F/q; V = Q/(4πεr); Gauss ∮D·dS = Q. Line charge E = ρ_L/(2πεr); sheet ρ_s/2ε. C = εA/d; coax 2πε/ln(b/a); energy ½CV², density ½εE².
- B = μH; long wire H = I/2πr; solenoid H = NI/l; force F = BIl sin θ, qv×B; torque NIAB sin θ (θ between normal and B). Faraday e = −N dΦ/dt; motional e = Blv sin θ. L = NΦ/I = N²/ℜ; reluctance ℜ = l/μA; mmf NI = Φℜ; M = k√(L₁L₂); energy ½LI².
- Maxwell's equations in words; wave speed 1/√(με).
- Wrong: series/parallel capacitor rule swapped; air gap ignored; r² for r. Figures: `circuit`, `picture`, `plot`.

## Electric circuits 1: DC and transients (10)

- KVL, KCL, dividers, nodal, mesh, superposition (never superpose power), Thevenin/Norton, source transformation, max power at R_L = R_th with V²/4R, delta-wye R₁ = R_b R_c/ΣR, dependent sources (test source for R_th).
- Transients: x(t) = x∞ + (x₀−x∞)e^{−t/τ}; τ = RC or L/R; v_C and i_L cannot jump. Series RLC: α = R/2L, ω₀ = 1/√(LC); parallel α = 1/2RC; over, critical (α = ω₀), underdamped ω_d = √(ω₀²−α²).
- Resistance R = ρl/A; R₂/R₁ = (T+t₂)/(T+t₁), copper T = 234.5 °C (matches 1/0.00393 − 20; 0.00393/°C at 20 °C is [2]: ASTM B193 and copper.org).
- Wrong: τ with the wrong Thevenin R; initial value taken after switching from the wrong circuit; dependent source deactivated. Figure: `circuit`.

## Electric circuits 2: AC and three-phase (10)

- X_L = ωL, X_C = 1/ωC. Average P = VI cos θ, Q = VI sin θ, S = P + jQ. Max power Z_L = Z_th*. PF correction C = P(tan θ₁ − tan θ₂)/(ωV²) (per phase values for that capacitor's voltage).
- Resonance f₀ = 1/(2π√(LC)); series Q = ω₀L/R; BW = f₀/Q.
- Balanced wye V_L = √3 V_ph, delta I_L = √3 I_ph; P = √3 V_L I_L cos θ; delta load draws 3 times the wye power from the same line voltage. Two-wattmeter: P = W₁+W₂, Q = √3(W₂−W₁) in magnitude; one reads negative when PF < 0.5. Unbalanced wye without neutral: find neutral shift.
- Non-sinusoidal: V_rms = √(V₀²+ΣV_n²); P = V₀I₀ + ΣV_nI_n cos θ_n. Coupled coils and ideal transformer reflection a²Z. Two-port z, y, h, ABCD.
- Wrong: line vs phase √3; peak used in power; reactances added as scalars; 3× forgotten. Figures: `circuit`, `phasor`.

## Electronics and communications (5)

- Diode models; rectifier average: half-wave V_m/π, full-wave 2V_m/π; ripple with C ≈ I/(fC) (full wave f = 120 Hz); Zener regulator. BJT I_C = βI_B, I_E = I_C + I_B; FET square law. Op amp: inverting −R_f/R_i, non-inverting 1 + R_f/R_i, summer, integrator −(1/RC)∫. Frequency response, dB = 20 log voltage, 10 log power.
- Communications: AM P_t = P_c(1 + m²/2), BW 2f_m; FM Carson BW 2(Δf + f_m); sampling ≥ 2f_max; antenna length λ/2.
- Wrong: 60 Hz ripple for full wave; 20 log for power. Figure: `circuit`.

## Electrical devices and industrial electronics (5)

- SCR, TRIAC, DIAC, MOSFET, IGBT: turn-on and turn-off. Phase control with resistive load: half-wave V_dc = V_m(1+cos α)/2π; full converter continuous current (2V_m/π)cos α; semiconverter V_m(1+cos α)/π. Chopper buck V_o = DV_s, boost V_s/(1−D). VFD keeps V/f roughly constant. Protective devices, sensors, PLC basics.
- Wrong: α measured from the peak; wrong converter formula. Figures: `circuit`, `plot`.

## Electrical machines 1: DC machines and transformers (5)

- E = (PφZN)/(60a) = kφω; lap a = P·multiplicity, wave a = 2·multiplicity. Motor V = E + I_aR_a; generator E = V + I_aR_a; subtract brush drop. T = kφI_a; T = P_dev/ω. Speed N ∝ E/φ. Shunt I_L = I_a + I_f (motor), I_a = I_L + I_f (generator). Speed regulation (N_nl−N_fl)/N_fl; voltage regulation (V_nl−V_fl)/V_fl.
- Transformer E = 4.44 f N Φ_m; a = N₁/N₂; refer by a². Open-circuit test gives core loss (rated V), short-circuit test copper loss and Z_eq (rated I). η = xS·pf / (xS·pf + P_core + x²P_cu); max when x = √(P_core/P_cu). All-day efficiency uses energy. Regulation ≈ (I R cos θ ± I X sin θ)/V (+ lagging). Autotransformer rating = two-winding rating × V_H/(V_H−V_L) in step-down additive connection. Open delta gives 57.7% of the delta bank.
- Wrong: core loss scaled with load; generator/motor sign; a instead of a². Figures: `circuit`, `plot`.

## Electrical machines 2: AC machines (10)

- N_s = 120f/P; s = (N_s−N)/N_s; f_r = sf. Induction power split: P_ag : P_cu2 : P_mech = 1 : s : (1−s); T = P_ag/ω_s = P_mech/ω_m. Max torque slip s_max = R₂'/√(R_th² + (X_th+X₂')²); max torque independent of R₂. Starting: DOL; wye-delta gives 1/3 line current and torque [2] (IIT vlab; tutorialspoint); autotransformer tap k gives k² line current and torque [2] (IIT vlab; engineeringtoolbox). NEMA designs: B general, C high starting torque, D high slip [W].
- Alternator E = 4.44 k_p k_d f N Φ; E_f = V + I_a(R_a + jX_s); cylindrical P = 3E_fV sin δ/X_s; regulation negative possible at leading PF. Parallel operation: same voltage, frequency, phase sequence, phase; droop sharing. Synchronous motor: overexcited leads (V-curves).
- Single phase motors: split phase, capacitor, shaded pole, universal.
- Wrong: rotor frequency = line frequency; power split s and 1−s swapped; line vs phase voltage in E_f. Figures: `phasor`, `circuit`, `plot`.

## Instrumentation, control, research methods (10)

- Meters: shunt R_sh = R_m/(n−1); multiplier R_s = R_m(n−1); loading; PMMC reads average, moving iron rms; accuracy, precision, error at full scale; Wheatstone R_x = R₃R₂/R₁ (show arms); CT/PT ratios (never open a CT secondary).
- Control: closed loop G/(1+GH); block reduction and Mason; second order ω_n, ζ: M_p = e^{−πζ/√(1−ζ²)}, t_s(2%) ≈ 4/(ζω_n), t_p = π/ω_d; Routh array; steady error: step 1/(1+K_p), ramp 1/K_v; root locus and Bode margins; PID actions.
- Research: variables, sampling types, reliability vs validity, parts of a study. Figure: `block`.
- Wrong: unity feedback assumed; sign of feedback; system type miscounted.

## Electrical systems and illumination design (10)

- Lumen method E = Φ·N·CU·MF/A; inverse square E = I cos θ/d²; lux = lm/m²; efficacy lm/W; MF = LLD × LDD; room cavity ratio 5h(L+W)/(LW).
- Load computation, demand factors, conductor and protection selection: use `pec-rules.md` and print table values. Voltage drop single phase VD = 2I(R cos θ + X sin θ)L per conductor values; three phase √3 I(...)L. Short circuit at a transformer secondary I = I_FL/Z_pu.
- Demand factor = max demand/connected load; diversity factor = sum of individual max/coincident max (≥1); load factor = average/peak.
- Wrong: factor 2 vs √3; diversity inverted; CU or MF placed in the numerator when finding N. Figures: `circuit`, `oneline`, `picture`.

## Power plants, distribution and substations (5)

- Capacity factor = energy/(rated × hours); plant use factor uses hours operated; reserve; load duration curve. Hydro P = 9.81 Q H η kW. Heat rate. Plant types incl. geothermal, solar, wind P = ½ρAv³C_p (Betz 16/27).
- Distribution: radial, ring, network; DC distributor voltage drop (fed at one or both ends); substation bus schemes (single, main and transfer, double, ring, breaker-and-a-half); arresters; grounding.
- Wrong: load factor for capacity factor; kW vs kWh. Figures: `oneline`, `plot`.

## Power system analysis (20)

- Z_base = kV²/MVA; I_base = MVA·1000/(√3 kV) A. Change of base Z_new = Z_old (MVA_new/MVA_old)(kV_old/kV_new)². Line kV bases follow transformer ratios.
- Line parameters: L = 2×10⁻⁷ ln(GMD/GMR) H/m per phase; C = 2πε/ln(GMD/r) F/m; r' = 0.7788r for inductance only. Short (<80 km), medium nominal π or T (80 to 240 km), long (hyperbolic) **[W] memory** limits. ABCD: short A = D = 1, B = Z; π A = 1 + ZY/2, C = Y(1 + ZY/4). Ferranti effect. Sag d = wL²/8T.
- Symmetrical components: a = 1∠120°; V₀ = (Va+Vb+Vc)/3, V₁ = (Va+aVb+a²Vc)/3, V₂ = (Va+a²Vb+aVc)/3. Faults: 3φ I = E/Z₁; line-to-ground I_f = 3E/(Z₁+Z₂+Z₀+3Z_f); line-to-line I = √3E/(Z₁+Z₂); double line-to-ground Z₁ + Z₂∥(Z₀+3Z_f). Zero sequence passes only with a neutral path: grounded-wye/grounded-wye passes, delta blocks line zero sequence but circulates it. Neutral impedance enters as 3Z_n. Short circuit MVA = MVA_base/Z_pu.
- Load flow bus types (slack, PV, PQ), Y_bus signs (off-diagonal negative of branch admittance), Gauss-Seidel, Newton-Raphson. Economic dispatch equal incremental cost (with limits, losses via penalty factors). Stability: swing equation, H, equal area, P = EV sin δ/X.
- Protection: relay types (overcurrent, differential, distance), pickup and time multiplier, zones.
- Wrong: Z_base with kVA and kV mixed; base voltage not changed across a transformer; 3Z_n forgotten; √3 in I_base. Figures: `oneline`, `phasor`, `block`.

## Checking

Every numeric item gets a Python check; circuit items are solved by the shared nodal solver, not by repeating the writer's formula.
