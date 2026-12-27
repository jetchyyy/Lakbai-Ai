"""Answer checks for mock board slice b01-pprac-a (Practice of Pharmacy)."""


def pprac_b01_004():
    hours_per_day, interval_h, days = 24, 8, 10
    return (hours_per_day / interval_h) * days


def pprac_b01_005():
    ml_per_tsp, hours_per_day, interval_h, days = 5, 24, 6, 7
    return ml_per_tsp * (hours_per_day / interval_h) * days


def pprac_b01_006():
    vol_ml, drops_per_ml, drops_per_day = 2.5, 20, 2
    return (vol_ml * drops_per_ml) / drops_per_day


def pprac_b01_010():
    start_mg, step_mg, tab_mg = 24, 4, 4
    total = 0
    dose = start_mg
    while dose >= step_mg:
        total += dose / tab_mg
        dose -= step_mg
    return total


def pprac_b01_011():
    qty, unit_price, vat, disc = 30, 28.00, 0.12, 0.20
    gross = qty * unit_price
    vat_exempt = gross / (1 + vat)
    return vat_exempt * (1 - disc)


def pprac_b01_012():
    cartridges, ml_per_cart, units_per_ml = 5, 3, 100
    meal_units, meals, hs_units = 8, 3, 10
    total_units = cartridges * ml_per_cart * units_per_ml
    daily_units = meal_units * meals + hs_units
    return int(total_units // daily_units)


def pprac_b01_016():
    count, dose_mg, blank_g, df = 15, 200, 2.0, 1.5
    total_drug_g = count * (dose_mg / 1000)
    displaced_g = total_drug_g / df
    return count * blank_g - displaced_g


def pprac_b01_017():
    total_g, pct_ww = 120, 2
    drug_g = total_g * (pct_ww / 100)
    return total_g - drug_g


def pprac_b01_018():
    total_g, menthol_pct, camphor_pct = 60, 0.5, 1.0
    return total_g * (menthol_pct + camphor_pct) / 100


def pprac_b01_022():
    caps, drug_mg, cap_capacity_mg, disp = 30, 12, 300, 0.8
    total_lactose_mg = caps * cap_capacity_mg - (caps * drug_mg * disp)
    return total_lactose_mg / 1000


def pprac_b01_023():
    sr_mg, err_pct = 10, 4
    return (sr_mg * 100) / err_pct


def pprac_b01_030():
    amox_per_5ml, dose_ml, doses_per_day, weight_kg = 400, 7.5, 2, 14
    daily_mg = (dose_ml / 5) * amox_per_5ml * doses_per_day
    return daily_mg / weight_kg


def pprac_b01_032():
    fills, tabs_per_fill, tabs_per_day, window_days = 3, 30, 2, 60
    days_supplied = fills * (tabs_per_fill / tabs_per_day)
    return (days_supplied / window_days) * 100


def pprac_b01_033():
    asa1, asa2 = 81, 325
    return asa1 + asa2


def pprac_b01_039():
    daily_use, lead_days, safety_stock = 45, 4, 90
    return daily_use * lead_days + safety_stock


def pprac_b01_040():
    vol_ml, drop_factor, time_min = 100, 15, 30
    return (vol_ml * drop_factor) / time_min


def pprac_b01_042():
    import math
    demand, order_cost, hold_cost = 4800, 250, 24
    return math.sqrt((2 * demand * order_cost) / hold_cost)


def pprac_b01_043():
    cat_a_spend, vital_share = 14_400_000, 0.35
    return cat_a_spend * vital_share


def pprac_b01_049():
    age, height_cm, scr = 60, 170, 1.6
    height_in = height_cm / 2.54
    ibw = 50 + 2.3 * (height_in - 60)
    return ((140 - age) * ibw) / (72 * scr)


def pprac_b01_050():
    current_units, step_units = 22, 2
    return current_units + step_units
