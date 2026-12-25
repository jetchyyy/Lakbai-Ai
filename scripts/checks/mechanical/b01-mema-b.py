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


def mema_b01_064():
    di = 1 / (1 / -15 - 1 / 30)
    return 6.0 * abs(di) / 30


def mema_b01_065():
    return 436 + 498 / 2 - 2 * 463


def mema_b01_066():
    p2 = 100 * 900 / 300
    return 0.718 * (900 - 300) + 0.287 * 900 * log(p2 / 100)


def mema_b01_068():
    true_per_m = 29.994 / 30                  # true metres per tape metre at 20 C
    true = 148.250 * true_per_m + 148.250 * 11.7e-6 * 25
    return (true - 148.250) * 1000


def mema_b01_070():
    return 100 * (12e6 - 7.2e6 - 2.1e6 - 0.3e6) * (1 - 0.25) / 12e6


def mema_b01_071():
    hi = _bisect(lambda t: t * t - 1.40 * t + 0.45, 0.7, 2)
    return degrees(atan(hi) - atan(1.40 - hi))


def mema_b01_073():
    a = {35: 0.7577, 37: 0.2423}
    return 100 * sum(a[i] * a[j] for i in a for j in a if i != j)


def mema_b01_074():
    roots = [_bisect(lambda r: r * r + r - 6, 0, 10), _bisect(lambda r: r * r + r - 6, -10, -0.5)]
    return sum(r * r**2 for r in roots)


def mema_b01_075():
    target = 4 / (90 * 40)                     # delta per PL/(pi E)
    return _bisect(lambda d: target - 4 / d**2, 1, 500)


def mema_b01_077():
    R, cv = 0.287, 0.718
    ma, mb = 600 * 0.8 / (R * 400), 150 * 1.5 / (R * 300)
    T = (ma * cv * 400 + mb * cv * 300) / ((ma + mb) * cv)
    return (ma + mb) * R * T / 2.3


def mema_b01_079():
    a1, a2 = pi / 4 * 0.15**2, pi / 4 * 0.075**2
    head = 0.25 * (13.6 - 1)
    return 0.98 * a2 * sqrt(2 * 9.81 * head / (1 - (a2 / a1)**2)) * 1000


def mema_b01_080():
    shape = lambda x: (x - 2)**2 * (x + 3)
    return 8 / shape(1) * shape(0)


def mema_b01_081():
    return 100 * _bisect(lambda i: sum(18000 / (1 + i)**k for k in range(1, 11)) - 80000, 0.001, 1)


def mema_b01_082():
    return _bisect(lambda L: L * L + (1.7 - L)**2 - 1.69, 0.85, 1.7)


def mema_b01_083():
    return _bisect(lambda d: sqrt(2 * d / 9.81) + d / 340 - 4.5, 1, 500)


def mema_b01_084():
    return 343 / (2 * (sqrt(3**2 + 4**2) - 4))


def mema_b01_085():
    gain = ((0.400 + 0.030) * 4.187 + 0.300 * 0.385) * (26.8 - 22.0)
    return gain / (0.250 * (100.0 - 26.8))
