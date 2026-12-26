"""Answer checks for practice bank part pprac-b."""
from math import log


def pprac_089():
    age, abw, height_in, scr = 68, 60, 62, 1.4
    ibw = 45.5 + 2.3 * (height_in - 60)
    return ((140 - age) * ibw) / (72 * scr) * 0.85


def pprac_090():
    weight_kg, mg_per_5ml, dose_ml, doses_per_day = 18, 250, 8, 2
    return (dose_ml * (mg_per_5ml / 5) * doses_per_day) / weight_kg


def pprac_092():
    abw, height_in, ld_mg_per_kg = 110, 68, 25
    ibw = 50 + 2.3 * (height_in - 60)
    adjbw = ibw + 0.4 * (abw - ibw)
    return ld_mg_per_kg * adjbw


def pprac_094():
    weekly_mg, reduction_pct = 35, 15
    return weekly_mg * (1 - reduction_pct / 100)


def pprac_096():
    c_meas, alb = 8.0, 2.2
    return c_meas / (0.2 * alb + 0.1)


def pprac_098():
    ca_meas, alb = 7.6, 2.5
    return ca_meas + 0.8 * (4.0 - alb)


def pprac_100():
    na, cl, hco3 = 138, 101, 15
    return na - (cl + hco3)


def pprac_102():
    weight_kg, tdd_per_kg, prandial_frac, meals = 72, 0.5, 0.5, 3
    tdd = weight_kg * tdd_per_kg
    return (tdd * prandial_frac) / meals


def pprac_104():
    c1, t1, c2, t2, ln2 = 28, 2, 10, 8, 0.693
    ke = log(c1 / c2) / (t2 - t1)
    return ln2 / ke


def pprac_106():
    req_mg, tab_mg, elem_frac = 195, 325, 0.20
    return req_mg / (tab_mg * elem_frac)


def pprac_108():
    weight_kg, vd_per_kg, target_peak = 68, 0.25, 8
    return target_peak * vd_per_kg * weight_kg


def pprac_109():
    po_dose, f_po, f_iv = 250, 0.75, 1.0
    return po_dose * f_po / f_iv


def pprac_111():
    weight_kg, rate_u_kg_h, bag_u, bag_ml = 70, 18, 25000, 250
    conc = bag_u / bag_ml
    return (weight_kg * rate_u_kg_h) / conc


def pprac_113():
    iv_dose, f_po = 60, 0.75
    return iv_dose / f_po


def pprac_115():
    pred_mg, pred_eq, methyl_eq = 20, 5, 4
    return pred_mg * (methyl_eq / pred_eq)


def pprac_117():
    cer, eer = 0.080, 0.055
    return 1 / (cer - eer)


def pprac_119():
    cer, eer = 12.0, 8.4
    return 100 * (cer - eer) / cer


def pprac_121():
    eer, cer = 0.062, 0.022
    return 1 / (eer - cer)


def pprac_123():
    tp, fn = 85, 15
    return 100 * tp / (tp + fn)


def pprac_125():
    tp, fp = 72, 18
    return 100 * tp / (tp + fp)


def pprac_126():
    cer_pct, eer_pct = 18.0, 11.5
    return cer_pct - eer_pct


def pprac_131():
    a, c, b, d = 40, 60, 20, 80
    return (a * d) / (b * c)


def pprac_133():
    vol_ml, sg = 250, 1.25
    return vol_ml * sg


def pprac_134():
    mass_g, sg = 450, 0.91
    return mass_g / sg


def pprac_135():
    empty, water, syrup = 24.5, 49.5, 57.0
    return (syrup - empty) / (water - empty)


def pprac_136():
    gr_per_cap, mg_per_gr, caps = 0.5, 64.8, 24
    return gr_per_cap * mg_per_gr * caps


def pprac_137():
    fl_oz, ml_per_oz, tsp_per_dose, ml_per_tsp, doses_per_day = 4, 30, 2, 5, 4
    return (fl_oz * ml_per_oz) / (tsp_per_dose * ml_per_tsp * doses_per_day)


def pprac_138():
    age_yr, adult_mg = 5, 400
    return age_yr / 20 * adult_mg


def pprac_139():
    drams, gr_per_dram, mg_per_gr = 2, 60, 64.8
    return drams * gr_per_dram * mg_per_gr / 1000


def pprac_140():
    wt_lb, adult_mg = 30, 500
    return wt_lb / 150 * adult_mg


def pprac_141():
    from math import sqrt
    ht_cm, wt_kg, adult_bsa, adult_mg = 100, 16, 1.73, 150
    bsa = sqrt(ht_cm * wt_kg / 3600)
    return bsa / adult_bsa * adult_mg


def pprac_142():
    temp_c = 8
    return 1.8 * temp_c + 32


def pprac_143():
    kg_cost, sg, vol_ml = 1400, 1.12, 100
    return (vol_ml * sg / 1000) * kg_cost


def pprac_144():
    desired_mg, weighed_mg, aliquot_mg = 12, 120, 120
    return aliquot_mg * (weighed_mg / desired_mg)


def pprac_145():
    vol_ml, drops_per_ml, drops_per_eye, eyes, freq = 10, 24, 2, 2, 2
    return (vol_ml * drops_per_ml) / (drops_per_eye * eyes * freq)


def pprac_146():
    dose_ml, doses_per_day, days = 3.5, 2, 10
    return dose_ml * doses_per_day * days


def pprac_147():
    oz_apoth, g_per_oz = 2.5, 31.1
    return oz_apoth * g_per_oz


def pprac_148():
    vol_ml, u_per_ml, dose_u, prime_u = 3, 100, 23, 2
    return (vol_ml * u_per_ml) / (dose_u + prime_u)


def pprac_150():
    v1, sg1, v2, sg2, v3, sg3, v_final = 100, 1.00, 200, 0.81, 100, 1.25, 390
    return (v1 * sg1 + v2 * sg2 + v3 * sg3) / v_final


def pprac_152():
    sr_mg, weighed_mg = 6, 150
    return 100 * sr_mg / weighed_mg


def pprac_153():
    rate_mcg_h, hours = 25, 72
    return rate_mcg_h * hours / 1000


def pprac_155():
    total_act, puffs_per_dose, freq = 120, 2, 2
    return total_act / (puffs_per_dose * freq)


def pprac_157():
    solute_g, vol_ml = 18, 150
    return solute_g / vol_ml * 100


def pprac_158():
    sulfur_g, petrolatum_g = 15, 135
    return sulfur_g / (sulfur_g + petrolatum_g) * 100


def pprac_159():
    ipa_ml, total_ml = 75, 250
    return ipa_ml / total_ml * 100


def pprac_160():
    ratio_denom, dose_mg = 10000, 0.5
    conc_mg_ml = 1000 / ratio_denom
    return dose_mg / conc_mg_ml


def pprac_161():
    solute_mg, vol_ml = 25, 500
    return solute_mg / (vol_ml / 1000)


def pprac_162():
    c1, ratio_denom, v2 = 2, 5000, 500
    c2 = 100 / ratio_denom
    return (c2 * v2) / c1


def pprac_163():
    c0, v1_a, v2_a, v1_b, v2_b = 15, 20, 100, 10, 250
    return c0 * (v1_a / v2_a) * (v1_b / v2_b)


def pprac_164():
    q1, c1, c2 = 60, 5, 2
    q2 = q1 * c1 / c2
    return q2 - q1


def pprac_165():
    v1, c1, v2 = 300, 95, 500
    return c1 * v1 / v2


def pprac_166():
    h, l, d, total_ml = 70, 20, 50, 1000
    parts_h = d - l
    parts_l = h - d
    return (parts_h / (parts_h + parts_l)) * total_ml


def pprac_167():
    h, l, d, total_g = 10, 0, 2.5, 120
    parts_h = d - l
    parts_l = h - d
    return (parts_h / (parts_h + parts_l)) * total_g


def pprac_168():
    h, l, d, w_l = 20, 5, 10, 80
    parts_h = d - l
    parts_l = h - d
    return w_l * (parts_h / parts_l)


def pprac_169():
    w1, c1, w2, c2, w3, c3 = 200, 10, 300, 5, 500, 1
    return (w1 * c1 + w2 * c2 + w3 * c3) / (w1 + w2 + w3)


def pprac_170():
    total_g, pct, tab_mg = 60, 0.5, 20
    drug_mg = total_g * (pct / 100) * 1000
    return drug_mg / tab_mg


def pprac_171():
    wine_gal, pct_vv = 10, 95
    proof = pct_vv * 2
    return wine_gal * (proof / 100)


def pprac_172():
    h, l, d, w_l = 100, 2, 5, 150
    parts_h = d - l
    parts_l = h - d
    return w_l * (parts_h / parts_l)


def pprac_173():
    stock_ml, aliquot_ml, final_ml, ratio_denom = 120, 5, 100, 2000
    drug_in_aliquot = final_ml / ratio_denom
    return drug_in_aliquot * (stock_ml / aliquot_ml)


def pprac_174():
    pct_ww, sg = 37, 1.18
    return pct_ww * sg


def pprac_175():
    v1, c1, v_water = 500, 90, 250
    return (v1 * c1) / (v1 + v_water)


def pprac_177():
    c1, v1, v2 = 400, 40, 100
    return c1 * (v1 / v2)


def pprac_179():
    ppm = 250
    return ppm / 10000


def pprac_181():
    vol_ml, pct, e_zn, e_dex = 60, 0.25, 0.15, 0.16
    w_drug = vol_ml * (pct / 100)
    deficit = 0.009 * vol_ml - w_drug * e_zn
    return deficit / e_dex


def pprac_182():
    vol_ml, pct, e_drug, e_boric = 30, 2, 0.21, 0.52
    w_drug = vol_ml * (pct / 100)
    deficit = 0.009 * vol_ml - w_drug * e_drug
    return deficit / e_boric


def pprac_183():
    vol_ml, pct1, e1, pct2, e2 = 30, 0.5, 0.23, 1.0, 0.24
    w1 = vol_ml * (pct1 / 100)
    w2 = vol_ml * (pct2 / 100)
    return 0.009 * vol_ml - (w1 * e1 + w2 * e2)


def pprac_184():
    c_pct, dtf_drug, dtf_nacl, vol_ml = 1.5, 0.12, 0.58, 100
    pct_nacl = (0.52 - dtf_drug * c_pct) / dtf_nacl
    return (pct_nacl / 100) * vol_ml


def pprac_185():
    mw_nacl, i_nacl, mw_drug, i_drug = 58.5, 1.8, 300, 1.5
    return (mw_nacl / i_nacl) * (i_drug / mw_drug)


def pprac_186():
    vol_ml, pct, mw, valence = 15, 15, 74.55, 1
    mg = vol_ml * (pct / 100) * 1000
    return (mg * valence) / mw


def pprac_187():
    vol_ml, pct, mw, valence = 10, 10, 147, 2
    mg = vol_ml * (pct / 100) * 1000
    return (mg * valence) / mw


def pprac_188():
    meq, mw, valence = 40, 246.5, 2
    return (meq * mw) / (valence * 1000)


def pprac_189():
    pct, mw, i = 0.9, 58.44, 2
    mg_per_l = pct * 10 * 1000
    return (mg_per_l / mw) * i


def pprac_190():
    vol_ml, pct, mw, i = 500, 5, 180, 1
    mg = vol_ml * (pct / 100) * 1000
    return (mg / mw) * i


def pprac_191():
    dex_mg_l, dex_mw, dex_i = 50000, 180, 1
    nacl_mg_l, nacl_mw, nacl_i = 9000, 58.44, 2
    return (dex_mg_l / dex_mw) * dex_i + (nacl_mg_l / nacl_mw) * nacl_i


def pprac_192():
    rem_ml, total_h, elapsed_h, drop_factor = 600, 10, 4, 15
    rem_min = (total_h - elapsed_h) * 60
    return (rem_ml * drop_factor) / rem_min


def pprac_193():
    vol_ml, hours, drop_factor = 250, 4, 60
    return (vol_ml * drop_factor) / (hours * 60)


def pprac_194():
    vol_ml, rate_gtt_min, drop_factor = 1200, 40, 20
    return (vol_ml * drop_factor) / (rate_gtt_min * 60)


def pprac_195():
    dose_mcg_min, bag_mg, bag_ml = 8, 4, 250
    mcg_per_h = dose_mcg_min * 60
    conc_mcg_ml = (bag_mg * 1000) / bag_ml
    return mcg_per_h / conc_mcg_ml


def pprac_196():
    vol_ml, pct, mw = 20, 10, 430.4
    mg = vol_ml * (pct / 100) * 1000
    return mg / mw


def pprac_197():
    v_iso_base, base_g, vol_ml, pct = 16.7, 0.3, 60, 1
    w_needed = vol_ml * (pct / 100)
    return v_iso_base * (w_needed / base_g)
