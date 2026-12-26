"""Answer checks for practice bank part pqaqc-b (Quality Assurance / Quality Control)."""

import math


def pqaqc_105():
    w_init, w_final = 7.204, 7.146
    return (w_init - w_final) / w_init * 100


def pqaqc_107():
    dose_mg, vol_ml, pct_dissolved = 500, 900, 85
    return dose_mg * (pct_dissolved / 100) / vol_ml


def pqaqc_109():
    x_bar, s, k = 99.2, 1.8, 2.4
    m = x_bar  # 98.5 <= x_bar <= 101.5
    return abs(m - x_bar) + k * s


def pqaqc_110():
    x_bar, s, k = 97.2, 2.1, 2.4
    m = 98.5  # x_bar < 98.5
    return abs(m - x_bar) + k * s


def pqaqc_113():
    c0, k0 = 250, 2.5
    return 0.10 * c0 / k0


def pqaqc_114():
    ln_c0, ln_c, t = 4.605, 4.355, 20
    k = (ln_c0 - ln_c) / t
    return math.log(1 / 0.9) / k


def pqaqc_115():
    k1, t1_c = 2.0e-4, 25
    k2, t2_c = 1.0e-3, 40
    t1, t2 = t1_c + 273.15, t2_c + 273.15
    r = 8.314
    ea_j = math.log(k2 / k1) * r / (1 / t1 - 1 / t2)
    return ea_j / 1000


def pqaqc_116():
    t90_25, q10, t_ref, t_cold = 7, 2, 25, 5
    return t90_25 * (q10 ** ((t_ref - t_cold) / 10))


def pqaqc_119():
    w_total_mg, n, w_ind = 10.400 * 1000, 20, 551.2
    w_mean = w_total_mg / n
    return (w_ind - w_mean) / w_mean * 100


def pqaqc_121():
    w_init, w_final = 2.500, 2.385
    return (w_init - w_final) / w_init * 100


def pqaqc_123():
    slope_1000 = (-6.90 - (-3.50)) / (3.4 - 3.0)
    slope = slope_1000 * 1000
    r = 8.314
    return (-slope * r) / 1000


def pqaqc_125():
    log_n0, log_n, t = 6.0, 2.0, 8.0
    return t / (log_n0 - log_n)


def pqaqc_126():
    log_n0, log_sal, d121 = 4, -6, 1.5
    return d121 * (log_n0 - log_sal)


def pqaqc_127():
    t1, d1, t2, d2 = 115, 8.0, 121, 2.0
    return (t2 - t1) / math.log10(d1 / d2)


def pqaqc_128():
    t, temp, t_ref, z = 15.0, 111, 121, 10
    return t * (10 ** ((temp - t_ref) / z))


def pqaqc_133():
    colonies, dilution, vol_plated = 45, 1e-4, 0.1
    return colonies / (dilution * vol_plated)


def pqaqc_134():
    dt_min = (7.0 - 2.0) * 60
    log_n0, log_nt = 4.0, 7.0
    n_gen = (log_nt - log_n0) / math.log10(2)
    return dt_min / n_gen


def pqaqc_137():
    k, m = 5, 10
    return k / m


def pqaqc_138():
    el, conc, lam = 0.50, 25, 0.125
    return (el * conc) / lam


def pqaqc_141():
    dil_test, dil_phenol = 450, 90
    return dil_test / dil_phenol


def pqaqc_142():
    n0, n14 = 2.5e7, 5.0e2
    return math.log10(n0 / n14)


def pqaqc_145():
    vol = 4.0 * 5.0 * 3.0
    q = 1800
    return q / vol


def pqaqc_148():
    points = [(0.25, 0.82), (0.5, 0.78), (1.0, 0.45), (2.0, 0.04), (4.0, 0.03), (8.0, 0.03)]
    return next(conc for conc, od in points if od <= 0.05)


def pqaqc_152():
    c1, c2, v2 = 95, 70, 500
    return (c2 * v2) / c1


def pqaqc_165():
    cells, dil, vol = 160, 20, 0.4
    return (cells * dil) / vol


def pqaqc_166():
    wbc, segs, bands = 6400, 55, 5
    return wbc * (segs + bands) / 100


def pqaqc_167():
    wbc, pct_lymph, pct_cd4 = 5000, 30, 28
    return wbc * (pct_lymph / 100) * (pct_cd4 / 100)


def pqaqc_168():
    t21, t28 = 160, 2560
    return t28 / t21


def pqaqc_169():
    tube = 6
    return 2 ** tube


def pqaqc_173():
    a450, intercept, slope, dil = 0.580, 0.080, 0.025, 10
    c_dil = (a450 - intercept) / slope
    return c_dil * dil


def pqaqc_174():
    parasites, wbc_counted, patient_wbc = 150, 200, 8000
    return (parasites * patient_wbc) / wbc_counted


def pqaqc_175():
    eggs, factor = 18, 24
    return eggs * factor


def pqaqc_176():
    c0, t, t_half = 1200, 63, 21
    n = t / t_half
    return c0 / (2 ** n)


def pqaqc_177():
    cases, pop, mult = 18, 6000, 1000
    return (cases / pop) * mult


def pqaqc_178():
    cases, pop = 135, 4500
    return (cases / pop) * 100


def pqaqc_179():
    ill, exposed = 42, 120
    return (ill / exposed) * 100


def pqaqc_180():
    tp, fn = 90, 10
    return tp / (tp + fn) * 100


def pqaqc_181():
    tp, fp = 85, 15
    return tp / (tp + fp) * 100


def pqaqc_182():
    r_exp = 36 / 300
    r_unexp = 12 / 400
    return r_exp / r_unexp


def pqaqc_183():
    a, b, c, d = 40, 30, 20, 60
    return (a * d) / (b * c)


def pqaqc_184():
    cer, eer = 0.120, 0.070
    arr = cer - eer
    return 1 / arr


def pqaqc_185():
    cases = 10 + 28 + 52 + 40 + 20 + 10
    deaths = 12
    return (deaths / cases) * 100


def pqaqc_186():
    r0 = 5.0
    return (1 - 1 / r0) * 100


def pqaqc_187():
    v2, c2, c1 = 50000, 2.0, 50000
    return (c2 * v2) / c1


def pqaqc_188():
    do0, do5, p = 8.4, 2.4, 30 / 300
    return (do0 - do5) / p



