"""Answer checks for mock board slice b02-pprac-a (Practice of Pharmacy)."""


def pprac_b02_003():
    ml_per_dose, hours_per_day, interval_h, days = 4, 24, 12, 7
    return ml_per_dose * (hours_per_day / interval_h) * days


def pprac_b02_004():
    nebules_per_dose, hours_per_day, interval_h, days = 1, 24, 6, 5
    return nebules_per_dose * (hours_per_day / interval_h) * days


def pprac_b02_007():
    drops_per_dose, doses_per_day, days, drops_per_ml = 1, 4, 10, 20
    return (drops_per_dose * doses_per_day * days) / drops_per_ml


def pprac_b02_009():
    mwf_tabs, mw_days, other_tabs, other_days, weeks = 1, 3, 1.5, 4, 4
    return (mwf_tabs * mw_days + other_tabs * other_days) * weeks


def pprac_b02_010():
    qty, unit_price, vat, disc = 14, 1120.00, 0.12, 0.20
    gross = qty * unit_price
    vat_exempt = gross / (1 + vat)
    return vat_exempt * (1 - disc)


def pprac_b02_011():
    dose_mg, conc_mg, conc_ml, hours_per_day, interval_h, days = 15, 10, 5, 24, 4, 5
    ml_per_dose = dose_mg / (conc_mg / conc_ml)
    return ml_per_dose * (hours_per_day / interval_h) * days


def pprac_b02_015():
    count, dose_mg, blank_g, df = 24, 100, 2.0, 1.1
    total_drug_g = count * (dose_mg / 1000)
    return count * blank_g - (total_drug_g / df)


def pprac_b02_016():
    total_g, sulfur_pct, sa_pct = 90, 3, 2
    return total_g * (1 - (sulfur_pct + sa_pct) / 100)


def pprac_b02_019():
    vol_ml, pct_wv = 150, 2
    return vol_ml * (pct_wv / 100)


def pprac_b02_020():
    sr_mg, err_pct = 6, 5
    return (sr_mg * 100) / err_pct


def pprac_b02_021():
    target_ml, overfill_pct, pct_wv = 500, 12, 0.5
    prep_ml = target_ml * (1 + overfill_pct / 100)
    return prep_ml * (pct_wv / 100)


def pprac_b02_022():
    caps, cap_cap_mg, drug_mg, density_ratio = 30, 600, 150, 2.0
    displaced_mg = drug_mg / density_ratio
    total_lactose_mg = caps * (cap_cap_mg - displaced_mg)
    return total_lactose_mg / 1000


def pprac_b02_029():
    strength_mg, tabs_per_day, days_per_week = 2.5, 1, 7
    return strength_mg * tabs_per_day * days_per_week


def pprac_b02_031():
    vol_ml, conc_mg, conc_ml, weight_kg = 7.5, 100, 5, 7.5
    dose_mg = vol_ml * (conc_mg / conc_ml)
    return dose_mg / weight_kg


def pprac_b02_032():
    cold_relief = 325 * 2 * (24 / 6)
    pain_pm = 500 * 2 * 1
    tramadol_apap = 325 * 1 * 3
    return cold_relief + pain_pm + tramadol_apap


def pprac_b02_039():
    daily_use, lead_days, safety_days = 25, 6, 4
    return (daily_use * lead_days) + (daily_use * safety_days)


def pprac_b02_040():
    vol_ml, drop_factor, hours = 1000, 10, 8
    return (vol_ml * drop_factor) / (hours * 60)


def pprac_b02_041():
    beg, purch, end = 2_400_000, 12_000_000, 2_600_000
    cogs = beg + purch - end
    avg_inv = (beg + end) / 2
    return cogs / avg_inv


def pprac_b02_042():
    ceftriaxone = (24 / 12) * 6
    pip_tazo = (24 / 6) * 3
    meropenem = (24 / 8) * 2
    return ceftriaxone + pip_tazo + meropenem


def pprac_b02_043():
    dispensing_errors, total_doses = 6, 42000
    return dispensing_errors / (total_doses / 1000)


def pprac_b02_049():
    age, ht_in, scr = 70, 64, 1.5
    ibw = 45.5 + 2.3 * (ht_in - 60)
    return ((140 - age) * ibw) / (72 * scr) * 0.85


def pprac_b02_050():
    weekly_mg, reduction = 28, 0.15
    return weekly_mg * (1 - reduction)



