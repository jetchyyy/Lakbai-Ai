# MTEC writer notes: RME Technical Subjects

*Written 2026-12-24.* Untagged content is standard trade knowledge written from general knowledge, not checked against a source here. **[W] memory** = verify before use. **[2]** two sources. RA 7920 Sec. 19(c) lists the syllabus (see `laws.md`). Level: practical, one- or two-step arithmetic; 25 to 30% with figures.

## Conventions

- 60 Hz; 230 V single phase; three phase stated as line-to-line. Values are rms. 1 hp = 746 W. Wire sizes in mm².
- State lagging or leading with any power factor. Efficiency = output/input.
- Code values come from `pec-rules.md` only; table values (ampacity, motor full-load current) are printed in the stem. Do not invent a "standard" full-load current table.

## Ohm's law and circuit calculations (10)

- V = IR; P = VI = I²R = V²/R; energy kWh = kW × h; bill = kWh × given rate. Series, parallel, combination; dividers; KVL, KCL.
- AC: Z = √(R² + (X_L−X_C)²); single phase P = VI·pf; three phase P = √3 V I pf; motor I = hp×746/(V·pf·η) (÷√3 for three phase).
- R = ρl/A (ρ given); doubling length doubles R, doubling diameter quarters it. Temperature: R₂ = R₁[1 + α(t₂−t₁)], copper α = 0.00393/°C at 20 °C [2] (ASTM B193 via search; copper.org). Voltage drop single phase 2 × I × R_one conductor.
- Wrong: parallel resistance added; kW not converted; return conductor forgotten; √3 on single phase. Figure: `circuit`.

## Electrical machines (5)

- DC motor kinds (shunt, series, compound) and behaviour (series never run unloaded); generator self-excitation; back emf V − I_aR_a. Reverse a DC motor by reversing armature or field, not both.
- Induction motor: N_s = 120f/P; slip; reverse three phase by swapping any two leads; squirrel cage vs wound rotor. Single phase starting methods and capacitor role; reverse by swapping the start winding.
- Alternator f = PN/120. Transformer V₁/V₂ = N₁/N₂ = I₂/I₁; kVA rating; does not work on steady DC; losses core and copper.
- Wrong: ratio inverted; poles taken as pole pairs. Figures: `circuit`, `picture`.

## Control equipment (5)

- RA 7920 items: fuses, overload relays, safety switches, magnetic switches, circuit breakers, star-delta starters, transformer-type starters, DC starters.
- Fuse (one-shot; time-delay for motors), breaker (thermal = overload, magnetic = short circuit), overload relay protects the **motor** from overload, not short circuits; contactor coil, main and auxiliary contacts (NO/NC shown de-energized).
- Start-stop circuit: NC stop in series with NO start, holding contact parallel to start, overload NC in the control line. Several stops in series, several starts in parallel. Forward-reverse: mechanical and electrical interlock (NC of the other contactor). Jog breaks the seal. Star-delta: star contactor at start, then delta; never both. Motor current in star one third of delta on line [2], torque one third [2].
- DC starters: resistance in the armature circuit to limit starting current I = V/(R_a + R_start); three-point has no-volt coil in the field circuit, four-point has it across the line **[W] memory**.
- Wrong: holding contact in series; overload heaters placed in control circuit; interlock from own contactor. Figure: `ladder`.

## Electrical components (5)

- Resistor colour code (digits 0 to 9 black to white, gold ±5%, silver ±10% **[W] memory**, well established; confirm before an item), series/parallel; capacitor (parallel adds; Q = CV), inductor (series adds), diode, Zener, LED, BJT, SCR, TRIAC (AC switching, dimmers), varistor, thermistor, relay.
- Wrong: capacitors combined like resistors; anode and cathode swapped. Figures: `circuit`, `picture`.

## Maintenance and repair of machinery (5)

- Insulation resistance test (megohmmeter), polarization index (10 min / 1 min); continuity and ground tests; growler for shorted armature coils; bearing faults (noise, heat); lubrication; brush and commutator care; single-phasing symptoms (hum, overheating, will not start); vibration and alignment; drying a damp winding; cleaning, varnishing, baking.
- Frame fault-finding as symptom → likely cause → first safe check, always de-energize and lock out first.
- The code minimum insulation values in reviewers are on `pec-rules.md` with low confidence: print the acceptance value in the stem.
- Wrong: megger on a live circuit; overload reset without finding the cause.

## Test equipment (4)

- Voltmeter in parallel (high resistance), ammeter in series (low), wattmeter current coil series and potential coil parallel; clamp meter reads one conductor (both conductors of a pair read about zero); ohmmeter and megger on dead circuits only; watt-hour meter; phase sequence indicator; tachometer; frequency meter; power factor meter; earth resistance tester (fall of potential); oscilloscope.
- Meter range extension: shunt R = R_m/(n−1); multiplier R = R_m(n−1). CT secondary never open while energized; PT secondary never shorted.
- Figures: `picture` (our own drawings), `circuit`.

## Electrical engineering law (3)

`laws.md`: RME qualifications (Sec. 18), field of practice and the 500 kVA / 600 V limit (31c), minimum personnel (33), prohibitions (32), penalty (40), licence renewal 3 years.

## Occupational safety and health (5)

RA 11058 rights and duties (right to know, refuse unsafe work, free PPE), OSH committee and safety officer, training; OSHS Rule 1210 inspection and certificate; hierarchy of controls; fire classes (energized electrical = Class C; CO₂ or dry chemical, never water).

## Electrical safety (5)

- De-energize, lock and tag, verify with a tester proven before and after, ground high-voltage conductors, barrier adjacent live parts.
- First aid: do not touch the victim until power is off or they are freed with a dry insulator; call for help; CPR.
- Current, not voltage, injures; wet skin lowers resistance; GFCI detects leakage current and is not overload protection; breaker sizes protect wires, not people.
- Grounding vs bonding purpose; insulated tools and rated gloves tested before use; ladders non-conductive.
- **[W]** OEP current thresholds (see `esas.md`): print the value in the stem.

## Other technical subjects (3)

Lighting and lamp types (incandescent, fluorescent with ballast, LED, HID), lumens per watt; wiring materials and tools (identify, choose); transmission and distribution basics (step-up to cut I²R loss, pole line parts, insulators, arresters); substation equipment names; drawing symbols and reading a simple wiring diagram (switching: 3-way and 4-way). Figures: `picture`, `circuit`, `oneline`.
