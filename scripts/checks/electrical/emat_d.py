"""Answer checks for EMAT part D (emat-281 to emat-380)."""
from cmath import exp as cexp, phase, sqrt as csqrt
from math import acos, asin, atan, atan2, comb, cos, degrees, exp, hypot, log, log10, pi, radians, sin, sqrt, tan


def _root(f, lo, hi):
    """Bisection for a sign change of f on [lo, hi]."""
    for _ in range(200):
        mid = (lo + hi) / 2
        if f(lo) * f(mid) <= 0:
            hi = mid
        else:
            lo = mid
    return (lo + hi) / 2


def emat_281():
    a = 1.5
    return (2 * a**3) ** 4 / (8 * a**5)


def emat_282():
    return _root(lambda x: (x + 1) * log(9) - (x - 2) * log(27), -20, 40)


def emat_283():
    return _root(lambda x: log10(x) + log10(x - 3) - 1, 3.0001, 100)


def emat_284():
    return _root(lambda c: 3 * c + 2 * (c + 2400) - 19800, 0, 19800)


def emat_285():
    return next(s for s in range(1, 80) if (s + 26) + 5 == 3 * (s + 5))


def emat_286():
    return 1 / (1 / 12 + 1 / 20)


def emat_287():
    return 0.40 * 15 / 0.25 - 15


def emat_288():
    return 275 / (48 + 62)


def emat_289():
    return next(n for n in range(10, 100) if n // 10 == 2 * (n % 10) and n - int(str(n)[::-1]) == 27)


def emat_290():
    return sum(range(8, 21))


def emat_291():
    r = (135 / 5) ** (1 / 3)
    return 5 * r**5


def emat_292():
    return 230 / (130 / 6.5)


def emat_296():
    x = 2 + 1e-7
    return (x**3 - 8) / (x**2 - 4)


def emat_297():
    k = 14 * 4 - 3 * 4**2
    return (14 - (14**2 - 12 * k) ** 0.5) / 6


def emat_298():
    return abs((3 - 4j) * (5 + 12j))


def emat_299():
    d = 120
    return 2 * d / (d / 40 + d / 60)


def emat_300():
    poly = [1]
    for _ in range(5):
        poly = [a * 3 + b for a, b in zip(poly + [0], [0] + poly)]
    return poly[3]


def emat_303():
    return 1560 / (8 * 15) * 10 * 18


def emat_304():
    d = _root(lambda d: 4 * d + 6 - 2.8 * (d + 6), 0, 60)
    return 4 * d - d


def emat_305():
    return 2 / (1 - (4 + 2) / 10)


def emat_306():
    return (0.18 * 45 - 0.12 * 45) / (0.30 - 0.12)


def emat_307():
    return (36 / 2 - 36 / 3) / 2


def emat_308():
    return _root(lambda t: 6 * t - (120 + 0.5 * t), 0, 60)


def emat_309():
    return sum(n for n in range(1, 200) if n % 7 == 0)


def emat_310():
    v, n = 85000, 0
    while v >= 40000:
        v, n = v * 0.85, n + 1
    return n


def emat_311():
    k = (7 * 2 + 1) / 3
    d = csqrt((3 * k - 1) ** 2 + 144 * 1)
    return (((-(3 * k - 1) + d) / 4) * ((-(3 * k - 1) - d) / 4)).real


def emat_312():
    return next(comb(6, r) * 2**r for r in range(7) if 2 * (6 - r) - r == 3)


def emat_313():
    x = -1
    return x**50 + 3 * x**21 - 5 * x**2 + 4


def emat_318():
    k = 40 / (5 * 2 * 6)
    return 96 / (k * 3 * 8)


def emat_319():
    return _root(lambda x: 0.6 * 2 + 0.8 * 3 + 0.9 * x - 0.81 * (5 + x), 0, 100)


def emat_320():
    return _root(lambda x: (x + 3) ** 2 - (x - 1) * (3 * x + 1), 2, 50)


def emat_321():
    return 3 * 0.3010 + 2 * 0.4771


def emat_322():
    return _root(lambda w: hypot(w, 2 * w + 3) - 17, 0, 17)


def emat_323():
    return ((10 + 5j) / (2 - 1j)).imag


def emat_324():
    a = _root(lambda a: 4 * a + 6 * (2 * a) - 48, 0, 48)
    d = 2 * a
    assert abs((a + d) ** 2 - a * (a + 4 * d)) < 1e-6
    return d


def emat_325():
    filled, t, dt = 0.0, 0.0, 1e-5
    while filled < 1:
        filled += (1 / 6 + 1 / 9 - (1 / 12 if t >= 1 else 0)) * dt
        t += dt
    return t


def emat_326():
    return (200 + 250) / (72 / 3.6 - 54 / 3.6)


def emat_327():
    return comb(7, 4) - 2 * comb(7, 3)


def emat_328():
    z = 2 * cexp(1j * radians(15))
    return (z**4 + 16 / z**2).real


def emat_330():
    d = sqrt(36 - 16)
    return ((6 + d) / 2) ** 3 + ((6 - d) / 2) ** 3
