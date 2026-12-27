"""Answer checks for mock board slice b01-pchem-a (Pharmaceutical Chemistry)."""

import math


def pchem_b01_003():
    conc_oh = 0.0040
    poh = -math.log10(conc_oh)
    return 14.00 - poh


def pchem_b01_004():
    ka, conc = 1.6e-5, 0.025
    h = (-ka + math.sqrt(ka ** 2 + 4 * ka * conc)) / 2
    return -math.log10(h)


def pchem_b01_005():
    c0, k0 = 250, 1.25
    return 0.10 * c0 / k0


def pchem_b01_006():
    pka, ph = 9.8, 7.4
    return 10 ** (ph - pka)


def pchem_b01_009():
    v_base, c_base, pkb = 50.0, 0.10, 4.75
    c_acid = 0.10
    pka = 14.00 - pkb
    v_eq = v_base * c_base / c_acid
    c_conj_acid = (v_base * c_base) / (v_base + v_eq)
    return 0.5 * (pka - math.log10(c_conj_acid))


def pchem_b01_010():
    k25, q10, t1, t2 = 0.012, 2.5, 25, 35
    k35 = k25 * (q10 ** ((t2 - t1) / 10))
    return -math.log(0.90) / k35


def pchem_b01_011():
    ksp, conc_i = 7.1e-9, 0.10
    return (ksp / (conc_i ** 2)) * 1e9


def pchem_b01_012():
    ph_i, pka, c_tris, c_hcl, added_hcl = 8.20, 8.08, 0.40, 0.25, 0.020
    ratio = 10 ** (ph_i - pka)
    v_tris = ((1 + ratio) * c_hcl) / (c_tris + (1 + ratio) * c_hcl)
    v_hcl = 1.0 - v_tris
    n_conj = c_hcl * v_hcl
    n_base = c_tris * v_tris - n_conj
    return pka + math.log10((n_base - added_hcl) / (n_conj + added_hcl))


def pchem_b01_015():
    meq, mw, valence = 15, 98.15, 1
    return (meq * mw) / (1000 * valence)


def pchem_b01_016():
    tablet_mg, aw_fe, mw_fum = 300, 55.85, 169.90
    return tablet_mg * (aw_fe / mw_fum)


def pchem_b01_017():
    lr_k, lr_ca, added_k, rate_ml_h, hours = 4, 3, 20, 125, 8
    liters = (rate_ml_h * hours) / 1000
    return liters * (lr_k + added_k + lr_ca)


def pchem_b01_021():
    req_p, req_k = 24, 40
    p_per_ml, k_per_ml_kphos, k_per_ml_kcl = 3, 4.4, 2
    v_kphos = req_p / p_per_ml
    k_from_kphos = v_kphos * k_per_ml_kphos
    return (req_k - k_from_kphos) / k_per_ml_kcl


def pchem_b01_027():
    c1, c2, v2 = 9, 3, 450
    return (c2 * v2) / c1


def pchem_b01_028():
    mg_mass, mg_mw, mg_val = 400, 58.32, 2
    al_mass, al_mw, al_val = 400, 78.00, 3
    return (mg_mass * mg_val / mg_mw) + (al_mass * al_val / al_mw)


def pchem_b01_033():
    nahco3_mg, nahco3_mw, nahco3_val = 2100, 84.01, 1
    citric_mg, citric_mw, citric_val = 1280, 192.12, 3
    meq_na = nahco3_mg * nahco3_val / nahco3_mw
    meq_cit = citric_mg * citric_val / citric_mw
    return abs(meq_na - meq_cit)


def pchem_b01_038():
    mci = 150
    bq_per_ci = 3.7e10
    return (mci * 1e-3 * bq_per_ci) / 1e9


def pchem_b01_039():
    a0, t_half_days, hours = 80.0, 2.80, 72
    days = hours / 24
    return a0 * (0.5 ** (days / t_half_days))


def pchem_b01_043():
    t_half_p, t_half_d = 66.0, 6.01
    lam1 = math.log(2) / t_half_p
    lam2 = math.log(2) / t_half_d
    return math.log(lam2 / lam1) / (lam2 - lam1)


def pchem_b01_048():
    obs_rot, pure_rot = 36.0, 54.0
    ee_pct = (obs_rot / pure_rot) * 100
    return (100 - ee_pct) / 2
