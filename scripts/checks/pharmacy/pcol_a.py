"""Answer checks for practice bank part pcol-a (Pharmacology & Pharmacokinetics)."""


def pcol_001():
    td1, ed99 = 90, 60
    return td1 / ed99


def pcol_003():
    pka, ph = 4.4, 3.4
    return 100 / (1 + 10 ** (ph - pka))


def pcol_005():
    pka, ph = 8.0, 7.4
    return 100 / (1 + 10 ** (ph - pka))


def pcol_007():
    kd, frac = 4.0, 0.80
    return frac * kd / (1 - frac)


def pcol_009():
    ec50, b, kb = 10, 30, 10
    return ec50 * (1 + b / kb)


def pcol_011():
    pka, ph_plasma, ph_gastric = 4.4, 7.4, 1.4
    return (1 + 10 ** (ph_plasma - pka)) / (1 + 10 ** (ph_gastric - pka))


def pcol_013():
    ec50_x, ec50_y = 2, 20
    return ec50_y / ec50_x


def pcol_015():
    ed50, ld50 = 5.0, 125
    return ld50 / ed50


def pcol_021():
    au, dt, cp = 120, 6.0, 4.0
    return (au / dt) / cp


def pcol_022():
    import math
    c0, ct, t = 40, 10, 6.0
    # Using ln 2 = 0.693 as stated in stem
    t_half = t / (math.log(c0 / ct) / math.log(2))
    return 0.693 / t_half


def pcol_023():
    vd, ke = 35, 0.14
    return ke * vd


def pcol_024():
    c0, t_half, t = 64, 4.0, 12
    return c0 * (0.5 ** (t / t_half))


def pcol_025():
    import math
    dose, vd, ke, t = 400, 20, 0.20, 5.0
    c0 = dose / vd
    return c0 * math.exp(-ke * t)


def pcol_026():
    r0, cl = 75, 5.0
    return r0 / cl


def pcol_027():
    css, t_half, t = 20, 6.0, 12
    return css * (1 - 0.5 ** (t / t_half))


def pcol_028():
    css, vd, f = 15, 40, 0.75
    return css * vd / f


def pcol_029():
    css, cl, tau, f = 12, 4.0, 8.0, 0.80
    return css * cl * tau / f


def pcol_030():
    vp, vt, fu, fut = 3.0, 39, 0.20, 0.10
    return vp + vt * (fu / fut)


def pcol_031():
    cl_h, q_h, fa = 63, 90, 1
    eh = cl_h / q_h
    return fa * (1 - eh) * 100


def pcol_032():
    dose_norm, fe, crcl_pt, crcl_norm = 1000, 0.80, 25, 100
    return dose_norm * (1 - fe * (1 - crcl_pt / crcl_norm))


def pcol_033():
    age, weight, scr = 60, 60, 1.2
    return ((140 - age) * weight) / (72 * scr) * 0.85


def pcol_034():
    fu, gfr = 0.60, 120
    return fu * gfr


def pcol_035():
    vd, cl = 50, 5.0
    t_half = 0.693 * vd / cl
    return 4 * t_half


def pcol_036():
    import math
    t_half, tau = 8.0, 4.0
    ke = 0.693 / t_half
    return 1 / (1 - math.exp(-ke * tau))


def pcol_037():
    c0, ct, k0 = 180, 60, 15
    return (c0 - ct) / k0


def pcol_038():
    target_dose, s = 400, 0.80
    return target_dose / s


def pcol_039():
    t = [0, 2, 4, 6]
    c = [0, 8.0, 6.0, 3.0]
    return sum((c[i] + c[i + 1]) / 2 * (t[i + 1] - t[i]) for i in range(len(t) - 1))


def pcol_040():
    r0, css, t_half = 60, 12, 6.93
    cl = r0 / css
    ke = 0.693 / t_half
    return cl / ke


def pcol_041():
    vd, ke, cl_h = 10, 0.3465, 2.0
    cl_total = ke * vd
    return cl_total - cl_h


def pcol_042():
    vmax, km, css = 420, 4.0, 16
    return vmax * css / (km + css)


def pcol_053():
    sbp, dbp = 150, 90
    return dbp + (sbp - dbp) / 3


def pcol_060():
    weight, vd_per_kg, c_target, f = 60, 7.0, 1.5, 0.75
    vd_total = vd_per_kg * weight
    return c_target * vd_total / f


def pcol_068():
    weight, dose_per_kg, max_dose, bolus_frac = 80, 0.9, 90, 0.10
    total = min(weight * dose_per_kg, max_dose)
    return total * bolus_frac


def pcol_080():
    weight, max_mg_kg, pct_wv = 70, 7.0, 2.0
    conc_mg_ml = pct_wv * 10
    return (weight * max_mg_kg) / conc_mg_ml


def pcol_088():
    weight, dose_per_kg, rate_mg_min = 75, 20, 50
    return (weight * dose_per_kg) / rate_mg_min


def pcol_095():
    po_dose, po_eq, iv_eq = 90, 30, 10
    return po_dose * (iv_eq / po_eq)



