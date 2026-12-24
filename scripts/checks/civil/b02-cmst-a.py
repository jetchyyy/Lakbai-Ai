"""Recomputes each problem of Civil mock board 2, CMST items 001-038, from its givens."""
from math import atan, cos, erf, exp, factorial, hypot, log, pi, radians, sin, sqrt


def _simpson(f, a, b, n=2000):
    h = (b - a) / n
    return h / 3 * sum((1 if i in (0, n) else 4 if i % 2 else 2) * f(a + i * h) for i in range(n + 1))


def _rk4(f, x, y, x1, n=1000):
    h = (x1 - x) / n
    for _ in range(n):
        k1 = f(x, y)
        k2 = f(x + h / 2, y + h * k1 / 2)
        k3 = f(x + h / 2, y + h * k2 / 2)
        k4 = f(x + h, y + h * k3)
        x, y = x + h, y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6
    return y


def _bisect(f, lo, hi):
    for _ in range(100):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if f(lo) * f(mid) > 0 else (lo, mid)
    return (lo + hi) / 2


def cmst_b02_001():
    from math import atan
    th = lambda t: atan((30 + 1.2 * t) / 40)
    return (th(1e-5) - th(-1e-5)) / 2e-5


def cmst_b02_002():
    rate = lambda c: (150 * 4e-6 + 0.0036 - 150 * c * 1e-6) / 1800 * 1e6
    return _simpson(lambda c: 1 / -rate(c), 50, 400)


def cmst_b02_003():
    bad, good = 4 * 95 * 95, 96 * 8 * 8
    return 100 * bad / (bad + good)


def cmst_b02_004():
    hi = 52.360 + 1.425
    return (hi + 3.870) - (hi - 1.610)


def cmst_b02_005():
    pa = lambda i, n: sum((1 + i)**-k for k in range(1, n + 1))
    a1 = 1500000 / pa(0.09, 5)
    bal = 1500000
    for _ in range(2):
        bal = bal * 1.09 - a1
    return bal / pa(0.12, 3)


def cmst_b02_006():
    return _bisect(lambda t: 45 + 2.0 * t - 9.81 * t * t / 2, 0.1, 10)


def cmst_b02_007():
    y = [2.0, 6.5, 8.8, 9.4, 7.6, 2.4]
    third = 4 / 3 * (y[0] + 4 * y[1] + y[2])
    eighth = 3 * 4 / 8 * (y[2] + 3 * y[3] + 3 * y[4] + y[5])
    return third + eighth


def cmst_b02_008():
    k = 200 * (sqrt(1.08) + sqrt(0.60))**2
    L = 2.4 * 220**2 / k
    if L < 220:
        L = 2 * 220 - k / 2.4
    return L


def cmst_b02_009():
    return 2 * _bisect(lambda x: 5 * sqrt(1 - (x / 7)**2) - (4.2 + 0.30), 0, 7)


def cmst_b02_011():
    k = 0.60 * pi * 0.0375**2 * sqrt(2 * 9.81)
    # substitute y = s^2 to remove the singularity at y = 0
    return _simpson(lambda s: pi * (4 * s**2 - s**4) * 2 / k, 0, sqrt(2)) / 60


def cmst_b02_012():
    return _bisect(lambda m: m * (2.10 * 5 + 334 + 4.19 * 20) - 180 * 4.19 * (32 - 20), 0, 500)


def cmst_b02_013():
    def gap(L):
        x = L / 2 + 30
        return 120 + 0.03 * L / 2 - 0.03 * x + 0.07 * x * x / (2 * L) - 121.90
    return _bisect(gap, 60, 1000)


def cmst_b02_014():
    rate = (6000000 - 600000) / 12000
    return 6000000 - rate * 1500 - rate * 2200


def cmst_b02_015():
    t = 2.5
    slope = (sin(t - 1e-6) - sin(t + 1e-6)) / 2e-6 + 1
    return t - (t - sin(t) - 2.5) / slope


def cmst_b02_016():
    return min(4.8 / sin(t) + 1.8 / cos(t) for t in (i * pi / 2 / 200000 for i in range(1, 200000)))


def cmst_b02_017():
    lam = 0.8 * 35 / 10
    return 100 * (1 - sum(exp(-lam) * lam**k / factorial(k) for k in range(2)))


def cmst_b02_018():
    return _bisect(lambda f: 0.0015 * (2 * pi * f)**2 - 9.81, 0, 100)


def cmst_b02_019():
    return _bisect(lambda d: 0.44 * 3 + 0.14 * 0.90 * d + 0.11 * 0.90 * 8 - 4.10, 0, 60)


def cmst_b02_020():
    y, v, t, h, peaks = 1.0, 0.0, 0.0, 1e-4, []
    f = lambda y, v: -3 * v - 16 * y
    while len(peaks) < 2:
        k1y, k1v = v, f(y, v)
        k2y, k2v = v + h / 2 * k1v, f(y + h / 2 * k1y, v + h / 2 * k1v)
        y, nv, t = y + h * k2y, v + h * k2v, t + h
        if v > 0 >= nv:
            peaks.append(t - h * nv / (nv - v))
        v = nv
    return peaks[1] - peaks[0]


def cmst_b02_021():
    pw = sum(1.10**-k for k in range(1, 6))
    own = lambda h: 850000 - 100000 * 1.10**-5 + 220 * h * pw
    return _bisect(lambda h: own(h) - 650 * h * pw, 0, 5000)


def cmst_b02_022():
    error = (2.068 - 1.605) - (1.927 - 1.482)
    return atan(error / 60) * 180 / pi * 3600


def cmst_b02_023():
    y1 = y2 = 0.0
    h = 1 / 3
    for _ in range(200):
        y1 = (0 + y2 - h * h * (1 / 3)) / (2 + h * h)
        y2 = (y1 + 0 - h * h * (2 / 3)) / (2 + h * h)
    return y1


def cmst_b02_024():
    return _simpson(lambda x: 2 * pi * x * sqrt(1 + (x / 2)**2), 0, 4)


def cmst_b02_025():
    z = (4 - (2412 - 2400)) / hypot(4, 3)
    return 100 * 0.5 * (1 + erf(z / sqrt(2)))


def cmst_b02_026():
    g = 9.81
    fric = 0.20 * 60 * g * cos(radians(30))
    tension = _bisect(lambda T: (T - 60 * g * sin(radians(30)) - fric) / 60 - (50 * g - T) / 50, 0, 1000)
    return (50 * g - tension) / 50


def cmst_b02_027():
    k = _bisect(lambda k: _rk4(lambda t, a: k * (1 - a)**2, 0, 0, 3) - 0.50, 0.01, 2)
    return 100 * _rk4(lambda t, a: k * (1 - a)**2, 0, 0, 14)


def cmst_b02_028():
    i = _bisect(lambda i: 500000 - 90000 * sum((1 + i)**-k for k in range(1, 7)), 0.001, 0.2)
    return 100 * ((1 + i)**12 - 1)


def cmst_b02_029():
    area = lambda x: _simpson(lambda s: 40 + 30 * s / 90, 0, x)
    return _bisect(lambda x: area(x) - area(90) / 2, 0, 90)


def cmst_b02_030():
    lo, hi = 2.0, 6.0
    for _ in range(3):
        mid = (lo + hi) / 2
        lo, hi = (lo, mid) if mid * log(mid) - 4 > 0 else (mid, hi)
    return mid


def cmst_b02_031():
    v = lambda d, h: d**2 * h
    e = 1e-6
    return (v(1 + 0.015 * e, 1 + 0.020 * e) - 1) / e * 100


def cmst_b02_032():
    vol_mix = 100 / 2.370
    vol_agg = (100 - 5.2) / 2.680
    vol_air = vol_mix - 100 / 2.480
    vma = vol_mix - vol_agg
    return 100 * (vma - vol_air) / vma


def cmst_b02_033():
    sigma = _bisect(lambda s: (18.6 - 1.282 * s) - (14.2 + 1.645 * s), 0.01, 20)
    return sigma


def cmst_b02_034():
    m, g, L = 1200, 9.81, 7.0
    v2 = 2 * g * (L - L * cos(radians(30)))
    return (m * g + m * v2 / L) / 1000


def cmst_b02_035():
    return _rk4(lambda th, T: -0.25 * T, 0, 8.0, 2.25 * 2 * pi)


def cmst_b02_037():
    sides = [(150, 40), (110, 130), (180, 215)]
    end = sum(d * complex(cos(radians(a)), sin(radians(a))) for d, a in sides)
    return abs(end)


def cmst_b02_038():
    pw = sum(1.10**-k for k in range(1, 21))
    return (7.5 - 0.8 - 1.2) * pw / 40
