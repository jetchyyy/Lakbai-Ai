"""Answer checks for mock board slice b01-pcol-b (PCOL, slots 051-100)."""


def pcol_b01_060():
    dose_g, diluent_ml, disp_ml, bag_ml = 2, 10, 1.2, 50
    return (dose_g * 1000) / (diluent_ml + disp_ml + bag_ml)


def pcol_b01_064():
    age, weight, scr, target_auc = 50, 70, 1.0, 5
    gfr = ((140 - age) * weight) / (72 * scr)
    return target_auc * (gfr + 25)


def pcol_b01_075():
    dose_q8h, doses_per_day, hydro_eq, dex_eq = 100, 3, 20, 0.75
    return (dose_q8h * doses_per_day) * (dex_eq / hydro_eq)


def pcol_b01_076():
    tiotropium_mcg_qd, salmeterol_mcg_bid = 18, 50
    return tiotropium_mcg_qd + salmeterol_mcg_bid * 2


def pcol_b01_083():
    weight_kg, total_mg_kg = 70, 300
    return (weight_kg * total_mg_kg) / 1000


def pcol_b01_086():
    c_4h, t_half, t = 150, 4, 12
    return c_4h * (0.5 ** ((t - 4) / t_half))


def pcol_b01_094():
    dose_mg, conc_mg_ml, hours = 50, 0.1, 4
    return (dose_mg / conc_mg_ml) / hours


def pcol_b01_098():
    dose_tid, doses_per_day, css_cur, css_target = 300, 3, 0.5, 0.9
    return (dose_tid * doses_per_day) * (css_target / css_cur)


def pcol_b01_100():
    import math
    c1, t1, c2, t2, t_trough = 10, 1, 2.5, 5, 8
    ke = math.log(c1 / c2) / (t2 - t1)
    return c2 * math.exp(-ke * (t_trough - t2))
