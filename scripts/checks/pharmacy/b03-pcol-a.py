"""Answer checks for mock board slice b03-pcol-a (Pharmacology & Pharmacokinetics)."""


def pcol_b03_005():
    ec50, n, f = 4, 2, 0.90
    return ec50 * (f / (1 - f)) ** (1 / n)


def pcol_b03_006():
    log_alone, log_x = 0.0, 1.2
    return 10 ** (log_x - log_alone)


def pcol_b03_007():
    ed99, ld1 = 25, 45
    return (ld1 - ed99) / ed99 * 100


def pcol_b03_013():
    renal, metabolic, remaining = 0.25, 0.75, 0.5
    return 1 / (renal + metabolic * remaining)


def pcol_b03_014():
    bound_before, bound_after = 0.99, 0.97
    return (1 - bound_after) / (1 - bound_before)


def pcol_b03_015():
    ka, ke, ln6 = 1.2, 0.20, 1.792
    return ln6 / (ka - ke)


def pcol_b03_018():
    import math
    dose, vd, ke, tau = 500, 50, 0.10, 8
    decay = math.exp(-ke * tau)
    return dose / vd / (1 - decay) * decay


def pcol_b03_019():
    auc, aumc = 80, 800
    return 1 / (aumc / auc)


def pcol_b03_020():
    qh, cl_int, fu = 90, 180, 0.50
    u = fu * cl_int
    return qh * u / (qh + u)


def pcol_b03_021():
    km, vmax, css, step = 4, 400, 16, 25
    new_rate = vmax * css / (km + css) + step
    return (km * new_rate / (vmax - new_rate) - css) / css * 100


def pcol_b03_022():
    import math
    test, reference, se, t = 8.8, 10.0, 0.060, 1.717
    return math.exp(math.log(test / reference) - t * se) * 100


def pcol_b03_031():
    map_, cvp, hr, sv_ml = 70, 10, 100, 60
    return 80 * (map_ - cvp) / (hr * sv_ml / 1000)


def pcol_b03_038():
    required, last_dose, now = 24, 22, 7
    return required - (now - last_dose) % 24


def pcol_b03_049():
    mac_sevo, mac_n2o, n2o, target = 2.0, 104, 52, 1.3
    return (target - n2o / mac_n2o) * mac_sevo


def pcol_b03_050():
    dose, per_day, divisor = 200, 2, 3
    return dose * per_day / divisor
