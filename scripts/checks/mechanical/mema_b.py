"""Answer checks for mema-b."""
from math import pi, sqrt, sin, cos, tan, atan, atan2, asin, acos, hypot, radians as rad, degrees as deg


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


def _solve(a, b):
    """Gaussian elimination for a small linear system."""
    n = len(b)
    m = [row[:] + [v] for row, v in zip(a, b)]
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(m[r][c]))
        m[c], m[p] = m[p], m[c]
        for r in range(n):
            if r != c:
                k = m[r][c] / m[c][c]
                m[r] = [x - k * y for x, y in zip(m[r], m[c])]
    return [m[i][n] / m[i][i] for i in range(n)]


def _roots(a, b, c):
    d = sqrt(b * b - 4 * a * c)
    return sorted([(-b - d) / (2 * a), (-b + d) / (2 * a)])


def mema_054():
    b = -(2 + 8)
    c = (-9) * (-1)
    return _roots(1, b, c)[1]


def mema_055():
    r, s = _roots(3, -12, 5)
    return r ** 2 + s ** 2


def mema_056():
    return _bisect(lambda k: k * k - 4 * 2 * 18, 0, 100)


def mema_057():
    r, s = _roots(1, -7, 3)
    return (r + 2) * (s + 2)


def mema_058():
    return _bisect(lambda t: 1 / t + 1 / (t + 5) - 1 / 6, 1, 100)


def mema_059():
    a, b, c = _solve([[1, 1, 0], [0, 1, 1], [1, 0, 1]], [1 / 4, 1 / 6, 1 / 4.8])
    return 1 / c


def mema_060():
    level, t = 2 / 5, 2
    return t + (1 - level) / (1 / 5 - 1 / 8)


def mema_061():
    return _bisect(lambda x: 0.4 * (20 - x) + x - 0.55 * 20, 0, 20)


def mema_062():
    return _solve([[1, 1, 1], [0.15, 0.40, 0.10], [0.05, 0, 0.20]], [100, 26, 7])[2]


def mema_063():
    return _bisect(lambda v: 36 / (v - 3) + 36 / (v + 3) - 9, 3.001, 100)


def mema_064():
    return _bisect(lambda v: 300 / v - 300 / (v + 10) - 1, 1, 500)


def mema_065():
    chiller, pump = _solve([[1, -3], [1, -2]], [0, 6])
    return chiller


def mema_066():
    return _bisect(lambda x: hypot(x, 70 / 2 - x) - 25, 0, 17.5)


def mema_067():
    return _bisect(lambda d: d ** 2 + (420 - d) ** 2 - 300 ** 2, 210, 300)


def mema_068():
    return _bisect(lambda t: 20 * t - 9.81 * t * t / 2 - 15, 20 / 9.81, 10)


def mema_069():
    return _bisect(lambda s: (s - 2 * 50) ** 2 * 50 - 8 * 1e6, 100, 2000)


def mema_070():
    return _bisect(lambda w: (600 - 2 * w) * (400 - 2 * w) - 600 * 400 / 2, 0, 200)


def mema_072():
    found = [x for x in _roots(1, -10, 9) if abs(sqrt(2 * x + 7) - (x - 4)) < 1e-9]
    return sum(found)


def mema_073():
    return sum(u ** 2 for u in _roots(1, -5, 6))


def mema_074():
    return _solve([[3, 2], [5, 4]], [188, 340])[1]


def mema_075():
    return _solve([[2, 1, 1], [1, 3, 2], [3, 2, 4]], [230, 400, 600])[2]


def mema_076():
    return _bisect(lambda v: hypot(2 * v, 2 * (v + 5)) - 50, 0, 50)


def mema_077():
    return max(-0.5 * (k / 100) ** 2 + 30 * (k / 100) - 100 for k in range(0, 10001))
