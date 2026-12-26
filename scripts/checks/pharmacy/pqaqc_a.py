"""Answer checks for practice bank part pqaqc-a (Quality Assurance / Quality Control)."""


def pqaqc_005():
    x_bar, m_ref, k, s = 97.5, 98.5, 2.4, 2.4
    return abs(m_ref - x_bar) + k * s


def pqaqc_006():
    x_bar, m_ref, k, s = 102.2, 101.5, 2.0, 3.1
    return abs(m_ref - x_bar) + k * s


def pqaqc_009():
    mean_area, sd_area = 2450000, 19600
    return (sd_area / mean_area) * 100


def pqaqc_011():
    grand_mean, sigma = 100.2, 1.45
    return grand_mean + 3 * sigma


def pqaqc_018():
    sigma, slope = 0.0042, 0.028
    return 10 * sigma / slope


def pqaqc_021():
    v1, v2, n2 = 25.00, 22.40, 0.1250
    return n2 * v2 / v1


def pqaqc_023():
    m, v, n, mw = 0.3200, 39.60, 0.1000, 150.09
    ew = mw / 2
    return (v * n * ew) / (1000 * m) * 100


def pqaqc_024():
    m, v_blank, v_sample, n, mw = 0.5000, 49.60, 38.80, 0.5000, 180.16
    ew = mw / 2
    return ((v_blank - v_sample) * n * ew) / (1000 * m) * 100


def pqaqc_026():
    import math
    va, ma, vb, mb, pka = 25.0, 0.100, 15.0, 0.100, 4.76
    n_conj = vb * mb
    n_acid = va * ma - n_conj
    return pka + math.log10(n_conj / n_acid)


def pqaqc_029():
    m, v_ag, n_ag, v_scn, n_scn, mw = 0.2500, 50.00, 0.1000, 12.50, 0.0800, 58.44
    meq = v_ag * n_ag - v_scn * n_scn
    return (meq * mw) / (1000 * m) * 100


def pqaqc_031():
    v_sample_l, v_edta, m_edta, mw_caco3 = 0.0500, 18.50, 0.0100, 100.09
    return (v_edta * m_edta * mw_caco3) / v_sample_l


def pqaqc_033():
    v_l, n, mw, f = 1.000, 0.1000, 158.03, 5
    return n * v_l * (mw / f)


def pqaqc_035():
    m, v, n, mw = 0.6000, 22.50, 0.1000, 249.68
    return (v * n * mw) / (1000 * m) * 100


def pqaqc_036():
    m_mg, v_kf, f = 800.0, 6.40, 5.25
    return (v_kf * f) / m_mg * 100


def pqaqc_038():
    m, v_hcl, v_naoh, n, aw_n = 1.200, 50.00, 24.00, 0.1000, 14.01
    return ((v_hcl - v_naoh) * n * aw_n) / (1000 * m) * 100


def pqaqc_039():
    m_sample, m_baso4, mw_so4, mw_baso4 = 0.5000, 0.4200, 96.06, 233.39
    return (m_baso4 * (mw_so4 / mw_baso4)) / m_sample * 100


def pqaqc_040():
    m_bottle, m_wet, m_dry = 24.5120, 26.5120, 26.3820
    return (m_wet - m_dry) / (m_wet - m_bottle) * 100


def pqaqc_041():
    m_crucible, m_sample, m_final = 18.4200, 2.0000, 18.4244
    return (m_final - m_crucible) / m_sample * 100


def pqaqc_043():
    m, v, molar, mw = 0.5000, 27.50, 0.1000, 172.20
    return (v * molar * mw) / (1000 * m) * 100


def pqaqc_045():
    m, v, molar, mw = 0.8000, 17.20, 0.1000, 448.39
    return (v * molar * mw) / (1000 * m) * 100


def pqaqc_047():
    m, v_blank, v_sample, n, mw_koh = 2.000, 26.40, 12.80, 0.5000, 56.11
    return (v_blank - v_sample) * n * mw_koh / m


def pqaqc_049():
    a, b, eps = 0.500, 1.00, 12500
    c_molar = a / (eps * b)
    return c_molar * 1e6


def pqaqc_050():
    import math
    pct_t = 25.0
    return 2 - math.log10(pct_t)


def pqaqc_051():
    slope, a, df = 0.0450, 0.540, 50
    return (a / slope) * df


def pqaqc_053():
    a, a_1pct, b, lc_mg, total_vol_ml = 0.686, 715, 1.00, 100.0, 10000.0
    c_pct = a / (a_1pct * b)
    mg_found = c_pct * 10 * total_vol_ml
    return (mg_found / lc_mg) * 100


def pqaqc_057():
    wavenumber = 1720
    return 10000 / wavenumber


def pqaqc_061():
    v_serum, v_final, a1, a2, v_std, c_std = 10.0, 25.0, 0.240, 0.440, 1.00, 50.0
    c_add = (v_std * c_std) / v_final
    c_x = c_add * a1 / (a2 - a1)
    return c_x * (v_final / v_serum)


def pqaqc_064():
    lam_ex, lam_em = 350, 450
    return 1e7 / lam_ex - 1e7 / lam_em


def pqaqc_067():
    c_std, f_std, f_blank, f_test = 0.200, 64.0, 4.0, 49.0
    return c_std * (f_test - f_blank) / (f_std - f_blank)


def pqaqc_069():
    a_std, a_sample = 0.480, 0.468
    return (a_sample / a_std) * 100


def pqaqc_070():
    eps_x, c_x, eps_y, c_y, b = 2000, 1.50e-4, 3200, 1.00e-4, 1.00
    return (eps_x * c_x + eps_y * c_y) * b


def pqaqc_072():
    a1, b1, b2, df = 0.360, 1.00, 5.00, 3.00
    return a1 * (1 / df) * (b2 / b1)


def pqaqc_075():
    import math
    t_true, s = 0.0100, 0.0100
    return -math.log10((t_true + s) / (1 + s))


def pqaqc_077():
    d_solute, d_solvent = 7.5, 12.5
    return d_solute / d_solvent


def pqaqc_079():
    t0, tr = 1.50, 7.50
    return (tr - t0) / t0


def pqaqc_081():
    tr1, tr2, w1, w2 = 5.40, 6.60, 0.40, 0.56
    return 2 * (tr2 - tr1) / (w1 + w2)


def pqaqc_082():
    tr, w = 8.00, 0.40
    return 16 * (tr / w) ** 2


def pqaqc_083():
    l_um, tr, w05 = 150 * 1000, 6.00, 0.12
    n_plates = 5.54 * (tr / w05) ** 2
    return l_um / n_plates


def pqaqc_084():
    w005, f = 0.64, 0.20
    return w005 / (2 * f)


def pqaqc_086():
    t0, tr1, tr2 = 1.20, 4.80, 6.60
    return (tr2 - t0) / (tr1 - t0)


def pqaqc_087():
    c_std, a_a_std, a_is_std, a_a_test, a_is_test = 50.0, 120000, 80000, 108000, 90000
    return c_std * (a_a_test / a_is_test) / (a_a_std / a_is_std)


def pqaqc_089():
    a_api, a1, a2 = 765000, 102000, 33000
    return a_api / (a_api + a1 + a2) * 100


def pqaqc_092():
    l1, rs1, rs2 = 150, 1.20, 1.80
    return l1 * (rs2 / rs1) ** 2


def pqaqc_095():
    v_inj, conc_ng_ul, f_col, f_total = 1.00, 500, 2.00, 100.0
    return (v_inj * conc_ng_ul) * (f_col / f_total)


def pqaqc_097():
    return 10 * 12 + 15 * 1 + 14 + 16


def pqaqc_099():
    m_neutral, na_plus = 286.14, 22.99
    return m_neutral + na_plus


def pqaqc_100():
    return (1 / 3) * 100


def pqaqc_101():
    i_base, i_mol = 7.50e5, 1.80e5
    return (i_mol / i_base) * 100


def pqaqc_103():
    f1, tr1, f2 = 1.00, 12.0, 1.50
    return (f1 * tr1) / f2
