"""Answer checks for mock board 1, MDSP items 001-050."""
from math import acos, asin, atan, atan2, ceil, cos, degrees, exp, hypot, log, pi, radians, sin, sqrt, tan


def mdsp_b01_003():
    return degrees(atan(tan(radians(30)) * 150 / 250))


def mdsp_b01_005():
    arc = 180 - 2 * degrees(asin((27 - 9) / (2 * 40)))
    k = 0.90 + (arc - 145) / 10 * 0.03
    return ceil(60 * 1.6 / (11.0 * k))


def mdsp_b01_006():
    p = 90e3 * (8 / 600) ** 2 / 0.487      # kPa
    return p / 9.81


def mdsp_b01_007():
    d = 0.070
    s = 80e3 / (pi * d**2 / 4) + 2.5e3 * (d / 2) / (pi * d**4 / 64)
    t = 3.2e3 * (d / 2) / (pi * d**4 / 32)
    return (s / 2 + hypot(s / 2, t)) / 1e6


def mdsp_b01_008():
    dm, lead, f, F = 18.376, 2.5, 0.15, 20e3
    lam = atan(lead / (pi * dm))
    fe = f / cos(radians(30))
    return 2 * F * dm / 2 * tan(lam + atan(fe)) / 1000


def mdsp_b01_009():
    work = 0.5 * (pi * 1 * 0.5 * 50000) * 0.5
    need = work * (1 - 0.30 / (60 / 30))
    w1, w2 = 240 * 2 * pi / 60, 216 * 2 * pi / 60
    inertia = need / (0.5 * (w1**2 - w2**2))
    per_inch = 0.283 * pi * 18**2 / 386.4 * 18**2 / 2
    return inertia / per_inch


def mdsp_b01_014():
    p, D, S = 1.7, 2000, 120
    return (p * D / (2 * S * 0.80)) / (p * D / (4 * S * 1.00))


def mdsp_b01_015():
    x = 15e3 / 120
    lo, hi = 60, x
    for _ in range(60):
        x = (lo + hi) / 2
        lo, hi = (x, hi) if 120 * x + 300 * (x - 60) < 15e3 else (lo, x)
    return x


def mdsp_b01_016():
    lo, hi = 180, 0
    for i in range(36000):            # position analysis over one crank turn
        th = radians(i / 100)
        ax, ay = 3 * cos(th), 3 * sin(th)
        dx, dy = ax - 11, ay
        r = hypot(dx, dy)
        base = atan2(dy, dx)
        psi = base - acos((8**2 + r**2 - 12**2) / (2 * 8 * r))
        ang = (180 - degrees(psi)) % 360
        lo, hi = min(lo, ang), max(hi, ang)
    return hi - lo


def mdsp_b01_017():
    L = 800
    def moments(loads, x):
        rb = sum(P * a for P, a in loads) / L
        ra = sum(P for P, _ in loads) - rb
        return ra * x - sum(P * (x - a) for P, a in loads if a < x)
    h, v = [(4000, 200), (-1090, 550)], [(3000, 550)]
    return max(hypot(moments(h, x), moments(v, x)) for x in (200, 550)) / 1000


def mdsp_b01_019():
    n = 1750 * 17 / 51 * 20 / 80 * 15 / 45
    return n * pi * 12 / 12


def mdsp_b01_020():
    I = pi * 40**4 / 64
    L = sqrt(pi**2 * 200e3 * I / (3.5 * 40e3))
    assert L / 10 > sqrt(2 * pi**2 * 200e3 / 350)
    return (L - 300) / 2


def mdsp_b01_022():
    M = 1000 * 15
    allow = 0.5 * 90000 * 0.80 * 0.85 * 0.897 / 2
    return (M * 32 / (pi * allow)) ** (1 / 3)


def mdsp_b01_023():
    P, e, b = 30e3, 90, 120
    throat = 0.707
    area = 2 * throat * b
    Z = 2 * throat * b**2 / 6
    return hypot(P / area, P * e / Z) / 95


def mdsp_b01_026():
    bad = [c for c in (46, 51, 69, 92) if (40 * c) % 23]
    assert len(bad) == 1
    return bad[0]


def mdsp_b01_027():
    tightest = 80.090 - 80.000      # largest bush in smallest bore
    return 30 - (tightest + 0.050) / (80 * 18e-6)


def mdsp_b01_028():
    v = 4000 / 60
    Fe = 30 * 550 / v
    k = exp(0.30 * radians(160))

    def pull(b):
        fc = 0.035 * b * 0.25 * 12 / 32.2 * v**2
        f1 = 300 * 0.85 * b * 0.25
        return (f1 - fc) * (1 - 1 / k)

    return Fe / pull(1)


def mdsp_b01_029():
    a, b, p = 75, 110, 40
    u = ((1 - 0.30) * p * a**2 * a + (1 + 0.30) * p * a**2 * b**2 / a) / (200e3 * (b**2 - a**2))   # open-ended Lame
    return 2 * u


def mdsp_b01_030():
    trains = [(15, 29, 16, 26), (17, 47, 22, 25), (20, 44, 21, 30), (19, 41, 24, 35)]
    ok = [t for t in trains if min(t[0], t[2]) >= 17]
    best = min(ok, key=lambda t: abs(t[1] * t[3] / (t[0] * t[2]) - pi))
    return sum(best)


def mdsp_b01_031():
    g = atan(20 / 40)
    dm = 6.0 - 1.5 * sin(g)
    ft = 20 * 33000 * 12 / (2 * pi * 900) / (dm / 2)
    return hypot(ft, ft * tan(radians(20)) * cos(g))


def mdsp_b01_032():
    net = 15000 * 200 / 300
    k = exp(0.30 * radians(240))
    f1 = net / (1 - 1 / k)
    return f1 / (0.60 * 300)


def mdsp_b01_035():
    rate = lambda C, price: (price + 1500) / ((C / 4.0) ** 3 * 1e6 / (1450 * 60)) * 1000
    return min(rate(35, 1800), rate(43, 2900))


def mdsp_b01_036():
    h = 1.0
    acc = lambda beta: 2 * (h / 2) / (radians(beta) / 2) ** 2
    return acc(120) / acc(80)


def mdsp_b01_038():
    rb1, rb2 = 40 * cos(radians(20)), 120 * cos(radians(20))
    phi = acos((rb1 + rb2) / 163)
    return 120e3 / rb1 * sin(phi)          # normal force from base circle, then radial part


def mdsp_b01_039():
    F = 300 / (2 * 0.30 * 0.110)
    return 18 - F / (9 * 60)


def mdsp_b01_040():
    P = 1.5 * pi * 100**2 / 8
    lo, hi = 40e3 / 157, (40e3 + 0.25 * P) / 157
    return 1 / ((hi - lo) / 2 / 129 + (hi + lo) / 2 / 830)


def mdsp_b01_041():
    p = 60e3 / (150 * 120)
    return min(z for z in (10, 18, 28, 55) if z * 600 / p >= 3 * 1500)


def mdsp_b01_042():
    P = 24000
    return max(P / ((3.00 - 1.25) * 20000), P / (2 * 1.00 * 12000), P / (1.25 * 30000))


def mdsp_b01_046():
    O, A, B, C, D = (0, 60 * 0), (0, 60), (240, 60), (340, 60), (360, -100)
    w = 45 * 2 * pi / 60
    va = (w * A[1], 0.0)                       # clockwise crank, A on top moves +x
    # coupler: vB = vA + wc x AB must be perpendicular to DB
    bx, by = B[0] - D[0], B[1] - D[1]
    rx, ry = B[0] - A[0], B[1] - A[1]
    wc = -(va[0] * bx + va[1] * by) / (-ry * bx + rx * by)
    cx, cy = C[0] - A[0], C[1] - A[1]
    return hypot(va[0] - wc * cy, va[1] + wc * cx) / 1000


def mdsp_b01_049():
    rpm = 400 / (pi * 6 / 12)
    mrr = 4 * 0.15 * 0.008 * 8 * rpm
    return 1.1 * mrr / 0.80


def mdsp_b01_050():
    d, Le, Sy, E = 1.75, 2 * 14, 50000, 30e6
    s = Le / (d / 4)
    A = pi * d**2 / 4
    if s >= sqrt(2 * pi**2 * E / Sy):
        cr = pi**2 * E / s**2
    else:
        cr = Sy - (Sy * s / (2 * pi)) ** 2 / E
    return cr * A / 3
