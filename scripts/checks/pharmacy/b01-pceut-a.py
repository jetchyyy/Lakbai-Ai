"""Answer checks for PhLE mock board b01-pceut-a (Pharmaceutics)."""

import math


def pceut_b01_003():
    c = 0.10
    return 0.576 * c


def pceut_b01_004():
    ksp, cl = 1.8e-10, 0.050
    return (ksp / cl) * 1e9


def pceut_b01_008():
    pka, s0, s = 4.20, 0.0010, 0.025
    return pka + math.log10((s - s0) / s0)


def pceut_b01_009():
    kb, m, i = 0.512, 0.50, 1.0
    return kb * m * i


def pceut_b01_013():
    rho_bulk, rho_tapped = 0.52, 0.65
    return rho_tapped / rho_bulk


def pceut_b01_014():
    tau, gamma = 120.0, 80.0
    return (tau / gamma) * 100.0


def pceut_b01_018():
    vm, na, sigma, v_stp = 1.20, 6.022e23, 16.2e-20, 22414.0
    return (vm * na * sigma) / v_stp


def pceut_b01_023():
    c0, k0 = 50.0, 0.40
    return (0.10 * c0) / k0


def pceut_b01_024():
    t1, t2, q10, t90_1 = 5.0, 25.0, 3.0, 180.0
    return t90_1 / (q10 ** ((t2 - t1) / 10.0))


def pceut_b01_028():
    r, t1, t2, ratio = 8.314, 25.0 + 273.15, 35.0 + 273.15, 3.0
    return (r * math.log(ratio) / (1.0 / t1 - 1.0 / t2)) / 1000.0


def pceut_b01_029():
    y0, y4, t0, t4 = 10.0, 26.0, 0.0, 40.0
    return (y4 - y0) / (t4 - t0)


def pceut_b01_034():
    api, mcc, ccs, mgst = 450.0, 120.0, 24.0, 6.0
    return ccs / (api + mcc + ccs + mgst) * 100.0


def pceut_b01_035():
    w0, w1 = 13.00, 12.91
    return ((w0 - w1) / w0) * 100.0


def pceut_b01_041():
    x_bar, s, k = 98.5, 2.4, 2.4
    m = x_bar
    return abs(m - x_bar) + k * s


def pceut_b01_042():
    n_caps, dose_cap, tab_strength, tab_wt, cap_total = 30, 12.5, 25.0, 150.0, 200.0
    n_tabs = (n_caps * dose_cap) / tab_strength
    diluent_mg = (n_caps * cap_total) - (n_tabs * tab_wt)
    return diluent_mg / 1000.0


def pceut_b01_047():
    f1, h1, f2, h2 = 0.70, 10.5, 0.30, 12.0
    return f1 * h1 + f2 * h2


def pceut_b01_048():
    w2, c2, c1 = 60.0, 2.0, 10.0
    return (w2 * c2) / c1
