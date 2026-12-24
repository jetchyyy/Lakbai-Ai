"""Recomputes each CMST-C problem from its givens, in the unit of its options."""
from math import pi


def cmst_255():  # cement bags for 10 columns, Class B, 5% waste
    n, b, h, length, factor, waste = 10, 0.40, 0.50, 4.0, 7.5, 0.05
    return n * b * h * length * factor * (1 + waste)


def cmst_256():  # washed sand for 8 square footings, m^3
    n, side, t, sand_factor = 8, 1.80, 0.45, 0.50
    return n * side**2 * t * sand_factor


def cmst_257():  # cement bags for 6 circular piers, Class AA, 5% waste
    n, dia, height, factor, waste = 6, 0.60, 4.5, 12.0, 0.05
    return n * pi * (dia / 2) ** 2 * height * factor * (1 + waste)


def cmst_258():  # cement bags for wall footing + stem wall, 8% waste
    length = 42.0
    a_footing = 0.60 * 0.30
    a_stem = 0.20 * 1.20
    factor, waste = 9.0, 0.08
    return length * (a_footing + a_stem) * factor * (1 + waste)


def cmst_259():  # formwork contact area for 6 beams below slab, m^2
    n, b, h, ts, span = 6, 0.30, 0.55, 0.12, 5.0
    return n * span * (2 * (h - ts) + b)


def cmst_260():  # formwork contact area for 10 square columns, m^2
    n, b, height = 10, 0.35, 3.20
    return n * 4 * b * height


def cmst_261():  # slab soffit + edge formwork area, m^2
    length, width, t = 12.0, 8.0, 0.15
    return length * width + 2 * (length + width) * t


def cmst_262():  # mass of 4 continuous 20 mm bars with 5% waste, kg
    n, length, unit_mass, waste = 4, 6.40, 2.466, 0.05
    return n * length * unit_mass * (1 + waste)


def cmst_263():  # mass of 12 mm slab bars at 150 mm spacing, kg
    span_along, spacing, cut_len, unit_mass = 6.0, 0.15, 4.40, 0.888
    count = span_along / spacing + 1
    return count * cut_len * unit_mass


def cmst_264():  # stirrup steel mass for 4 beams, kg
    beams, zone, spacing, cut_len, unit_mass = 4, 5.25, 0.15, 1.35, 0.617
    per_beam = zone / spacing + 1
    return beams * per_beam * cut_len * unit_mass


def cmst_265():  # column vertical bars with 40d lap splice, kg
    n, dia, height, lap_mult, unit_mass = 8, 0.025, 3.60, 40, 3.853
    return n * (height + lap_mult * dia) * unit_mass


def cmst_266():  # CHB count with openings and 5% waste, pcs
    gross = 16.0 * 3.0
    doors = 2 * 1.0 * 2.0
    windows = 2 * 2.0 * 1.0
    per_m2, waste = 12.5, 0.05
    return (gross - doors - windows) * per_m2 * (1 + waste)


def cmst_267():  # cement bags for CHB laying + 2-face plastering, 5% waste
    area, laying, plaster, faces, waste = 80.0, 0.522, 0.192, 2, 0.05
    return area * (laying + faces * plaster) * (1 + waste)


def cmst_268():  # floor tiles with 10% waste, tiles
    area = 7.2 * 6.0
    tile_area = 0.60 * 0.60
    waste = 0.10
    return (area / tile_area) * (1 + waste)


def cmst_269():  # paint volume (1 coat primer + 2 coats topcoat), gal
    area, cov_primer, cov_top, coats_top = 320.0, 28.0, 25.0, 2
    return area / cov_primer + coats_top * area / cov_top


def cmst_270():  # corrugated GI roofing sheets for both slopes, sheets
    slopes, ridge, eff_width, rows_per_slope = 2, 11.40, 0.76, 2
    return slopes * (ridge / eff_width) * rows_per_slope


def cmst_271():  # bank volume of backfill for pipe trench, m^3
    length, width, depth, pipe_dia, shrink = 24.0, 1.20, 1.80, 0.40, 0.85
    v_trench = length * width * depth
    v_pipe = length * pi * (pipe_dia / 2) ** 2
    return (v_trench - v_pipe) / shrink


def cmst_272():  # detailed unit price with OCM, profit, and VAT, pesos
    dc, ocm, profit, vat = 6400.0, 0.12, 0.10, 0.12
    return dc * (1 + ocm + profit) * (1 + vat)


def cmst_273():  # escalated unit cost by weighted components, pesos
    base, w_mat, r_mat, w_lab, r_lab = 1500.0, 0.65, 0.24, 0.35, 0.08
    return base * (w_mat * (1 + r_mat) + w_lab * (1 + r_lab))


def cmst_274():  # total board feet of lumber, bd ft
    n, t_in, w_in, l_ft = 30, 2, 6, 12
    return n * t_in * w_in * l_ft / 12


def cmst_280():  # CPM project duration, days
    a, b, c, d, e = 4, 6, 7, 3, 5
    return max(a + c + e, b + d + e)


def cmst_281():  # total float of activity C, days
    a, b, c, g, d, e, f = 5, 8, 4, 2, 6, 3, 4
    es_c = a
    ef_c = es_c + c
    ef_g = ef_c + g
    ef_d = b + d
    ef_e = a + e
    es_f = max(ef_d, ef_g, ef_e)
    proj = es_f + f
    ls_f = proj - f
    ls_g = ls_f - g
    ls_c = ls_g - c
    return ls_c - es_c


def cmst_282():  # free float of activity C, days
    a, e, b, c, d, f = 3, 9, 10, 4, 3, 6
    ef_c = a + c
    es_d = max(ef_c, e)
    return es_d - ef_c


def cmst_283():  # minimum cost to crash from 11 d to 9 d, pesos
    slope_a = (16000 - 10000) / (6 - 4)
    slope_b = (10000 - 8000) / (4 - 3)
    slope_c = (17000 - 12000) / (5 - 3)
    slope_d = (12000 - 9000) / (6 - 4)
    day1 = min(slope_a, slope_c)
    day2 = min(slope_a, slope_c) + min(slope_b, slope_d)
    return day1 + day2


def cmst_284():  # minimum cost to crash parallel critical paths by 1 day, pesos
    slope_a, slope_c = 4000, 3500
    slope_b, slope_d = 2000, 5000
    return min(slope_a, slope_c) + min(slope_b, slope_d)


def cmst_285():  # PERT expected duration, days
    a, m, b = 5, 8, 17
    return (a + 4 * m + b) / 6


def cmst_286():  # PERT critical path standard deviation, days
    spans = [(4, 10), (5, 17), (3, 15)]
    variance = sum(((b - a) / 6) ** 2 for a, b in spans)
    return variance**0.5


def cmst_287():  # PERT probability of completion within 46 days, %
    te, var, target = 40, 16, 46
    z = (target - te) / (var**0.5)
    # Stem gives P(Z <= 1.50) = 0.9332
    assert abs(z - 1.50) < 1e-9
    return 0.9332 * 100


def cmst_288():  # Cost Performance Index (CPI)
    ev, ac = 3.40, 4.25
    return ev / ac


def cmst_289():  # Schedule Performance Index (SPI)
    ev, pv = 5.10, 6.00
    return ev / pv


def cmst_290():  # Estimate at Completion (EAC = BAC / CPI), pesos
    bac, ev, ac = 12_000_000, 4_800_000, 6_000_000
    cpi = ev / ac
    return bac / cpi


def cmst_291():  # Cost Variance (CV = EV - AC), pesos
    bac, earned_pct, ac = 10_000_000, 0.42, 4_500_000
    ev = bac * earned_pct
    return ev - ac


def cmst_292():  # working days for concrete pour, days
    vol, rate, shift = 180.0, 4.5, 8.0
    return vol / (rate * shift)


def cmst_293():  # carpenters needed per floor
    man_hours, shift, days = 120.0, 8.0, 3.0
    return man_hours / (shift * days)


def cmst_294():  # total liquidated damages, pesos
    contract, rate, overrun, ext = 20_000_000, 0.001, 18, 6
    return (overrun - ext) * rate * contract


def cmst_304():  # downstream invert elevation, m
    length, slope, e1 = 24.0, 0.02, 10.45
    return e1 - slope * length


def cmst_305():  # lighting branch circuit current, A
    v, n1, w1, n2, w2 = 230.0, 12, 18.0, 8, 24.0
    return (n1 * w1 + n2 * w2) / v


def cmst_306():  # fire sprinkler heads required
    bay_l, bay_w, grid_l, grid_w = 18.0, 12.0, 3.0, 4.0
    return (bay_l * bay_w) / (grid_l * grid_w)


def cmst_328():  # excavator hourly output, loose m^3/hr
    cap, fill, cycle_min, eff_min = 1.20, 0.85, 0.40, 50.0
    return cap * fill * (eff_min / cycle_min)


def cmst_329():  # dump trucks needed to match loader
    load_min, non_load_min = 2.5, 15.0
    return (load_min + non_load_min) / load_min


def cmst_330():  # truckloads for clay excavation with 25% swell
    bank_vol, swell, truck_cap = 1800.0, 0.25, 15.0
    return bank_vol * (1 + swell) / truck_cap


def cmst_331():  # loose borrow volume for compacted embankment, m^3
    comp_vol, shrink, swell = 4000.0, 0.80, 1.20
    return (comp_vol / shrink) * swell


def cmst_332():  # net crane payload capacity, tonnes
    gross, hook, spreader, slings = 18.5, 0.45, 0.35, 0.20
    return gross - (hook + spreader + slings)


def cmst_333():  # transit mixers needed to sustain pump rate
    pump_rate, mixer_cap, cycle_min = 30.0, 6.0, 60.0
    return (pump_rate / mixer_cap) * (cycle_min / 60.0)


def cmst_334():  # bulldozer hourly production, loose m^3/hr
    cap, dist_m, v_fwd_kmh, v_rev_kmh, fixed_min, eff_min = 3.6, 40.0, 3.2, 6.4, 0.20, 50.0
    t_fwd = dist_m / (v_fwd_kmh * 1000 / 60)
    t_rev = dist_m / (v_rev_kmh * 1000 / 60)
    return cap * eff_min / (t_fwd + t_rev + fixed_min)


def cmst_335():  # vibratory roller compacted output, m^3/hr
    eff_width, speed_kmh, lift_m, passes, eff = 1.90, 4.0, 0.20, 4, 50 / 60
    return eff_width * (speed_kmh * 1000) * lift_m * eff / passes


def cmst_336():  # tower crane concrete placement time, hr
    vol, bucket, cycle_min = 54.0, 1.50, 4.5
    return (vol / bucket) * cycle_min / 60.0


def cmst_337():  # formwork design lateral concrete pressure, kPa
    h, rate, temp, gamma = 4.0, 1.5, 25.0, 24.0
    p_formula = 7.2 + 785 * rate / (temp + 17.8)
    return min(p_formula, gamma * h)
