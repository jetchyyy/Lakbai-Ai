"""Answer checks for mock board 1, MEMA slots 001-050."""
from math import acos, asin, atan, atan2, cos, sin, tan, sqrt, log, log10, pi, radians, degrees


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


def mema_b01_001():
    # remainder of 2x^3 + a x^2 + b x - 15 on division by x^2 - x + 3
    q1 = 2
    q0 = -15 / 3
    a = q0 - q1
    b = -q0 + 3 * q1
    for x in (0.7, -2.3):
        assert abs(2 * x**3 + a * x**2 + b * x - 15 - (x * x - x + 3) * (q1 * x + q0)) < 1e-9
    return a * b


def mema_b01_002():
    dm = 2.014102 + 3.016049 - 4.002603 - 1.008665
    return dm * 931.5e6 * 1.602e-19 / 1e-12


def mema_b01_003():
    cx, cy = 10 - 1, 3 - 1
    half = asin(7 / sqrt(cx * cx + cy * cy))
    full = degrees(2 * half)
    return min(full, 180 - full)


def mema_b01_004():
    k1, k2 = 80**4 / 600, 50**4 / 400
    return 6 * k1 / (k1 + k2)


def mema_b01_005():
    def gap(t):
        d = abs((120 + 0.5 * t) - 6 * t) % 360
        return min(d, 360 - d) - 90
    return _bisect(gap, 0, 20)


def mema_b01_007():
    return ((sqrt(11) + sqrt(13)) * (sqrt(11) - sqrt(13))) ** 5


def mema_b01_008():
    f, r, n, c = 1200, 0.75, 900, 343
    v = r * n * pi / 30
    heard = [f * c / (c - v * cos(radians(a))) for a in range(360)]
    return max(heard) - min(heard)


def mema_b01_009():
    return 46 / 0.46 - 38 / 0.95


def mema_b01_012():
    f = lambda d: 3 * sin(radians(2 * d)) + 2 * cos(radians(d))
    roots, x = [], 0.05
    while x < 360:
        if f(x) * f(x + 0.5) < 0:
            roots.append(_bisect(f, x, x + 0.5))
        x += 0.5
    assert len(roots) == 4
    return sum(roots)


def mema_b01_013():
    s, sq = 38, 532
    # a + c = s - b and a*c = b^2; find b with a^2 + b^2 + c^2 = sq
    return _bisect(lambda b: (s - b) ** 2 - 2 * b * b + b * b - sq, 0.1, s / 3 + 1)


def mema_b01_014():
    length, m0, at = 6, 24, 4
    rb = m0 / length
    ra = -rb
    moment = lambda x: ra * x + (m0 if x > at else 0)
    return max(abs(moment(x)) for x in (at - 1e-9, at + 1e-9, 0, length))


def mema_b01_015():
    s, z = 25, 6
    x = _bisect(lambda t: 1 / t + 1 / (s - t) - 1 / z, 0.1, s / 2)
    return x * x + (s - x) ** 2


def mema_b01_016():
    m1 = (10 - 1) / (4 - (-2))
    c1 = 1 - m1 * -2
    m2 = -3 / 4
    c2 = 1 - m2 * 8
    x = (c2 - c1) / (m1 - m2)
    pts = [(x, m1 * x + c1), (-c1 / m1, 0), (-c2 / m2, 0)]
    (ax, ay), (bx, by), (cx, cy) = pts
    return abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay)) / 2


def mema_b01_017():
    return _bisect(lambda t: -(sqrt((50 + 70 * cos(radians(t))) ** 2 + (70 * sin(radians(t))) ** 2) - 100), 1, 179)


def mema_b01_018():
    a, b = (2, 6), (8, 7)
    total = lambda t: sqrt((2 * t - a[0]) ** 2 + (t - a[1]) ** 2) + sqrt((2 * t - b[0]) ** 2 + (t - b[1]) ** 2)
    lo, hi = -20.0, 20.0
    for _ in range(300):
        p, q = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        lo, hi = (lo, q) if total(p) < total(q) else (p, hi)
    return total(lo)


def mema_b01_019():
    p1, p2, t1, n, k, cv = 100, 700, 300.15, 1.3, 1.4, 0.718
    t1 = 27 + 273
    t2 = t1 * (p2 / p1) ** ((n - 1) / n)
    r = cv * (k - 1)
    work = r * (t2 - t1) / (1 - n)
    return -(cv * (t2 - t1) + work)


def mema_b01_020():
    mid, amp, n = (2.6 + 0.6) / 2, (2.6 - 0.6) / 2, 100000
    return sum(mid + amp * sin(2 * pi * (i + 0.5) / n) > 2.2 for i in range(n)) / n


def mema_b01_022():
    per, area = 300, 3600
    for lo, hi in ((10, 75), (75, 149)):
        r = _bisect(lambda r: 2 * r + 2 * area / r - per, lo, hi)
        theta = 2 * area / r**2
        if theta < 2 * pi:
            return theta


def mema_b01_023():
    b = (48, 0)
    c = (36 * cos(radians(65)), 36 * sin(radians(65)))
    return sqrt((b[0] + c[0]) ** 2 + (b[1] + c[1]) ** 2) / 2


def mema_b01_024():
    def left(w):
        bal = 0.0
        for year in range(1, 16):
            bal *= 1.08
            if year <= 6:
                bal += 200000
            if year >= 11:
                bal -= w
        return bal
    return _bisect(left, 0, 2000000)
