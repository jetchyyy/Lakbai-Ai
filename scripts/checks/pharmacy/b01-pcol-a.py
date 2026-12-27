"""Answer checks for mock board slice b01-pcol-a (Pharmacology & Pharmacokinetics)."""


def pcol_b01_003():
    ed99, ld1 = 12, 60
    return ld1 / ed99


def pcol_b01_008():
    log_ec50_partial = 1
    return 10 ** log_ec50_partial


def pcol_b01_009():
    pka, ph_acid, ph_alk = 9.4, 5.4, 7.4
    return (10 ** (pka - ph_acid)) / (10 ** (pka - ph_alk))


def pcol_b01_014():
    dose_iv, auc_iv, dose_po, auc_po = 500, 100, 1000, 120
    return (auc_po * dose_iv) / (auc_iv * dose_po) * 100


def pcol_b01_015():
    dose_iv, auc = 400, 80
    return dose_iv / auc


def pcol_b01_016():
    age, weight, scr = 58, 70, 1.4
    return ((140 - age) * weight) / (72 * scr)


def pcol_b01_017():
    import math
    t_half, c0, ct = 6.0, 32, 2.0
    return t_half * math.log(c0 / ct) / math.log(2)


def pcol_b01_021():
    import math
    vd, ke, r0, t = 25, 0.20, 100, 5.0
    return (r0 / (ke * vd)) * (1 - math.exp(-ke * t))


def pcol_b01_022():
    c_last, ke, auc_0_12 = 2.4, 0.15, 64.0
    return auc_0_12 + c_last / ke


def pcol_b01_023():
    fu, gfr, cl_r = 0.25, 100, 85
    return cl_r - fu * gfr


def pcol_b01_024():
    c1, r1, c2, r2 = 10, 300, 20, 400
    km = (r2 - r1) / (r1 / c1 - r2 / c2)
    return r1 + km * (r1 / c1)


def pcol_b01_034():
    weight, rate_mcg_kg_min, bag_mg, bag_ml = 65, 5, 400, 250
    dose_mg_h = rate_mcg_kg_min * weight * 60 / 1000
    conc_mg_ml = bag_mg / bag_ml
    return dose_mg_h / conc_mg_ml


def pcol_b01_038():
    tab_strength = 3.125
    dose1, days1 = 3.125, 14
    dose2, days2 = 6.25, 14
    return (dose1 / tab_strength) * 2 * days1 + (dose2 / tab_strength) * 2 * days2


def pcol_b01_049():
    oxy_dose_bid = 30
    oxy_per_24h = oxy_dose_bid * 2
    ratio_hydro_to_oxy = 1.5 / 20
    reduction = 0.25
    return oxy_per_24h * ratio_hydro_to_oxy * (1 - reduction)


def pcol_b01_050():
    tab_strength = 500
    dose1, days1 = 500, 14
    dose2, days2 = 1000, 16
    return (dose1 / tab_strength) * 2 * days1 + (dose2 / tab_strength) * 2 * days2
