"""Answer checks for mock board slice b02-pcol-a (Pharmacology & Pharmacokinetics)."""
import math


def pcol_b02_006():
    ed50, td50 = 15, 180
    return td50 / ed50


def pcol_b02_007():
    ec50, kd = 10, 100
    return (ec50 / (ec50 + kd)) * 100


def pcol_b02_008():
    ec50_base, ec50_shift, b_conc = 5, 45, 40
    dr = ec50_shift / ec50_base
    return b_conc / (dr - 1)


def pcol_b02_013():
    dose_iv, auc_iv, dose_po, auc_po = 250, 50, 500, 40
    return (auc_po * dose_iv) / (auc_iv * dose_po) * 100


def pcol_b02_014():
    dose_tab, auc_tab, dose_sol, auc_sol = 500, 160, 250, 100
    return (auc_tab * dose_sol) / (auc_sol * dose_tab) * 100


def pcol_b02_015():
    ke, tau = 0.1155, 6.0
    return 1 / (1 - math.exp(-ke * tau))


def pcol_b02_016():
    height_cm, tbw = 175, 80
    height_in = height_cm / 2.54
    ibw = 50 + 2.3 * (height_in - 60)
    return ibw + 0.4 * (tbw - ibw)


def pcol_b02_019():
    vd, cl, r0, t_inf, t_post = 40, 4.0, 80, 10.0, 5.0
    ke = cl / vd
    c_end = (r0 / cl) * (1 - math.exp(-ke * t_inf))
    return c_end * math.exp(-ke * t_post)


def pcol_b02_020():
    dose, xu_inf, auc = 600, 420, 120
    cl_t = dose / auc
    cl_r = xu_inf / auc
    return cl_t - cl_r


def pcol_b02_021():
    crcl_pt, crcl_norm, fe, tau_norm = 25, 100, 0.75, 8.0
    q = 1 - fe * (1 - crcl_pt / crcl_norm)
    return tau_norm / q


def pcol_b02_022():
    css, vmax, km, s = 15, 450, 5.0, 0.92
    r_acid = (vmax * css) / (km + css)
    return r_acid / s


def pcol_b02_033():
    weight, rate_mcg_kg_min, bag_mg, bag_ml = 75, 2.0, 50, 250
    dose_mg_h = rate_mcg_kg_min * weight * 60 / 1000
    conc_mg_ml = bag_mg / bag_ml
    return dose_mg_h / conc_mg_ml


def pcol_b02_038():
    daily_mg, tab_mg, days = 0.125, 0.25, 30
    return (daily_mg / tab_mg) * days


def pcol_b02_049():
    weight, dose_per_kg, max_rate = 60, 20, 150
    total_pe = weight * dose_per_kg
    return total_pe / max_rate


def pcol_b02_050():
    caps_per_day, days = 2, 30
    return caps_per_day * days


