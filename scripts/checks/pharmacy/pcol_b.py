"""Answer checks for practice bank part pcol-b (Pharmacology & Pharmacokinetics)."""
import math


def pcol_102():
    dose_mg, max_rate = 1500, 10
    return dose_mg / max_rate


def pcol_104():
    wt_kg, daily_mg_kg, conc_mg_ml = 20, 90, 250 / 5
    return (wt_kg * daily_mg_kg / 2) / conc_mg_ml


def pcol_107():
    wt_kg, dose_mg_kg, conc_mg_ml = 64, 5, 40
    return (wt_kg * dose_mg_kg) / conc_mg_ml


def pcol_110():
    c0, mic, t_half, tau = 64, 4, 1.5, 8
    ke = 0.693 / t_half
    t_above = math.log(c0 / mic) / ke
    return round((t_above / tau) * 100)


def pcol_114():
    ht_cm, wt_kg, dose_mg_m2 = 180, 80, 60
    bsa = math.sqrt((ht_cm * wt_kg) / 3600)
    return bsa * dose_mg_m2


def pcol_119():
    wt_kg, daily_mg_kg, days, conc_mg_ml = 20, 25, 7, 250 / 5
    return (wt_kg * daily_mg_kg * days) / conc_mg_ml


def pcol_122():
    target_auc, gfr = 5, 75
    return target_auc * (gfr + 25)


def pcol_125():
    age, wt_kg, scr = 68, 72, 1.6
    return ((140 - age) * wt_kg) / (72 * scr)


def pcol_128():
    wt_kg, dose_mg_kg, doses_per_day, conc_mg_ml = 70, 10, 3, 25
    return (wt_kg * dose_mg_kg * doses_per_day) / conc_mg_ml


def pcol_131():
    wt_kg, tdd_per_kg, prandial_frac, meals = 72, 0.5, 0.50, 3
    return (wt_kg * tdd_per_kg * prandial_frac) / meals


def pcol_135():
    pred_mg, hydro_eq, pred_eq = 30, 20, 5
    return pred_mg * (hydro_eq / pred_eq)


def pcol_138():
    wt_kg, target_c, vd_per_kg, salt_factor = 60, 12, 0.50, 0.80
    return (target_c * vd_per_kg * wt_kg) / salt_factor


def pcol_143():
    iv_dose_q12, iv_doses_per_day, f_po = 40, 2, 0.50
    return (iv_dose_q12 * iv_doses_per_day) / f_po


def pcol_147():
    u_na, p_cr, p_na, u_cr = 14, 2.0, 140, 50
    return (u_na * p_cr) / (p_na * u_cr) * 100


def pcol_151():
    css, vd, t_half = 15, 50, 6.93
    ke = 0.693 / t_half
    cl = ke * vd
    return css * cl


def pcol_154():
    wt_kg, dose_mg_kg, conc_mg_ml = 68, 150, 200
    return (wt_kg * dose_mg_kg) / conc_mg_ml


def pcol_158():
    heparin_units, units_per_mg = 5000, 100
    return heparin_units / units_per_mg


def pcol_163():
    tabs, strength_mg, frac_iron, wt_kg = 12, 325, 0.20, 15
    return (tabs * strength_mg * frac_iron) / wt_kg


def pcol_167():
    conc_ng_ml, wt_kg = 5.0, 80
    return (conc_ng_ml * wt_kg) / 100


def pcol_171():
    c0, c_t, t = 80, 20, 6
    ke = math.log(c0 / c_t) / t
    return round(0.693 / ke, 1)


def pcol_182():
    weekly_mg, reduction = 35, 0.40
    return (weekly_mg * (1 - reduction)) / 7


def pcol_185():
    old_dose, target_auc, obs_auc = 150, 2400, 7200
    return old_dose * (target_auc / obs_auc)


def pcol_187():
    baseline_mg, reduction = 100, 0.75
    return baseline_mg * (1 - reduction)


def pcol_190():
    old_dose, target_c, current_c = 1000, 15, 10
    return old_dose * (target_c / current_c)


def pcol_191():
    c_meas, alb = 7.0, 2.0
    return c_meas / (0.2 * alb + 0.1)


def pcol_193():
    c1, c2, t1, t2 = 8.0, 2.0, 1, 7
    return round((2 * 0.693) / (t2 - t1), 3)


def pcol_195():
    old_dose, target_c, current_c = 600, 0.9, 0.6
    return old_dose * (target_c / current_c)


def pcol_197():
    dose_mg, c0 = 240, 8.0
    return dose_mg / c0


def pcol_199():
    t_half, n_half_lives = 12, 4
    return n_half_lives * t_half


def pcol_200():
    target_c, vd, f, s = 15, 40, 1.0, 1.0
    return (target_c * vd) / (f * s)




