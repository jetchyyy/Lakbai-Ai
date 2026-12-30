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
    return next(n for n in range(1, 200) if abs(3600 / n - 3600 / (n + 3) - 60) < 1e-9)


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
    def gap(k):
        x = k / 2  # root shared after subtracting the two equations
        return x * x - 7 * x + 2 * k
    return _root(gap, 1, 50)


def emat_331():
    return radians(150)


def emat_332():
    return _root(lambda h: hypot(h, 2.5) - 6.5, 0, 6.5)


def emat_333():
    return tan(acos(0.6))


def emat_334():
    return 80 * sin(radians(52))


def emat_335():
    return degrees(atan2(0.90, 7.2))


def emat_336():
    return 12 * sin(radians(75)) / sin(radians(40))


def emat_337():
    return 0.5 * 8 * 11 * sin(radians(30))


def emat_338():
    return 2 * pi * 0.60 * 135 / 360


def emat_339():
    return 2 * pi * 0.075 * 1750 / 60


def emat_345():
    return 25 * tan(radians(18)) + 1.6


def emat_346():
    return max(x for x in range(360) if abs(2 * cos(radians(x)) - 1) < 1e-9)


def emat_347():
    return sin(radians(75))


def emat_348():
    return pi * 1.2**2 * 80 / 360


def emat_349():
    return degrees(atan2(90, 120))


def emat_350():
    return 27 * tan(atan(6.0 / 4.5))


def emat_351():
    return (180 * cexp(1j * 377 * 0.002)).imag


def emat_352():
    a = radians(37)
    return sin(a) ** 2 + cos(a) ** 2 + tan(pi / 4)


def emat_353():
    return 12 / cos(radians(90 - 65))


def emat_354():
    return _root(lambda h: h / tan(radians(42)) + h / tan(radians(58)) - 500, 0, 2000)


def emat_355():
    x = _root(lambda x: sin(x) + cos(x) - 1.2, 0, pi / 4)
    return sin(2 * x)


def emat_356():
    return 180 - degrees(asin(12 * sin(radians(36)) / 9))


def emat_357():
    return degrees(acos((7**2 + 9**2 - 12**2) / (2 * 7 * 9)))


def emat_358():
    return abs(40 + 60 * cexp(1j * radians(70)))


def emat_359():
    return max(x for x in range(360) if abs(2 * sin(radians(x)) ** 2 - sin(radians(x)) - 1) < 1e-9)


def emat_360():
    leg1 = 40 * cexp(1j * radians(90 - 60))
    leg2 = 70 * cexp(1j * radians(-60))
    return abs(leg1 + leg2)


def emat_361():
    t = atan(2.4) + pi
    return sin(t) + cos(t)


def emat_362():
    return max(100 * sin(radians(x / 10)) + 100 * cos(radians(x / 10)) for x in range(3600))


def emat_363():
    return radians(90 + 90 + 60 - 180) * 10**2


def emat_365():
    return 25 * 60 * 1.852


def emat_366():
    return degrees(15 / 12)


def emat_367():
    return hypot(0.45 / tan(radians(30)), 0.45)


def emat_370():
    return degrees(atan(40 / 50) - atan(40 / 100))


def emat_372():
    return 30 - 40 * tan(radians(20))


def emat_373():
    return cos(atan(0.75))


def emat_374():
    a, b = radians(32), radians(38)
    return _root(lambda h: (h / tan(a)) ** 2 - (h / tan(b)) ** 2 - 60**2, 1, 500)


def emat_375():
    a, b = radians(40), radians(50)
    # angle between the position vectors of the leg ends about the right-angle vertex
    p, q = (cos(a), sin(a), 0), (cos(b), 0, sin(b))
    return degrees(acos(sum(x * y for x, y in zip(p, q))))


def emat_376():
    # vertex at the origin; where the bisector ray meets the line joining the two side ends
    p, q = 6 + 0j, 9 * cexp(1j * radians(80))
    u = cexp(1j * radians(40))
    cross = lambda a, b: a.real * b.imag - a.imag * b.real
    return cross(p, q - p) / cross(u, q - p)


def emat_377():
    a, b, c = 50, 60, 70
    angle = acos((a * a + b * b - c * c) / (2 * a * b))
    return c / (2 * sin(angle))


def emat_378():
    da, db = (sin(radians(40)), cos(radians(40))), (-sin(radians(50)), cos(radians(50)))
    det = da[0] * -db[1] + db[0] * da[1]
    return 20 * -db[1] / det


def emat_379():
    return max(3 * sin(x / 10000) ** 2 + 4 * sin(x / 10000) * cos(x / 10000) for x in range(31416))
