"""Answer checks for mock board slice b02-pprac-b (Practice of Pharmacy)."""
import math


def pprac_b02_053():
    c1, c2, dt = 8.4, 1.4, 6.0
    dose, t_inf = 120.0, 1.0
    ke = math.log(c1 / c2) / dt
    cpeak_0 = c1 * math.exp(ke * 1.0)
    return (dose / (ke * t_inf)) * (1 - math.exp(-ke * t_inf)) / (cpeak_0 - c2 * math.exp(-ke * t_inf))


def pprac_b02_054():
    na_meas, glucose = 132.0, 600.0
    return na_meas + 1.6 * ((glucose - 100.0) / 100.0)


def pprac_b02_055():
    age, wt_kg, scr = 68.0, 70.0, 2.1
    return ((140.0 - age) * wt_kg) / (72.0 * scr)


def pprac_b02_056():
    wt_kg, rate_mcg_kg_min, bag_mg, bag_ml = 80.0, 7.5, 250.0, 250.0
    dose_mcg_h = rate_mcg_kg_min * wt_kg * 60.0
    conc_mcg_ml = (bag_mg * 1000.0) / bag_ml
    return dose_mcg_h / conc_mcg_ml


def pprac_b02_057():
    po_dose, f_po, f_iv = 125.0, 0.70, 1.0
    return po_dose * (f_po / f_iv)


def pprac_b02_060():
    tn, fn = 270.0, 10.0
    return (tn / (tn + fn)) * 100.0


def pprac_b02_061():
    hr = 0.78
    return (1.0 - hr) * 100.0


def pprac_b02_064():
    s_drug, s_placebo = 0.82, 0.70
    arr = s_drug - s_placebo
    return 1.0 / arr


def pprac_b02_065():
    cmax_lower, min_limit = 78.5, 80.0
    return min_limit - cmax_lower


def pprac_b02_067():
    f = 104.0
    return (f - 32.0) / 1.8


def pprac_b02_068():
    oz, g_per_oz = 3.0, 28.35
    return oz * g_per_oz


def pprac_b02_069():
    mass_g, sg = 320.0, 1.48
    return mass_g / sg


def pprac_b02_070():
    wt_lb, adult_dose = 36.0, 250.0
    return (wt_lb / 150.0) * adult_dose


def pprac_b02_071():
    age_mo, adult_dose = 10.0, 150.0
    return (age_mo / 150.0) * adult_dose


def pprac_b02_072():
    w_air, w_water = 54.0, 34.0
    return w_air / (w_air - w_water)


def pprac_b02_073():
    fl_oz, ml_per_oz, dose_ml, doses_per_day = 1.5, 30.0, 4.0, 4.0
    return (fl_oz * ml_per_oz) / (dose_ml * doses_per_day)


def pprac_b02_074():
    desired_mg, sr_mg, err = 5.0, 6.0, 0.05
    mwq = sr_mg / err
    total_mix = (mwq / desired_mg) * mwq
    return total_mix - mwq


def pprac_b02_075():
    ht_cm, wt_kg, dose_per_m2 = 140.0, 36.0, 60.0
    bsa = math.sqrt((ht_cm * wt_kg) / 3600.0)
    return bsa * dose_per_m2


def pprac_b02_076():
    vol_ml, sg, cost = 50.0, 1.31, 350.0
    mass_g = vol_ml * sg
    return (cost / mass_g) * 100.0


def pprac_b02_077():
    v_gly, sg_gly = 30.0, 1.25
    v_alc, sg_alc = 40.0, 0.81
    v_aq, sg_aq = 110.0, 1.00
    return v_gly * sg_gly + v_alc * sg_alc + v_aq * sg_aq


def pprac_b02_078():
    drug_mg, v_init, aliq1, v_flask, aliq2, v_bag = 400.0, 10.0, 2.5, 50.0, 4.0, 100.0
    c1 = drug_mg / v_init
    c2 = (c1 * aliq1) / v_flask
    mass_mcg = c2 * aliq2 * 1000.0
    return mass_mcg / (v_bag + aliq2)


def pprac_b02_079():
    vol_ml, pct = 60.0, 0.25
    return (pct / 100.0) * vol_ml * 1000.0


def pprac_b02_080():
    v1, c1, v2 = 50.0, 20.0, 400.0
    return (c1 * v1) / v2


def pprac_b02_081():
    ratio1, ratio2, v2 = 1.0 / 200.0, 1.0 / 2500.0, 250.0
    return (v2 * ratio2) / ratio1


def pprac_b02_082():
    high, low, desired, total_g = 25.0, 5.0, 10.0, 160.0
    parts_high = desired - low
    parts_low = high - desired
    return (parts_high / (parts_high + parts_low)) * total_g


def pprac_b02_083():
    q1, c1 = 120.0, 15.0
    q2, c2 = 180.0, 8.0
    q3, c3 = 300.0, 2.0
    return (q1 * c1 + q2 * c2 + q3 * c3) / (q1 + q2 + q3)


def pprac_b02_084():
    ppm, vol_l = 1.5, 2.0
    return ppm * vol_l


def pprac_b02_085():
    q1, c1, c2 = 90.0, 10.0, 2.5
    q2 = (q1 * c1) / c2
    return q2 - q1


def pprac_b02_086():
    v2, ratio2, stock_pct = 240.0, 1500.0, 2.0
    drug_g = v2 / ratio2
    stock_g_per_ml = stock_pct / 100.0
    return drug_g / stock_g_per_ml


def pprac_b02_087():
    q1, c1, c_add, c2 = 120.0, 0.5, 100.0, 2.0
    parts_add = c2 - c1
    parts_base = c_add - c2
    return q1 * (parts_add / parts_base)


def pprac_b02_088():
    v1, proof1, v2 = 2.0, 190.0, 5.0
    return (v1 * proof1) / v2


def pprac_b02_089():
    pct_ww, sg, v2, c2 = 70.0, 1.42, 250.0, 5.0
    c1_wv = pct_ww * sg
    return (c2 * v2) / c1_wv


def pprac_b02_090():
    v_stock, aliq, v_final, ratio_final = 100.0, 10.0, 500.0, 5000.0
    mass_final = v_final / ratio_final
    return mass_final * (v_stock / aliq)


def pprac_b02_091():
    vol_ml, pct, mw, valence = 20.0, 15.0, 74.55, 1.0
    mass_mg = (pct / 100.0) * vol_ml * 1000.0
    return (mass_mg * valence) / mw


def pprac_b02_092():
    vol_ml, pct, e_val = 60.0, 1.0, 0.18
    nacl_total = 0.009 * vol_ml
    drug_g = (pct / 100.0) * vol_ml
    return (nacl_total - drug_g * e_val) * 1000.0


def pprac_b02_093():
    vol_ml, pct, e_drug, e_boric = 30.0, 2.0, 0.23, 0.50
    nacl_total = 0.009 * vol_ml
    drug_g = (pct / 100.0) * vol_ml
    nacl_deficit = nacl_total - drug_g * e_drug
    return nacl_deficit / e_boric


def pprac_b02_094():
    pct, mw, i_val = 10.0, 180.0, 1.0
    mg_per_l = pct * 10.0 * 1000.0
    return (mg_per_l / mw) * i_val


def pprac_b02_095():
    vol_ml, hours, drop_factor = 250.0, 2.0, 60.0
    return (vol_ml * drop_factor) / (hours * 60.0)


def pprac_b02_096():
    pct_drug, dtf_drug_1pct, dtf_target, dtf_nacl_1pct = 2.0, 0.09, 0.52, 0.58
    return (dtf_target - dtf_drug_1pct * pct_drug) / dtf_nacl_1pct


def pprac_b02_097():
    v_final, v_iso = 30.0, 11.7
    return v_final - v_iso


def pprac_b02_098():
    dex_g, dex_mw, dex_i = 200.0, 180.0, 1.0
    aa_g, aa_mosmol_per_g = 40.0, 10.0
    nacl_meq, nacl_i = 30.0, 2.0
    kcl_meq, kcl_i = 20.0, 2.0
    return (dex_g * 1000.0 / dex_mw) * dex_i + aa_g * aa_mosmol_per_g + nacl_meq * nacl_i + kcl_meq * kcl_i


def pprac_b02_099():
    bag_units, bag_ml, rate_u_kg_h, wt_kg, drop_factor = 100.0, 100.0, 0.1, 80.0, 60.0
    conc_u_ml = bag_units / bag_ml
    ml_per_h = (rate_u_kg_h * wt_kg) / conc_u_ml
    return (ml_per_h * drop_factor) / 60.0


def pprac_b02_100():
    pct, mw, valence, desired_meq = 10.0, 430.4, 2.0, 9.3
    mg_per_ml = pct * 10.0
    meq_per_ml = (mg_per_ml * valence) / mw
    return desired_meq / meq_per_ml



