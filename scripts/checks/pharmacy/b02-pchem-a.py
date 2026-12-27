"""Answer checks for mock board slice b02-pchem-a (Pharmaceutical Chemistry)."""

import math


def pchem_b02_003():
    conc, pka = 0.050, 4.76
    kb = 10 ** (-(14.00 - pka))
    oh = (-kb + math.sqrt(kb ** 2 + 4 * kb * conc)) / 2
    return 14.00 + math.log10(oh)


def pchem_b02_004():
    k2, c0 = 0.040, 0.25
    return 1.0 / (k2 * c0)


def pchem_b02_005():
    e0, fe3, fe2, n = 0.771, 0.10, 0.0010, 1
    return e0 - (0.0592 / n) * math.log10(fe2 / fe3)


def pchem_b02_008():
    slope, r_const = -9620.0, 8.314
    return (-slope * r_const) / 1000.0


def pchem_b02_009():
    pka1, pka2 = 2.15, 7.20
    ph1 = 0.5 * (pka1 + pka2)
    ph2 = pka2
    return ph2 - ph1


def pchem_b02_010():
    c_mg, v_mg, v_buf, ph = 0.020, 100.0, 100.0, 9.00
    mg_mix = c_mg * v_mg / (v_mg + v_buf)
    oh = 10 ** (-(14.00 - ph))
    return mg_mix * (oh ** 2) * 1e12


def pchem_b02_011():
    conc, ka = 1.0e-3, 4.5e-4
    x = (-ka + math.sqrt(ka ** 2 + 4 * ka * conc)) / 2
    return -math.log10(x)


def pchem_b02_015():
    g_mono, mw_mono = 18.0, 137.99
    g_di, mw_di = 48.0, 268.07
    v_bottle, v_dose = 250.0, 15.0
    meq_bottle = (g_mono * 1000 / mw_mono) * 1 + (g_di * 1000 / mw_di) * 2
    return meq_bottle * (v_dose / v_bottle)


def pchem_b02_016():
    mass_mg, mw, valence = 1500.0, 100.09, 2
    return (mass_mg / mw) * valence


def pchem_b02_020():
    pct_wv, vol_ml, mw = 3.0, 150.0, 58.44
    mass_mg = (pct_wv / 100.0) * vol_ml * 1000.0
    return mass_mg / mw


def pchem_b02_021():
    fe_mg, mw_salt, aw_fe = 195.0, 482.18, 55.85
    return fe_mg * (mw_salt / aw_fe)


def pchem_b02_026():
    c1_pct, c2_pct, v2_ml = 2.0, (1.0 / 5000.0) * 100.0, 120.0
    return (c2_pct * v2_ml) / c1_pct


def pchem_b02_027():
    vol_ml, pct_wv, mw_h2o2, mol_vol_ml = 50.0, 6.0, 34.01, 22400.0
    mass_g = (pct_wv / 100.0) * vol_ml
    mol_o2 = 0.5 * (mass_g / mw_h2o2)
    return mol_o2 * mol_vol_ml


def pchem_b02_031():
    total_g = 120.0
    return (0.02 + 0.03 + 0.10) * total_g


def pchem_b02_037():
    t_days, t_half_days = 14.0, 27.7
    return 0.5 ** (t_days / t_half_days)


def pchem_b02_038():
    t_half_h, mass_mol, na, ln2 = 6.01, 98.91, 6.022e23, 0.69315
    lam_s = ln2 / (t_half_h * 3600.0)
    return (lam_s * na) / mass_mol


def pchem_b02_042():
    t1, y1, t2, y2 = 60.0, 0.916, 84.0, 0.639
    lam = -(y2 - y1) / (t2 - t1)
    ln_a0 = y1 + lam * t1
    return math.exp(ln_a0)


def pchem_b02_048():
    pi, sigma = 2.0, 0.50
    return 1.25 * pi - 0.15 * (pi ** 2) + 0.80 * sigma + 2.10
