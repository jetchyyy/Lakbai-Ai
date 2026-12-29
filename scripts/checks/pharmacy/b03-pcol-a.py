"""Answer checks for mock board slice b03-pcol-a (Pharmacology & Pharmacokinetics)."""


def pcol_b03_005():
    pka, ph_low, ph_high = 3.5, 5.5, 7.5
    ratio_low = 10 ** (ph_low - pka)
    ratio_high = 10 ** (ph_high - pka)
    return ratio_high / ratio_low


def pcol_b03_006():
    log_alone, log_x = 0.0, 1.2
    return 10 ** (log_x - log_alone)


def pcol_b03_007():
    ed99, ld1 = 25, 45
    return (ld1 - ed99) / ed99 * 100


def pcol_b03_013():
    cl, t_half = 6.0, 4.62
    return cl / (0.693 / t_half)


def pcol_b03_014():
    f, vd, c = 0.75, 30, 10
    return c * vd / f


def pcol_b03_015():
    r1, c1, c2 = 120, 15, 20
    return r1 * c2 / c1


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
    weight, dose, mg, ml = 70, 0.1, 4, 250
    return dose * weight * 60 / (mg * 1000 / ml)


def pcol_b03_038():
    required, last_dose, now = 24, 22, 7
    return required - (now - last_dose) % 24


def pcol_b03_049():
    patch, ref_patch, ref_morphine, cut = 50, 25, 60, 0.25
    return patch / ref_patch * ref_morphine * (1 - cut)


def pcol_b03_050():
    dose, per_day, divisor = 200, 2, 3
    return dose * per_day / divisor
