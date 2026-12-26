"""Answer checks for practice bank part pceut-a (Pharmaceutics)."""

import math


def pceut_001():
    a_minus, ha, pka = 0.15, 0.10, 4.76
    return pka + math.log10(a_minus / ha)


def pceut_002():
    ph, pka = 7.40, 7.90
    return 100.0 / (1.0 + 10 ** (pka - ph))


def pceut_003():
    c = 0.20
    return 0.576 * c


def pceut_004():
    m, i, kf = 0.15, 2.60, 1.86
    return kf * m * i


def pceut_005():
    m, t_c, r, i = 0.30, 25.0, 0.08206, 1.0
    return m * r * (t_c + 273.15) * i


def pceut_006():
    pka, ph, k_part = 4.80, 5.40, 15.0
    return k_part / (1.0 + 10.0 ** (ph - pka))


def pceut_007():
    c, p = 2, 3
    return c - p + 1


def pceut_008():
    x_etoh, p_etoh, x_w, p_w = 0.40, 59.0, 0.60, 23.8
    return x_etoh * p_etoh + x_w * p_w


def pceut_009():
    k, vw, vo, n, m0 = 4.0, 50.0, 25.0, 2, 100.0
    return m0 * (vw / (vw + k * vo)) ** n


def pceut_010():
    ksp = 1.1e-10
    return math.sqrt(ksp)


def pceut_011():
    pka, s0, s = 8.40, 0.0020, 0.0420
    return pka + math.log10(s0 / (s - s0))


def pceut_021():
    groups = [(100, 2.0), (50, 4.0), (10, 10.0)]
    num = sum(n * (d ** 3) for n, d in groups)
    den = sum(n * (d ** 2) for n, d in groups)
    return num / den


def pceut_022():
    r, h, rho, g = 0.025, 3.20, 1.00, 980.0
    return 0.5 * r * h * rho * g


def pceut_023():
    rho_bulk, rho_tapped = 0.48, 0.60
    return (rho_tapped - rho_bulk) / rho_tapped * 100.0


def pceut_024():
    v_bulk, v_tapped = 82.0, 64.0
    return v_bulk / v_tapped


def pceut_025():
    v_bulk, v_true = 125.0, 75.0
    return (1.0 - v_true / v_bulk) * 100.0


def pceut_026():
    d_vs, rho = 4.0e-4, 1.50
    return 6.0 / (rho * d_vs)


def pceut_027():
    f_dial, beta, length = 640.0, 0.920, 6.00
    return (f_dial * beta) / (2.0 * length)


def pceut_028():
    v0, vu, v_inf = 50.0, 36.0, 12.0
    f_sed = vu / v0
    f_inf = v_inf / v0
    return f_sed / f_inf


def pceut_029():
    gamma_s, gamma_l, gamma_ls = 72.8, 30.0, 52.0
    return gamma_s - (gamma_l + gamma_ls)


def pceut_030():
    eta_0, phi = 1.00, 0.040
    return eta_0 * (1.0 + 2.5 * phi)


def pceut_041():
    c0, k0 = 125.0, 0.50
    return 0.10 * c0 / k0


def pceut_042():
    c0, k0, t = 100.0, 0.25, 60.0
    return c0 - k0 * t


def pceut_043():
    k1 = 3.5e-4
    return 0.105 / k1


def pceut_044():
    c0, c, t = 250.0, 200.0, 48.0
    k1 = math.log(c0 / c) / t
    return 0.693 / k1


def pceut_045():
    k1, t = 0.015, 12.0
    return 100.0 * math.exp(-k1 * t)


def pceut_046():
    c0, k2 = 0.050, 0.40
    return 1.0 / (k2 * c0)


def pceut_047():
    k1, t1, t2, ea, r = 2.0e-3, 25.0 + 273.15, 40.0 + 273.15, 80000.0, 8.314
    return k1 * math.exp((ea / r) * (1.0 / t1 - 1.0 / t2))


def pceut_048():
    k1, k2 = 1.20e-4, 1.80e-3
    t1, t2, r = 25.0 + 273.15, 50.0 + 273.15, 8.314
    ea_j = r * math.log(k2 / k1) / (1.0 / t1 - 1.0 / t2)
    return ea_j / 1000.0


def pceut_049():
    t90_1, q10, dt = 14.0, 3.0, 20.0
    return t90_1 / (q10 ** (dt / 10.0))


def pceut_050():
    k1, cs = 4.0e-3, 2.5
    return k1 * cs


def pceut_051():
    t_half, frac_rem = 30.0, 0.850
    k1 = 0.693 / t_half
    return math.log(1.0 / frac_rem) / k1


def pceut_061():
    force_n, diam_mm, thick_mm, pi = 94.2, 10.0, 4.0, 3.14
    return (2.0 * force_n) / (pi * diam_mm * thick_mm)


def pceut_062():
    batch_kg, pct_w_w = 24.0, 0.75
    return batch_kg * 1000.0 * (pct_w_w / 100.0)


def pceut_063():
    total_w, n_tabs = 10000.0, 20
    avg_w = total_w / n_tabs
    return avg_w * 1.05


def pceut_064():
    n_caps, total_cap, caffeine, apap = 60, 400.0, 60.0, 150.0
    lactose_per_cap = total_cap - (caffeine + apap)
    return n_caps * lactose_per_cap / 1000.0


def pceut_065():
    n_tabs, tab_w_kg, binder_pct, soln_pct = 50000, 0.400e-3, 0.045, 0.150
    blend_kg = n_tabs * tab_w_kg
    pvp_kg = blend_kg * binder_pct
    return pvp_kg / soln_pct


def pceut_066():
    dose, vol_ml, conc = 500.0, 900.0, 0.450
    return (conc * vol_ml) / dose * 100.0


def pceut_067():
    w, v, rho_true = 0.480, 0.375, 1.60
    rho_app = w / v
    return (1.0 - rho_app / rho_true) * 100.0


def pceut_068():
    cores_kg, gain_pct, solids_pct = 40.0, 0.030, 0.120
    return (cores_kg * gain_pct) / solids_pct


def pceut_069():
    n_caps, v_cap = 100, 0.68
    m_drug, rho_drug, rho_lactose = 0.240, 0.80, 0.60
    v_drug = m_drug / rho_drug
    v_lactose = v_cap - v_drug
    return n_caps * v_lactose * rho_lactose



