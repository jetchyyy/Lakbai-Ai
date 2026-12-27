"""Answer checks for mock board slice b01-pprac-b (Practice of Pharmacy)."""
import math


def pprac_b01_054():
    c_peak, c_trough = 26.0, 8.5
    t_inf, t_elim = 2.0, 10.0
    ke = math.log(c_peak / c_trough) / t_elim
    auc_inf = ((c_peak + c_trough) / 2) * t_inf
    auc_elim = (c_peak - c_trough) / ke
    return 2 * (auc_inf + auc_elim)


def pprac_b01_055():
    c_meas, alb = 8.0, 2.0
    return c_meas / (0.2 * alb + 0.1)


def pprac_b01_056():
    # Maximum recommended starting allopurinol dose (mg/day) in CKD Stage 3 (CrCl 35 mL/min)
    crcl = 35
    return 100 if crcl < 60 else 300


def pprac_b01_057():
    weight, rate_mcg_kg_min, bag_mg, bag_ml = 65, 0.15, 4, 250
    dose_mcg_h = rate_mcg_kg_min * weight * 60
    conc_mcg_ml = (bag_mg * 1000) / bag_ml
    return dose_mcg_h / conc_mcg_ml


def pprac_b01_061():
    cer, eer = 0.040, 0.024
    arr = cer - eer
    return 1 / arr


def pprac_b01_062():
    tp, fp = 42, 8
    return (tp / (tp + fp)) * 100


def pprac_b01_065():
    pooled_or = 0.72
    return (1 - pooled_or) * 100


def pprac_b01_066():
    r_exp = 45 / 1000
    r_unexp = 15 / 1000
    ar = r_exp - r_unexp
    return (ar / r_exp) * 100


def pprac_b01_067():
    gr, mg_per_gr = 0.75, 65
    return gr * mg_per_gr


def pprac_b01_069():
    vol_ml, sg = 180, 0.85
    return vol_ml * sg


def pprac_b01_070():
    w_empty, w_water, w_syrup = 18.2, 43.2, 46.7
    return (w_syrup - w_empty) / (w_water - w_empty)


def pprac_b01_071():
    fl_oz, ml_per_oz, dose_ml = 2.5, 30, 10
    return (fl_oz * ml_per_oz) / dose_ml


def pprac_b01_072():
    age, adult_dose = 11, 600
    return (age / (age + 12)) * adult_dose


def pprac_b01_073():
    oz_av, g_per_av = 4, 28.35
    oz_ap, g_per_ap = 2, 31.1
    return oz_av * g_per_av + oz_ap * g_per_ap


def pprac_b01_074():
    vol_ml, sg, cost = 120, 1.15, 420.0
    mass_g = vol_ml * sg
    return (cost / mass_g) * 100


def pprac_b01_075():
    desired_mg, sr_mg, err = 8, 6, 0.05
    mwq = sr_mg / err
    return (mwq / desired_mg) * mwq


def pprac_b01_076():
    import math
    ht_cm, wt_kg, dose_per_m2, max_mg = 135, 32, 1.5, 2.0
    bsa = math.sqrt((ht_cm * wt_kg) / 3600)
    return min(bsa * dose_per_m2, max_mg)


def pprac_b01_077():
    v1, sg1 = 15, 1.25
    v2, sg2 = 20, 1.04
    v3, sg3 = 25, 0.81
    return (v1 * sg1 + v2 * sg2 + v3 * sg3) / (v1 + v2 + v3)


def pprac_b01_078():
    mg_total, v_init, v_dil, v_aliq, v_bag = 500, 2, 8, 1.5, 50
    c1 = mg_total / (v_init + v_dil)
    dose = c1 * v_aliq
    return dose / (v_bag + v_aliq)


def pprac_b01_079():
    return (1 / 2500) * 100


def pprac_b01_080():
    vol_ml, pct = 250, 0.9
    return (pct / 100) * vol_ml


def pprac_b01_081():
    c1, c2, v2 = 10, 1.5, 500
    return (c2 * v2) / c1


def pprac_b01_082():
    q1, c1, q2, c2 = 150, 12, 250, 4
    return (q1 * c1 + q2 * c2) / (q1 + q2)


def pprac_b01_083():
    h, l, d, q_total = 5.0, 0.5, 2.0, 180
    parts_h = d - l
    parts_l = h - d
    return (parts_h / (parts_h + parts_l)) * q_total


def pprac_b01_084():
    pct_wv = 0.05
    return pct_wv * 10000


def pprac_b01_085():
    v1, c1, c2 = 200, 1 / 500, 1 / 2000
    v2 = (c1 * v1) / c2
    return v2 - v1


def pprac_b01_087():
    v_final, conc_ratio, stock_mg, stock_ml = 300, 1 / 4000, 100, 100
    req_mg = v_final * conc_ratio * 1000
    c_stock = stock_mg / stock_ml
    return req_mg / c_stock


def pprac_b01_088():
    q1, c1, d = 240, 0.03, 0.08
    return (d * q1 - c1 * q1) / (1 - d)


def pprac_b01_089():
    v_alc = 200 * 0.70 + 300 * 0.40 + 500 * 0.20
    v_total = 1200
    return (v_alc / v_total) * 100


def pprac_b01_090():
    v_target, pct_wv, pct_ww, sg = 500, 0.10, 0.96, 1.84
    pure_g = v_target * pct_wv
    stock_g = pure_g / pct_ww
    return stock_g / sg


def pprac_b01_092():
    vol_ml, pct_wv, mw, val = 1000, 0.009, 58.5, 1
    mass_mg = vol_ml * pct_wv * 1000
    return (mass_mg * val) / mw


def pprac_b01_093():
    vol_ml, pct_wv, e_val = 30, 0.01, 0.13
    drug_g = vol_ml * pct_wv
    nacl_req_g = 0.009 * vol_ml - drug_g * e_val
    return nacl_req_g * 1000


def pprac_b01_094():
    w_g, e_val = 0.6, 0.32
    return w_g * e_val * 111.1


def pprac_b01_095():
    pct_wv, mw, i = 3.0, 58.5, 2
    mg_per_l = pct_wv * 10 * 1000
    return (mg_per_l / mw) * i


def pprac_b01_096():
    vol_ml, hours, drop_factor = 500, 5, 20
    return (vol_ml * drop_factor) / (hours * 60)


def pprac_b01_097():
    meq, mw, val, pct_wv = 30, 246.5, 2, 0.50
    mass_g = (meq * mw / val) / 1000
    return mass_g / pct_wv


def pprac_b01_098():
    vol_ml, c_drug, dtf_drug, dtf_boric = 60, 1.5, 0.14, 0.29
    pct_boric = (0.52 - c_drug * dtf_drug) / dtf_boric
    return (pct_boric / 100) * vol_ml


def pprac_b01_099():
    dex_mosm = (50000 / 180) * 1
    nacl_mosm = (4500 / 58.5) * 2
    kcl_mosm = 20 * 2
    return dex_mosm + nacl_mosm + kcl_mosm


def pprac_b01_100():
    v_total, v_infused, rem_min, df = 500, 150, 90, 15
    return ((v_total - v_infused) * df) / rem_min
