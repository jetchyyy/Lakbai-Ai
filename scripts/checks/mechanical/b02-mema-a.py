"""Answer checks for mock board 2, MEMA slots 001-050."""
from math import acos, asin, atan, atan2, cos, sin, tan, sqrt, log, log10, pi, radians, degrees


def mema_b02_002():
    d_ab = 140 * sin(radians(55))
    l_ab = 140 * cos(radians(55))
    d_bc = 180 * sin(radians(20))
    l_bc = -180 * cos(radians(20))
    d_ca = -(d_ab + d_bc)
    l_ca = -(l_ab + l_bc)
    return sqrt(d_ca * d_ca + l_ca * l_ca)


def mema_b02_005():
    m_sample, m_agcl, m_agcl_mol, m_cl_mol = 2.00, 5.166, 143.32, 35.45
    n_cl = m_agcl / m_agcl_mol
    m_m = m_sample - n_cl * m_cl_mol
    return 2 * (m_m / n_cl)


def mema_b02_006():
    r1, r2, vol = 100.0, 180.0, 20.0e6
    h = 3 * vol / (pi * (r1 * r1 + r1 * r2 + r2 * r2))
    return sqrt(h * h + (r2 - r1) ** 2)


def mema_b02_007():
    L, a, w, ei = 4.0, 2.0, 6.0, 2400.0
    d_full = w * L**4 / (8 * ei)
    d_inner = w * a**4 / (8 * ei) + w * a**3 * (L - a) / (6 * ei)
    return (d_full - d_inner) * 1000


def mema_b02_008():
    p, w_elec, q_loss, du = 200.0, 45.0, 12.0, 25.0
    dv_m3 = (-q_loss + w_elec - du) / p
    return dv_m3 * 1000


def mema_b02_010():
    ds, do = 60.0, 80.0
    di = (do**4 - do * ds**3) ** 0.25
    return (1 - (do * do - di * di) / (ds * ds)) * 100


def mema_b02_011():
    h1, ang = 3.00, radians(35)
    r1 = h1 / tan(ang)
    a1 = pi * r1 * r1
    return a1 * (2 ** (2 / 3) - 1)


def mema_b02_013():
    # sqrt(2x - 1) + sqrt(x + 3) = sqrt(9x - 8)
    for x in range(1, 20):
        if 2 * x - 1 >= 0 and x + 3 >= 0 and 9 * x - 8 >= 0:
            if abs(sqrt(2 * x - 1) + sqrt(x + 3) - sqrt(9 * x - 8)) < 1e-9:
                return x


def mema_b02_014():
    return ((2.0 * (1.05**10)) ** (1 / 15) - 1) * 100


def mema_b02_015():
    i, n = 0.10, 20
    p_a = (1 - (1 + i) ** -n) / i
    pw_a = 2_000_000 + 40_000 * p_a
    pw_b = 1_300_000 + 900_000 * (1 + i) ** -8 + 55_000 * p_a
    return min(pw_a, pw_b)


def mema_b02_016():
    c, fa, fr = 340.0, 680.0, 600.0
    return c * (fa - fr) / (fa + fr)


def mema_b02_017():
    cr = (-2 - 7 * (-2)) / 2
    s = -2 - 3 * (-2)
    return cr + s


def mema_b02_021():
    fc, a1, g, n = 420_000, 80_000, 20_000, 6
    npv = lambda r: -fc + sum((a1 + (k - 1) * g) / (1 + r) ** k for k in range(1, n + 1))
    n15, n20 = npv(0.15), npv(0.20)
    return 15.0 + 5.0 * n15 / (n15 - n20)


def mema_b02_022():
    a, b, c = (1, 2, 0), (5, 2, 3), (6, 8, 5)
    d = tuple(a[i] + c[i] - b[i] for i in range(3))
    ac = sqrt(sum((c[i] - a[i]) ** 2 for i in range(3)))
    bd = sqrt(sum((d[i] - b[i]) ** 2 for i in range(3)))
    return max(ac, bd)


def mema_b02_024():
    t_line_k = 27.0 + 273.15
    k = 1.4
    return k * t_line_k - 273.15


def mema_b02_025():
    c1, v1, c2 = 12e-6, 100.0, 8e-6
    vf = c1 * v1 / (c1 + c2)
    e_init = 0.5 * c1 * v1 * v1
    e_final = 0.5 * (c1 + c2) * vf * vf
    return (e_init - e_final) * 1000


def mema_b02_027():
    a, b = 440.0, 660.0
    v_wide = (b / (2 * pi)) ** 2 * pi * a
    v_tall = (a / (2 * pi)) ** 2 * pi * b
    return v_wide / v_tall


def mema_b02_028():
    d_half, s2 = 30.0, 5000.0
    return sqrt((s2 - 2 * d_half * d_half) / 2)


def mema_b02_030():
    for k in range(-5, 20):
        disc = 4 * k * k - 4 * (5 * k - 6)
        if disc > 0:
            r1 = (2 * k - sqrt(disc)) / 2
            r2 = (2 * k + sqrt(disc)) / 2
            if r1 > 1 and r2 > 1:
                return k


def mema_b02_032():
    # A(x-1)(x-2) + B(x-2)(x-3) + C(x-3)(x-1) = 5x^2 - 19x + 20
    rhs = lambda x: 5 * x * x - 19 * x + 20
    b = rhs(1) / ((1 - 2) * (1 - 3))
    c = rhs(2) / ((2 - 3) * (2 - 1))
    a = rhs(3) / ((3 - 1) * (3 - 2))
    return a + b + c


def mema_b02_033():
    species = {'W': (9, 10, 10), 'X': (17, 18, 17), 'Y': (17, 20, 17), 'Z': (12, 12, 10)}
    keys = list(species)
    for i in range(len(keys)):
        for j in range(i + 1, len(keys)):
            p1, n1, e1 = species[keys[i]]
            p2, n2, e2 = species[keys[j]]
            if e1 == e2 and p1 != p2:
                return (p1 + n1) + (p2 + n2)


def mema_b02_034():
    v0, dt, alpha_al, beta_f = 200.0, 40.0 - 15.0, 23e-6, 9.5e-4
    return v0 * (beta_f - 3 * alpha_al) * dt


def mema_b02_035():
    cos_half = -3 / 5
    cos_theta = 2 * cos_half * cos_half - 1
    return 2 * cos_theta * cos_theta - 1


def mema_b02_036():
    assets = 450 + 650 + 900 + 3000
    liab = 500 + 300 + 1200
    equity = assets - liab
    return liab / equity


def mema_b02_037():
    d, dist = 0.40, 5.50
    revs = dist / (pi * d)
    return (revs - int(revs)) * 360.0


def mema_b02_039():
    s, z = 13, 3
    return (s + 3 * z) * (s - 3 * z)


def mema_b02_040():
    # 2(3)^3 - k(3)^2 + 2(3) + 4 = 2(1)^3 - k(1)^2 + 2(1) + 4
    lhs_const = 2 * 27 + 6 + 4
    rhs_const = 2 * 1 + 2 + 4
    return (lhs_const - rhs_const) / (9 - 1)


def mema_b02_041():
    euac_chal, om, salv, i, n = 185_000, 70_000, 80_000, 0.10, 3
    ap = i * (1 + i) ** n / ((1 + i) ** n - 1)
    af = i / ((1 + i) ** n - 1)
    return (euac_chal - om + salv * af) / ap


def mema_b02_043():
    # sum = 3a = 12, product = a(a^2 - d^2) = 28
    a = 12 / 3
    d = sqrt(a * a - 28 / a)
    r1, r2, r3 = a - d, a, a + d
    return r1 * r2 + r2 * r3 + r3 * r1


def mema_b02_044():
    # 60p + 60q = 30, 90p + 30q = 25
    det = 60 * 30 - 60 * 90
    p = (30 * 30 - 60 * 25) / det
    q = (60 * 25 - 30 * 90) / det
    return (1 / p - 1 / q) / 2


def mema_b02_045():
    b, p, tau_u, fs = 50.0, 24_000.0, 8.0, 2.5
    return p / (2 * b * (tau_u / fs))


def mema_b02_046():
    from math import comb
    x, n = 1 / 3, 10
    return max(comb(n, r) * (2 * x) ** r for r in range(n + 1))


def mema_b02_047():
    rs, l1, l_tot = 150.0, 375.0, 1000.0
    l2 = l_tot - l1
    return rs * (l1 / l2)


def mema_b02_048():
    d1, d2, a = 260.0, 140.0, 120.0
    b = sqrt((d1 * d1 + d2 * d2) / 2 - a * a)
    return degrees(acos((a * a + b * b - d1 * d1) / (2 * a * b)))


def mema_b02_049():
    a, h = 6.0, 2.0
    r = (a * a + h * h) / (2 * h)
    return 2 * pi * r * h


def mema_b02_050():
    co, h2, ch4, o2 = 0.24, 0.14, 0.04, 0.02
    return 0.5 * co + 0.5 * h2 + 2.0 * ch4 - o2
