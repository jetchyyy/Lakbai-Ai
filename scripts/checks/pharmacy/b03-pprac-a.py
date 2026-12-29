"""Answer checks for mock board slice b03-pprac-a (Practice of Pharmacy)."""


def pprac_b03_002():
    wt_kg, day1_mg_kg, rest_mg_kg, rest_days = 20, 10, 5, 4
    conc_mg, conc_ml = 200, 5
    total_mg = (day1_mg_kg * wt_kg) + (rest_mg_kg * wt_kg * rest_days)
    return total_mg * (conc_ml / conc_mg)


def pprac_b03_003():
    drops_per_eye, eyes, hours_per_day, interval_h, days, drops_per_ml = 2, 2, 24, 6, 14, 20
    total_drops = drops_per_eye * eyes * (hours_per_day / interval_h) * days
    return total_drops / drops_per_ml


def pprac_b03_006():
    pens, ml_per_pen, units_per_ml, dose_units, doses_per_day = 5, 3, 100, 18, 2
    total_units = pens * ml_per_pen * units_per_ml
    daily_units = dose_units * doses_per_day
    return int(total_units // daily_units)


def pprac_b03_007():
    daily_doses_mg = (16, 12, 8, 4)
    days_per_step, tab_mg = 3, 4
    total_mg = sum(d * days_per_step for d in daily_doses_mg)
    return total_mg / tab_mg


def pprac_b03_008():
    q1, p1, q2, p2, vat, disc = 60, 89.60, 30, 67.20, 0.12, 0.20
    gross = q1 * p1 + q2 * p2
    vat_exempt = gross / (1 + vat)
    return vat_exempt * (1 - disc)


def pprac_b03_009():
    grains_per_dose, mg_per_grain, doses_per_day, days = 0.5, 60, 3, 21
    elixir_mg, elixir_ml = 20, 5
    dose_ml = grains_per_dose * mg_per_grain * elixir_ml / elixir_mg
    return dose_ml * doses_per_day * days



def pprac_b03_010():
    puffs_per_dose, doses_per_day, days, blisters_per_inhaler = 1, 2, 90, 60
    return (puffs_per_dose * doses_per_day * days) / blisters_per_inhaler


def pprac_b03_014():
    count, dose_mg, df, blank_g = 20, 50, 1.2, 2.2
    total_drug_g = count * (dose_mg / 1000)
    displaced_g = total_drug_g / df
    return count * blank_g - displaced_g


def pprac_b03_015():
    conc_mg_ml, vol_ml, cap_mg = 2, 150, 20
    return (conc_mg_ml * vol_ml) / cap_mg


def pprac_b03_018():
    q2_g, c2_pct, c1_pct = 180, 0.1, 0.5
    return (q2_g * c2_pct) / c1_pct


def pprac_b03_019():
    drug1_mg, total1_mg, take1_mg, total2_mg, dose_mg = 120, 1200, 300, 1500, 3
    overall_conc = (drug1_mg / total1_mg) * (take1_mg / total2_mg)
    return dose_mg / overall_conc


def pprac_b03_020():
    capacity_mg, count = 240, 30
    drugs = ((60, 1.5), (50, 0.5))  # (mg, density relative to lactose)
    displaced_mg = sum(mg / ratio for mg, ratio in drugs)
    return count * (capacity_mg - displaced_mg) / 1000



def pprac_b03_021():
    final_ml, loss_frac, pct_wv = 300, 0.10, 0.4
    initial_ml = final_ml / (1 - loss_frac)
    return initial_ml * (pct_wv / 100)


def pprac_b03_022():
    vol_ml, conc_mg, conc_ml, tab_mg, tab_g, glycerin_ml, sg = 120, 250, 5, 500, 0.8, 40, 1.25
    tablets = vol_ml * conc_mg / conc_ml / tab_mg
    return tablets * tab_g + glycerin_ml * sg



def pprac_b03_028():
    conc_mg, conc_ml, dose_ml, max_doses, wt_kg = 250, 5, 4, 5, 12
    single_mg = dose_ml * (conc_mg / conc_ml)
    return (single_mg * max_doses) / wt_kg


def pprac_b03_030():
    # Window: Days 1 to 120 (120 days). 30-day fills on Day 1, 35, 68, 105.
    window = 120
    fills = [(1, 30), (35, 30), (68, 30), (105, 30)]
    covered = set()
    for start, supply in fills:
        for d in range(start, min(start + supply, window + 1)):
            covered.add(d)
    return (len(covered) / window) * 100


def pprac_b03_031():
    diphenhydramine_mg, amitriptyline_mg = 50, 25
    return diphenhydramine_mg + amitriptyline_mg


def pprac_b03_037():
    daily_use, lead_days, safety_stock = 18, 5, 54
    return daily_use * lead_days + safety_stock


def pprac_b03_038():
    bag_ml, additive_ml, drop_factor, time_min = 50, 10, 15, 20
    return (bag_ml + additive_ml) * drop_factor / time_min



def pprac_b03_040():
    import math
    demand, order_cost, unit_price, hold_rate = 2400, 300, 550, 0.12
    hold_cost = unit_price * hold_rate
    return round(math.sqrt((2 * demand * order_cost) / hold_cost))


def pprac_b03_041():
    beg_inv, end_inv, cogs, days_per_yr = 3_200_000, 2_800_000, 18_000_000, 365
    avg_inv = (beg_inv + end_inv) / 2
    turnover = cogs / avg_inv
    return days_per_yr / turnover


def pprac_b03_042():
    dot_pre, dot_post, patient_days = 85, 60, 12_000
    return (dot_pre - dot_post) * (patient_days / 1000)


def pprac_b03_049():
    age, height_in, actual_kg, scr = 76, 66, 60, 1.9
    ibw = 50 + 2.3 * (height_in - 60)
    wt = min(actual_kg, ibw)
    return ((140 - age) * wt) / (72 * scr)


def pprac_b03_050():
    wt_kg, units_per_kg, morning_frac = 80, 0.2, 2 / 3
    tdd = wt_kg * units_per_kg
    return round(tdd * morning_frac)
