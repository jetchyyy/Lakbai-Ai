"""Answer checks for practice bank part cche-a (Clinical Chemistry)."""


def cche_008():
    r, rpm = 14.0, 3000
    return 1.118e-5 * r * (rpm ** 2)


def cche_018():
    mass_g, factor = 0.0982, 1.0033
    return mass_g * factor * 1000.0


def cche_029():
    v_s, v_d, measured = 0.25, 0.75, 165.0
    return measured * (v_s + v_d) / v_s


def cche_030():
    v_l, m, mw = 0.500, 0.150, 58.44
    return m * v_l * mw


def cche_031():
    c1, c2, v2 = 12.0, 0.50, 250.0
    return (c2 * v2) / c1


def cche_032():
    c_std, a_std, a_unk = 150.0, 0.450, 0.600
    return (a_unk / a_std) * c_std


def cche_033():
    mg_dl, mw = 126.0, 180.16
    return (mg_dl * 10.0) / mw


def cche_034():
    m, valence = 2.5, 2
    return m * valence


def cche_035():
    df1 = 2.0
    df2 = (0.5 + 1.5) / 0.5
    df3 = (0.5 + 2.0) / 0.5
    return df1 * df2 * df3


def cche_036():
    mmol_l, valence = 1.20, 2
    return mmol_l * valence


def cche_037():
    c1, c2, v2 = 70.0, 10.0, 350.0
    return (c2 * v2) / c1


def cche_044():
    mean, sd = 140.0, 2.10
    return (sd / mean) * 100.0


def cche_045():
    tea, bias, cv = 10.0, 2.0, 1.6
    return (tea - abs(bias)) / cv


def cche_078():
    na, glu, bun = 140.0, 180.0, 28.0
    return 2.0 * na + glu / 18.0 + bun / 2.8


def cche_079():
    na, cl, hco3 = 138.0, 100.0, 18.0
    return na - (cl + hco3)


def cche_080():
    na, glu = 128.0, 600.0
    return na + 1.6 * ((glu - 100.0) / 100.0)


def cche_084():
    ca, alb = 7.6, 2.0
    return ca + 0.8 * (4.0 - alb)


def cche_096():
    bun, cr = 45.0, 1.5
    return bun / cr


def cche_097():
    vol, u_cr, p_cr, bsa = 1440.0, 120.0, 1.2, 1.73
    v_min = vol / 1440.0
    return (u_cr * v_min / p_cr) * (1.73 / bsa)


def cche_103():
    u_na, p_na, p_cr, u_cr = 12.0, 138.0, 1.8, 144.0
    return (u_na * p_cr) / (p_na * u_cr) * 100.0


def cche_133():
    tc, hdl, tg = 230.0, 45.0, 175.0
    return tc - hdl - (tg / 5.0)


def cche_134():
    tc, hdl = 242.0, 52.0
    return tc - hdl


def cche_156():
    tp, alb = 8.4, 2.8
    return alb / (tp - alb)


def cche_166():
    tb, db = 8.4, 5.9
    return tb - db


def cche_170():
    ast, alt = 168.0, 70.0
    return ast / alt


def cche_183():
    da_min, v_tot, v_samp, eps, b = 0.045, 1.10, 0.10, 6.22, 1.0
    return (da_min * v_tot * 1000.0) / (eps * b * v_samp)


def cche_232():
    c0, t, t_half = 8.0, 9.0, 3.0
    return c0 * (0.5 ** (t / t_half))


def cche_236():
    from math import log10
    hco3, pco2 = 24.0, 40.0
    return 6.10 + log10(hco3 / (0.03 * pco2))


def cche_237():
    hco3 = 14.0
    return 1.5 * hco3 + 8.0
