"""Answer checks for mock board slice b01-pchem-b (Pharmaceutical Chemistry)."""


def pchem_b01_053():
    pka1, pka2 = 6.0, 8.8
    return (pka1 + pka2) / 2


def pchem_b01_060():
    pct_ww, total_g, mw_salt, mw_base = 2.0, 30.0, 270.8, 234.3
    mass_salt_mg = (pct_ww / 100.0) * total_g * 1000.0
    return mass_salt_mg * (mw_base / mw_salt)


def pchem_b01_065():
    dose_los_k, mw_los_k, dose_val, mw_val = 50.0, 461.0, 80.0, 435.5
    mmol_los = dose_los_k / mw_los_k
    mmol_val = dose_val / mw_val
    return mmol_val / mmol_los


def pchem_b01_071():
    dose_mg, doses_per_day, mw_amox = 875.0, 2, 365.4
    return (dose_mg * doses_per_day) / mw_amox


def pchem_b01_072():
    anhydrous_mg, mw_anhyd, mw_trihyd = 500.0, 383.5, 437.5
    return anhydrous_mg * (mw_trihyd / mw_anhyd)


def pchem_b01_077():
    pka1, pka2 = 2.5, 7.3
    return (pka1 + pka2) / 2


def pchem_b01_083():
    dose_salt_mg, mw_salt, mw_free = 15.0, 484.4, 360.4
    return dose_salt_mg * (mw_free / mw_salt)


def pchem_b01_088():
    vol_ml, conc_mg_ml, density, mw_iop, aw_i, n_i = 50.0, 755.0, 1.405, 777.09, 126.90, 3
    mass_iop_g = (vol_ml * conc_mg_ml) / 1000.0
    mass_i_g = mass_iop_g * (n_i * aw_i / mw_iop)
    mass_soln_g = vol_ml * density
    return (mass_i_g / mass_soln_g) * 100.0


def pchem_b01_093():
    sample_g, vol_kf_ml, factor_mg_ml = 1.200, 4.80, 5.00
    water_g = (vol_kf_ml * factor_mg_ml) / 1000.0
    return (water_g / sample_g) * 100.0


def pchem_b01_094():
    sample_g, vol_acid_ml, norm_acid, aw_n = 0.500, 14.20, 0.100, 14.01
    mass_n_g = (vol_acid_ml * norm_acid * aw_n) / 1000.0
    return (mass_n_g / sample_g) * 100.0



