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
