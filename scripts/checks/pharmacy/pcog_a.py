"""Answer checks for practice bank part pcog-a (Pharmacognosy & Plant Chemistry)."""


def pcog_015():
    m_drug, m_extract = 250, 32.5
    return m_extract / m_drug * 100


def pcog_016():
    m_fresh, m_dry, pct_flav = 5.00, 3.85, 2.40
    dry_fraction = m_dry / m_fresh
    return 100 * dry_fraction * (pct_flav / 100)


def pcog_017():
    m_sample, m_insoluble = 2.50, 0.040
    return m_insoluble / m_sample * 100


def pcog_018():
    m_drug, retention, v_percolate = 400, 0.85, 1200
    return v_percolate + m_drug * retention


def pcog_039():
    m_glucose, v_ml, l_dm, alpha = 10.0, 100, 2, 10.54
    c = m_glucose / v_ml
    return alpha / (l_dm * c)


def pcog_040():
    a_alpha, a_beta, a_eq = 112.2, 18.7, 52.7
    return (a_eq - a_beta) / (a_alpha - a_beta) * 100


def pcog_041():
    m_gly_mg, mw_gly, mw_glc = 250, 400, 180
    return m_gly_mg * (mw_glc / mw_gly)


def pcog_042():
    d_front, d_gly, d_agly = 12.0, 4.2, 8.4
    return d_agly / d_front - d_gly / d_front


def pcog_067():
    m_sample, v_l, m_h2so4, mw_atropine = 0.450, 14.20 / 1000, 0.0500, 289.37
    n_atropine = 2 * m_h2so4 * v_l
    return (n_atropine * mw_atropine / m_sample) * 100


def pcog_068():
    pka, ph = 8.0, 6.0
    return 100 / (1 + 10 ** (ph - pka))


def pcog_069():
    m_salt, mw_salt, mw_base = 120, 694.83, 289.37
    return m_salt * (2 * mw_base) / mw_salt


def pcog_070():
    m_sample_mg, v_hcl, v_naoh, factor = 500, 50.0, 36.8, 37.34
    v_consumed = v_hcl - v_naoh
    return (v_consumed * factor / m_sample_mg) * 100


def pcog_092():
    m, v_blank, v_sample, n_hcl, mw_koh = 2.00, 25.0, 7.20, 0.500, 56.11
    return (v_blank - v_sample) * n_hcl * mw_koh / m


def pcog_093():
    sv, av = 192.4, 3.8
    return sv - av


def pcog_094():
    m, v_blank, v_sample, n_thio, aw_i = 0.300, 42.5, 22.7, 0.100, 126.90
    return (v_blank - v_sample) * n_thio * aw_i * 100 / (1000 * m)


def pcog_095():
    m, v_koh, n_koh, mw_koh = 5.00, 4.20, 0.100, 56.11
    return v_koh * n_koh * mw_koh / m


def pcog_096():
    m_drug, v_oil, sg = 150, 1.35, 0.890
    return (v_oil * sg / m_drug) * 100


def pcog_097():
    sv, mw_koh = 190.0, 56.11
    return 3 * mw_koh * 1000 / sv
