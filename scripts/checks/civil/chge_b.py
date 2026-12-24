"""Answer checks for scripts/civil-bank/chge-b/quizzes.json. Each returns the value in the options' unit."""
from math import atan, cos, degrees, log10, pi, radians, sin, sqrt, tan

GW = 9.81  # kN/m3
G = 9.81  # m/s2


def chge_135():
    gamma, w, gs = 18.6, 0.16, 2.68
    gd = gamma / (1 + w)
    return gs * GW / gd - 1


def chge_136():
    n, gs, s = 0.38, 2.70, 0.75
    e = n / (1 - n)
    return (gs + s * e) * GW / (1 + e)


def chge_137():
    gsat, gs = 19.8, 2.72
    e = (gs * GW - gsat) / (gsat - GW)
    return (e / gs) * 100


def chge_138():
    emax, emin, gs, gd = 0.85, 0.45, 2.65, 16.2
    e = gs * GW / gd - 1
    return (emax - e) / (emax - emin) * 100


def chge_139():
    v_fill, gd_fill, g_borrow, w_borrow = 12000, 17.5, 18.2, 0.14
    gd_borrow = g_borrow / (1 + w_borrow)
    return v_fill * gd_fill / gd_borrow


def chge_140():
    h, wt, e, gs, s_top = 4.0, 1.6, 0.72, 2.68, 0.25
    g_top = (gs + s_top * e) * GW / (1 + e)
    g_bot = (gs + e) * GW / (1 + e)
    return (wt * g_top + (h - wt) * g_bot) / h


def chge_141():
    ll, pl, w = 52, 24, 45
    return (w - pl) / (ll - pl)


def chge_142():
    ll, pl, clay_pct = 64, 26, 20
    return (ll - pl) / clay_pct


def chge_143():
    v, m, ms, vd, rhow = 24.5, 46.2, 33.0, 17.8, 1.00
    w = (m - ms) / ms
    return (w - (v - vd) * rhow / ms) * 100


def chge_144():
    m, w, mpw, mpsw = 96.0, 0.20, 680.0, 730.0
    ms = m / (1 + w)
    return ms / (ms + mpw - mpsw)


def chge_145():
    gamma, w, gs = 20.1, 0.125, 2.70
    gd = gamma / (1 + w)
    vs = gd / (gs * GW)
    vw = w * gd / GW
    return (1 - vs - vw) * 100


def chge_146():
    w, gs, s = 0.42, 2.72, 1.0
    e = w * gs / s
    return gs * GW / (1 + e)


def chge_147():
    v, gd, w, gs, s_target = 0.50, 15.8, 0.08, 2.65, 0.80
    vs = gd * v / (gs * GW)
    vv = v - vs
    vw0 = w * gd * v / GW
    return (s_target * vv - vw0) * 1000


def chge_148():
    m, w = 1.85, 0.156
    return m / (1 + w)


def chge_153():
    d60, d30, d10 = 4.20, 1.15, 0.28
    return d60 / d10


def chge_154():
    d10, d30, d60 = 0.15, 0.75, 2.50
    return d30**2 / (d10 * d60)


def chge_155():
    f, ll, pi_val = 62, 48, 22
    return (f - 35) * (0.2 + 0.005 * (ll - 40)) + 0.01 * (f - 15) * (pi_val - 10)


def chge_156():
    f, ll, pi_val = 30, 46, 25
    return 0.01 * (f - 15) * (pi_val - 10)


def chge_157():
    f200, f4 = 8, 58
    return (100 - f4) / (100 - f200) * 100


def chge_158():
    ll, pl = 42, 29
    return 0.73 * (ll - 20) - (ll - pl)


def chge_159():
    m_tot, m_sand = 500, 295
    return m_sand / m_tot * 100


def chge_165():
    d, length, h, v_cm3, t = 100, 150, 400, 320, 120
    area = pi * d**2 / 4
    return (v_cm3 * 1000 * length) / (area * h * t)


def chge_166():
    area_cm2, length_mm, a_cm2, h1, h2, t = 45, 120, 1.2, 800, 300, 180
    from math import log
    return (a_cm2 * 100 * length_mm) / (area_cm2 * 100 * t) * log(h1 / h2)


def chge_167():
    k, e, i = 0.045, 0.60, 0.25
    n = e / (1 + e)
    return k * i / n


def chge_168():
    h1, k1, h2, k2, h3, k3 = 2.0, 4.0e-3, 3.0, 1.5e-4, 1.5, 2.0e-3
    return (h1 * k1 + h2 * k2 + h3 * k3) / (h1 + h2 + h3)


def chge_169():
    h1, k1, h2, k2, dh = 1.8, 6.0e-6, 2.4, 1.2e-6, 1.5
    h_tot = h1 + h2
    kv = h_tot / (h1 / k1 + h2 / k2)
    return kv * (dh / h_tot) * 86400 * 1000


def chge_170():
    h1, h2, k, nf, nd = 6.0, 1.0, 2.5e-5, 4, 12
    return k * (h1 - h2) * (nf / nd) * 86400


def chge_171():
    h_up, h_down, nd, drop, z = 5.0, 1.0, 10, 6, -2.0
    h = h_up - (drop / nd) * (h_up - h_down)
    return GW * (h - z)


def chge_172():
    gs, e, i_exit = 2.67, 0.65, 0.32
    ic = (gs - 1) / (1 + e)
    return ic / i_exit


def chge_173():
    from math import log
    k, r1, r2, h1, h2 = 1.8e-4, 15, 60, 11.2, 12.6
    return pi * k * (h2**2 - h1**2) / log(r2 / r1) * 1000


def chge_174():
    from math import log
    q_ls, b, r1, r2, s1, s2 = 18, 12, 20, 80, 2.4, 0.9
    q_m3day = (q_ls / 1000) * 86400
    return q_m3day * log(r2 / r1) / (2 * pi * b * (s1 - s2))


def chge_175():
    kh, kv, h, nf, nd = 3.6e-4, 0.9e-4, 4.0, 3, 9
    keq = sqrt(kh * kv)
    return keq * h * (nf / nd) * 86400


def chge_176():
    h, nd, dl = 4.5, 15, 0.60
    return (h / nd) / dl


def chge_181():
    z1, z2, gd, gsat = 1.5, 0.5, 16.0, 19.8
    sig_v = gd * z1 + gsat * z2
    u = -GW * z2
    return sig_v - u


def chge_182():
    z, gsat, dh = 4.0, 20.0, 1.6
    i = dh / z
    return ((gsat - GW) - i * GW) * z


def chge_183():
    q, z, r = 450, 3.0, 1.5
    return (3 * q / (2 * pi * z**2)) * (1 + (r / z) ** 2) ** (-2.5)


def chge_184():
    b, length, p, z = 2.5, 4.0, 1800, 3.5
    return p / ((b + z) * (length + z))


def chge_185():
    r, q, z = 4.0, 120, 3.0
    return q * (1 - (1 + (r / z) ** 2) ** (-1.5))


def chge_186():
    q, iz = 150, 0.125
    return 4 * q * iz


def chge_187():
    phi, gsat, z = radians(32), 19.6, 6.0
    k0 = 1 - sin(phi)
    return k0 * (gsat - GW) * z + GW * z


def chge_188():
    h1, h2, phi, g, gsat = 2.5, 3.5, radians(30), 17.0, 20.0
    ka = (1 - sin(phi)) / (1 + sin(phi))
    pa_soil = 0.5 * ka * g * h1**2 + ka * g * h1 * h2 + 0.5 * ka * (gsat - GW) * h2**2
    return pa_soil + 0.5 * GW * h2**2


def chge_189():
    h, g, c, phi = 5.0, 18.0, 15, radians(20)
    ka = (1 - sin(phi)) / (1 + sin(phi))
    zc = 2 * c / (g * sqrt(ka))
    sig_bot = ka * g * h - 2 * c * sqrt(ka)
    return 0.5 * sig_bot * (h - zc)


def chge_190():
    h, g, phi = 3.0, 17.5, radians(34)
    kp = (1 + sin(phi)) / (1 - sin(phi))
    return 0.5 * kp * g * h**2


def chge_194():
    q, h1, g1, h2, g2, phi2 = 15, 2.5, 17.5, 3.5, 19.0, radians(36)
    ka2 = (1 - sin(phi2)) / (1 + sin(phi2))
    return ka2 * (q + g1 * h1 + g2 * h2)


def chge_195():
    h, b, t_base, t_stem, toe, gs, gc, phi = 5.0, 3.2, 0.50, 0.40, 0.80, 18.0, 24.0, radians(32)
    h_stem = h - t_base
    heel = b - toe - t_stem
    rm = (
        b * t_base * gc * (b / 2)
        + t_stem * h_stem * gc * (toe + t_stem / 2)
        + heel * h_stem * gs * (toe + t_stem + heel / 2)
    )
    ka = (1 - sin(phi)) / (1 + sin(phi))
    pa = 0.5 * ka * gs * h**2
    om = pa * (h / 3)
    return rm / om


def chge_196():
    h, top, base, gc, gs, phi, mu = 4.0, 0.80, 2.40, 23.5, 18.0, radians(30), 0.45
    w = 0.5 * (top + base) * h * gc
    ka = (1 - sin(phi)) / (1 + sin(phi))
    pa = 0.5 * ka * gs * h**2
    return mu * w / pa


def chge_197():
    h, g, phi, beta, delta = 5.0, 18.0, radians(32), radians(15), radians(20)
    ka = cos(phi) ** 2 / (
        cos(delta) * (1 + sqrt(sin(phi + delta) * sin(phi - beta) / (cos(delta) * cos(beta)))) ** 2
    )
    return 0.5 * ka * g * h**2


def chge_198():
    h, g, phi, beta = 4.5, 17.8, radians(32), radians(15)
    root = sqrt(cos(beta) ** 2 - cos(phi) ** 2)
    ka = cos(beta) * (cos(beta) - root) / (cos(beta) + root)
    return 0.5 * ka * g * h**2


def chge_199():
    ql, z, x = 80, 2.5, 1.5
    return 2 * ql * z**3 / (pi * (x**2 + z**2) ** 2)


def chge_200():
    z, gsat, h_art = 3.0, 18.8, 2.0
    return gsat * z - GW * (z + h_art)


def chge_201():
    phi, ocr = radians(28), 4.0
    return (1 - sin(phi)) * ocr ** sin(phi)


def chge_202():
    h, g, phi, sh, sv = 6.0, 18.0, radians(32), 3.0, 2.0
    ka = (1 - sin(phi)) / (1 + sin(phi))
    pa = 0.65 * ka * g * h
    return pa * sh * sv


def chge_207():
    t, n = 210, 360
    return degrees(atan(t / n))


def chge_208():
    from math import asin
    sig3, dsig = 120, 264
    sig1 = sig3 + dsig
    return degrees(asin((sig1 - sig3) / (sig1 + sig3)))


def chge_209():
    c, phi, sig3 = 18, radians(28), 100
    t = tan(radians(45) + phi / 2)
    sig1 = sig3 * t**2 + 2 * c * t
    return sig1 - sig3


def chge_210():
    from math import asin
    sig3, dsig, duf = 150, 140, 65
    sig3p = sig3 - duf
    sig1p = sig3p + dsig
    return degrees(asin((sig1p - sig3p) / (sig1p + sig3p)))


def chge_211():
    d, p = 0.050, 0.185
    area = pi * d**2 / 4
    return (p / area) / 2


def chge_212():
    d, h, t = 0.065, 0.130, 42.0
    return t / (pi * (d**2 * h / 2 + d**3 / 6)) / 1000


def chge_213():
    phi, sig3p = radians(34), 100
    sig1p = sig3p * tan(radians(45) + phi / 2) ** 2
    two_theta = radians(90) + phi
    return (sig1p + sig3p) / 2 + (sig1p - sig3p) / 2 * cos(two_theta)


def chge_214():
    beta, phi, gsat = radians(16), radians(34), 21.0
    return ((gsat - GW) / gsat) * (tan(phi) / tan(beta))


def chge_215():
    g, c, phi, beta = 18.5, 22, radians(18), radians(65)
    return (4 * c / g) * (sin(beta) * cos(phi)) / (1 - cos(beta - phi))


def chge_216():
    h, gsat, cu, ns = 7.5, 18.2, 38, 0.168
    return cu / (gsat * h * ns)


def chge_221():
    v_cm3, m_g, w = 944, 1910, 0.145
    return (m_g / v_cm3) / (1 + w) * G


def chge_222():
    w, gs = 0.135, 2.68
    return gs * GW / (1 + w * gs)


def chge_223():
    m, w, m_sand, rho_sand, rho_dmax = 2250, 0.180, 1770, 1.58, 1.82
    v = m_sand / rho_sand
    rho_d = (m / v) / (1 + w)
    return rho_d / rho_dmax * 100


def chge_224():
    m, drop, layers, blows, v_cm3 = 4.54, 0.457, 5, 25, 944
    return (layers * blows * m * G * drop) / (v_cm3 * 1e-6) / 1000


def chge_225():
    hs, gs, hc, gsat, e0, cc, dsig = 2.5, 17.2, 5.0, 18.6, 1.05, 0.38, 65
    sig0 = gs * hs + (gsat - GW) * (hc / 2)
    return (cc * hc / (1 + e0)) * log10((sig0 + dsig) / sig0) * 1000


def chge_226():
    h, e0, cs, sig0, dsig = 3.5, 0.78, 0.05, 85, 75
    return (cs * h / (1 + e0)) * log10((sig0 + dsig) / sig0) * 1000


def chge_227():
    ll, sig0, sig1 = 55, 60, 180
    cc = 0.009 * (ll - 10)
    return cc * log10(sig1 / sig0)


def chge_228():
    h_m, cv, u = 6.0, 1.8e-3, 0.50
    hdr_cm = (h_m / 2) * 100
    tv = (pi / 4) * u**2
    return tv * hdr_cm**2 / cv / 86400


def chge_229():
    h_m, cv, u_pct = 4.0, 0.90, 85
    tv = 1.781 - 0.933 * log10(100 - u_pct)
    return tv * h_m**2 / cv


def chge_233():
    h_mm, t50_s, tv50 = 25.0, 14.0 * 60, 0.197
    hdr = h_mm / 2
    return tv50 * hdr**2 / t50_s


def chge_234():
    s_ult, s1, t1, t90 = 180, 108, 2.0, 0.848
    u1 = s1 / s_ult
    tv1 = (pi / 4) * u1**2
    return t1 * (t90 / tv1)


def chge_235():
    sig1, sig2, e0, e2 = 100, 200, 0.920, 0.845
    av = (e0 - e2) / (sig2 - sig1)
    return av / (1 + e0)


def chge_236():
    h, ep, ca, tp, t = 4.0, 1.35, 0.024, 1.5, 15.0
    return (ca * h / (1 + ep)) * log10(t / tp) * 1000


def chge_237():
    b, q, es, mu, i_s = 3.0, 140, 12000, 0.50, 0.82
    return q * b * (1 - mu**2) / es * i_s * 1000


def chge_238():
    sig0, dp, dsur = 50, 50, 30
    return log10((sig0 + dp) / sig0) / log10((sig0 + dp + dsur) / sig0) * 100


def chge_239():
    gsat, e0, cc, h1, ds1, h2, ds2 = 18.8, 0.95, 0.36, 3.0, 80, 3.0, 40
    gp = gsat - GW
    s1 = (cc * h1 / (1 + e0)) * log10((gp * (h1 / 2) + ds1) / (gp * (h1 / 2))) * 1000
    s2 = (cc * h2 / (1 + e0)) * log10((gp * (h1 + h2 / 2) + ds2) / (gp * (h1 + h2 / 2))) * 1000
    return s1 + s2


def chge_240():
    gd, gs = 17.6, 2.70
    return (1 / gs) * (gs * GW / gd - 1) * 100


def chge_245():
    b, df, g, nq, ng, fs = 1.8, 1.8, 17.5, 28.5, 26.9, 3.0
    q = g * df
    qu = q * nq + 0.5 * g * b * ng
    return qu / fs


def chge_246():
    b, df, c, g, gsat, nc, nq, ng, fs = 2.4, 1.5, 15, 18.0, 20.2, 25.1, 12.7, 9.7, 3.0
    q = g * df
    gp = gsat - GW
    qu = 1.3 * c * nc + q * nq + 0.4 * gp * b * ng
    return (qu - q) / fs


def chge_247():
    b, df, d_wt, g, gsat, nq, ng = 3.0, 1.8, 0.6, 17.0, 19.8, 33.3, 34.4
    gp = gsat - GW
    qp = g * d_wt + gp * (df - d_wt)
    return qp * nq + 0.3 * gp * b * ng


def chge_248():
    b, length, eb, df, g, nq, ng, fqs, fgs, fqd, fgd, fs = (
        2.0,
        3.0,
        0.25,
        1.0,
        18.0,
        23.2,
        30.2,
        1.39,
        0.80,
        1.17,
        1.00,
        3.0,
    )
    bp = b - 2 * eb
    q = g * df
    qu = q * nq * fqs * fqd + 0.5 * g * bp * ng * fgs * fgd
    return qu * bp * length / fs


def chge_249():
    su, nc = 60, 5.7
    return 1.3 * su * nc


def chge_250():
    b, length, su, alpha, nc_star, fs = 0.40, 14.0, 75, 0.55, 9, 2.5
    qp = nc_star * su * (b**2)
    qs = alpha * su * (4 * b) * length
    return (qp + qs) / fs


def chge_251():
    d, l1, fs1, l2, su, alpha, fs = 0.50, 5.0, 28, 7.0, 90, 0.50, 2.5
    p = pi * d
    ap = pi * d**2 / 4
    return (fs1 * p * l1 + alpha * su * p * l2 + 9 * su * ap) / fs


def chge_252():
    m, n, d, s, qu = 3, 4, 0.35, 1.05, 620
    theta = degrees(atan(d / s))
    eg = 1 - theta * ((n - 1) * m + (m - 1) * n) / (90 * m * n)
    return eg * m * n * qu


def chge_253():
    bg, lg, length, su = 2.80, 2.80, 15.0, 45
    return bg * lg * (9 * su) + 2 * (bg + lg) * length * su


def chge_254():
    b, length, p, e = 2.0, 3.0, 960, 0.25
    return (p / (b * length)) * (1 + 6 * e / length)








