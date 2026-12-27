"""Answer checks for PHLE mock board slice b01-pceut-b (PCEUT)."""

import math


def pceut_b01_053():
    n, m_drug_mg, df, w_blank = 10, 300.0, 4.0, 2.0
    m_drug_g = m_drug_mg / 1000.0
    return n * w_blank - (n * m_drug_g) / df


def pceut_b01_054():
    m_total, hlb_t, hlb_s, hlb_tw = 25.0, 11.2, 4.3, 15.0
    f_tw = (hlb_t - hlb_s) / (hlb_tw - hlb_s)
    return f_tw * m_total


def pceut_b01_059():
    v_ml, pct_wv, e_val, pct_iso = 50.0, 1.0, 0.15, 0.90
    m_drug = v_ml * (pct_wv / 100.0)
    m_iso = v_ml * (pct_iso / 100.0)
    return m_iso - m_drug * e_val


def pceut_b01_060():
    pct_wv, mw, i = 5.0, 180.0, 1.0
    g_per_l = pct_wv * 10.0
    return (g_per_l / mw) * i * 1000.0


def pceut_b01_064():
    w, e_val, k_sprowls = 0.60, 0.23, 111.1
    return w * e_val * k_sprowls


def pceut_b01_069():
    dose_po, auc_po, dose_iv, auc_iv = 250.0, 45.0, 100.0, 30.0
    return ((auc_po / dose_po) / (auc_iv / dose_iv)) * 100.0


def pceut_b01_070():
    css, cl = 8.0, 4.5
    return css * cl


def pceut_b01_074():
    n, sum_sq = 4, 160.0
    return 50.0 * math.log10(((1.0 + sum_sq / n) ** -0.5) * 100.0)


def pceut_b01_079():
    theoretical_kg, actual_kg = 80.0, 76.8
    return (actual_kg / theoretical_kg) * 100.0


def pceut_b01_080():
    volume_m3, airflow_m3_h = 150.0, 3000.0
    return airflow_m3_h / volume_m3


def pceut_b01_084():
    mean, sd, lsl, usl = 502.0, 3.0, 485.0, 515.0
    return min((usl - mean) / (3.0 * sd), (mean - lsl) / (3.0 * sd))


def pceut_b01_090():
    qty, price_vat_inc, vat_rate, disc_rate = 30, 22.40, 0.12, 0.20
    vat_exempt = (qty * price_vat_inc) / (1.0 + vat_rate)
    return vat_exempt * (1.0 - disc_rate)
