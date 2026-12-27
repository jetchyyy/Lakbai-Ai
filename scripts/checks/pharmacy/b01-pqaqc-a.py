"""Answer checks for mock board slice b01-pqaqc-a (Quality Assurance / Quality Control)."""


def pqaqc_b01_008():
    usl, lsl, mean, sd = 105.0, 95.0, 100.5, 1.2
    cpu = (usl - mean) / (3 * sd)
    cpl = (mean - lsl) / (3 * sd)
    return min(cpu, cpl)


def pqaqc_b01_009():
    spiked, recovered = 100.0, 98.2
    return (recovered / spiked) * 100


def pqaqc_b01_013():
    v_acid, v_base, n_base = 20.00, 24.50, 0.1020
    return (n_base * v_base) / v_acid


def pqaqc_b01_014():
    mass, v, n, mw = 0.4500, 31.80, 0.1005, 138.12
    meq_wt = mw / 1000
    return (v * n * meq_wt / mass) * 100


def pqaqc_b01_015():
    w, v_sample, v_blank, n, mw_koh = 5.000, 3.60, 0.10, 0.1000, 56.11
    return ((v_sample - v_blank) * n * mw_koh) / w


def pqaqc_b01_016():
    # Half-equivalence point at 10.0 mL on the curve has pH = 4.75
    v_eq = 20.0
    v_half = v_eq / 2
    curve = {0.0: 2.88, 10.0: 4.75, 20.0: 8.72}
    return curve[v_half]


def pqaqc_b01_021():
    mass, v_hcl, n_hcl, v_naoh, n_naoh, mw = 0.5000, 50.00, 0.2000, 14.20, 0.1000, 100.09
    meq_reacted = v_hcl * n_hcl - v_naoh * n_naoh
    meq_wt = mw / (2 * 1000)
    return (meq_reacted * meq_wt / mass) * 100


def pqaqc_b01_022():
    mass, v1, n, mw_na2co3 = 1.000, 18.00, 0.2500, 105.99
    mmol_na2co3 = v1 * n
    return (mmol_na2co3 * mw_na2co3 / 1000 / mass) * 100


def pqaqc_b01_023():
    mass, m_fe2o3, mw_fe2o3, aw_fe = 0.8000, 0.2310, 159.69, 55.845
    gf = (2 * aw_fe) / mw_fe2o3
    return (m_fe2o3 * gf / mass) * 100


def pqaqc_b01_027():
    a_1pct, b, c_ug_ml = 420, 1.00, 12.0
    c_pct = c_ug_ml / 10000
    return a_1pct * b * c_pct


def pqaqc_b01_028():
    a, a_1pct, b, df = 0.414, 207, 1.00, 10
    c_dil_pct = a / (a_1pct * b)
    c_dil_mg_ml = c_dil_pct * 10
    return c_dil_mg_ml * df


def pqaqc_b01_029():
    log_c = 1.00
    return 10 ** log_c


def pqaqc_b01_035():
    alpha, l_dm, c_pct = 2.64, 2.00, 2.500
    return (100 * alpha) / (l_dm * c_pct)


def pqaqc_b01_036():
    q1, y1, q2, y2 = 0.000, 1.00, 0.020, 3.40
    return (y2 - y1) / (q2 - q1)


def pqaqc_b01_042():
    t0, tr1, tr2 = 1.10, 4.40, 5.28
    return (tr2 - t0) / (tr1 - t0)


def pqaqc_b01_043():
    import math
    n, alpha, k2 = 6400, 1.15, 3.0
    return (math.sqrt(n) / 4) * ((alpha - 1) / alpha) * (k2 / (1 + k2))


def pqaqc_b01_044():
    m_theo, m_meas = 366.1118, 366.1131
    return ((m_meas - m_theo) / m_theo) * 1e6


def pqaqc_b01_049():
    n2_h_values = [0.30, 0.18, 0.28, 0.44, 0.66, 0.88]
    return min(n2_h_values)


def pqaqc_b01_050():
    # (a + b)^2 with a=1, b=1 gives 1 : 2 : 1; normalized to M = 100%
    coeff_m, coeff_m2 = 1, 2
    return (coeff_m2 / coeff_m) * 100
