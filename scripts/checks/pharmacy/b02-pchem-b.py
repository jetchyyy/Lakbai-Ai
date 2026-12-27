"""Answer checks for mock board slice b02-pchem-b (Pharmaceutical Chemistry)."""
import math


def pchem_b02_053():
    log_p, pka, ph = 3.20, 4.20, 6.20
    return log_p - math.log10(1.0 + 10.0 ** (ph - pka))


def pchem_b02_059():
    vol_b, conc_b, pka, conc_a = 20.0, 0.100, 7.90, 0.100
    vol_eq = (vol_b * conc_b) / conc_a
    c_bh = (vol_b * conc_b) / (vol_b + vol_eq)
    ka = 10.0 ** (-pka)
    return -math.log10(math.sqrt(ka * c_bh))


def pchem_b02_064():
    vol_ml, conc_mg_ml, mw_salt, mw_acid = 60.0, 10.0, 274.25, 252.27
    return (vol_ml * conc_mg_ml) * (mw_salt / mw_acid)


def pchem_b02_071():
    dose_mg, doses_per_day, mw_cefuroxime = 250.0, 2, 424.4
    return (dose_mg * doses_per_day) / mw_cefuroxime


def pchem_b02_076():
    vol_ml, dose_vol_ml, base_mg, mw_ester, mw_base = 60.0, 5.0, 125.0, 561.5, 323.1
    total_base_g = (vol_ml / dose_vol_ml) * base_mg / 1000.0
    return total_base_g * (mw_ester / mw_base)


def pchem_b02_082():
    dose_mcg, mw_t3, aw_i, n_i = 100.0, 673.0, 126.90, 3
    return dose_mcg * (n_i * aw_i / mw_t3)


def pchem_b02_087():
    absorbance, slope, path_cm = 0.480, 0.0320, 1.00
    conc_ug_ml = absorbance / (slope * path_cm)
    return conc_ug_ml * 100.0 / 1000.0


def pchem_b02_092():
    sample_g, residue_g = 2.0000, 0.0036
    return (residue_g / sample_g) * 100.0


def pchem_b02_093():
    sample_g, baso4_g, mw_baso4, mw_so4 = 0.5000, 0.6996, 233.39, 96.06
    mass_so4 = baso4_g * (mw_so4 / mw_baso4)
    return (mass_so4 / sample_g) * 100.0


def pchem_b02_097():
    v1_ml, v2_ml, conc_naoh = 10.0, 25.0, 0.100
    return (v2_ml - v1_ml) * conc_naoh



