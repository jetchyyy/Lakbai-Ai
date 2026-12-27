"""Answer checks for PHLE mock board 2 part b02-pcog-a (Pharmacognosy & Biochemistry)."""


def pcog_b02_008():
    m_sample, v_water, rho = 10.0, 1.15, 1.00
    m_dry = m_sample - v_water * rho
    return m_dry / m_sample * 100


def pcog_b02_010():
    v_dose, freq, days, batch_vol, batch_dried, fresh_ratio = 125, 3, 4, 500, 40, 5
    v_total = v_dose * freq * days
    return (v_total / batch_vol) * batch_dried * fresh_ratio


def pcog_b02_021():
    a_fru, a_glu, c_g_per_ml, length_dm, alpha_obs = -92.0, 52.7, 0.100, 2.0, -6.82
    a_mix = alpha_obs / (length_dm * c_g_per_ml)
    return (a_glu - a_mix) / (a_glu - a_fru) * 100


def pcog_b02_022():
    area_lan, rf_lan = 13500, 450
    area_dig, rf_dig = 24000, 400
    area_dtx, rf_dtx = 12000, 600
    c_lan = area_lan / rf_lan
    c_dig = area_dig / rf_dig
    c_dtx = area_dtx / rf_dtx
    return c_dig / (c_lan + c_dig + c_dtx) * 100


def pcog_b02_033():
    m_sample, v_acid, n_acid, v_base, n_base, mw_emetine, eq_per_mol = 0.500, 25.0, 0.0500, 14.2, 0.0500, 480.64, 2
    meq_alk = n_acid * v_acid - n_base * v_base
    ew = mw_emetine / eq_per_mol
    m_emetine = meq_alk * (ew / 1000)
    return m_emetine / m_sample * 100


def pcog_b02_034():
    import math
    pka, pct_extracted = 7.75, 99.0
    f_b = pct_extracted / 100.0
    return pka + math.log10(f_b / (1.0 - f_b))


def pcog_b02_036():
    dose_per_m2, bsa, cap_mg = 1.5, 1.80, 2.0
    return dose_per_m2 * bsa - cap_mg


def pcog_b02_048():
    m_sample, v_blank, v_sample, n_thio, ew_i = 0.250, 32.0, 20.2, 0.100, 126.90
    return (v_blank - v_sample) * n_thio * (ew_i / 1000) / m_sample * 100


def pcog_b02_049():
    sv, ev, mw_koh, mw_oleic = 196.0, 192.5, 56.11, 282.46
    av = sv - ev
    return av * mw_oleic / (mw_koh * 10)


def pcog_b02_050():
    area_menthol, area_menthone, area_pulegone = 52000, 24000, 4000
    return area_pulegone / (area_menthol + area_menthone + area_pulegone) * 100



