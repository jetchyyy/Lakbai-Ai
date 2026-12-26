"""Answer checks for mock board 2 MDSP, items 051-100: from the printed givens."""
from math import pi, sin, cos, tan, asin, acos, atan, sqrt, radians as rad, degrees as deg, log, exp, ceil


def _integral(f, a, b, n=20000):
    h = (b - a) / n
    return h * sum(f(a + (i + 0.5) * h) for i in range(n))


def mdsp_b02_051():
    d, r, rpm, stroke = 60.0, 120.0, 45.0, 0.300
    beta = 2 * acos(d / r)
    t_rev = 60.0 / rpm
    t_ret = (beta / (2 * pi)) * t_rev
    return stroke / t_ret


def mdsp_b02_053():
    e, rpm = 0.75, 600.0
    w = 2 * pi * rpm / 60.0
    return e * w * sin(pi / 2)


def mdsp_b02_054():
    f_min, f_max, area = 10e3, 50e3, 400.0
    su, sy, se, kf = 600.0, 450.0, 210.0, 1.60
    s_max, s_min = f_max / area, f_min / area
    sm = (s_max + s_min) / 2
    sa = (s_max - s_min) / 2
    a_q = (sm / su) ** 2
    b_q = (kf * sa) / se
    n_gerber = (-b_q + sqrt(b_q**2 + 4 * a_q)) / (2 * a_q)
    n_soderberg = 1.0 / (sm / sy + kf * sa / se)
    return n_gerber - n_soderberg


def mdsp_b02_057():
    di, p, s_all = 100.0, 40.0, 160.0
    do_norm = di * sqrt((s_all + p) / (s_all - p))
    do_shear = di * sqrt(s_all / (s_all - 2 * p))
    return do_shear - do_norm


def mdsp_b02_058():
    c, m = 120.0, 3.0
    total_teeth = 2 * c / m
    return total_teeth * 3 / (7 + 3)


def mdsp_b02_059():
    d, a, span = 200.0, 150.0, 450.0
    ft, fr, fa = 3.00, 1.60, 1.80
    r = d / 2
    rav = (fr * (span - a) - fa * r) / span
    rah = ft * (span - a) / span
    return sqrt(rav**2 + rah**2)


def mdsp_b02_060():
    h_min = 100.00 - 0.12
    s_max = 25.00 + 25.00 + (30.00 + 0.05) + (19.50 + 0.03)
    return h_min - s_max


def mdsp_b02_062():
    rm, rho, rpm, cf = 0.40, 7200.0, 300.0, 0.040
    def t_load(deg_x):
        return 600.0 * max(0.0, min((deg_x - 30) / 30.0, 1.0, (150 - deg_x) / 30.0))
    work = _integral(lambda th: t_load(th), 0, 360) * pi / 180
    tm = work / (2 * pi)
    de = _integral(lambda th: max(0.0, t_load(th) - tm), 0, 360) * pi / 180
    w = 2 * pi * rpm / 60.0
    mass = de / (rm**2 * w**2 * cf)
    area_m2 = mass / (2 * pi * rm * rho)
    return area_m2 * 1e4


def mdsp_b02_064():
    w, v, delta_in, g = 6440.0, 6.0, 4.0, 32.2
    m = w / g
    ke_in_lb = 0.5 * m * v**2 * 12.0
    return 2.0 * ke_in_lb / (delta_in**2)


def mdsp_b02_066():
    do, t, pw, rho, c, dv = 168.3, 10.97, 8.0, 880.0, 1250.0, 4.0
    dp_mpa = rho * c * dv / 1e6
    p = pw + dp_mpa
    return p * do / (2 * t)


def mdsp_b02_067():
    nm, z1, tw, tp, tg, d, h = 1440.0, 3, 45, 16, 48, 0.30, 15.0
    ratio = (tw / z1) * (tg / tp)
    nd = nm / ratio
    v = pi * d * nd / 60.0
    return h / v


def mdsp_b02_069():
    b, h, v, m = 12.0, 40.0, 12000.0, 144000.0
    tau_edge = (6.0 * m / (b * h**2)) / 2.0
    tau_na = 1.5 * v / (b * h)
    return max(tau_edge, tau_na)


def mdsp_b02_070():
    rm, alpha, f, t = 0.150, rad(12.5), 0.25, 300.0
    n = t / (f * rm)
    f_hold = n * sin(alpha)
    f_engage = n * (sin(alpha) + f * cos(alpha))
    return (f_engage - f_hold) / 1000.0


def mdsp_b02_072():
    r, t, dt = 50.0, 4.0, 100.0
    es, a_s = 200e3, 11.7e-6
    eb, a_b, nub = 100e3, 19.0e-6, 0.34
    return (a_b - a_s) * dt / (r / (t * es) + (1 - nub) / eb)


def mdsp_b02_073():
    r, c, w, rpm, rf_var = 40.0, 0.060, 12000.0, 1800.0, 3.22
    f = rf_var * c / r
    tf = f * w * (r / 1000.0)
    return 2 * pi * (rpm / 60.0) * tf


def mdsp_b02_074():
    d, a, b, c = 450.0, 150.0, 400.0, 300.0
    mu1 = deg(acos((b**2 + c**2 - (d - a) ** 2) / (2 * b * c)))
    mu2 = deg(acos((b**2 + c**2 - (d + a) ** 2) / (2 * b * c)))
    return min(min(mu1, 180.0 - mu1), min(mu2, 180.0 - mu2))


def mdsp_b02_076():
    p, dm, f, dc, lh, pull = 6.0, 28.0, 0.14, 42.0, 250.0, 180.0
    t = pull * lh
    thread = (dm / 2) * (p + pi * f * dm) / (pi * dm - f * p)
    f_plain = t / (thread + 0.15 * dc / 2)
    f_ball = t / (thread + 0.015 * dc / 2)
    return (f_ball - f_plain) / 1000.0


def mdsp_b02_077():
    hb = 353.0
    su = 500.0 * hb / 1000.0
    return 0.50 * su


def mdsp_b02_078():
    n, length, d, app, over, v, f, pos_s = 12, 30.0, 20.0, 2.0, 3.0, 25.0, 0.25, 8.0
    rpm = 1000.0 * v / (pi * d)
    l_tot = length + app + over + 0.3 * d
    t_cut_s = (l_tot / (f * rpm)) * 60.0
    return n * (t_cut_s + pos_s) / 60.0


def mdsp_b02_081():
    tg, dg, lam, phi_n, f = 9000.0, 12.0, rad(14.0), rad(20.0), 0.05
    ftg = 2.0 * tg / dg
    return ftg * (cos(phi_n) * sin(lam) + f * cos(lam)) / (cos(phi_n) * cos(lam) - f * sin(lam))


def mdsp_b02_084():
    ri, t, p, s, e, d, tn, trn, h = 600.0, 14.0, 1.80, 120.0, 1.0, 200.0, 12.0, 4.0, 30.0
    tr = p * ri / (s * e - 0.6 * p)
    a_req = d * tr
    a1 = d * (t - tr)
    a2 = 2 * h * (tn - trn)
    return a_req - a1 - a2


def mdsp_b02_087():
    l, b, p_work, n_fs, sy, e = 30.0, 3.0, 45000.0, 2.0, 42000.0, 30e6
    p_cr = n_fs * p_work
    c_j = sy * (12.0 * l**2) / (4.0 * pi**2 * e)
    rhs = p_cr / (sy * b)
    return (rhs + sqrt(rhs**2 + 4.0 * c_j)) / 2.0


def mdsp_b02_088():
    d1, d2, c, b1, b2, f = 150.0, 450.0, 600.0, rad(32.0), rad(48.0), 0.25
    alpha = asin((d2 - d1) / (2 * c))
    th1 = pi - 2 * alpha
    th2 = pi + 2 * alpha
    r1 = exp(f * th1 / sin(b1 / 2))
    r2 = exp(f * th2 / sin(b2 / 2))
    return min(r1, r2)


def mdsp_b02_090():
    rho, r, ar, rpm, n_arms, aa = 7200.0, 0.60, 0.0040, 600.0, 6, 1200.0
    w = 2 * pi * rpm / 60.0
    mr = 2 * pi * r * ar * rho
    f_rad = mr * r * w**2
    return (0.25 * f_rad / n_arms) / aa


def mdsp_b02_092():
    d, l, w, rpm, ta, f = 0.080, 0.100, 10000.0, 1200.0, 25.0, 0.0040
    v = pi * d * rpm / 60.0
    hg = f * w * v
    dt = sqrt(hg / (12.0 * l * d))
    return ta + dt


def mdsp_b02_093():
    ri, ro, po = 60.0, 90.0, 25.0
    return 2 * po * ro**2 / (ro**2 - ri**2)


def mdsp_b02_094():
    t, m = 24, 5.0
    d = m * t
    return d - 2 * (1.00 * m)


def mdsp_b02_095():
    n = 2.5e5
    return 1100.0 * n**(-0.11)


def mdsp_b02_096():
    d, l, g, r, f = 1.00, 40.0, 11.5e6, 15.0, 800.0
    t = f * r
    j = pi * d**4 / 32.0
    theta = t * l / (j * g)
    return r * theta


def mdsp_b02_097():
    pd, psi = 8.0, rad(30.0)
    return pi / (pd * tan(psi))


def mdsp_b02_098():
    d1, d2, d3, g = 0.0040, 0.0060, 0.0150, 386.4
    return (30.0 / pi) * sqrt(g / (d1 + d2 + d3))


def mdsp_b02_099():
    b, d, h, x_bar, y_bar, ju, xp, tau_all = 100.0, 160.0, 8.0, 27.78, 80.0, 2.010e6, 200.0, 90.0
    te = 0.707 * h
    lw = 2 * b + d
    e = xp - x_bar
    rx = b - x_bar
    ry = y_bar
    f1 = 1.0 / lw
    f2x = e * ry / ju
    f2y = e * rx / ju
    fr_per_p = sqrt(f2x**2 + (f1 + f2y) ** 2)
    return (te * tau_all / fr_per_p) / 1000.0
