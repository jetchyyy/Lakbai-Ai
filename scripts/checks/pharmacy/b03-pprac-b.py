"""Answer checks for mock board slice b03-pprac-b (Practice of Pharmacy)."""
import math


def pprac_b03_052():
    c1, t1, c2, t2, t_target = 28.0, 2.0, 11.0, 10.0, 12.0
    ke = math.log(c1 / c2) / (t2 - t1)
    return c2 * math.exp(-ke * (t_target - t2))


def pprac_b03_053():
    c_meas, alb = 9.5, 2.2
    return c_meas / (0.1 * alb + 0.1)


def pprac_b03_054():
    daily_mg, days, reduction = 5.0, 7, 0.40
    return daily_mg * days * (1 - reduction)


def pprac_b03_055():
    wt_kg, rate_mcg_kg_min, bag_mg, bag_ml = 60, 10, 400, 250
    dose_mcg_h = rate_mcg_kg_min * wt_kg * 60
    conc_mcg_ml = (bag_mg * 1000) / bag_ml
    return dose_mcg_h / conc_mcg_ml


def pprac_b03_056():
    po_dose, f_po = 80, 0.50
    return po_dose * f_po


def pprac_b03_060():
    cer, eer = 0.113, 0.098
    arr = cer - eer
    return 1 / arr


def pprac_b03_061():
    n, prev, sens, spec = 1000, 0.10, 0.80, 0.95
    tp = n * prev * sens
    fp = n * (1 - prev) * (1 - spec)
    return (tp / (tp + fp)) * 100


def pprac_b03_063():
    fpr, sens = 0.14, 0.84
    spec = 1 - fpr
    return sens + spec - 1


def pprac_b03_064():
    a, cases = 36, 120
    b, controls = 24, 240
    c = cases - a
    d = controls - b
    return (a * d) / (b * c)


def pprac_b03_065():
    adj_ln_or = 0.25
    return math.exp(adj_ln_or)


def pprac_b03_067():
    drams, g_per_dram = 4, 3.888
    return drams * g_per_dram


def pprac_b03_068():
    vol_ml, sg = 450, 1.13
    return vol_ml * sg


def pprac_b03_069():
    w_empty, w_water, w_solvent = 31.0, 81.0, 72.5
    return (w_solvent - w_empty) / (w_water - w_empty)


def pprac_b03_070():
    age, adult_dose = 8, 500
    return (age / (age + 12)) * adult_dose


def pprac_b03_071():
    wt_lb, adult_dose = 42, 300
    return (wt_lb / 150) * adult_dose


def pprac_b03_072():
    vol_ml, sg, cost = 120, 0.91, 180.0
    mass_g = vol_ml * sg
    return (cost / mass_g) * 500


def pprac_b03_073():
    desired_mg, sr_mg, err = 4, 6, 0.04
    mwq = sr_mg / err
    total_mass = (mwq / desired_mg) * mwq
    return total_mass - mwq


def pprac_b03_074():
    ht_cm, wt_kg, dose_per_m2 = 115, 22, 15
    bsa = math.sqrt((ht_cm * wt_kg) / 3600)
    return bsa * dose_per_m2


def pprac_b03_075():
    v1, sg1 = 25, 1.25
    v2, sg2 = 35, 1.30
    v3, sg3 = 60, 1.00
    return (v1 * sg1 + v2 * sg2 + v3 * sg3) / (v1 + v2 + v3)


def pprac_b03_076():
    w_wax_air, w_sinker_water, w_both_water = 18.0, 25.0, 21.0
    w_disp = w_wax_air + w_sinker_water - w_both_water
    return w_wax_air / w_disp


def pprac_b03_077():
    bag_mg, bag_ml, al1_ml, dil_ml, al2_ml, wt_kg = 200, 100, 15, 60, 10, 50
    c1 = bag_mg / bag_ml
    c2 = (c1 * al1_ml) / dil_ml
    dose_mcg = c2 * al2_ml * 1000
    return dose_mcg / wt_kg


def pprac_b03_078():
    rate_mg_day, days, total_mg = 0.2, 7, 5.0
    remaining = total_mg - (rate_mg_day * days)
    return (remaining / total_mg) * 100


def pprac_b03_079():
    pct_wv = 0.04
    return 100 / pct_wv


def pprac_b03_080():
    c1, c2, v2 = 5.0, 0.25, 600
    return (c2 * v2) / c1


def pprac_b03_081():
    h, l, d, v_total = 95, 30, 70, 650
    parts_h = d - l
    parts_l = h - d
    return (parts_h / (parts_h + parts_l)) * v_total


def pprac_b03_082():
    q1, c1, q2, c2, q3, c3 = 80, 20, 120, 10, 200, 2.5
    return (q1 * c1 + q2 * c2 + q3 * c3) / (q1 + q2 + q3)


def pprac_b03_083():
    ppm, vol_l = 4, 50000
    return (ppm * vol_l) / 1000


def pprac_b03_084():
    v1, c1, c2 = 150, 12, 5
    v2 = (c1 * v1) / c2
    return v2 - v1


def pprac_b03_085():
    c1, c2, v2 = 250 / 5, 150 / 5, 180
    return (c2 * v2) / c1


def pprac_b03_086():
    c1, c2, q2 = 10, 4, 250
    return (q2 * c2) / c1


def pprac_b03_087():
    q1, c1, h, d = 180, 1.0, 100.0, 2.5
    parts_h = d - c1
    parts_l = h - d
    return q1 * (parts_h / parts_l)


def pprac_b03_088():
    v1, c1, v2, c2, v3, c3 = 400, 80, 100, 50, 100, 0
    return (v1 * c1 + v2 * c2 + v3 * c3) / (v1 + v2 + v3)


def pprac_b03_089():
    pct_ww, sg, v_target, pct_target = 0.85, 1.71, 400, 0.15
    c_stock_g_ml = pct_ww * sg
    solute_g = v_target * pct_target
    return solute_g / c_stock_g_ml


def pprac_b03_090():
    v_soak, ratio_denom, v_aliquot, v_stock = 3000, 5000, 15, 100
    g_aliquot = v_soak / ratio_denom
    return (g_aliquot / v_aliquot) * v_stock


def pprac_b03_091():
    v_ml, pct_wv, mw, val = 10, 50, 246.5, 2
    mg = v_ml * (pct_wv / 100) * 1000
    return (mg * val) / mw


def pprac_b03_092():
    v_ml, pct_wv, e_val = 30, 1.5, 0.22
    w_drug = v_ml * (pct_wv / 100)
    nacl_equiv = w_drug * e_val
    nacl_total = v_ml * 0.009
    return (nacl_total - nacl_equiv) * 1000


def pprac_b03_093():
    w_g, e_val = 0.45, 0.15
    return w_g * e_val * 111.1


def pprac_b03_094():
    pct_wv, mw, i_factor = 1.4, 84, 2
    mg_per_l = pct_wv * 10 * 1000
    return (mg_per_l / mw) * i_factor


def pprac_b03_095():
    vol_ml, hours, gtt_per_ml = 1500, 12, 15
    return (vol_ml * gtt_per_ml) / (hours * 60)


def pprac_b03_096():
    vol_ml, pct_drug, dtf_drug, dtf_boric = 60, 1.5, 0.11, 0.29
    pct_boric = (0.52 - pct_drug * dtf_drug) / dtf_boric
    return (pct_boric / 100) * vol_ml


def pprac_b03_097():
    r0, vd, ke = 150, 30, 0.10
    return r0 / (ke * vd)


def pprac_b03_098():
    dex_mosmol = (50000 / 180) * 1
    nacl_mosmol = (9000 / 58.5) * 2
    kac_mosmol = 40 * 2
    return dex_mosmol + nacl_mosmol + kac_mosmol


def pprac_b03_099():
    v_add, pct_add, v_bag = 30, 23.4, 500
    mass_g = v_add * (pct_add / 100)
    return (mass_g / (v_bag + v_add)) * 100


def pprac_b03_100():
    v_rem, hours_rem, gtt_per_ml = 500, 2.5, 15
    return (v_rem * gtt_per_ml) / (hours_rem * 60)
