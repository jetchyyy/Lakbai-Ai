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
    ht_in, tbw_kg, dose_mg_kg = 70, 113, 5
    ibw = 50 + 2.3 * (ht_in - 60)
    adj_bw = ibw + 0.4 * (tbw_kg - ibw)
    return adj_bw * dose_mg_kg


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
    wt_kg, dose_g_kg, conc_g_ml = 24, 1.0, 50 / 250
    return (wt_kg * dose_g_kg) / conc_g_ml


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
    fe, crcl_norm, crcl_pt, normal_dose = 0.80, 100, 25, 500
    q = 1 - fe * (1 - crcl_pt / crcl_norm)
    return normal_dose * q


def pcol_193():
    c1, c2, t1, t2 = 8.0, 2.0, 1, 7
    return round((2 * 0.693) / (t2 - t1), 3)


def pcol_195():
    ca, cv, qh = 12.0, 3.0, 90
    er = (ca - cv) / ca
    return qh * er


def pcol_197():
    vd, cl = 40, 4.62
    return (0.693 * vd) / cl


def pcol_199():
    t_half, n_half_lives = 12, 4
    return n_half_lives * t_half


def pcol_200():
    dose_mg, auc = 300, 60
    return dose_mg / auc




