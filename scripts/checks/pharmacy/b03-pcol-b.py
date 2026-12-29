"""Answer checks for mock board slice b03-pcol-b (PCOL, slots 051-100)."""


def pcol_b03_057():
    vol_ml, duration_min = 300, 60
    return vol_ml / (duration_min / 60)


def pcol_b03_064():
    wt_kg, rx_mg_kg_day, max_safe_mg_kg_day = 3.2, 100, 25
    return (rx_mg_kg_day - max_safe_mg_kg_day) * wt_kg


def pcol_b03_075():
    wt_kg, infusate_na, serum_na, tbw_factor = 65, 513, 116, 0.6
    tbw = tbw_factor * wt_kg
    return (infusate_na - serum_na) / (tbw + 1)


def pcol_b03_076():
    dose_mg, doses_per_day, hold_hours = 1000, 2, 48
    return dose_mg * doses_per_day * (hold_hours / 24)


def pcol_b03_081():
    wt_kg, vd_l_kg, target_g_l = 70, 0.6, 1.0
    return target_g_l * (vd_l_kg * wt_kg)


def pcol_b03_086():
    pka, ph_init, ph_alk = 3.0, 5.5, 7.5
    return (10 ** (ph_alk - pka)) / (10 ** (ph_init - pka))


def pcol_b03_094():
    rx_mg, max_safe_mg = 40, 20
    return ((rx_mg - max_safe_mg) / rx_mg) * 100


def pcol_b03_097():
    dose_q12h, doses_per_day, c_cur, c_target = 300, 2, 24, 12
    return (dose_q12h * doses_per_day) * (c_target / c_cur)


def pcol_b03_100():
    import math
    c_peak, t1, c_trough, t2, c_target = 32, 1, 18, 12, 12
    ke = math.log(c_peak / c_trough) / (t2 - t1)
    return t1 + math.log(c_peak / c_target) / ke
