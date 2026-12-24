"""Answer checks for Civil mock board 1, CHGE paper. Each function starts from the givens in the stem."""
from math import asin, atan, cos, degrees, exp, log, log10, pi, radians, sin, sqrt, tan

G = GW = 9.81


def _bisect(f, lo, hi):
    a = f(lo)
    for _ in range(200):
        mid = (lo + hi) / 2
        if (f(mid) > 0) == (a > 0):
            lo, a = mid, f(mid)
        else:
            hi = mid
    return (lo + hi) / 2


def _ka(phi):
    return tan(radians(45 - phi / 2)) ** 2


def _area(f, a, b, n=4000):
    h = (b - a) / n
    return sum(f(a + (i + 0.5) * h) for i in range(n)) * h


def chge_b01_001():
    # integrate the Dupuit equation q dx = -k h dh
    return 2e-5 * _area(lambda h: h, 1.5, 5.0) / 14 * 86400 * 1000


def chge_b01_002():
    return sum(mu * 0.6 / (t / 1000) * 0.45 for mu, t in ((0.25, 4), (0.90, 6)))


def chge_b01_003():
    # Gs gw/(1+e) = 15.4 and (Gs+e) gw/(1+e) = 19.5
    e = _bisect(lambda e: (15.4 * (1 + e) / GW + e) * GW / (1 + e) - 19.5, 0.01, 3)
    return 15.4 * (1 + e) / GW


def chge_b01_004():
    R, H = 0.8, 2.5
    # vertical component of pressure over the dome surface, by rings on the plan
    return _area(lambda r: GW * (H - sqrt(R * R - r * r)) * 2 * pi * r, 0, R)


def chge_b01_005():
    return 0.86 * GW * 1.8 * (118 - 46 - 5.0)


def chge_b01_006():
    return _bisect(lambda x: 62 * x + 8 * (1 - x) - 30, 0, 1) * 100


def chge_b01_007():
    # integrate the line-load solution 2 q z^3 / (pi (x^2 + z^2)^2) across the strip
    z = 2.0
    return _area(lambda x: 2 * 150 * z ** 3 / (pi * (x * x + z * z) ** 2), -1.5, 1.5)


def chge_b01_008():
    L, s, h = 4.0, 0.64, 1.0
    x = _bisect(lambda x: x * (L - x / 2) - s * L * L / 2, 0, L)
    return degrees(asin(h / (L - x)))


def chge_b01_009():
    solids = 0.300 * 13.0
    return solids / (0.95 * 18.4) * 1000


def chge_b01_010():
    return 100000 - (100000 - 61600) ** 2 / (100000 - 52000)


def chge_b01_011():
    def fm(h, sg):
        p = lambda z: sg * GW * (h - z)
        return _area(p, 0, h), _area(lambda z: p(z) * z, 0, h)
    f1, m1 = fm(4.5, 1.0)
    f2, m2 = fm(2.6, 1.25)
    return (m1 - m2) / (f1 - f2)


def chge_b01_012():
    return 1000 * 0.05 * 22 * sin(radians(60)) / 1000


def chge_b01_013():
    gs, w = 2.70, 0.40
    vs, vw = 1.0, w * gs
    removed = 0.08 * (vs + vw)
    return (vw - removed) / gs * 100


def chge_b01_014():
    b, y, z, S = 2.5, 1.2, 1.0, 0.0012
    side = y * sqrt(1 + z * z)
    P = b + 2 * side
    A = y * (b + z * y)
    n = ((b * 0.025 ** 1.5 + 2 * side * 0.013 ** 1.5) / P) ** (2 / 3)
    return A * (A / P) ** (2 / 3) * sqrt(S) / n


def chge_b01_015():
    K = 1 - sin(radians(30))

    def p(z):
        u = GW * max(0, z - 1.5)
        sv = 18 * min(z, 1.5) + 20 * max(0, z - 1.5)
        return K * (sv - u) + u
    return _area(p, 0, 1.5) + _area(p, 1.5, 4)


def chge_b01_016():
    cc = (0.81 - 0.63) / (log10(800) - log10(200))
    e0 = 0.81 + cc * (log10(200) - log10(120))
    return 3000 * cc / (1 + e0) * log10(220 / 120)


def chge_b01_017():
    up = 1.03 * GW * pi / 4 * 0.9 ** 2 - 2.0
    return _bisect(lambda v: v * (2.40 - 1.03) * GW - 1.2 * up * 3.0, 0, 20)


def chge_b01_018():
    F = GW * (2.4 + 1.0) * 1.6 * 2.0
    return 8.0 + 0.30 * F


def chge_b01_019():
    # s1 = s3 N + 2c sqrt(N), two equations
    N = (646 - 255) / (210 - 70)
    return (646 - 210 * N) / (2 * sqrt(N))


def chge_b01_020():
    D, L = 0.006, 1.5
    Q = 2.4e-6
    dp = 0.92 * 1000 * G * 0.42
    return pi * D ** 4 * dp / (128 * L * Q)


def chge_b01_021():
    W = 23.5 * (3 * 12 + 0.5 * 6 * 12)
    head = GW * 11
    drain = head / 3

    def u(x):
        return head + (drain - head) * x / 2 if x < 2 else drain * (9 - x) / 7
    U = _area(u, 0, 2) + _area(u, 2, 9)
    return 0.75 * (W - U) / (GW * 11 ** 2 / 2)


def chge_b01_023():
    a = radians(20)
    length = 120 / cos(a)
    thick = 2.5 * cos(a)
    return 3e-4 * 9 / length * thick * 86400


def chge_b01_024():
    def s(Q, r, z):
        R = sqrt(r * r + z * z)
        return 3 * Q * z ** 3 / (2 * pi * R ** 5)
    return s(800, 0, 4) + s(500, 3, 4)


def chge_b01_025():
    def settle(ds):
        f = 90 + ds
        k = 5000 / 1.92
        return k * (0.05 * log10(min(f, 150) / 90) + 0.32 * log10(max(f, 150) / 150))
    return _bisect(lambda d: settle(d) - 120, 0, 500)


def chge_b01_027():
    slope = 2.4 / G
    h = 1.0 + slope * 3.6 / 2
    return _area(lambda z: GW * z, 0, h) * 1.5


def chge_b01_028():
    p_small = 0.40 / (pi / 4 * 0.040 ** 2)
    p_large = p_small - 0.86 * GW * 1.5
    return p_large * pi / 4 * 0.25 ** 2


def chge_b01_029():
    def gross(B):
        return 10 * 17.7 + 18 * 1.2 * 7.4 + 0.5 * 18 * B * 5.0
    return _bisect(lambda B: gross(B) / 3 - 400 / B, 0.1, 20)


def chge_b01_030():
    q = 6.0 / 3.0
    E = 1.6 + (q / 1.6) ** 2 / (2 * G)
    yc = (q * q / G) ** (1 / 3)
    return E - (yc + q * q / (2 * G * yc * yc))


def chge_b01_032():
    a = pi / 4 * 0.1 ** 2
    v = 0.97 * sqrt(2 * G * 4)
    return 1000 * (0.64 * a * v) * v


def chge_b01_033():
    k1, k2 = _ka(32), _ka(20)
    sand = _area(lambda z: k1 * 17 * z, 0, 2)
    clay = _area(lambda z: k2 * (34 + 19 * z) - 2 * 10 * sqrt(k2), 0, 4)
    return sand + clay


def chge_b01_034():
    return 30 * 10 * 3.2 / (9000 / 2) * 24


def chge_b01_036():
    def eff(wt):
        total = 17.5 * wt + 19.5 * (6 - wt) + 18.0 * 2
        return total - GW * (8 - wt)
    return 4000 * 0.40 / 2.05 * log10(eff(5) / eff(1))


def chge_b01_037():
    w = 100 * pi / 30
    R, H = 0.5, 0.8
    # surface height above floor z(r) = z0 + w^2 r^2 / 2g with z(R) = H
    z0 = H - w * w * R * R / (2 * G)
    return sqrt(-z0 * 2 * G) / w


def chge_b01_038():
    M = _area(lambda z: GW * (1.8 - z) * z, 0, 1.8) * 2.5
    return M / 1.2


def chge_b01_040():
    b = radians(28)

    def fs(H):
        normal = 19.5 * H * cos(b) ** 2
        u = 9.81 * H * cos(b) ** 2
        tau = 19.5 * H * sin(b) * cos(b)
        return (9 + (normal - u) * tan(radians(26))) / tau
    return _bisect(lambda H: fs(H) - 1, 0.01, 50)


def chge_b01_041():
    toe = 9.0

    def moment(area, xbar, unit):
        return unit * area * (toe - xbar)
    RM = (moment(10, 4 / 3, 23.5) + moment(20, 3, 23.5) + moment(25, 4 + 5 / 3, 23.5)
          + moment(10, 2 / 3, GW))
    OM = _area(lambda z: GW * (10 - z) * z, 0, 10)
    return RM / OM


def chge_b01_042():
    Q = 12 * pi / 4 * 0.05 ** 2
    v = 150 / (1000 * Q)
    return (12 ** 2 - v ** 2) / (2 * G)


def chge_b01_043():
    Tv = 1.6 * 1.5 / 5 ** 2
    U = sqrt(Tv * 4 / pi)
    assert U <= 0.6
    return 200 * U


def chge_b01_044():
    a = pi / 4 * 0.15 ** 2
    # integrate dt = dh / (rate of closing of the level difference)
    return _area(lambda h: 1 / (0.62 * a * sqrt(2 * G * h) * (1 / 12 + 1 / 6)), 0.5, 3.0)


def chge_b01_045():
    # continuity: k_sand * loss_sand / 3 = k_silt * loss_silt / 2, total loss 1.5
    silt = _bisect(lambda d: 3e-5 * (1.5 - d) / 3 - 4e-6 * d / 2, 0, 1.5)
    return GW * (2 + silt)


def chge_b01_046():
    def gap(Q):
        return (60 - 2000 * (Q / 2) ** 2) - (24 + 1500 * Q * Q)
    return _bisect(gap, 0, 1) * 1000


def chge_b01_048():
    solids = 600 / 1.08 + 400 / 1.23
    water = 1000 - solids
    return 0.20 * solids - water


def chge_b01_049():
    Ka = _ka(34)
    Kp = 1 / Ka
    return _bisect(lambda D: Kp * D ** 3 - Ka * (3 + D) ** 3, 0.1, 20)
