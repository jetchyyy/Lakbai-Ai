"""Answer checks for PHLE mock board 1 part b01-pcog-a (Pharmacognosy & Biochemistry)."""


def pcog_b01_007():
    s, e = 32, 128
    return s / (s + e) * 100


def pcog_b01_010():
    m_drug, ratio, v_aliquot, m_residue = 150, 10, 100, 1.80
    v_tincture = m_drug * ratio
    m_total = m_residue * (v_tincture / v_aliquot)
    return m_total / m_drug * 100


def pcog_b01_020():
    d_front, d_sen, d_rhein = 10.0, 2.4, 7.8
    return d_rhein / d_front - d_sen / d_front


def pcog_b01_022():
    a_alpha, a_beta, a_eq = 112.2, 18.7, 52.7
    return (a_alpha - a_eq) / (a_alpha - a_beta) * 100


def pcog_b01_032():
    conc, vol, max_dose = 0.30, 2.5, 0.50
    single_dose = conc * vol
    return (single_dose - max_dose) / max_dose * 100


def pcog_b01_035():
    m_sample, vol_ml, normality, mw, eq_per_mol = 0.600, 12.4, 0.100, 324.42, 2
    ew = mw / eq_per_mol
    m_quinine = normality * (vol_ml / 1000) * ew
    return m_quinine / m_sample * 100


def pcog_b01_036():
    pka, ph1, ph2 = 8.2, 9.2, 5.2
    pct1 = 100 / (1 + 10 ** (pka - ph1))
    pct2 = 100 / (1 + 10 ** (pka - ph2))
    return pct1 - pct2


def pcog_b01_047():
    m, v_blank, v_sample, n_hcl, mw_koh = 1.50, 40.0, 28.5, 0.500, 56.11
    return (v_blank - v_sample) * n_hcl * mw_koh / m


def pcog_b01_050():
    m, v_thio, n_thio = 5.00, 6.50, 0.010
    return v_thio * n_thio * 1000 / m
