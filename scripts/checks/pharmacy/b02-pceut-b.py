"""Answer checks for PHLE mock board slice b02-pceut-b (PCEUT)."""

import math


def pceut_b02_052():
    s_num, a_num = 114.0, 190.0
    return 20.0 * (1.0 - s_num / a_num)


def pceut_b02_053():
    n, w_blank, m_drug_mg, f_rep = 12, 2.20, 400.0, 0.86
    m_drug_g = m_drug_mg / 1000.0
    return n * w_blank - n * m_drug_g * f_rep


def pceut_b02_058():
    pct_wv, mw, kf = 1.5, 180.0, 1.86
    dt_tears, dt_nacl_1pct = 0.52, 0.58
    dt_drug = kf * (pct_wv * 10.0 / mw)
    return (dt_tears - dt_drug) / dt_nacl_1pct


def pceut_b02_059():
    dose_mg, conc_mg_ml, disp_ml = 2000.0, 50.0, 1.2
    return (dose_mg / conc_mg_ml) - disp_ml


def pceut_b02_063():
    t_min, log_n0, log_n = 7.2, 6.0, 2.0
    return t_min / (log_n0 - log_n)


def pceut_b02_064():
    k_eu_kg_h, m_mg_kg_h, conc_mg_ml = 5.0, 5.0, 10.0
    return (k_eu_kg_h / m_mg_kg_h) * conc_mg_ml


def pceut_b02_069():
    pts = [(0.0, 0.0), (1.0, 8.0), (2.0, 12.0), (4.0, 6.0)]
    auc = 0.0
    for (t1, c1), (t2, c2) in zip(pts, pts[1:]):
        auc += 0.5 * (c1 + c2) * (t2 - t1)
    return auc


def pceut_b02_070():
    dose_mg, area_cm2, time_h = 4.8, 20.0, 24.0
    return (dose_mg * 1000.0) / (area_cm2 * time_h)


def pceut_b02_073():
    t_half, vd_l, css_mg_l = 4.0, 30.0, 5.0
    ke = 0.693 / t_half
    cl = ke * vd_l
    return cl * css_mg_l


def pceut_b02_074():
    q1, t1, t2 = 30.0, 1.0, 4.0
    kh = q1 / math.sqrt(t1)
    return kh * math.sqrt(t2)


def pceut_b02_078():
    api_master_g, n_master, n_batch = 250.0, 1000.0, 150000.0
    return (api_master_g * (n_batch / n_master)) / 1000.0


def pceut_b02_079():
    d1, n1, d2 = 0.25, 240.0, 0.50
    return n1 * (d1 / d2)


def pceut_b02_083():
    adi_mg, mbs_kg, mdd_mg = 0.010, 100.0, 500.0
    a_total_cm2, a_swab_cm2 = 20000.0, 25.0
    maco_total = (adi_mg * (mbs_kg * 1e6)) / mdd_mg
    return maco_total * (a_swab_cm2 / a_total_cm2)


def pceut_b02_089():
    qty, price_vat_inc, vat_rate, disc_rate = 20, 28.00, 0.12, 0.20
    vat_exempt = (qty * price_vat_inc) / (1.0 + vat_rate)
    return vat_exempt * (1.0 - disc_rate)
