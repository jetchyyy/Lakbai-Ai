"""Answer checks for mock board slice b02-pcol-b (PCOL, slots 051-100)."""


def pcol_b02_058():
    weight_kg, conc_mg_ml = 25, 200 / 5
    total_mg = (10 + 4 * 5) * weight_kg
    return total_mg / conc_mg_ml


def pcol_b02_064():
    weekly_mg, tab_mg, weeks = 15, 2.5, 12
    return (weekly_mg / tab_mg) * weeks


def pcol_b02_075():
    tdd, meal_frac, meals = 48, 0.50, 3
    bg, target = 237.5, 125
    meal_bolus = (tdd * meal_frac) / meals
    cf = 1800 / tdd
    return meal_bolus + (bg - target) / cf


def pcol_b02_076():
    r0, s, css_1, css_2 = 40, 0.80, 16, 12
    cl = (r0 * s) / css_1
    return (css_2 * cl) / s


def pcol_b02_082():
    weight_kg, load_mg_kg, maint_mg_kg, n_maint = 20, 15, 10, 3
    return weight_kg * (load_mg_kg + n_maint * maint_mg_kg)


def pcol_b02_086():
    sdc, weight_kg = 6.0, 70
    return (sdc * weight_kg) / 100


def pcol_b02_094():
    ca_meq_l, ca_val, po4_mmol_l = 20, 0.5, 30
    return ca_meq_l * ca_val + po4_mmol_l


def pcol_b02_098():
    weight, mg_kg, c_10h, q24_max, q36_max = 70, 7, 3.0, 2.0, 3.5
    interval = 24 + 12 * (c_10h >= q24_max) + 12 * (c_10h >= q36_max)
    return (weight * mg_kg) * (24 / interval)


def pcol_b02_100():
    dose_q12h, doses_per_day, auc_cur, auc_target = 1500, 2, 720, 480
    return (dose_q12h * doses_per_day) * (auc_target / auc_cur)
