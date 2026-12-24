"""Recomputes each problem of Civil mock board 3, CMST items 001-038, from its givens."""
from math import atan, acos, cos, degrees, exp, hypot, log, log10, pi, radians, sin, sqrt, tan


def _simpson(f, a, b, n=2000):
    h = (b - a) / n
    return h / 3 * sum((1 if i in (0, n) else 4 if i % 2 else 2) * f(a + i * h) for i in range(n + 1))


def _rk4(f, y, t1, n=4000):
    t, h = 0.0, t1 / n
    for _ in range(n):
        k1 = f(t, y)
        k2 = f(t + h / 2, [a + h * b / 2 for a, b in zip(y, k1)])
        k3 = f(t + h / 2, [a + h * b / 2 for a, b in zip(y, k2)])
        k4 = f(t + h, [a + h * b for a, b in zip(y, k3)])
        y = [a + h * (b + 2 * c + 2 * d + e) / 6 for a, b, c, d, e in zip(y, k1, k2, k3, k4)]
        t += h
    return y


def _bisect(f, lo, hi):
    for _ in range(100):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if f(lo) * f(mid) > 0 else (lo, mid)
    return (lo + hi) / 2


def _solve2(a, b, c, d, e, f):
    """a x + b y = e, c x + d y = f."""
    det = a * d - b * c
    return (e * d - b * f) / det, (a * f - e * c) / det


def cmst_b03_001():
    z = lambda x, y: 150 + 0.02 * x - 0.0004 * x * x - 0.001 * y * y
    grade = lambda th: (z(200 + 1e-4 * cos(th), 50 + 1e-4 * sin(th)) - z(200, 50)) / 1e-4
    best = max((k * 2 * pi / 36000 for k in range(36000)), key=grade)
    return degrees(_bisect(lambda p: grade(best + p) - 0.08, 0, pi / 2))


def cmst_b03_002():
    area = lambda x: sqrt(3) / 4 * (4 * sqrt(max(0, 1 - x * x / 9)))**2
    return _simpson(area, -3, 3)


def cmst_b03_003():
    y = lambda x: 60 - x * x / 400
    # steepest slope from the instrument to any ground point sets the horizon
    slope = max((y(x / 100) - 35) / (x / 100 + 150) for x in range(-14000, 14001))
    return 35 + slope * 300


def cmst_b03_004():
    def left(m):
        return _simpson(lambda x: 6 * x - x * x - m * x, 0, 6 - m)
    total = _simpson(lambda x: 6 * x - x * x, 0, 6)
    return _bisect(lambda m: left(m) - total / 2, 0.01, 5.9)


def cmst_b03_005():
    return _simpson(lambda t: (12 + 6 * cos(t))**2 / 2, 0, 2 * pi)


def cmst_b03_006():
    pos = lambda t: _rk4(lambda _, s: [s[1], 9.81 * s[0] / 5.0], [1.0, 0.0], t, 500)[0]
    return _bisect(lambda t: pos(t) - 5.0, 0.1, 5)


def cmst_b03_007():
    f = lambda _, s: [-12 * s[0] / 600, 12 * s[0] / 600 - 12 * s[1] / 300]
    s, best, h = [30.0, 0.0], 0.0, 0.05
    for _ in range(4000):
        s = _rk4(f, s, h, 1)
        best = max(best, s[1])
    return best


def cmst_b03_008():
    # t = x - 1
    return _rk4(lambda t, s: [s[1], ((1 + t) * s[1] + 3 * s[0]) / (1 + t)**2], [2.0, 2.0], 1.0)[0]


def cmst_b03_009():
    # y - x y' = 3 y
    return _rk4(lambda t, s: [(s[0] - 3 * s[0]) / (2 + t)], [9.0], 4.0)[0]


def cmst_b03_010():
    f = lambda t, s: [s[1], 40 * sin(4 * t) - 4 * s[1] - 20 * s[0]]
    s, peak, h = [0.0, 0.0], 0.0, 0.002
    for k in range(6000):
        t = k * h
        s = _rk4(lambda u, v: f(t + u, v), s, h, 1)
        if t > 8:
            peak = max(peak, abs(s[0]))
    return peak


def cmst_b03_011():
    n = 1200
    hit = 0
    for i in range(n):
        for j in range(n):
            a, b = (i + 0.5) * 60 / n, (j + 0.5 + 0.0007) * 60 / n
            hit += (0 < b - a < 20) or (0 < a - b < 10)
    return 100 * hit / n**2


def cmst_b03_012():
    # exactly two failures in the first nine cores, then a failure
    dist = [1.0]
    for _ in range(9):
        dist = [0.8 * (dist[k] if k < len(dist) else 0) + 0.2 * (dist[k - 1] if k else 0)
                for k in range(len(dist) + 1)]
    return 100 * dist[2] * 0.2


def cmst_b03_013():
    def stats_sq(n, m, s):
        return (n - 1) * s * s + n * m * m, n * m
    q1, t1 = stats_sq(12, 30.0, 2.0)
    q2, t2 = stats_sq(18, 34.0, 3.0)
    return sqrt((q1 + q2 - (t1 + t2)**2 / 30) / 29)


def cmst_b03_014():
    mu, sd = 200 * 0.10, sqrt(200 * 0.10 * 0.90)
    z = (25 + 0.5 - mu) / sd
    return 100 * (0.5 - _simpson(lambda u: exp(-u * u / 2) / sqrt(2 * pi), 0, z))


def cmst_b03_015():
    return 27.4 - 2.353 * 4.0 / sqrt(4)


def cmst_b03_016():
    worst = max(2 / (1 + k / 1000)**3 for k in range(2001))
    n = 1
    while 2**3 * worst / (12 * n * n) > 0.0005:
        n += 1
    return n


def cmst_b03_017():
    # two cubics, unknowns found from value, slope and curvature conditions at the knot
    # left: a x^3 + c x (natural end); right: the mirror form in u = 4 - x
    # 8a + 2c = 3 ; 8b + 2d + 2 = 3 ; slopes 12a + c = -(12b + d + slope) ; curvature 12a = 12b
    def resid(a):
        c = (3 - 8 * a) / 2
        d = (1 - 8 * a) / 2          # right: 2 + b u^3 + d u, with b = a
        return (12 * a + c) + (12 * a + d)
    a = _bisect(resid, -5, 5)
    return a + (3 - 8 * a) / 2


def cmst_b03_020():
    a, b = _solve2(5, 25, 10, 100, 151 - 120, 174 - 120)   # fit 120 + a t + b t^2
    return a


def cmst_b03_021():
    d = lambda t: -(12 * t * tan(radians(30))) + 9.81 * t * t / 2
    t = _bisect(d, 0.1, 10)
    return hypot(12 * t, 9.81 * t * t / 2)


def cmst_b03_022():
    dm, v = 60.0, 2.5
    return (dm * v) * v


def cmst_b03_023():
    i1 = 10**(94 / 10)
    return 10 * log10(4 * i1 * (5 / 20)**2)


def cmst_b03_024():
    v = sqrt(2 * (0.60 * 9.81) * 12)
    px = (1500 + 2500) * v * cos(radians(40))
    return px / 1500 * 3.6


def cmst_b03_025():
    c = 343.0
    v = _bisect(lambda v: 520 * (c - v) - 430 * (c + v), 0, 300)
    return v * 3.6


def cmst_b03_026():
    resale = [600000, 450000, 320000, 220000]
    oper = [100000, 160000, 240000, 350000]
    best = []
    for n in range(1, 5):
        pw = 900000 + sum(oper[k] / 1.1**(k + 1) for k in range(n)) - resale[n - 1] / 1.1**n
        best.append(pw / sum(1.1**-k for k in range(1, n + 1)))
    return min(best)


def cmst_b03_027():
    dep = 2000000 / 5
    flow = 900000 - 0.25 * (900000 - dep)
    pw = -2000000 + sum(flow / 1.1**k for k in range(1, 6))
    return pw / sum(1.1**-k for k in range(1, 6))


def cmst_b03_028():
    bal = 300000.0
    while bal * 1.03 > 13000:
        bal = bal * 1.03 - 13000
    return bal * 1.03


def cmst_b03_029():
    got = 1 - 0.18 * 6 / 12
    return 100 * ((1 / got)**(12 / 6) - 1)


def cmst_b03_031():
    I = radians(40)
    # line through the PI at deflection I, shifted 8 m normal to itself; intersect with y = 0
    nx = sin(I)
    return 8 / nx


def cmst_b03_032():
    gc = (0.04 * 60 - 0.02 * 100) / 160
    def elev(x):
        if x <= 60:
            return 0.04 * x + (gc - 0.04) * x * x / 120
        u = 160 - x                                   # measured back from the PT
        return 0.4 + 0.02 * u + (-gc - 0.02) * u * u / 200
    return max((k / 100 for k in range(16001)), key=elev)


def cmst_b03_033():
    s, c = lambda a: sin(radians(a)), lambda a: cos(radians(a))
    lat = 200 * c(45) + 242 * c(220)
    dep = 200 * s(45) + 242 * s(220)
    bc, _ = _solve2(c(125), c(320), s(125), s(320), -lat, -dep)
    return bc


def cmst_b03_034():
    true = (8 + 10 / 60) + (1 + 30 / 60)
    return true - (-45 / 60)


def cmst_b03_035():
    flying = 0.152 * 10000
    r_top, d = 92.0, 6.0
    r_base = r_top - d
    # similar triangles: r_top / r_base = H / (H - h)
    return flying - flying * r_base / r_top


def cmst_b03_036():
    k = 800 * (5.2 - (2.4 + 0.6) / 2) / 7
    length = lambda s: 7 * s * s / (800 * 3.7) if s <= 200 else 2 * s - k
    return _bisect(lambda s: length(s) - 200, 201, 1000)


def cmst_b03_037():  # largest share of stockpile A within all limits
    sieves = [(100, 60, 70, 90), (85, 15, 44, 62), (11, 2, 4.0, 7.5)]
    ok = [p for p in range(1001)
          if all(lo <= b + (a - b) * p / 1000 <= hi for a, b, lo, hi in sieves)]
    return max(ok) / 10


def cmst_b03_038():
    stop = lambda v: 2.5 * v + v * v / (2 * 3.4)
    da = stop(50 / 3.6)
    db = _bisect(lambda y: 10 + (y - 0) * 15 / da - y, 0, 100)
    return 3.6 * _bisect(lambda v: stop(v) - db, 0, 100)
