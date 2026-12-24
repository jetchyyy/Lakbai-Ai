"""Recomputes each problem of Civil mock board 1, CMST items 001-038, from its givens."""
from math import acos, atan, comb, cos, pi, radians, sin, sqrt


def _simpson(f, a, b, n=400):
    h = (b - a) / n
    return h / 3 * sum((1 if i in (0, n) else 4 if i % 2 else 2) * f(a + i * h) for i in range(n + 1))


def _rk4(f, x, y, x1, n=2000):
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


def cmst_b01_001():  # barge speed, m/s (central difference of the horizontal distance)
    h, s, rate, dt = 5.0, 13.0, 0.60, 1e-5
    x = lambda t: sqrt((s - rate * t)**2 - h**2)
    return (x(-dt) - x(dt)) / (2 * dt)


def cmst_b01_016():  # cheapest radius, m (ternary search on cost)
    v = 50
    cost = lambda r: (5000 + 2000) * pi * r**2 + 3000 * 2 * pi * r * v / (pi * r**2)
    lo, hi = 0.2, 6.0
    for _ in range(200):
        a, b = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        lo, hi = (lo, b) if cost(a) < cost(b) else (a, hi)
    return (lo + hi) / 2


def cmst_b01_023():  # pumping work, kJ
    return _simpson(lambda y: 9.81 * pi * (2.0 * y / 5.0)**2 * (5.0 - y), 0, 4.0)


def cmst_b01_009():  # circumradius abc/4K, m
    a, b, c = 8, sqrt(6**2 + 6**2), sqrt(2**2 + 6**2)
    area = 8 * 6 / 2
    return a * b * c / (4 * area)


def cmst_b01_030():  # washer volume about y = -1, m^3
    return pi * _simpson(lambda x: (x + 1)**2 - (x**2 / 4 + 1)**2, 0, 4)


def cmst_b01_006():  # time to 90% of terminal speed, s
    m, w, c = 2.0, 14.0, 8.0
    target = 0.9 * w / c
    v = lambda t: _rk4(lambda _, u: (w - c * u) / m, 0, 0.0, t, 400)
    return _bisect(lambda t: v(t) - target, 0.01, 2.0)


def cmst_b01_024():  # logistic population, thousands
    cap, p0, p1 = 200.0, 40.0, 70.0
    end = lambda k, t: _rk4(lambda _, p: k * p * (1 - p / cap), 0, p0, t, 500)
    k = _bisect(lambda k: end(k, 10) - p1, 0.001, 0.5)
    return end(k, 25)


def cmst_b01_032():  # resonant oscillator at t = 0.5 s
    y, v, t, h = 0.0, 0.0, 0.0, 0.0005
    acc = lambda t, y: 12 * cos(3 * t) - 9 * y
    for _ in range(1000):
        k1y, k1v = v, acc(t, y)
        k2y, k2v = v + h * k1v / 2, acc(t + h / 2, y + h * k1y / 2)
        k3y, k3v = v + h * k2v / 2, acc(t + h / 2, y + h * k2y / 2)
        k4y, k4v = v + h * k3v, acc(t + h, y + h * k3y)
        y += h * (k1y + 2 * k2y + 2 * k3y + k4y) / 6
        v += h * (k1v + 2 * k2v + 2 * k3v + k4v) / 6
        t += h
    return y


def cmst_b01_015():  # block temperature at 4 h, deg C
    return _rk4(lambda t, temp: 0.50 * (20 + 2 * t - temp), 0, 35.0, 4.0)


def cmst_b01_037():  # y(2) on the solution curve through (1, 2)
    return _rk4(lambda x, y: -(3 * x * y + y**2) / (x**2 + x * y), 1.0, 2.0, 2.0)


def cmst_b01_004():  # flood risk, %
    return 100 * sum(comb(20, k) * (1 / 50)**k * (1 - 1 / 50)**(20 - k) for k in range(1, 21))


def cmst_b01_028():  # P(total > 368 t), %
    z = (368 - 16 * 22.0) / sqrt(16 * 2.0**2)
    phi = {0.50: 0.6915, 2.00: 0.9772}[round(z, 2)]
    return 100 * (1 - phi)


def cmst_b01_012():  # standard deviation of lane closures
    pmf = {0: 0.5, 1: 0.2, 2: 0.2, 3: 0.1}
    mean = sum(x * p for x, p in pmf.items())
    return sqrt(sum(p * (x - mean)**2 for x, p in pmf.items()))


def cmst_b01_020():  # exactly one defective, %
    return 100 * comb(4, 1) * comb(16, 4) / comb(20, 5)


def cmst_b01_034():  # r^2 = 1 - SSE/SST
    xs, ys = [2, 4, 6, 8, 10], [6, 7, 13, 11, 18]
    n = len(xs)
    b = (n * sum(x * y for x, y in zip(xs, ys)) - sum(xs) * sum(ys)) / (n * sum(x * x for x in xs) - sum(xs)**2)
    a = (sum(ys) - b * sum(xs)) / n
    sse = sum((y - a - b * x)**2 for x, y in zip(xs, ys))
    sst = sum((y - sum(ys) / n)**2 for y in ys)
    return 1 - sse / sst


def cmst_b01_026():  # Newton step for the system, Cramer's rule
    x, y = 1.5, 3.5
    f1, f2 = x**2 + y**2 - 16, x * y - 5
    a, b, c, d = 2 * x, 2 * y, y, x
    return y + (a * -f2 - c * -f1) / (a * d - b * c)


def cmst_b01_007():  # Richardson extrapolation
    coarse, fine = 45.20, 42.60
    return (4 * fine - coarse) / 3


def cmst_b01_018():  # two-point Gauss quadrature of 1/x on [1, 4]
    a, b, t = 1.0, 4.0, 1 / sqrt(3)
    return (b - a) / 2 * sum(1 / ((a + b) / 2 + (b - a) / 2 * s) for s in (-t, t))


def cmst_b01_035():  # one RK4 step
    return _rk4(lambda x, y: x - y**2, 0.0, 1.0, 0.5, n=1)


def cmst_b01_027():  # overturning speed, km/h
    track, height, radius, g = 1.80, 1.60, 60.0, 9.81
    return 3.6 * sqrt(radius * g * track / (2 * height))


def cmst_b01_010():  # hoist cable tension, kN
    m, v, s, friction, g = 900, 2.0, 2.5, 300, 9.81
    t = 2 * s / v  # uniform acceleration from rest
    return (m * (g + v / t) + friction) / 1000


def cmst_b01_036():  # load speed after the drop, m/s (kinematics from the equations of motion)
    md, k, r, m, torque, h, g = 150, 0.30, 0.40, 80, 25, 3.0, 9.81
    # load: m g - T = m a; drum: T r - torque = I a / r
    inertia = md * k**2
    a = (m * g - torque / r) / (m + inertia / r**2)
    return sqrt(2 * a * h)


def cmst_b01_005():  # wheel power, kW
    m, grade, mu, v, g = 15000, 0.06, 0.02, 30 / 3.6, 9.81
    th = atan(grade)
    return m * g * (sin(th) + mu * cos(th)) * v / 1000


def cmst_b01_017():  # final temperature, deg C
    cs, cw = 40 * 0.50, 120 * 4.186
    return (cs * 600 + cw * 25) / (cs + cw)


def cmst_b01_029():  # balance after 24 payments, pesos (month-by-month schedule)
    loan, i, n = 2_500_000, 0.12 / 12, 60
    payment = loan / sum((1 + i)**-k for k in range(1, n + 1))
    balance = loan
    for _ in range(24):
        balance = balance * (1 + i) - payment
    return balance


def cmst_b01_002():  # discounted payback, years
    cost, saving, i = 900_000, 180_000, 0.10
    return _bisect(lambda n: saving * (1 - (1 + i)**-n) / i - cost, 1, 30)


def cmst_b01_038():  # withdrawal that empties the fund, pesos
    i = 0.08
    pv_in = sum(50_000 * (1 + i)**-t for t in range(1, 6))
    return pv_in / sum((1 + i)**-t for t in range(9, 13))


def cmst_b01_011():  # book value at end of year 3, pesos
    cost, salvage, life = 1_200_000, 150_000, 6
    rate = 1 - (salvage / cost)**(1 / life)
    value = cost
    for _ in range(3):
        value -= rate * value
    return value


def cmst_b01_003():  # reciprocal levelling difference, m
    return ((2.410 - 1.625) + (1.730 - 0.905)) / 2


def cmst_b01_013():  # offset of C from AB, m
    base, a, b = 120.0, radians(62), radians(71)
    return base / (cos(a) / sin(a) + cos(b) / sin(b))


def cmst_b01_031():  # reverse-curve radius, m
    offset, run = 24.0, 120.0
    return _bisect(lambda r: 2 * r * sin(acos(1 - offset / (2 * r))) - run, 20, 1000)


def cmst_b01_025():  # earthwork, m^3 (integrate the true section area along the length)
    area = lambda x: (lambda d: d * (10.0 + 1.5 * d))(1.0 + 3.0 * x / 40)
    return _simpson(area, 0, 40)


def cmst_b01_008():  # combined stopping distance, m
    return sum(v / 3.6 * 2.5 + (v / 3.6)**2 / (2 * 9.81 * 0.35) for v in (60, 50))


def cmst_b01_033():  # highest speed, km/h
    radius, m = 200.0, 7.0
    s = 2 * radius * acos(1 - m / radius)
    v = _bisect(lambda v: v * 2.5 + v**2 / (2 * 9.81 * 0.35) - s, 1, 60)
    return 3.6 * v


def cmst_b01_022():  # 20-year ESALs, millions
    return sum(150_000 * 1.04**k for k in range(20)) / 1e6
