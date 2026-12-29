"""Answer checks for mock board slice b03-pchem-a (Pharmaceutical Chemistry)."""

import math


def pchem_b03_002():
    conc = 0.015
    conc_oh = 2 * conc
    poh = -math.log10(conc_oh)
    return 14.00 - poh


def pchem_b03_003():
    pka, ph = 5.20, 6.20
    return 1.0 / (1.0 + 10 ** (pka - ph))


def pchem_b03_004():
    dh_kj, ds_j, temp, r_j = -40.0, -80.0, 298, 8.314
    dg_j = dh_kj * 1000.0 - temp * ds_j
    return math.exp(-dg_j / (r_j * temp))


def pchem_b03_007():
    pka_r, pka2 = 6.0, 9.2
    return (pka_r + pka2) / 2.0


def pchem_b03_008():
    c_anode, c_cathode, n = 0.0010, 0.50, 1
    return (0.0592 / n) * math.log10(c_cathode / c_anode)


def pchem_b03_009():
    ksp, ph = 5.6e-12, 10.00
    poh = 14.00 - ph
    conc_oh = 10 ** (-poh)
    return ksp / (conc_oh ** 2)


def pchem_b03_010():
    k = math.log(20.0 / 16.0) / 48.0
    return math.log(100 / 90) / k


def pchem_b03_011():
    pka1, pka2 = 6.35, 10.33
    return (pka1 + pka2) / 2.0


def pchem_b03_014():
    return 4500 / 58.44 + 2240 / 74.55


def pchem_b03_015():
    return 4000.0 * 24.31 / 246.47


def pchem_b03_018():
    dose_meq = 0.5 * 0.3 * 70 * 10
    meq_per_ml = 84.0 / 84.01
    return dose_meq / meq_per_ml


def pchem_b03_019():
    mass_mg, aw_ca = 1000.0, 40.08
    mw_ac, n_ac = 158.17, 1
    mw_cit, n_cit = 570.50, 3
    ca_ac = mass_mg * (n_ac * aw_ca / mw_ac)
    ca_cit = mass_mg * (n_cit * aw_ca / mw_cit)
    return ca_ac - ca_cit


def pchem_b03_025():
    pct_wv, mw_naf, aw_f = 0.05, 41.99, 19.00
    mg_naf_per_l = pct_wv * 10.0 * 1000.0
    return mg_naf_per_l * (aw_f / mw_naf)


def pchem_b03_026():
    c1, c2, v2 = 5.25, 0.5, 1000.0
    return (c2 * v2) / c1


def pchem_b03_030():
    drops_per_dose, doses_per_day, drops_per_ml = 5, 3, 20.0
    pct_i2, pct_ki, mw_ki, aw_i = 5.0, 10.0, 166.0, 126.9
    vol_day = (drops_per_dose * doses_per_day) / drops_per_ml
    mg_i2 = vol_day * (pct_i2 * 10.0)
    mg_i_ki = vol_day * (pct_ki * 10.0) * (aw_i / mw_ki)
    return mg_i2 + mg_i_ki


def pchem_b03_037():
    t_eff, t_phys = 4.5, 6.0
    return 1.0 / (1.0 / t_eff - 1.0 / t_phys)


def pchem_b03_041():
    a_t, t_min, t_half = 370.0, 220.0, 109.8
    return a_t * (2.0 ** (t_min / t_half))


def pchem_b03_047():
    p, m0, v_water, v_oct = 400.0, 100.0, 100.0, 25.0
    return m0 * (v_water / (v_water + p * v_oct))


def pchem_b03_045():
    return 100 - 4 - 3
