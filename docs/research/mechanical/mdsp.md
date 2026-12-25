# MDSP writer notes: Machine Design, Materials and Shop Practice

*Written 2026-12-25.* Weights are the official table's. Untagged formulas are standard and written from general knowledge, not checked against a source here. **[2]** two sources. **[W]** one source or memory: verify before use. About 25% of items carry a figure (`machine`, `mechanism`, `section`, `beam`, `plot`, `picture`). Official difficulty mix: 63 easy, 19 moderate, 18 difficult.

## Conventions (fix these in every item)

- SI (N, mm, MPa) or English (lb, in, psi, hp), labelled per item; never mix inside one item. g = 9.81 m/s² (32.2 ft/s²).
- Torque: T (N·m) = 9550 P(kW)/N(rpm) = P/(2πN/60); T (lb·in) = 63,025 hp/rpm (often 63,000).
- Steel unless stated: E = 200 GPa (30×10⁶ psi), G = 80 GPa (11.5×10⁶ psi); print them.
- Textbook families in Philippine review: Faires (*Design of Machine Elements*), also Vallance/Doughtie, Black and Adams, Shigley [W]. **They differ on design factor, endurance limit, service factor, Lewis and wear forms. Every item prints the formula or factor when the choice changes the answer.**
- "Design factor" (Faires) = factor of safety = strength/design stress; say whether on yield or ultimate.
- Print all strengths, friction coefficients, Kt, Lewis Y, service factors.

## Kinematics, mechanisms, cams and gear trains (12)

- v = rω; a_n = rω²; a_t = rα; a = √(a_n² + a_t²). Uniform acceleration formulas. Rolling wheel: top point 2v.
- Mechanisms: four-bar (Grashof s + l ≤ p + q), slider-crank (x ≈ r(1 − cos θ) + r² sin²θ/2L), quick return (time ratio = α_cut/α_return), Scotch yoke (simple harmonic), Geneva, toggle. Instant centres n(n − 1)/2, Kennedy's theorem. Mobility M = 3(n − 1) − 2j₁ − j₂.
- Cams: follower rise h over cam angle β at ω. Peak velocity: uniform hω/β, parabolic 2hω/β, SHM πhω/2β, cycloidal 2hω/β. Peak acceleration: parabolic 4hω²/β², SHM π²hω²/2β², cycloidal 2πhω²/β². Base circle, pressure angle, dwell; uniform motion gives shock at ends.
- Gear trains: ratio = product of driver teeth/product of driven; idler changes direction only; hoist = drum radius and ratio. Planetary: (ω_last − ω_arm)/(ω_first − ω_arm) = train value with sign (external mesh negative).
- Ideas: slider velocity at a crank angle; instant-centre count; Grashof classification; follower peak velocity or acceleration; identify the motion from a displacement diagram; output rpm of a compound train; planetary arm speed.
- Wrong: degrees not converted; idler counted in ratio; arm speed not subtracted; sign of internal gear. Figures: `mechanism`, `plot` (displacement diagram).

## Stresses, columns and variable loads (12)

- σ = P/A; τ = V/A; bearing P/(d t); δ = PL/AE; thermal σ = EαΔT (fully restrained); Poisson. Torsion τ = Tc/J = 16T/πd³ (solid); θ = TL/JG. Bending σ = Mc/I = 32M/πd³; hollow: J = π(D⁴ − d⁴)/32.
- Combined: τ_max = √[(σ/2)² + τ²]; σ₁,₂ = σ/2 ± τ_max; von Mises √(σ² + 3τ²). T_e = √(M² + T²); M_e = (M + T_e)/2. Eccentric load P/A ± Pec/I.
- Variable: σ_m = (max + min)/2, σ_a = (max − min)/2. Soderberg 1/N = σ_m/S_y + K_f σ_a/S_n; Goodman uses S_u. Faires estimate S'_n ≈ 0.5 S_u for wrought steel in reversed bending, with size, surface and load factors (axial about 0.8, shear about 0.6) **[W]**: print. K_f = 1 + q(K_t − 1).
- Columns: Euler P = π²EA/(L_e/k)², long columns; Johnson P = S_y A [1 − S_y (L_e/k)²/(4π²E)] below C_c = √(2π²E/S_y). L_e = KL: pinned 1.0, fixed-free 2.0, fixed-fixed 0.5, fixed-pinned 0.7 (theoretical). Round bar k = d/4; rectangle use the smaller I.
- Ideas: size a rod or pin; thermal stress in a held bar; principal stress of a shaft element; safe column load after checking slenderness; Soderberg size under fluctuating load; effect of a fillet or hole.
- Wrong: diameter cubed vs fourth; K inverted; Euler used for a short column; K_f applied to mean stress. Figures: `beam`, `section`, `machine`.

## Materials, tolerances and engineering drawing (9)

- Stress-strain terms: proportional limit, elastic limit, yield, ultimate, resilience, toughness, ductility, creep, fatigue, hardness (Brinell, Rockwell, Vickers), impact (Charpy, Izod). Steel S_u ≈ 3.45 BHN MPa (500 BHN psi) [2].
- SAE/AISI: 10xx plain carbon (last digits = carbon in 0.01%), 13xx Mn, 2xxx Ni, 3xxx Ni-Cr, 40xx Mo, 41xx Cr-Mo, 43xx Ni-Cr-Mo, 5xxx Cr, 6xxx Cr-V, 86xx Ni-Cr-Mo, 92xx Si-Mn. Cast irons (gray, white, ductile, malleable); brass Cu-Zn, bronze Cu-Sn; bearing metals (babbitt).
- Heat treatment: annealing, normalizing, hardening, quenching, tempering, carburizing, nitriding, induction and flame hardening; phases (ferrite, austenite, pearlite, martensite, cementite).
- Fits: tolerance = max − min of one part; allowance = min hole − max shaft (negative = interference); max clearance = max hole − min shaft. Hole-basis vs shaft-basis; clearance, transition, interference; ANSI RC, LC, LT, LN, FN; ISO H7/g6 style. Press fit (same material, solid shaft): p = Eδ(D_o² − d²)/(2 d D_o²), δ on diameter; F = f p π d L. Shrink temperature rise ΔT = δ_needed/(α d).
- Drawing: line types, orthographic (first vs third angle symbol), section and auxiliary views, scales, hidden lines, dimensioning rules, surface roughness, GD&T symbols, thread callouts (M10×1.5; 1/2-13 UNC).
- Ideas: carbon content from a grade number; alloy family; strength from BHN; choose a heat treatment; maximum clearance from limit dimensions; press-fit pressure or force; name a drawing line or symbol.
- Wrong: tolerance and allowance swapped; radial vs diametral interference; hardness treatment confused. Figures: `picture`, `section`.

## Bearings and lubrication (9)

- Rolling: L₁₀ = (C/P)^a million rev, a = 3 ball, 10/3 roller [2] (NSK; AFBMA, now ABMA). Hours = L₁₀ ×10⁶/(60N). Equivalent P = XVF_r + YF_a (give X, Y). Bearing numbers: bore = last two digits × 5 mm from 04 up [2]. Types: deep groove, angular contact, self-aligning, tapered, needle, thrust.
- Journal: unit load p = W/(L D) (projected area); L/D; diametral clearance c_d = D_bearing − D_journal. Petroff torque T = 4π²μ n r³ L/c (n rev/s, c radial clearance) [2]; friction power = f W v. Sommerfeld S = (r/c)² μn/p [2]. Heat generated vs dissipated. Empirical McKee and PSME constants: print if used [W].
- Lubrication regimes: hydrodynamic, hydrostatic, boundary, mixed; wedge action. ν (cSt) ≈ 0.22t − 180/t for Saybolt Universal seconds t > 100 [W]; μ = ρν. SAE grades, viscosity index, NLGI grease grades.
- Ideas: life in hours; new life at double load; required C; bore from a bearing number; unit journal pressure; Petroff friction power; oil viscosity conversion; regime at start-up.
- Wrong: exponent 3 for roller; surface area instead of projected; radial vs diametral clearance; rpm for rev/s. Figures: `machine`, `picture`.

## Belts, chains and springs (6)

- Flat: (F₁ − F_c)/(F₂ − F_c) = e^(fθ); F_c = m′v²; power (F₁ − F₂)v. V-belt: e^(fθ/sin(β/2)), β = groove angle. θ_small = π − 2 asin[(D − d)/2C] (open), π + 2 asin[(D + d)/2C] (crossed).
- Length: open 2C + π(D + d)/2 + (D − d)²/4C; crossed uses (D + d)². Speed: N₂/N₁ = [(D₁ + t)/(D₂ + t)](1 − slip), t and slip only if given. Faires flat-belt F₁ − F₂ = bt(s_d − 12ρv_s²/32.2)(e^(fθ) − 1)/e^(fθ) (English, v ft/s) [W]. Belt and chain service factors: print.
- Chain: pitch diameter p/sin(180°/T); v = pTN; length in pitches 2C/p + (T₁ + T₂)/2 + (T₂ − T₁)²/(4π² C/p); even number of links; chordal action.
- Helical spring: C = D_mean/d; τ = K 8FD/(πd³); Wahl K = (4C − 1)/(4C − 4) + 0.615/C [2]; δ = 8FD³n_a/(Gd⁴); ends: plain n_t = n_a, squared or squared-and-ground n_t = n_a + 2; solid height ≈ n_t d (ground). Series 1/k = Σ1/k; parallel k = Σk. Energy ½Fδ.
- Leaf: cantilever σ = 6FL/(n b t²); semi-elliptic with central load F, span L: σ = 3FL/(2 n b t²).
- Ideas: wrap angle and tension ratio; belt power at a speed; open belt length; sprocket pitch diameter; chain links; spring rate, coils or wire stress; springs in series and parallel.
- Wrong: tight/slack swapped; θ in degrees; outside diameter as mean; total coils for active. Figures: `machine`.

## Screws, rivets and welds (6)

- Power screw raising: T = (F d_m/2)(l + π f d_m sec α)/(π d_m − f l sec α) + f_c F d_c/2; lowering changes both signs. l = starts × pitch; α = thread half angle (square 0, Acme 14.5°, UN and metric 30°). Self-locking (square) f > tan λ. Efficiency Fl/2πT.
- Bolts: T ≈ 0.2 F_i d (dry, K given); tensile stress area metric (π/4)(d − 0.9382p)², unified (π/4)(d − 0.9743/n)² [2]. Faires initial-tension and applied-load rule of thumb: F = S_y A_s^(3/2)/6 (psi, in², coarse threads, below ¾ in) [W]. Joint stiffness: F_b = F_i + CP.
- Rivets: shear F = n τ πd²/4 (double shear ×2), bearing n σ_c d t, tearing σ_t (p − d_hole) t; efficiency = smallest ÷ σ_t p t.
- Fillet weld: throat 0.707h; F = 0.707 h L τ; butt F = σ t L. Balanced welds on an angle: l₁a = l₂b about the centroid. Eccentric groups: give J of the weld group. SMAW electrode E60xx/E70xx = tensile ksi.
- Ideas: torque to lift a load; self-locking check; bolt preload from torque; rivet joint efficiency; weld length for a load; balanced welds on an angle.
- Wrong: nominal area for stress area; throat factor missed; double shear counted once; collar ignored. Figures: `machine`, `section`.

## Shafts, keys and couplings (6)

- ASME code: d³ = (16/π τ_a) √[(K_b M)² + (K_t T)²]; τ_a = smaller of 0.30 S_y or 0.18 S_u, ×0.75 with keyway [2] (at least one guide uses 0.82, so print it).
- Philippine code short formulas (hp, in, rpm): P = D³N/80 main power-transmitting shaft; D³N/53.5 line shaft with pulleys; D³N/38 small, short, head or counter shafts [2] (several Philippine student notes; not checked in the code itself). Name the shaft type. Commercial shaft sizes: choose the next larger.
- Bearing spacing for line shaft L = K D^(2/3): K values differ, print [W].
- Keys: tangential force 2T/D; shear τ = 2T/(D b L); crushing σ = 4T/(D h L). Square key b ≈ D/4; flat, Woodruff, taper, spline, pin.
- Couplings: rigid flange (bolt shear T = n (π d_b²/4) τ D_bc/2), flexible, Oldham (offset), Hooke joint (ω₂/ω₁ = cos β/(1 − sin²β cos²θ), pairs cancel). Critical speed N_c = (30/π)√(g/δ) (single mass).
- Ideas: diameter from a code formula; torsion plus bending by ASME; hollow vs solid weight; key length from shear and crushing; coupling bolt size; Hooke joint speed range.
- Wrong: radius vs diameter in key force; h vs h/2; factor 0.75 missed. Figures: `machine`, `beam`.

## Gears (12)

- m = D/T; P_d = T/D (1/in); m = 25.4/P_d; circular pitch p = πD/T; p P_d = π. C = (D₁ + D₂)/2 (internal: difference). Full depth 20°: addendum 1/P_d, dedendum 1.25/P_d (1.157 in older Brown and Sharpe [W]); stub addendum 0.8/P_d. Outside diameter (T + 2)/P_d. Base pitch p cos φ; contact ratio; interference and undercut; involute law of gearing.
- Spur forces: F_t = 2T/D = P/v; F_r = F_t tan φ; F_n = F_t/cos φ. V_m = πDN.
- Lewis: F_s = s b Y/P_d (metric σ b m Y) = s b y p with y = Y/π. **Say which Y**. Barth factors on v_m in ft/min: 600/(600 + v) commercial, 1200/(1200 + v) accurately cut, 78/(78 + √v) precision [2] (NPTEL; Shigley ch. 14 writes them inverted, K_v ≥ 1). Metric cut teeth 6/(6 + v), m/s. Service factor on F_t: print. Buckingham dynamic load F_d = F_t + 0.05v(bC + F_t)/(0.05v + √(bC + F_t)) **[W]** (English, v ft/min; other constants in other units); wear F_w = D_p b Q K, Q = 2T_g/(T_g + T_p) (external) [W].
- Helical: P_d = P_nd cos ψ; tan φ_n = tan φ cos ψ; F_a = F_t tan ψ; F_r = F_t tan φ_n/cos ψ; virtual teeth T/cos³ψ. Herringbone cancels thrust.
- Bevel (90° shafts): tan γ_p = T_p/T_g; cone distance ½√(D_p² + D_g²); virtual teeth T/cos γ; pinion F_r = F_t tan φ cos γ, F_a = F_t tan φ sin γ.
- Worm: lead = starts × axial pitch; tan λ = lead/(πD_w); ratio = T_g/starts; η = (cos φ_n − f tan λ)/(cos φ_n + f cot λ) [2]; axial force on worm = tangential on gear; self-locking when f > cos φ_n tan λ. Crossed helical for light loads.
- Ideas: module, centre distance or outside diameter; tooth forces; Lewis face width; dynamic load check; helical thrust; bevel pitch angle; worm lead angle and efficiency.
- Wrong: pitch types mixed; cos³ vs cos; thrust and radial swapped; ratio from diameters for worm. Figures: `machine`, `mechanism`.

## Brakes, clutches, flywheels and punch presses (9)

- Band: F₁/F₂ = e^(fθ); torque (F₁ − F₂)r; simple, differential (self-locking possible). Block: T = fNr (short shoe); lever moments, friction moment helps (self-energizing) or opposes; rotation direction matters. Heat: power = fNv; pv limit given.
- Disc clutch, n surfaces: uniform wear T = f F n (r_o + r_i)/2; uniform pressure T = (2/3) f F n (r_o³ − r_i³)/(r_o² − r_i²); new = pressure, worn = wear; design usually wear. Cone: T = f F r_m/sin α. Centrifugal clutch: (mω²r − spring) f R per shoe.
- Flywheel: ΔE = ½I(ω₁² − ω₂²) = I ω_avg² C_f; C_f = (ω₁ − ω₂)/ω_avg; rim I ≈ m r_m²; rim stress ρv².
- Punching: F = π d t S_us (perimeter × t × shear strength); work ≈ F t/2 (triangular force-stroke) unless the item says constant F **[W]**; motor power = work × strokes per s/η. Minimum hole from punch compression: d = 4 t S_us/S_c. Shear on punch lowers peak force.
- Ideas: band brake lever force; block brake torque and heat; number of clutch discs; flywheel mass for a fluctuation; punching force and press motor power; smallest punchable hole.
- Wrong: wear and pressure formulas swapped; surfaces counted as discs; full F t; mass used as I. Figures: `machine`, `plot`.

## Pressure vessels, tubes, plates and pipes (12)

- Thin (t ≤ D/20): hoop pD/2t; longitudinal pD/4t; sphere pD/4t; divide by joint efficiency; say inside diameter. Code-style shell t = pR/(SE − 0.6p) [2] (ASME VIII UG-27).
- Thick (Lamé), internal p: inner hoop p(r_o² + r_i²)/(r_o² − r_i²); radial −p; max shear p r_o²/(r_o² − r_i²). Compound cylinders.
- Tubes and pipes: Barlow p = 2St/D_o; schedule ≈ 1000p/S; nominal size vs actual OD (tubes are sized by OD, pipe by nominal size up to 12 in) [W]; BWG for tube walls. External pressure collapses (length matters; give the formula). Allowance for corrosion and threads.
- Flat plates: σ = K p r²/t² (circular) or K p a²/t²; K depends on edge support, always printed. Heads: flat, dished, hemispherical. Stayed surfaces.
- Fittings and valves: elbow, tee, union, coupling, reducer, nipple; gate (on-off), globe (throttle), check (one way), safety vs relief.
- Ideas: shell thickness with joint efficiency; hoop vs longitudinal; thick-cylinder maximum stress; schedule number; flat plate stress; which valve or fitting.
- Wrong: radius for diameter; hoop and longitudinal swapped; OD for ID. Figures: `section`, `picture`.

## Shop machinery and shop practice (7)

- Cutting speed v = πDN (m/min = πDN/1000 with mm); turning time = L/(fN); drilling L + 0.3D (118° point) **[W]**; milling table feed f_t × teeth × N; MRR turning = v f d, drilling (πD²/4) f N; power = MRR × unit power (given). Taylor vTⁿ = C.
- Indexing: crank turns = 40/divisions. Sine bar h = L sin θ. Taper per length (D − d)/l; tailstock offset = L_total (D − d)/(2 l). Gear cutting: blank OD (T + 2)/P_d.
- Machines: lathe, drill press, milling (up vs down), shaper (tool reciprocates) vs planer (work reciprocates), broach, grinder, hone, lap. Tool materials: HSS, carbide, ceramic, CBN, diamond. Grinding wheel marking (abrasive, grain, grade, structure, bond).
- Practice: measuring tools (vernier, micrometer: 0.5 mm per turn, 0.01 mm per division), taps and dies (tap drill = D − p, metric), welding processes (SMAW, GMAW, GTAW, SAW, oxy-acetylene neutral/carburizing/oxidizing flame), casting, forging, rolling, extrusion, shop safety.
- Ideas: spindle rpm from cutting speed; machining time; index turns; sine-bar stack height; tailstock offset; tap drill size; choose a welding process or flame.
- Wrong: mm/m; radius for diameter; 118° allowance omitted; climb vs conventional. Figures: `picture`.
