"""Answer checks for mock board 3, MDSP items 001-050."""
from math import acos, asin, atan, atan2, ceil, cos, degrees, exp, hypot, log, pi, radians, sin, sqrt, tan


def mdsp_b03_001():
    b, h, ri, ro = 3, 6, 4, 10
    rc = (ri + ro) / 2
    rn = h / log(ro / ri)
    e = rc - rn
    ci = rn - ri
    P, arm = 18000, 12
    M = P * arm
    A = b * h
    I = b * h**3 / 12
    sig_c = P / A + M * ci / (A * e * ri)
    sig_s = P / A + M * (h / 2) / I
    return (sig_c - sig_s) / 1000


def mdsp_b03_003():
    D, d, W, eta = 10.5, 9.5, 2100, 0.40
    vr = 2 * D / (D - d)
    return W / (eta * vr)


def mdsp_b03_005():
    mn, psi, phin, tp, tg, np, pin, mu = 4e-3, 25, 20, 20, 50, 1800, 30e3, 0.06
    wp = 2 * pi * np / 60
    wg = wp * tp / tg
    vs = (wp + wg) * mn / sin(radians(phin))
    dp = mn * tp / cos(radians(psi))
    ft = 2 * pin / (wp * dp)
    fn = ft / (cos(radians(psi)) * cos(radians(phin)))
    return mu * fn * vs / 2


def mdsp_b03_006():
    d, kf, n, a, b_exp = 30, 1.6, 1000, 1000, -0.10
    def life_h(m):
        sig = kf * 32 * m * 1000 / (pi * d**3)
        return (sig / a) ** (1 / b_exp) / (60 * n)
    d1 = 15 / life_h(380)
    d2 = 40 / life_h(310)
    return (1 - d1 - d2) * life_h(260)


def mdsp_b03_007():
    mn, t1, psi1, t2, psi2 = 4, 18, 35, 30, 55
    d1 = mn * t1 / cos(radians(psi1))
    d2 = mn * t2 / cos(radians(psi2))
    return (d1 + d2) / 2


def mdsp_b03_010():
    dp, p, ri, ro, mu, inertia = 0.040, 4.0e6, 0.120, 0.160, 0.35, 12.0
    n_force = p * pi * dp**2 / 4
    rm = (ro + ri) / 2
    torque = 2 * mu * n_force * rm
    return torque / inertia


def mdsp_b03_011():
    fr, fa, c, n = 6.0, 2.5, 32.0, 1200
    rb = fr * 150 / 400
    ra = fr - rb
    assert fa / ra > 0.30
    pa = 0.56 * ra + 1.45 * fa
    return (c / pa) ** 3 * 1e6 / (60 * n)


def mdsp_b03_013():
    k, p, sig = 1.25, 18000, 90
    return sqrt(k * p / sig)


def mdsp_b03_014():
    d, vol = 4.0, 37.70
    stroke = vol / (pi * d**2 / 4)
    r = stroke / 2
    theta = asin(0.5)
    return r * (1 - cos(theta))


def mdsp_b03_015():
    d, length, k_end, e_mod, sy, sf = 50, 1800, 0.70, 150000, 180, 2.5
    k_rad = d / 4
    slend = k_end * length / k_rad
    cc = sqrt(2 * pi**2 * e_mod / sy)
    assert slend < cc
    area = pi * d**2 / 4
    p_cr = sy * area * (1 - sy * slend**2 / (4 * pi**2 * e_mod))
    return p_cr / sf / 1000


def mdsp_b03_017():
    r, length, c, rpm = 0.040, 0.080, 0.040e-3, 2400
    n_rps = rpm / 60
    kp = 4 * pi**2 * n_rps**2 * r**3 * length / c * 1e-3
    lo, hi = 40.0, 80.0
    for _ in range(60):
        mid = (lo + hi) / 2
        mu = 42 - 0.70 * (mid - 40)
        hg = kp * mu
        hd = 6.0 * (mid - 25)
        lo, hi = (mid, hi) if hg > hd else (lo, mid)
    return (lo + hi) / 2


def mdsp_b03_020():
    di, d, do, length, e_mod, mu, torque = 30, 60, 110, 75, 200e3, 0.15, 2400e3
    p = 2 * torque / (mu * pi * d**2 * length)
    geom = (do**2 + d**2) / (do**2 - d**2) + (d**2 + di**2) / (d**2 - di**2)
    return (p * d / e_mod) * geom


def mdsp_b03_023():
    h, beta_deg, omega = 24, 120, 20
    beta = radians(beta_deg)
    best_v = 0.0
    for i in range(1, 10000):
        u = i / 10000
        v = (h * omega / beta) * (30 * u**2 - 60 * u**3 + 30 * u**4)
        if v > best_v:
            best_v = v
    return best_v


def mdsp_b03_024():
    nw, starts, tg, dg, b, p_hp, eta, kw = 1200, 2, 40, 10.0, 1.75, 8.0, 0.82, 115
    fw = dg * b * kw
    ng = nw * starts / tg
    vg = pi * dg * ng / 12
    ft = 33000 * eta * p_hp / vg
    return fw - ft


def mdsp_b03_026():
    d, t, p, theta = 48, 0.50, 200, 30
    sh = p * d / (2 * t)
    sl = p * d / (4 * t)
    return (sh - sl) / 2 * sin(radians(2 * theta))


def mdsp_b03_028():
    ea, eb, ec, e_mod, nu = 420e-6, 310e-6, -140e-6, 200e3, 0.30
    gmax = hypot(ea - ec, 2 * eb - ea - ec)
    e1 = (ea + ec) / 2 + gmax / 2
    e2 = (ea + ec) / 2 - gmax / 2
    s1 = e_mod / (1 - nu**2) * (e1 + nu * e2)
    s2 = e_mod / (1 - nu**2) * (e2 + nu * e1)
    assert s1 > 0 and s2 < 0
    return (s1 - s2) / 2


def mdsp_b03_029():
    r, rod, offset = 100, 300, 120
    best_x, worst_x = -1e9, 1e9
    best_a, worst_a = 0.0, 0.0
    for i in range(36000):
        ang = i / 100
        th = radians(ang)
        x = r * cos(th) + sqrt(rod**2 - (offset - r * sin(th)) ** 2)
        if x > best_x:
            best_x, best_a = x, ang
        if x < worst_x:
            worst_x, worst_a = x, ang
    d1 = (worst_a - best_a) % 360
    d2 = (best_a - worst_a) % 360
    return max(d1, d2) / min(d1, d2)


def mdsp_b03_030():
    p_in, r_drum, t_req, mu = 150, 0.25, 1200, 0.30
    f_link = p_in * 400 / 100
    f2 = f_link * 300 / 120
    f1 = f2 + t_req / r_drum
    return degrees(log(f1 / f2) / mu)


def mdsp_b03_031():
    wnom, w1, w2, phi = 53.85, 53.67, 53.63, 20
    bn = (wnom - w1) + (wnom - w2)
    return bn / (2 * sin(radians(phi)))


def mdsp_b03_033():
    c_ov, rm, ft, fr, fa, kb, kt, tau_a = 0.120, 0.150, 3000, 1000, 1500, 1.5, 1.2, 55
    mv = fr * c_ov + fa * rm
    mh = ft * c_ov
    m_res = hypot(mv, mh)
    t_torq = ft * rm
    te = hypot(kb * m_res, kt * t_torq) * 1000
    return (16 * te / (pi * tau_a)) ** (1 / 3)


def mdsp_b03_034():
    w, lead, eta_r = 1600, 0.250, 0.85
    return w * lead * eta_r / (2 * pi)


def mdsp_b03_035():
    depth, rise, n_fin, pitch, extra = 0.240, 0.004, 4, 0.50, 10.5
    n_teeth = round(depth / rise) + n_fin
    return n_teeth * pitch + extra


def mdsp_b03_037():
    d, t_torq, b, length, he, tau_a, sig_c = 1.50, 4200, 0.250, 1.000, 0.140, 8000, 16000
    f_req = 2 * t_torq / d
    cap = min(tau_a * b * length, sig_c * he * length)
    return ceil(f_req / cap)


def mdsp_b03_038():
    r, rod, rpm, mass = 0.050, 0.200, 3000, 0.80
    omega = 2 * pi * rpm / 60
    def pos(th):
        return r * cos(th) + sqrt(rod**2 - (r * sin(th)) ** 2)
    dth = 1e-5
    a_tdc = abs(omega**2 * (pos(dth) - 2 * pos(0) + pos(-dth)) / dth**2)
    a_bdc = abs(omega**2 * (pos(pi + dth) - 2 * pos(pi) + pos(pi - dth)) / dth**2)
    return mass * (a_tdc - a_bdc)


def mdsp_b03_040():
    w_tot, span, nf, ng, b, t = 10000, 1000, 2, 6, 75, 10
    w_half = w_tot / 2
    w_f = (3 * nf / (3 * nf + 2 * ng)) * w_half
    return 6 * w_f * (span / 2) / (nf * b * t**2)


def mdsp_b03_043():
    l1, h1, l2, h2 = 200, 80.0, 150, 45.0
    return degrees(asin(h1 / l1) + asin(h2 / l2))


def mdsp_b03_044():
    do, e_mod, nu, s_allow, p_ext, nc, p_int = 25.4, 110e3, 0.34, 70, 2.5, 3.0, 2.5
    t_ext = do * ((nc * p_ext * (1 - nu**2)) / (2 * e_mod)) ** (1 / 3)
    t_int = p_int * do / (2 * s_allow)
    return t_ext - t_int


def mdsp_b03_046():
    c0, ca, ce = 0.30, 0.02, 0.80
    return 100 * (c0 - ca) / (ce - ca)


def mdsp_b03_047():
    do, di, w, sig = 168.3, 154.1, 0.420, 65
    z = pi * (do**4 - di**4) / (32 * do)
    return sqrt(12 * sig * z / w) / 1000


def mdsp_b03_049():
    mass, k1, k2 = 360, 28000, 42000
    f1 = sqrt(k1 / mass) / (2 * pi)
    f2 = sqrt(k2 / mass) / (2 * pi)
    return f2 - f1


def mdsp_b03_050():
    do, di, length, e_mod, sig_c, a_rg, sf = 150, 110, 3600, 100e3, 550, 1 / 1600, 4
    area = pi * (do**2 - di**2) / 4
    inertia = pi * (do**4 - di**4) / 64
    k_rad = sqrt(inertia / area)
    p_rg = sig_c * area / (sf * (1 + a_rg * (length / k_rad) ** 2)) / 1000
    p_eu = pi**2 * e_mod * inertia / (sf * length**2) / 1000
    return p_eu - p_rg



