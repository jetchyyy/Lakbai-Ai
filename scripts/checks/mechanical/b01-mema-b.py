"""Answer checks for mema board 1, items 051-100."""
from math import pi, sqrt, log, log10, log2, atan, atan2, cos, sin, degrees, comb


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


def mema_b01_051():
    x = atan(4) + pi
    return cos(2 * x) + sin(2 * x)


def mema_b01_053():
    vp = sqrt(48 * 12)
    return vp + 5 * (vp / 6 + vp / 12)


def mema_b01_054():
    v = 0.5 ** 3 / 2          # volume fraction left
    return v ** (1 / 3)


def mema_b01_056():
    # area as a function of x-intercept a: b = 3a/(a - 4); take the root with a > b
    return _bisect(lambda a: a * (3 * a / (a - 4)) / 2 - 27, 8, 100)


def mema_b01_057():
    coef = {}
    for r in range(10):
        coef[(9 - r) * 0.5 - r] = comb(9, r) * 2 ** (9 - r) * (-1) ** r
    return coef[-3]


def mema_b01_058():
    As, Ac = pi / 4 * (250**2 - 234**2), pi / 4 * 234**2
    strain = min(120 / 200000, 8 / 20000)
    return strain * (200000 * As + 20000 * Ac) / 1000


def mema_b01_059():
    i, n = 0.12, 8
    def owned(h):
        pw = 320000 - 20000 / (1 + i)**n
        return pw * i / (1 - (1 + i)**-n) + 4000 + 15 / 0.75 * 10 * h
    return _bisect(lambda h: owned(h) - (30000 + 15 / 0.60 * 10 * h), 0, 8760)


def mema_b01_061():
    lam = log(4800 / 3000) / 90
    return log(4800 / 300) / lam
