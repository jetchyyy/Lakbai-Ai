"""Answer checks for practice bank part pceut-b (Pharmaceutics & Jurisprudence)."""


def pceut_089():
    m_total, hlb_t, hlb_s, hlb_tw = 40.0, 11.8, 4.3, 15.0
    f_tw = (hlb_t - hlb_s) / (hlb_tw - hlb_s)
    return f_tw * m_total


def pceut_090():
    return (45 * 10.5 + 15 * 15.0 + 15 * 9.0) / (45 + 15 + 15)


def pceut_091():
    m_cream, pct_emul, hlb_t, hlb_s, hlb_tw = 250, 0.08, 11.4, 4.7, 14.9
    m_emul = m_cream * pct_emul
    f_s = (hlb_tw - hlb_t) / (hlb_tw - hlb_s)
    return f_s * m_emul


def pceut_092():
    d_cm = 20e-4
    rho_s, rho_0, g, eta_p = 1.45, 1.05, 980, 50 / 100
    v_cms = (d_cm**2 * (rho_s - rho_0) * g) / (18 * eta_p)
    return v_cms * 3600


def pceut_093():
    v1 = 2.40
    return v1 * (1 / 3) ** 2 / 2


def pceut_094():
    n, w_blank, m_drug_g, dv = 12, 2.00, 0.300, 1.5
    return n * w_blank - (n * m_drug_g) / dv


def pceut_095():
    w_blank, m_drug, w_med = 2.10, 0.60, 2.55
    base_displaced = w_blank - (w_med - m_drug)
    return m_drug / base_displaced


def pceut_096():
    v_ml, pct_wv, sg = 500, 0.85, 1.313
    return v_ml * sg - v_ml * pct_wv


def pceut_097():
    return (600 * 35) / 95


def pceut_098():
    m1, c1, m2, c2, m3 = 30, 2.5, 45, 1.0, 25
    return (m1 * c1 + m2 * c2) / (m1 + m2 + m3)


def pceut_099():
    v0, vu, v_inf = 100, 68, 17
    return (vu / v0) / (v_inf / v0)


def pceut_100():
    eta1, rho1, t1, rho2, t2 = 0.890, 0.997, 42.0, 1.280, 168.0
    return eta1 * (rho2 * t2) / (rho1 * t1)


def pceut_101():
    conc_g_per_l, mw, cmc_mm = 24.0, 400, 15.0
    total_mm = (conc_g_per_l / mw) * 1000
    return total_mm - cmc_mm


def pceut_102():
    v_oil, v_aq = 220, 280
    return (v_oil / (v_oil + v_aq)) * 100


def pceut_103():
    f_yield, f_stress, g_rate = 40, 120, 200
    return (f_stress - f_yield) / g_rate


def pceut_113():
    v, pct, e_drug = 60, 0.015, 0.13
    m_drug = v * pct
    return (v * 0.009 - m_drug * e_drug) * 1000


def pceut_114():
    v, pct, e_drug, e_boric = 30, 0.020, 0.24, 0.52
    m_drug = v * pct
    return ((v * 0.009 - m_drug * e_drug) / e_boric) * 1000


def pceut_115():
    w, e_val = 0.50, 0.21
    return w * e_val * 111.1


def pceut_116():
    dt_iso, dt_1pct_x, dt_1pct_nacl, c_x = 0.52, 0.11, 0.58, 2.0
    return (dt_iso - c_x * dt_1pct_x) / dt_1pct_nacl


def pceut_117():
    conc_g_per_l, mw, i = 4.5, 58.5, 2
    return (conc_g_per_l / mw) * i * 1000


def pceut_118():
    m_vial_mg, v_final, dose_mg = 1000, 3.0, 400
    return dose_mg / (m_vial_mg / v_final)


def pceut_119():
    import math
    d121, n0, sal = 1.8, 1e5, 1e-6
    return d121 * math.log10(n0 / sal)


def pceut_120():
    t, temp, t_ref, z = 3.0, 131, 121, 10
    return t * (10 ** ((temp - t_ref) / z))


def pceut_121():
    return (10.0 - 0.0) / (6.0 - 2.0)


def pceut_122():
    v_ml, drops_per_ml, drops_per_day = 5.0, 20, 1 * 2 * 2
    return (v_ml * drops_per_ml) / drops_per_day


def pceut_123():
    import math
    pka, base, acid = 9.24, 0.05, 0.15
    return pka + math.log10(base / acid)


def pceut_124():
    k, m = 5, 20
    return k / m


def pceut_133():
    d_oral, auc_oral, d_iv, auc_iv = 500, 42.0, 100, 28.0
    return ((auc_oral / d_oral) / (auc_iv / d_iv)) * 100


def pceut_134():
    d_test, auc_test, d_ref, auc_ref = 200, 36.0, 150, 30.0
    return ((auc_test / d_test) / (auc_ref / d_ref)) * 100


def pceut_135():
    d, s, h, cs = 6.0e-6, 120, 2.5e-3, 4.0
    return (d * s * cs) / h


def pceut_136():
    pts = [(0, 0.0), (1, 8.0), (2, 10.0), (4, 6.0), (6, 3.0)]
    return sum((pts[i][1] + pts[i + 1][1]) / 2 * (pts[i + 1][0] - pts[i][0]) for i in range(len(pts) - 1))


def pceut_137():
    import math
    diffs = [4.0, 6.0, 5.0]
    n = len(diffs)
    return 50 * math.log10(((1 + sum(x**2 for x in diffs) / n) ** -0.5) * 100)


def pceut_138():
    d_total, d_ir, t = 180, 20, 24
    return (d_total - d_ir) / t


def pceut_139():
    import math
    q1, t1, t2 = 24.0, 1.0, 4.0
    return q1 * math.sqrt(t2 / t1)


def pceut_140():
    area, flux, hours = 15.0, 28.0, 24
    return (area * flux * hours) / 1000


def pceut_141():
    s, f, dose, cl, tau = 0.80, 1.00, 250, 2.50, 8
    return (s * f * dose) / (cl * tau)


def pceut_142():
    pka, ph = 4.5, 4.0
    return (1 / (1 + 10 ** (ph - pka))) * 100


def pceut_143():
    dl, t_half, tau = 100, 4.0, 12
    ke = 0.693 / t_half
    return ke * dl * tau


def pceut_144():
    return (86 - 32) / (8 - 2)


def pceut_153():
    n_tabs, w_mg, actual_kg = 50000, 400, 19.2
    theo_kg = (n_tabs * w_mg) / 1e6
    return (actual_kg / theo_kg) * 100


def pceut_154():
    w_wet, w_dry = 2.50, 2.35
    return ((w_wet - w_dry) / w_wet) * 100


def pceut_155():
    w1, w2 = 10.400, 10.322
    return ((w1 - w2) / w1) * 100


def pceut_156():
    lsl, usl, mean, sd = 475, 525, 505, 5.0
    cpu = (usl - mean) / (3 * sd)
    cpl = (mean - lsl) / (3 * sd)
    return min(cpu, cpl)


def pceut_157():
    v_total, fill, rho = 150, 0.60, 0.55
    return v_total * fill * rho


def pceut_158():
    dm_mg, days, v_l = 45.0, 14, 0.060
    return dm_mg / (days * v_l)


def pceut_159():
    d1, n1, d2 = 0.20, 300, 0.80
    return n1 * (d1 / d2)


def pceut_160():
    t90_1, t1, t2, q10 = 2.0, 45, 25, 3.0
    return t90_1 * (q10 ** ((t1 - t2) / 10))


def pceut_173():
    qty, price_vat_incl, vat, disc = 21, 12.50, 0.12, 0.20
    return (qty * price_vat_incl / (1 + vat)) * (1 - disc)


def pceut_174():
    total, days, tabs_per_day = 60, 14, 2
    return total - (days * tabs_per_day)


def pceut_175():
    dose_ml, doses_per_day, days = 7.5, 2, 5
    return dose_ml * doses_per_day * days




