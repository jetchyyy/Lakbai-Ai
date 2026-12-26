"""Answer checks for mock board 3, MEMA slots 001-050."""
from math import acos, asin, atan, atan2, cos, sin, tan, sqrt, log, log10, exp, pi, radians, degrees


def _bisect(f, lo, hi):
    flo = f(lo)
    for _ in range(200):
        mid = (lo + hi) / 2
        fm = f(mid)
        if (fm > 0) == (flo > 0):
            lo, flo = mid, fm
        else:
            hi = mid
    return (lo + hi) / 2


def mema_b03_001():
    # Solve 2 sin(x) + 3 cos(x) = 2.5 for 0 <= x < 360 deg; return sum of valid solutions
    f = lambda d: 2 * sin(radians(d)) + 3 * cos(radians(d)) - 2.5
    roots, x = [], 0.05
    while x < 360:
        if f(x) * f(x + 0.5) < 0:
            roots.append(_bisect(f, x, x + 0.5))
        x += 0.5
    assert len(roots) == 2
    return sum(roots)


def mema_b03_002():
    m_oxide, m_fe = 4.63, 3.35
    aw_fe, aw_o = 55.845, 16.00
    n_fe = m_fe / aw_fe
    n_o = (m_oxide - m_fe) / aw_o
    return n_o / n_fe


def mema_b03_003():
    # Compound bar: copper between two steel strips, free to expand
    a_cu, a_st = 500.0, 2 * 200.0
    e_cu, e_st = 110e3, 200e3  # MPa
    alpha_cu, alpha_st = 17e-6, 12e-6
    dt = 80.0
    # Compatibility: alpha_cu*dt + sig_cu/e_cu = alpha_st*dt + sig_st/e_st
    # Equilibrium: sig_cu*a_cu + sig_st*a_st = 0 => sig_st = -sig_cu*(a_cu/a_st)
    return (alpha_cu - alpha_st) * dt / (1 / e_cu + a_cu / (a_st * e_st))


def mema_b03_004():
    # Sulfate ion SO4^2-: sum of protons and valence electrons
    z_s, z_o = 16, 8
    val_s, val_o = 6, 6
    charge = -2
    protons = z_s + 4 * z_o
    valence_e = val_s + 4 * val_o - charge
    return protons + valence_e


def mema_b03_005():
    # 2x^2 - 5x + 1 = 0 has roots r1, r2; new quadratic x^2 + bx + c = 0 has roots 1/r1^2, 1/r2^2
    a, b0, c0 = 2.0, -5.0, 1.0
    s = -b0 / a
    p = c0 / a
    sum_new = (s * s - 2 * p) / (p * p)
    return -sum_new


def mema_b03_007():
    p_tot, p_v, y_wet = 101.325, 4.05, 20.0
    return y_wet * p_tot / (p_tot - p_v)


def mema_b03_009():
    # 6^(2x+6) * 12^(x-7) = 18^(x+1)
    f = lambda x: (2 * x + 6) * log(6) + (x - 7) * log(12) - (x + 1) * log(18)
    return _bisect(f, -10.0, 10.0)


def mema_b03_011():
    # Two-leg wire rope sling lifting 40 kN at 30 deg to vertical, L = 2.5 m, A = 120 mm^2, E = 110 GPa
    w, theta_deg, L, A, E = 40e3, 30.0, 2500.0, 120.0, 110e3
    tension = w / (2 * cos(radians(theta_deg)))
    return tension * L / (A * E)


def mema_b03_013():
    p1, n1, p2, n2, n3 = 4.20, 900.0, 11.8, 1350.0, 1800.0
    p = log(p2 / p1) / log(n2 / n1)
    return p1 * (n3 / n1) ** p


def mema_b03_014():
    # Resection: AB = 210 m, PB = 320 m, angle APB = 38 deg; find nearer PA
    ab, pb, ang = 210.0, 320.0, radians(38.0)
    b_coef = -2 * pb * cos(ang)
    c_coef = pb * pb - ab * ab
    disc = b_coef * b_coef - 4 * c_coef
    r1 = (-b_coef - sqrt(disc)) / 2
    r2 = (-b_coef + sqrt(disc)) / 2
    assert r1 < pb < r2
    return r1


def mema_b03_015():
    # tan A, tan B are roots of x^2 - 5x + 3 = 0; find sin^2(A + B)
    s, p = 5.0, 3.0
    t = s / (1.0 - p)
    return (t * t) / (1.0 + t * t)


def mema_b03_016():
    a, b = 1.0, 2.0
    c = -(a + b)
    return (a**5 + b**5 + c**5) / ((a**2 + b**2 + c**2) * (a**3 + b**3 + c**3))


def mema_b03_017():
    mv, overhaul, sv, om, i, n = 180000.0, 70000.0, 40000.0, 35000.0, 0.10, 3
    p_eff = mv + overhaul
    ap = i * (1 + i) ** n / ((1 + i) ** n - 1)
    af = i / ((1 + i) ** n - 1)
    return p_eff * ap - sv * af + om


def mema_b03_018():
    # 23_11 Na + 1_0 n -> A_Z X + gamma; return A + Z
    a_prod = 23 + 1
    z_prod = 11 + 0
    return a_prod + z_prod


def mema_b03_019():
    d_oil, n_oil, d_wat, n_wat = 0.90, 1.50, 0.40, 1.33
    return d_oil / n_oil + d_wat / n_wat


def mema_b03_020():
    base, i, n = 10000.0, 0.12, 5
    pv_adj = -base / (1 + i) ** 1 + base / (1 + i) ** 5
    ap = i * (1 + i) ** n / ((1 + i) ** n - 1)
    return base + pv_adj * ap


def mema_b03_021():
    f0, c, f_beat = 440.0, 343.0, 12.0
    return f_beat * c / (f0 - f_beat)


def mema_b03_022():
    n = 7.0
    return (3 ** (n + 3) + 3 ** (n + 1)) / (3 ** (n + 2) - 3**n)


def mema_b03_024():
    rho, d, v, k = 1000.0, 0.040, 15.0, 12000.0
    force = rho * (pi * d * d / 4) * v * v
    return (force / k) * 1000.0  # mm


def mema_b03_025():
    # r = 14 cos(theta) -> circle center (7, 0), radius 7; shortest distance from (15, 6)
    r_circ = 14.0 / 2
    cx, cy = r_circ, 0.0
    px, py = 15.0, 6.0
    return sqrt((px - cx) ** 2 + (py - cy) ** 2) - r_circ


def mema_b03_026():
    q_dom, p_dom, vc, fc = 10000.0, 1200.0, 550.0, 4200000.0
    q_exp, ship_exp, target_profit = 2500.0, 80.0, 2800000.0
    dom_profit = q_dom * (p_dom - vc) - fc
    needed_exp_profit = target_profit - dom_profit
    return (vc + ship_exp) + needed_exp_profit / q_exp


def mema_b03_027():
    L, f, rho = 1.60, 1600.0, 7850.0
    lam = 2.0 * L
    v = f * lam
    return rho * v * v / 1e9  # GPa


def mema_b03_028():
    m, q, B, v0 = 9.11e-31, 1.602e-19, 2.5e-3, 4.0e6
    v = 2.0 * v0
    return (m * v / (q * B)) * 1000.0  # mm


def mema_b03_029():
    R = 150.0
    vol = (2.0 / 3.0) * pi * R**3
    h_cyl = vol / (pi * R**2)
    area_cyl = pi * R**2 + 2 * pi * R * h_cyl
    area_bowl = 2 * pi * R**2
    return area_cyl / area_bowl


def mema_b03_030():
    t_x, t_y, ratio = 4.0, 12.0, 8.0
    return log(ratio) / (log(2) * (1.0 / t_x - 1.0 / t_y))


def mema_b03_032():
    rise, angle_deg, v_max_m_min = 6.0, 30.0, 38.0
    incline_len = rise / sin(radians(angle_deg))
    return (incline_len / v_max_m_min) * 60.0  # seconds


def mema_b03_033():
    cp, R = 1.005, 0.287
    p1, t1 = 120.0, 27.0 + 273.15
    p2, t2 = 360.0, 177.0 + 273.15
    return cp * log(t2 / t1) - R * log(p2 / p1)


def mema_b03_034():
    L, A, E, gap, P = 2000.0, 200.0, 200e3, 0.40, 90.0
    f_close = (gap * A * E / L) / 1000.0  # kN
    # 2*F_o + F_m = P and F_o = F_m + f_close => 3*F_m + 2*f_close = P
    return (P - 2 * f_close) / 3.0


def mema_b03_035():
    m, t_i, t_f, cw, h_if, c_ice, q_dot = 500.0, 24.0, -8.0, 4.187, 334.0, 2.09, 12.0
    q_tot = m * (cw * (t_i - 0.0) + h_if + c_ice * (0.0 - t_f))
    return q_tot / q_dot / 3600.0  # hours


def mema_b03_036():
    b_len, b_wid, top_len, h = 6.0, 4.0, 9.0, 3.0
    a1 = b_len * b_wid
    a2 = 0.0
    am = ((b_len + top_len) / 2.0) * (b_wid / 2.0)
    return (h / 6.0) * (a1 + 4 * am + a2)


def mema_b03_037():
    d_depot, d_meet, dv, dt = 135.0, 120.0, 20.0, 0.5
    d_moto = d_depot + (d_depot - d_meet)
    f = lambda vt: d_meet / vt - d_moto / (vt + dv) - dt
    vt = _bisect(f, 1.0, 200.0)
    return vt + dv


def mema_b03_038():
    # 2(x^2 + 1/x^2) - 3(x + 1/x) - 1 = 0 => 2u^2 - 3u - 5 = 0 => u = 2.5 (real) or u = -1 (complex)
    u = (3.0 + sqrt(9.0 + 40.0)) / 4.0
    assert u >= 2.0
    # x + 1/x = u => x^2 - u*x + 1 = 0 => sum of real roots = u
    return u


def mema_b03_039():
    n1 = (2.0, -1.0, 2.0)
    n2 = (1.0, 4.0, -8.0)
    dot = sum(a * b for a, b in zip(n1, n2))
    mag1 = sqrt(sum(a * a for a in n1))
    mag2 = sqrt(sum(b * b for b in n2))
    return degrees(acos(abs(dot) / (mag1 * mag2)))


def mema_b03_040():
    # v(t) = 12 sin(2*pi*120*t) cos(2*pi*30*t) = 6 sin(2*pi*150*t) + 6 sin(2*pi*90*t)
    amp = 12.0 / 2.0
    return sqrt((amp / sqrt(2.0)) ** 2 + (amp / sqrt(2.0)) ** 2)


def mema_b03_041():
    c = 100.0 / 2.0
    a = 60.0 / 2.0
    return sqrt(c * c - a * a)


def mema_b03_045():
    f1 = (1.0 + 0.04 / 2.0) ** 2
    f2 = (1.0 + 0.18 / 12.0) ** 12
    return ((f1 * f2) ** 0.5 - 1.0) * 100.0


def mema_b03_049():
    # x^3 - 9x^2 + kx - 24 = 0, positive roots with r3 = 2*r1
    g = lambda r1: 2.0 * r1 * r1 * (9.0 - 3.0 * r1)
    lo, hi = 0.5, 2.9
    for _ in range(200):
        m1 = lo + (hi - lo) / 3.0
        m2 = hi - (hi - lo) / 3.0
        if g(m1) < g(m2):
            lo = m1
        else:
            hi = m2
    r1 = (lo + hi) / 2.0
    assert abs(g(r1) - 24.0) < 1e-6
    r3 = 2.0 * r1
    r2 = 9.0 - r1 - r3
    assert r1 > 0 and r2 > 0 and r3 > 0
    return r1 * r2 + r2 * r3 + r3 * r1


def mema_b03_050():
    n, r_u, t, v1, v2 = 2.0, 8.314, 300.0, 10.0, 30.0
    w_rev = n * r_u * t * log(v2 / v1) / 1000.0  # kJ
    w_irrev = n * r_u * t * (1.0 - v1 / v2) / 1000.0  # kJ
    return w_rev - w_irrev
