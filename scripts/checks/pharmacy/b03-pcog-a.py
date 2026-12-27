"""Answer checks for PHLE mock board 3 part b03-pcog-a (Pharmacognosy & Biochemistry)."""


def pcog_b03_008():
    m_sample, m_total_ash, m_acid_insol = 3.00, 0.270, 0.045
    total_pct = m_total_ash / m_sample * 100
    acid_insol_pct = m_acid_insol / m_sample * 100
    return total_pct - acid_insol_pct


def pcog_b03_009():
    pure_density, observed_count = 96000, 35000
    purity_pct = observed_count / pure_density * 100
    return 100 - purity_pct


def pcog_b03_010():
    wt_kg, target_mg_per_kg, strength_mg, strength_ml, rx_ml = 25, 15, 300, 5, 5
    target_dose = wt_kg * target_mg_per_kg
    rx_dose = rx_ml * (strength_mg / strength_ml)
    return (target_dose - rx_dose) / target_dose * 100


def pcog_b03_020():
    m_glyc, mw_glyc, eq_glu, mw_glu = 1.00, 524, 2, 180.16
    return (m_glyc / mw_glyc) * eq_glu * mw_glu


def pcog_b03_022():
    lam_neutral, lam_koh = 432, 516
    return lam_koh - lam_neutral


def pcog_b03_034():
    m_sample, n_acid, v_ml, mw = 2.00, 0.0200, 9.50, 289.37
    return (n_acid * (v_ml / 1000) * mw) / m_sample * 100


def pcog_b03_035():
    pka, ph = 9.8, 7.8
    return 100 / (1 + 10 ** (ph - pka))


def pcog_b03_036():
    theophylline_mg, frac = 400, 0.780
    return theophylline_mg / frac


def pcog_b03_047():
    m, av, v_blank, v_sample, n_koh, mw_koh = 1.00, 18.5, 20.0, 16.4, 0.500, 56.11
    sv = (v_blank - v_sample) * n_koh * mw_koh / m
    ev = sv - av
    return ev / av


def pcog_b03_048():
    alpha_pure, alpha_sample = -28.0, -24.5
    return (abs(alpha_pure) - abs(alpha_sample)) / abs(alpha_pure) * 100


def pcog_b03_049():
    m, dv, n_koh, mw_koh = 2.50, 14.8, 0.500, 56.11
    return dv * n_koh * mw_koh / m


def pcog_b03_050():
    tm_batch3, tm_batch1 = 34.5, 18.0
    return tm_batch3 - tm_batch1



