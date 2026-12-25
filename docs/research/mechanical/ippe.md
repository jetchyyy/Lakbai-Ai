# IPPE writer notes: Industrial and Power Plant Engineering

*Written 2026-12-25.* Weights come from the official table (printed there as "Power Plant Engineering"). Untagged formulas are standard and written from general knowledge, not checked against a source here. **[2]** two sources. **[W]** one source or memory: verify before use, and always print the formula or factor in the stem. About 20% of items carry a figure (`plant`, `cycle`, `plot`, `picture`). Official difficulty mix: 54 easy, 36 moderate, 10 difficult.

## Conventions (fix these in every item)

- SI unless the item is labelled English. g = 9.81 m/s². Water: ρ = 1000 kg/m³, γ = 9.81 kN/m³, c_p = 4.187 kJ/kg·K. Atmosphere 101.325 kPa. **Say "gage" or "absolute" for every pressure.**
- Air: R = 0.287 kJ/kg·K, c_p = 1.0 kJ/kg·K (print 1.0045 or 1.005 when used), k = 1.4. **Cold-air-standard unless stated.**
- Steam values are printed in the stem, computed from IAPWS-IF97. Refrigerant values are printed in the stem, from the table below. Psychrometric values are printed or computed with standard equations. No item needs a table.
- Heating value: **say HHV or LHV** every time. Default for boilers and diesel plants in Philippine review texts is HHV unless the item says otherwise [W]; never rely on it.
- 1 hp = 0.746 kW. 1 metric hp = 0.736 kW. 1 ton of refrigeration (TR) = 3.516 kW = 211 kJ/min = 12,000 Btu/h [2]. 1 developed boiler hp = 35,322 kJ/h = 33,475 Btu/h [2] (ASHRAE Ch. 32; ORNL training slides). 60 Hz.
- Standard engine rating conditions: textbooks use 101.325 kPa (760 mm Hg) with 15.6 °C, others 20 °C or 25 °C [W]. State them.

## Fuels, combustion and diesel engines (8)

- °API = 141.5/SG(15.6 °C) − 131.5 [2]. SG at t: SG_t = SG_15.6 [1 − 0.0007(t − 15.6)] **[W]**, print it.
- Heating value of fuel oil (ASME form): HHV = 41,130 + 139.6 °API kJ/kg [2]. Another form: HHV = 51,716 − 8,793.8 SG² [W]. The two differ: name the one to use.
- Coal and solid fuel, Dulong: HHV = 33,820 C + 144,212 (H − O/8) + 9,304 S kJ/kg, mass fractions **[W]** (other sources give different coefficients, so print it).
- LHV = HHV − (mass of water formed + moisture) × latent heat (print, about 2,442 kJ/kg); water formed = 9H.
- Theoretical air/fuel: 11.5 C + 34.5 (H − O/8) + 4.3 S **[W]**; for C_nH_m: 137.3 (n + m/4)/(12n + m). Actual = (1 + excess) × theoretical. Flue gas mass = A/F + 1 − ash. Proximate vs ultimate analysis; as-received, dry, dry-and-ash-free bases.
- Engine: displacement rate V_D = (π/4) D² L n_cyl N_p, N_p = rev/s for 2-stroke, rev/s ÷ 2 for 4-stroke (double acting: add the other side). Brake power BP = 2πTN = p_mb V_D; IP = p_mi V_D; η_m = BP/IP; FP = IP − BP.
- BSFC = ṁ_f/BP (kg/kWh); η_brake = 3600/(BSFC × HV); volumetric efficiency = actual air volume/V_D; generator output = BP × η_gen; station heat rate = fuel heat per h ÷ net kWh.
- Air-standard: Otto η = 1 − 1/r^(k−1); Diesel η = 1 − [1/r^(k−1)] (r_c^k − 1)/[k(r_c − 1)]; r = (1 + c)/c with c = clearance fraction.
- Altitude derating: power ∝ (p/p_std) √(T_std/T) **[W]**; many reviewers take pressure −83.312 mm Hg and temperature −6.5 °C per 1000 m **[W]**. Print the rule.
- Diesel plant parts and ideas: day tank sizing, lube-oil and jacket-water cooling load, heat balance, supercharging, two vs four stroke, knock and cetane vs octane.
- Ideas: °API to SG to heating value chain; fuel rate from brake power and BSFC; displacement, bmep or bore from power; air needed from an ultimate analysis; derate an engine at altitude; heat balance share to cooling water; day-tank volume for given hours.
- Wrong options: rpm not halved for 4-stroke; HHV/LHV swapped; O/8 omitted; clearance ratio used as r. Figures: `cycle` (P-v), `plant`.

## Steam, gas turbine and combined cycle plants (10)

- Rankine: η = [(h₁ − h₂) − w_p]/(h₁ − h₄ − w_p); w_p = v_f (p_high − p_low). Turbine (engine) efficiency = actual drop/isentropic drop. Reheat: two turbine works, two heat inputs. Regenerative: open heater bleed fraction m = (h_out − h_in)/(h_bleed − h_in) per kg throttle flow.
- Heat rate = 3600/η kJ/kWh; steam rate = 3600/w kg/kWh; combined steam rate includes mechanical and generator efficiency.
- Condenser: cooling water ṁ_w = ṁ_s (h_exh − h_f)/(c_p ΔT). Terminal difference = t_sat − t_water out.
- Boiler: factor of evaporation FE = (h_s − h_fw)/2257 [2]; equivalent evaporation = FE × ṁ_s; developed bhp = ṁ_s (h_s − h_fw)/35,322 (kg/h, kJ/kg) [2]; efficiency = ṁ_s (h_s − h_fw)/(ṁ_f HV).
- **Rated** boiler hp = heating surface ÷ area per hp: about 0.91 m² (10 ft²) water tube, 1.1 m² (12 ft²) fire tube **[W]**; texts differ, print it. Percent rating = developed/rated × 100. ASME units = heat output per unit time.
- Boiler parts: economizer, air preheater, superheater, desuperheater, deaerator, blowdown, safety valve, water vs fire tube.
- Brayton: ideal η = 1 − r_p^−((k−1)/k); T₂ = T₁ r_p^((k−1)/k); actual w_c = ideal/η_c, w_t = ideal × η_t; back-work ratio = w_c/w_t; max net work at r_p = (T₃/T₁)^(k/(2(k−1))). Regenerator effectiveness = (T_air out − T₂)/(T₄ − T₂). Intercooling and reheat effects.
- Combined cycle: η = η_GT + η_HRSG,ST (1 − η_GT) when HRSG and steam side are one efficiency on the exhaust heat; give exhaust-heat recovery explicitly. Cogeneration utilisation = (power + useful heat)/fuel.
- Ideas: ideal and actual Rankine efficiency from printed enthalpies; bleed fraction of one open heater; fuel rate from steam flow and boiler efficiency; percent rating of a boiler; Brayton compressor outlet temperature and back-work ratio; regenerator fuel saving; combined-cycle efficiency from the two parts.
- Wrong: pump work sign; feedwater enthalpy replaced by zero; developed vs rated hp; °C used in temperature ratios; k swapped in exponent. Figures: `cycle` (T-s with numbered states), `plant`.

## Hydroelectric, geothermal, nuclear and renewable plants (9)

- Water power = γ Q H; turbine output = γ Q H η_t; electrical = × η_gen. Net head = gross − penstock losses. Pelton effective head = nozzle gage pressure head + velocity head. Francis/Kaplan: H = (p_in − p_out)/γ + Δz + (v_in² − v_out²)/2g.
- Speed N = 120f/poles. Specific speed N_s = N √P / H^(5/4): **English (rpm, hp, ft) and metric values differ**, always state units. Type order as N_s rises: Pelton, Francis, propeller/Kaplan.
- Pelton peripheral coefficient φ = πDN/√(2gH), about 0.45. Draft tube, surge tank, penstock, forebay, spillway, run-of-river vs storage vs pumped storage.
- Geothermal: flash h_res = h_f + x h_fg at separator pressure; steam flow = x ṁ; turbine output from steam only; dry steam, single/double flash, binary (ORC). Reinjection.
- Nuclear: E = Δm c²; 1 u = 931.5 MeV; N = N₀ (1/2)^(t/T½). PWR (separate steam generator) vs BWR; moderator, control rods, coolant; fissile vs fertile.
- Renewables: wind P = ½ρAv³C_p, Betz limit 16/27; solar η = P/(G A); biomass fuel rate; OTEC limited by Carnot 1 − T_L/T_H; tidal energy ½ρgAR² per tide [W].
- Ideas: net head then turbine power; poles or speed for a 60 Hz unit; turbine type from specific speed; steam flashed from a geothermal well; mass-energy of a fuel; wind turbine output; PV array area.
- Wrong: diameter used as area; v² instead of v³; efficiency applied twice; kW for hp in N_s. Figures: `plant`, `picture`.

## Variable load and project feasibility (5)

- Load factor = average/peak. Capacity (plant) factor = average/installed capacity. Use factor = energy/(capacity × hours operated). Demand factor = peak/connected load. Diversity factor = Σ individual peaks/coincident peak (≥ 1). Reserve = capacity − peak. Load duration curve area = energy.
- Feasibility: annual cost = fixed (depreciation, interest, taxes, insurance) + operating (fuel, labour, maintenance); cost per kWh; payback; rate of return; market, technical, financial parts of a study. State the depreciation method.
- Ideas: annual energy from a load factor; capacity factor and reserve of a station; diversity factor of feeders; area under a step load curve; cost per kWh from fixed and fuel cost; simple payback of a waste-heat project.
- Wrong: 8,760 vs operating hours; capacity and peak swapped. Figure: `plot` (load curve).

## Heat transfer and heat exchangers (6)

- Conduction: plane q = kAΔT/L; cylinder q = 2πkLΔT/ln(r₂/r₁); series resistances; 1/U = 1/h_i + ΣL/k + 1/h_o (+ fouling). Convection q = hAΔT. Radiation q = εσAT⁴, σ = 5.67×10⁻⁸ W/m²·K⁴; net between large surroundings εσA(T₁⁴ − T₂⁴).
- LMTD = (Δt_a − Δt_b)/ln(Δt_a/Δt_b); Q = U A F LMTD; counterflow needs less area than parallel. Effectiveness = Q/Q_max, Q_max = C_min (T_h,in − T_c,in). Surface condenser tubes: A = π d_o L n passes; say which diameter.
- Ideas: furnace wall interface temperature; loss through a lagged pipe; condenser tube length or number of tubes; counterflow vs parallel area; radiation between surfaces; overall U with fouling.
- Wrong: arithmetic mean; counter and parallel end differences swapped; inner diameter for outer area; °C in radiation. Figures: `plot` (temperature vs length), `section`.

## Pumps, fans, blowers and compressors (8)

- TDH = (p_d − p_s)/γ + (v_d² − v_s²)/2g + (z_d − z_s) + h_f. Water power γQ·TDH; brake = water/η_p; motor input = brake/η_m.
- Affinity (same pump): Q ∝ N, H ∝ N², P ∝ N³; same laws in D for trimmed impellers [state]. NPSH_a = (p_atm − p_v)/γ ± static suction − h_f,s. Cavitation, priming, series adds head, parallel adds flow. Pump specific speed N√Q/H^(3/4) (rpm, gpm, ft).
- Fan: total = static + velocity pressure; p_v = ρv²/2; head of air h_a = h_w ρ_w/ρ_a; air power = Q Δp_total (or static, for static efficiency). Fan laws at constant system: with density, Δp ∝ ρ, P ∝ ρ. Types: forward, backward, radial blades; blower vs fan.
- Compressor: polytropic power = [n/(n−1)] p₁V̇₁ [(p₂/p₁)^((n−1)/n) − 1]; isothermal p₁V̇₁ ln(p₂/p₁); volumetric efficiency = 1 + c − c (p₂/p₁)^(1/n); two-stage intercooled ideal p_x = √(p₁p₂), equal stage work (total = 2× one stage).
- Ideas: motor power from two gage readings and elevations; new head and power at a new speed; highest pump setting from NPSH; fan static efficiency; fan power at another gas density; compressor free-air delivery and bore; intercooler pressure.
- Wrong: static head only; affinity exponents mixed; volume at discharge used; single-stage work for two stages. Figures: `plant`, `plot` (pump and system curves).

## Piping, draft systems, lubrication and foundations (8)

- Darcy h_f = f (L/D) v²/2g; laminar f = 64/Re. **Fanning f is 1/4 of Darcy**: name it. Equivalent length for fittings; thermal expansion ΔL = αLΔT, expansion loops and joints; schedule number ≈ 1000 p/S.
- Insulation: q per metre = 2πΔT/[ln(r₂/r₁)/k₁ + ln(r₃/r₂)/k₂ + 1/(h r₃)]; critical radius k/h.
- Draft: ρ = p/RT; theoretical draft h_w (mm water) = H (ρ_a − ρ_g) for H in m and ρ in kg/m³; actual = theoretical − losses. Gas velocity v = K_v √(2 g h_gas), h_gas = h_w ρ_w/(1000 ρ_g) in m. Area = gas volume flow/v. Forced, induced, balanced draft; air and gas densities at their own temperatures.
- Lubrication: viscosity (dynamic vs kinematic ν = μ/ρ), viscosity index, pour and flash point, hydrodynamic vs boundary, grease vs oil, additives.
- Foundations: concrete mass = e × machine mass × √rpm, e about 0.11 **[W]**, or 3 to 5 times machine mass **[W]**; volume = mass/2,400 kg/m³; bearing pressure = total weight/base area ≤ allowable; anchor bolts, isolators.
- Ideas: friction head of a feed line; insulation thickness for a heat-loss limit; expansion of a steam main; chimney height for a required draft, then its diameter; foundation block volume and soil pressure; effect of temperature on oil viscosity.
- Wrong: diameter vs radius; specific volume used as density; rpm not under the root. Figures: `plant`, `section`.

## Dryers, cooling towers, conveyors and industrial processes (8)

- Moisture **wet basis** M = water/wet mass; **dry basis (regain)** R = water/dry mass = M/(1 − M). Bone-dry mass is constant: water removed = B (R₁ − R₂). Dryer heat = sensible (solid, water) + evaporation + losses; air flow = water removed/Δω. Rotary, tray, spray, flash, kiln.
- Cooling tower: range = t_in − t_out; approach = t_out − t_wb,entering; efficiency = range/(range + approach); make-up = evaporation + drift + blowdown; water per kg dry air from energy balance ṁ_w c Δt ≈ ṁ_a (h₂ − h₁). Natural vs mechanical draft, spray pond.
- Conveyors: belt capacity = cross-section area × speed × bulk density; lift power = ṁ g H/η; bucket elevator, screw, pneumatic, overhead. Give every empirical belt-power constant.
- Industrial processes: flow sheets for sugar, cement, ice, rice milling, distilling, pulp: keep to sequence-of-steps facts that two public sources agree on.
- Ideas: product mass from wet-feed mass and two moisture contents; dryer steam or air demand; tower range, approach and make-up; conveyor capacity in t/h; motor for a bucket elevator.
- Wrong: wet and dry basis mixed; approach taken from dry bulb; kg/h vs t/h. Figures: `plant`, `picture`.

## Safety, environment, controls and electrical machines (10)

- Safety and pollution-law facts come **only** from `code-rules.md` / `laws.md`. Engineering facts safe to use: fire classes A to D, hierarchy of controls, PPE, lockout; cyclone, bag filter, electrostatic precipitator, scrubber; NOx, SOx, CO, particulates; BOD, COD; noise in dB (10 log of power ratio).
- Instrumentation: sensors (thermocouple, RTD, orifice, venturi, Pitot v = √(2Δp/ρ), manometer, Bourdon), 4 to 20 mA (value = (I − 4)/16 × span + lower), on-off, P, PI, PID actions, pneumatic vs electronic, feedback vs feedforward.
- Electrical: n_s = 120f/P; slip = (n_s − n)/n_s; three-phase P = √3 V_L I_L pf; kVA = kW/pf; motor input = output/η; DC motor E = V − I_a R_a; transformer V₁/V₂ = N₁/N₂ = I₂/I₁. Starting methods, service factor.
- Ideas: transmitter current to reading; which controller action removes offset; flow from a venturi differential; motor line current; synchronous vs rated speed; match a pollutant to its collector.
- Wrong: 4 mA not subtracted; √3 omitted; 50 Hz used. Figures: `circuit`, `picture`.

## Refrigeration (10)

- States: 1 compressor inlet, 2 discharge, 3 condenser outlet, 4 evaporator inlet; h₄ = h₃. RE = h₁ − h₄; w = h₂ − h₁; COP = RE/w; ṁ = Q_L/RE; V̇₁ = ṁ v₁; kW/TR = 3.516/COP; hp/TR = 4.715/COP; EER (Btu/Wh) = 3.412 COP; Carnot COP = T_L/(T_H − T_L). Condenser heat = h₂ − h₃.
- Superheat, subcooling, liquid-suction heat exchanger (h₁ − h_suction = h₃ − h_liquid), two-stage with flash intercooler, cascade, absorption (NH₃-water, water-LiBr), air cycle, steam jet.
- Refrigerant numbers: R-(C−1)(H+1)(F) [2]; R-717 ammonia, R-718 water, R-744 CO₂. Leak tests: sulfur candle for ammonia, halide torch for halocarbons.
- Cooling loads: transmission UAΔT, product (sensible + latent + sensible), infiltration (air changes), internal. Ice: latent 335 kJ/kg, ice c_p 2.1 kJ/kg·K (print them). Food (Siebel): c above freezing = 3.35a + 0.84, below = 1.26a + 0.84 kJ/kg·K, latent = 335a, a = water mass fraction **[W]**. Ice plant: ice cans, brine tank and agitation, raw vs distilled water ice; freezing-time formulas are empirical **[W]**, use only with formula and units printed.
- Ideas: COP, mass flow and compressor power from printed states; piston displacement; effect of a lower evaporator temperature; product load of chilling then freezing; ice plant capacity in TR; flash intercooler pressure.
- Wrong: 12,000 read as kJ/h instead of Btu/h; h₁ − h₂ or h₂ − h₄ for RE; v at the wrong state. Figures: `cycle` (P-h, T-s), `plant`.

### Refrigerant property points

Reference state for all three: **IIR** (saturated liquid at 0 °C: h = 200 kJ/kg, s = 1.0000 kJ/kg·K). Sources, agreeing to the last digit shown: [2] NIST Chemistry WebBook, Thermophysical Properties of Fluid Systems (https://webbook.nist.gov/chemistry/fluid/, IDs C7664417, C811972, C75456) and CoolProp 8.1.0 (http://www.coolprop.org) computed locally. Both implement the same reference equations of state. **Textbook tables on another reference (for example −40 °C) give different h and s: never mix them. Print every value an item needs.** p in kPa absolute, h in kJ/kg, s in kJ/kg·K, v_g in m³/kg.

| Fluid | t °C (sat) | p | h_f | h_g | s_f | s_g | v_g |
|---|---|---|---|---|---|---|---|
| R-717 | −20 | 190.0 | 108.6 | 1437.4 | 0.6540 | 5.903 | 0.6236 |
| R-717 | −10 | 290.6 | 154.1 | 1450.3 | 0.8295 | 5.755 | 0.4183 |
| R-717 | 5 | 515.6 | 223.2 | 1467.0 | 1.0836 | 5.555 | 0.2431 |
| R-717 | 30 | 1166.5 | 341.6 | 1486.2 | 1.4874 | 5.263 | 0.1106 |
| R-717 | 40 | 1554.5 | 390.5 | 1490.1 | 1.6439 | 5.156 | 0.0832 |
| R-134a | −20 | 132.7 | 173.6 | 386.6 | 0.9003 | 1.7413 | 0.1474 |
| R-134a | −10 | 200.6 | 186.7 | 392.7 | 0.9507 | 1.7333 | 0.0996 |
| R-134a | 5 | 349.7 | 206.8 | 401.5 | 1.0243 | 1.7245 | 0.0584 |
| R-134a | 30 | 770.2 | 241.7 | 414.8 | 1.1435 | 1.7145 | 0.0266 |
| R-134a | 40 | 1016.6 | 256.4 | 419.4 | 1.1905 | 1.7111 | 0.0200 |
| R-22 | −15 | 296.2 | 182.7 | 399.2 | 0.9354 | 1.774 | 0.0775 |
| R-22 | −10 | 354.8 | 188.4 | 401.2 | 0.9572 | 1.766 | 0.0653 |
| R-22 | 5 | 584.1 | 205.9 | 406.9 | 1.0212 | 1.744 | 0.0403 |
| R-22 | 35 | 1354.8 | 243.1 | 415.3 | 1.1458 | 1.705 | 0.0172 |
| R-22 | 40 | 1533.6 | 249.7 | 416.2 | 1.1665 | 1.699 | 0.0151 |

Superheated discharge after **isentropic** compression from saturated vapour (same two sources):

| Fluid | Suction t (sat vapour) | Condensing t | p₂ | t₂ °C | h₂ |
|---|---|---|---|---|---|
| R-717 | −20 | 30 | 1166.5 | 110.1 | 1703.7 |
| R-717 | −10 | 40 | 1554.5 | 112.3 | 1697.8 |
| R-134a | −10 | 40 | 1016.6 | 46.3 | 426.5 |
| R-134a | 5 | 40 | 1016.6 | 43.7 | 423.7 |
| R-22 | −10 | 40 | 1533.6 | 63.7 | 438.1 |
| R-22 | 5 | 35 | 1354.8 | 48.4 | 427.5 |

## Psychrometrics and air conditioning processes (5)

- ω = 0.622 p_v/(p − p_v); φ = p_v/p_s; degree of saturation ω/ω_s; h = 1.005t + ω(2501 + 1.86t) kJ/kg dry air; v = 0.287T/(p − p_v) per kg dry air. Dew point = t_sat at p_v. Print p_s values.
- Processes on the chart: sensible heating/cooling (ω constant), cooling and dehumidifying, evaporative cooling (≈ constant wet bulb), humidifying, adiabatic mixing (mass-weighted h and ω), chemical drying (h ≈ constant, t rises). Bypass factor = (t_out − t_adp)/(t_in − t_adp).
- Condensate = ṁ_a (ω₁ − ω₂); coil load = ṁ_a (h₁ − h₂) − condensate enthalpy (say whether neglected).
- Ideas: humidity ratio from dry bulb and RH; mixed-air state; condensate rate across a coil; apparatus dew point and bypass factor; identify a process on the chart.
- Wrong: per kg moist air; p used instead of p − p_v; RH and ω confused. Figure: `cycle` (psychrometric).

## Comfort, cooling loads, ducts, ventilation and equipment (13)

- Comfort: dry bulb, humidity, air motion, mean radiant temperature, activity (1 met = 58.2 W/m²), clothing (1 clo = 0.155 m²·K/W); effective temperature. Ventilation and IAQ.
- Loads: walls and roof UAΔT (or CLTD, given), glass solar (given factor), people sensible and latent (given), lights, motors = output/η × use factor, infiltration. Sensible q_s (W) = 1.23 Q(L/s) Δt; latent q_l (W) = 3010 Q(L/s) Δω **[W]** (rounded air density and latent heat: print them). SHR = q_s/(q_s + q_l); supply air ṁ = q_s/(c_p Δt).
- Ducts: Q = AV; equal friction, velocity reduction, static regain; equivalent round D_e = 1.3 (ab)^0.625/(a + b)^0.25 [2]; circular ducts have least friction per area; dampers, diffusers, registers, grilles.
- Ventilation: Q = air changes × volume; dilution Q = generation/(C_in − C_out). Heating: boiler/coil capacity, heat pump COP_HP = COP_R + 1.
- Equipment and controls: window, split, package, chilled-water (chiller, AHU, FCU), VAV, VRF; thermostat, humidistat, expansion valve types (TXV senses superheat), high/low pressure cutouts, oil separator, receiver, accumulator.
- Ideas: supply air from room sensible load; SHR; occupant latent load; rectangular to round duct; duct velocity and size; ventilation from air changes or CO₂; choose equipment type for a use; TXV and cutout functions.
- Wrong: latent and sensible swapped; side ratio used as diameter; output motor power used as input heat. Figures: `plant`, `cycle`, `picture`.
