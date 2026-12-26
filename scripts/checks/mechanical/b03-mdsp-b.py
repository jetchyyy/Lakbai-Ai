"""Answer checks for mock board 3 MDSP, items 051-100: from the printed givens."""
from math import pi, sin, cos, tan, asin, acos, atan, sqrt, radians as rad, degrees as deg, log, exp, ceil


def mdsp_b03_052():
    tp, psi, p_nd = 18, rad(25), 8.0
    hp, rpm, sa = 25.0, 1200.0, 18000.0
    p_d = p_nd * cos(psi)
    d_p = tp / p_d
    v = pi * d_p * rpm / 12.0
    k_v = 1200.0 / (1200.0 + v)
    f_t = 33000.0 * hp / v
    t_v = tp / (cos(psi) ** 3)
    # Linear interpolation between Tv=24 (0.337) and Tv=26 (0.346)
    y_v = 0.337 + (t_v - 24.0) / (26.0 - 24.0) * (0.346 - 0.337)
    return f_t * p_nd / (sa * k_v * y_v)


def mdsp_b03_054():
    pts = [(40.0, 40.0), (160.0, 40.0), (40.0, 140.0), (120.0, 140.0)]
    n = len(pts)
    cx = sum(x for x, _ in pts) / n
    cy = sum(y for _, y in pts) / n
    rels = [(x - cx, y - cy) for x, y in pts]
    sum_r2 = sum(dx**2 + dy**2 for dx, dy in rels)
    p = 30.0
    px = p * sin(rad(30))
    py = -p * cos(rad(30))
    ex, ey = 220.0 - cx, 120.0 - cy
    mz = ex * py - ey * px
    forces = []
    for dx, dy in rels:
        fx = px / n - mz * dy / sum_r2
        fy = py / n + mz * dx / sum_r2
        forces.append(sqrt(fx**2 + fy**2))
    return max(forces)


def mdsp_b03_055():
    m, v, grade, s, g = 1800.0, 72.0 / 3.6, 0.06, 50.0, 9.81
    m_drum, c = 6.5, 460.0
    e_total = 0.5 * m * v**2 + m * g * s * grade
    e_one = e_total / 4.0
    return e_one / (m_drum * c)


def mdsp_b03_056():
    h, beta, alpha = 30.0, rad(75), rad(30)
    k = pi * h / (2.0 * beta * tan(alpha))
    return (-h + sqrt(h**2 + 4.0 * k**2)) / 2.0


def mdsp_b03_057():
    a, ix, iy, x_bar = 5.88, 78.9, 2.81, 0.606
    d_c = sqrt((ix - iy) / a)
    return 2.0 * (d_c - x_bar)


def mdsp_b03_059():
    e_a = 0.5 * 0.002 * 420.0 + 0.5 * (420.0 + 560.0) * (0.18 - 0.002)
    e_b = 0.5 * 0.003 * 620.0 + 0.5 * (620.0 + 740.0) * (0.10 - 0.003)
    return max(e_a, e_b)


def mdsp_b03_061():
    n_pumps, rpm, hrs = 120, 1750.0, 4050.0
    c_dyn, p_eq = 9500.0, 1500.0
    l10 = (c_dyn / p_eq) ** 3
    l_op = rpm * 60.0 * hrs / 1e6
    r = exp(log(0.90) * (l_op / l10) ** 1.17)
    return n_pumps * (1.0 - r)


def mdsp_b03_062():
    d, su, ka, kb, kc, kf, n = 50.0, 680.0, 0.82, 0.85, 0.897, 2.15, 2.0
    se = 0.50 * su * ka * kb * kc
    sigma_allow = se / (n * kf)
    return sigma_allow * (pi * d**3 / 32.0) / 1000.0


def mdsp_b03_063():
    t1, tr1, t2 = 1000.0, 10000.0, 1100.0
    lmp = (t1 + 460.0) * (20.0 + log(tr1, 10))
    log_tr2 = lmp / (t2 + 460.0) - 20.0
    return 10.0 ** log_tr2


def mdsp_b03_064():
    t_in = 24.0
    ratio = (72.0 / 18.0) * (60.0 / 20.0)
    return t_in * ratio * 0.98 * 0.96


def mdsp_b03_065():
    l, f_min, f_max = 60.0, 2000.0, 14000.0
    su, se, kf, n = 900.0, 300.0, 1.60, 2.0
    m_m = 0.5 * (f_max + f_min) * l
    m_a = 0.5 * (f_max - f_min) * l
    d3 = (32.0 * n / pi) * (m_m / su + kf * m_a / se)
    return d3 ** (1.0 / 3.0)


def mdsp_b03_066():
    t, rpm, n_eng, t_slip = 180.0, 1200.0, 40.0, 0.8
    d_o, d_i = 10.0, 6.0
    area = 2.0 * (pi / 4.0) * (d_o**2 - d_i**2)
    w = 2.0 * pi * rpm / 60.0
    e_slip = 0.5 * t * w * t_slip
    q_btu_hr = n_eng * e_slip / 778.0
    return q_btu_hr / area


def mdsp_b03_067():
    tp, y, kw, rpm, sa = 20, 0.320, 18.0, 1450.0, 140.0
    torque = 9550.0 * kw / rpm
    for m in [2.5, 3.0, 4.0, 5.0, 6.0, 8.0]:
        d_m = tp * m / 1000.0
        f_t = 2.0 * torque / d_m
        v = pi * d_m * rpm / 60.0
        k_v = 6.0 / (6.0 + v)
        b = 10.0 * m
        f_s = sa * k_v * b * m * y
        if f_s >= f_t:
            return m
    raise ValueError("no standard module satisfies F_s >= F_t")


def mdsp_b03_068():
    g_i, g_o, y, m_g, p = 8.0, 9.5, 3700.0, 2.50, 300.0
    g = 0.5 * (g_i + g_o)
    b0 = 0.5 * (g_o - g_i)
    w_m2 = pi * b0 * g * y
    w_m1 = (pi / 4.0) * g**2 * p + 2.0 * pi * b0 * g * m_g * p
    return max(w_m1, w_m2)


def mdsp_b03_069():
    d, d_big, c, f, f0 = 0.250, 0.500, 1.5, 0.30, 1200.0
    theta = pi - 2.0 * asin((d_big - d) / (2.0 * c))
    ratio = exp(f * theta)
    f2 = 2.0 * f0 / (ratio + 1.0)
    f1 = 2.0 * f0 - f2
    return (f1 - f2) * (d / 2.0)


def mdsp_b03_071():
    t1, t2, t3, t4, n_arm = 40.0, 20.0, 21.0, 39.0, 100.0
    e = (-t1 / t2) * (-t3 / t4)
    return abs(n_arm * (1.0 - e))


def mdsp_b03_073():
    # Instant centre I24 from line BC intersecting AD (y=0)
    ax, ay = 0.0, 0.0
    bx, by = 24.0, 32.0
    cx, cy = 96.0, 80.0
    dx, dy = 120.0, 0.0
    t = -by / (cy - by)
    ix = bx + t * (cx - bx)
    w2_over_w4 = abs((dx - ix) / (ax - ix))
    return (150.0 / 40.0) * w2_over_w4


def mdsp_b03_074():
    d, l, c, rpm, w, mu = 80.0, 60.0, 0.050, 1800.0, 12000.0, 0.025
    ld = l / d
    p = w / ((l / 1000.0) * (d / 1000.0))
    s = ((d / 2.0) / c) ** 2 * (mu * (rpm / 60.0)) / p
    assert abs(s - 0.192) < 1e-6
    h0_c = 0.340 + (ld - 0.5) / (1.0 - 0.5) * (0.520 - 0.340)
    return h0_c * c * 1000.0


def mdsp_b03_075():
    d, l, t, e, nu, p, kw = 1.2, 3.0, 0.012, 200e9, 0.30, 3.0e6, 2.20e9
    v0 = (pi / 4.0) * d**2 * l
    dv_vessel = v0 * (p * d / (4.0 * e * t)) * (5.0 - 4.0 * nu)
    dv_water = v0 * (p / kw)
    return (dv_vessel + dv_water) * 1000.0


def mdsp_b03_076():
    i_fly, n1, drop, tm, tl = 4500.0, 300.0, 0.15, 4000.0, 12000.0
    w1 = 2.0 * pi * n1 / 60.0
    w2 = (1.0 - drop) * w1
    return i_fly * (w1 - w2) / (tl - tm)


def mdsp_b03_077():
    dm, gamma, phi = 200.0, rad(50), rad(20)
    kw, rpm = 15.0, 1000.0
    x_b, x_p = 150.0, 210.0
    rm = dm / 2.0
    torque = kw * 1000.0 / (2.0 * pi * rpm / 60.0)
    f_t = torque / (rm / 1000.0)
    f_r = f_t * tan(phi) * cos(gamma)
    f_a = f_t * tan(phi) * sin(gamma)
    r_by = (f_r * x_p - f_a * rm) / x_b
    r_bz = f_t * x_p / x_b
    return sqrt(r_by**2 + r_bz**2)


def mdsp_b03_078():
    l_in, hp, rpm, m_b = 144.0, 120.0, 600.0, 8000.0
    sy, su, g, theta_deg = 60000.0, 90000.0, 11.5e6, 1.2
    t = 63025.0 * hp / rpm
    tau_a = 0.75 * min(0.30 * sy, 0.18 * su)
    d_asme = ((16.0 / (pi * tau_a)) * sqrt((1.5 * m_b) ** 2 + (1.0 * t) ** 2)) ** (1.0 / 3.0)
    d_twist = (32.0 * t * l_in / (pi * g * rad(theta_deg))) ** 0.25
    return max(d_asme, d_twist)


def mdsp_b03_079():
    h, beta, rpm = 0.024, rad(90), 600.0
    f0, k = 120.0, 10000.0
    w = 2.0 * pi * rpm / 60.0
    y_mid = h / 2.0
    v_mid = 2.0 * h * w / beta
    f_mid = f0 + k * y_mid
    return f_mid * v_mid / w


def mdsp_b03_081():
    e, b, h, l, w, s_allow = 30e6, 1.5, 3.0, 24.0, 40.0, 24000.0
    i_sec = b * h**3 / 12.0
    delta_st = w * l**3 / (3.0 * e * i_sec)
    sigma_st = w * l * (h / 2.0) / i_sec
    i_f = s_allow / sigma_st
    return ((i_f - 1.0) ** 2 - 1.0) * delta_st / 2.0


def mdsp_b03_082():
    p_eq, rpm, hrs, r_rel = 14.0, 900.0, 12000.0, 0.96
    a1 = (log(1.0 / r_rel) / log(1.0 / 0.90)) ** (1.0 / 1.17)
    l_r = 60.0 * rpm * hrs / 1e6
    l10 = l_r / a1
    return p_eq * (l10 ** (3.0 / 10.0))


def mdsp_b03_084():
    tp, tg, pd, b = 20, 60, 5.0, 1.5
    s_a, y_lewis, k_wear = 20000.0, 0.320, 150.0
    d_p = tp / pd
    f_s = s_a * b * y_lewis / pd
    q = 2.0 * tg / (tg + tp)
    f_w = d_p * b * q * k_wear
    return abs(f_s - f_w)


def mdsp_b03_087():
    n_t, c_t, c_o, tc, ct = 0.25, 320.0, 360.0 / 60.0, 2.0, 48.0
    t_opt = (1.0 / n_t - 1.0) * (tc + ct / c_o)
    return c_t / (t_opt ** n_t)


def mdsp_b03_088():
    a0, r_num, r_den, tv_min = 120.0, 4, 3, 22.0
    d_p = 2.0 * a0 * r_den / sqrt(r_num**2 + r_den**2)
    cos_gamma = r_den / sqrt(r_num**2 + r_den**2)
    for m in [12.0, 10.0, 8.0, 6.0, 5.0, 4.0]:
        tp = d_p / m
        if abs(tp - round(tp)) < 1e-6:
            tp_i = int(round(tp))
            if (tp_i * r_num) % r_den == 0 and (tp_i / cos_gamma) >= tv_min:
                return m
    raise ValueError("no module found")


def mdsp_b03_091():
    p1, p2, t = 0.005, 0.004, 45.0
    return (2.0 * pi * t / (p1 - p2)) / 1000.0


def mdsp_b03_093():
    d, l1, l2, f = 30.0, 200.0, 150.0, 1200.0
    m = f * l1
    t = f * l2
    sigma = 32.0 * m / (pi * d**3)
    tau = 16.0 * t / (pi * d**3)
    return sqrt((sigma / 2.0) ** 2 + tau**2)


def mdsp_b03_095():
    w_total, rpm, ld, p_lim, pv_lim = 4800.0, 600.0, 1.5, 250.0, 60000.0
    w = w_total / 2.0
    d_p = sqrt(w / (ld * p_lim))
    l_pv = pi * w * rpm / (12.0 * pv_lim)
    d_pv = l_pv / ld
    return max(d_p, d_pv)


def mdsp_b03_096():
    n_in, t1, t2, t3, t4, rf, dw = 2400.0, 16, 32, 22, 26, 3.90, 27.0
    n_out = n_in * (t1 / t2) * (t3 / t4)
    n_w = n_out / rf
    return pi * dw * n_w * 60.0 / (12.0 * 5280.0)


def mdsp_b03_097():
    di, do, sy = 100.0, 220.0, 660.0
    k = do / di
    return (sy / 2.0) * (1.0 - 1.0 / (k**2))


def mdsp_b03_099():
    p, t1, n1, kr = 0.75, 18.0, 1400.0, 17.0
    h_link = 0.004 * (t1 ** 1.08) * (n1 ** 0.9) * (p ** (3.0 - 0.07 * p))
    h_roller = 1000.0 * kr * (t1 ** 1.5) * (p ** 0.8) / (n1 ** 1.5)
    return min(h_link, h_roller)
