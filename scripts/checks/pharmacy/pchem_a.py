"""Answer checks for practice bank part pchem-a (Pharmaceutical Chemistry, inorganic & physical)."""
from math import exp, log, log10, sqrt


def pchem_001():
    c = 0.0025
    return -log10(c)


def pchem_002():
    pka, c = 4.76, 0.10
    return 0.5 * (pka - log10(c))


def pchem_003():
    pkb, c = 5.79, 0.020
    poh = 0.5 * (pkb - log10(c))
    return 14.00 - poh


def pchem_004():
    pka, salt, acid = 4.76, 0.20, 0.10
    return pka + log10(salt / acid)


def pchem_005():
    pka, ph = 3.00, 1.50
    return 100.0 / (1.0 + 10.0 ** (pka - ph))


def pchem_006():
    pka, ph = 9.60, 7.60
    return 100.0 / (1.0 + 10.0 ** (ph - pka))


def pchem_007():
    ph, pka2 = 7.40, 7.20
    return 10.0 ** (ph - pka2)


def pchem_008():
    pka, ph, c_acid, mw = 4.20, 4.50, 0.15, 144.11
    c_salt = c_acid * (10.0 ** (ph - pka))
    return c_salt * mw


def pchem_009():
    c_total = 0.10
    return 2.303 * c_total * 0.25


def pchem_010():
    ksp, mw = 1.1e-10, 233.39
    s_mol_l = sqrt(ksp)
    return s_mol_l * mw * 1000.0


def pchem_011():
    ksp, c_cl = 1.8e-10, 0.010
    return (ksp / c_cl) * 1e9


def pchem_012():
    k = 0.0021
    return -log(0.90) / k


def pchem_013():
    c0, k0 = 150.0, 2.5
    return 0.10 * c0 / k0


def pchem_014():
    k1, k2, t1, t2, r = 1.2e-3, 4.8e-3, 298.15, 313.15, 8.314
    ea_j = log(k2 / k1) * r / (1.0 / t1 - 1.0 / t2)
    return ea_j / 1000.0


def pchem_015():
    e0, n, zn, cu = 1.10, 2, 0.010, 1.0
    return e0 - (0.0592 / n) * log10(zn / cu)


def pchem_016():
    n, e0, f = 2, 0.34, 96485.0
    return -n * f * e0 / 1000.0


def pchem_025():
    meq_per_10ml, vol_ml, mw = 20.0, 20.0, 74.55
    total_meq = meq_per_10ml * (vol_ml / 10.0)
    return total_meq * mw / 1000.0


def pchem_026():
    pct_wv, mw = 0.9, 58.44
    g_per_l = pct_wv * 10.0
    return (g_per_l / mw) * 1000.0


def pchem_027():
    pct_wv, vol_ml, mw, valence = 10.0, 10.0, 430.37, 2
    mass_mg = (pct_wv / 100.0) * vol_ml * 1000.0
    return mass_mg * valence / mw


def pchem_028():
    nacl_pct, nacl_mw, nacl_ions = 0.45, 58.44, 2
    dex_pct, dex_mw, dex_ions = 2.5, 180.16, 1
    nacl_mosm_l = (nacl_pct * 10.0 / nacl_mw) * nacl_ions * 1000.0
    dex_mosm_l = (dex_pct * 10.0 / dex_mw) * dex_ions * 1000.0
    return nacl_mosm_l + dex_mosm_l


def pchem_029():
    meq, mw, valence = 120.0, 246.47, 2
    return (meq * mw) / (valence * 1000.0)


def pchem_030():
    aw_fe, mw_feso4 = 55.85, 151.91
    return 100.0 * aw_fe / mw_feso4


def pchem_031():
    dose_mg, doses_per_day, aw_fe, mw_hydrate = 325.0, 3, 55.85, 278.01
    return dose_mg * doses_per_day * (aw_fe / mw_hydrate)


def pchem_047():
    mg_mgoh2, mw_mgoh2, val_mg = 600.0, 58.32, 2
    mg_aloh3, mw_aloh3, val_al = 600.0, 78.00, 3
    return (mg_mgoh2 * val_mg / mw_mgoh2) + (mg_aloh3 * val_al / mw_aloh3)


def pchem_048():
    mg_caco3, mw_caco3, val = 1000.0, 100.09, 2
    return mg_caco3 * val / mw_caco3


def pchem_049():
    pct_ki, vol_ml = 10.0, 60.0
    return (pct_ki / 100.0) * vol_ml


def pchem_050():
    pct_wv, vol_ml, mw_h2o2, molar_vol_stp = 6.0, 100.0, 34.01, 22.4
    mass_h2o2 = (pct_wv / 100.0) * vol_ml
    mol_h2o2 = mass_h2o2 / mw_h2o2
    mol_o2 = mol_h2o2 / 2.0
    return mol_o2 * molar_vol_stp


def pchem_051():
    ppm_f, vol_l, mw_naf, aw_f = 1.0, 1000.0, 41.99, 19.00
    mg_f = ppm_f * vol_l
    return mg_f * (mw_naf / aw_f)


def pchem_052():
    pct_wv, mw_naclo = 0.50, 74.44
    g_per_l = pct_wv * 10.0
    return (g_per_l / mw_naclo) * 1000.0


def pchem_071():
    a0, t_half, elapsed = 240.0, 6.0, 18.0
    return a0 * (0.5 ** (elapsed / t_half))


def pchem_072():
    a0, t_half, elapsed = 100.0, 8.02, 12.0
    lam = log(2.0) / t_half
    return a0 * exp(-lam * elapsed)


def pchem_073():
    t_phys, t_biol = 6.0, 12.0
    return (t_phys * t_biol) / (t_phys + t_biol)


def pchem_074():
    a0, v0, t_half, elapsed, dose = 500.0, 5.0, 6.0, 6.0, 25.0
    a_now = a0 * (0.5 ** (elapsed / t_half))
    conc = a_now / v0
    return dose / conc


def pchem_075():
    mbq = 370.0
    bq = mbq * 1e6
    ci = bq / 3.7e10
    return ci * 1000.0


def pchem_076():
    wt_kg, dose_g_per_kg, pct_wv = 60.0, 1.0, 15.0
    total_g = wt_kg * dose_g_per_kg
    return (total_g / pct_wv) * 100.0


def pchem_077():
    g_per_100ml, mw = 0.14, 74.09
    g_per_l = g_per_100ml * 10.0
    return (g_per_l / mw) * 1000.0

