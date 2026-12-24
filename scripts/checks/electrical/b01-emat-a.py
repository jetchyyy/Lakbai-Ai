import math, cmath, itertools
from math import *


def _quad(f, a, b, n=2000):
    h = (b - a) / n
    return (f(a) + f(b) + sum((4 if k % 2 else 2) * f(a + k * h) for k in range(1, n))) * h / 3


def _d(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)


def _d2(f, x, h=1e-4):
    return (f(x + h) - 2 * f(x) + f(x - h)) / h ** 2


def _root(f, a, b):
    fa = f(a)
    for _ in range(100):
        m = (a + b) / 2
        fm = f(m)
        if (fm > 0) == (fa > 0):
            a, fa = m, fm
        else:
            b = m
    return (a + b) / 2


def _max(f, a, b):
    for _ in range(200):
        p, q = a + (b - a) / 3, b - (b - a) / 3
        if f(p) < f(q):
            a = p
        else:
            b = q
    return (a + b) / 2


def _ode(f, y, t0, t1, n=2000):
    h = (t1 - t0) / n
    t = t0
    for _ in range(n):
        k1 = f(t, y)
        k2 = f(t + h / 2, [v + h / 2 * k for v, k in zip(y, k1)])
        k3 = f(t + h / 2, [v + h / 2 * k for v, k in zip(y, k2)])
        k4 = f(t + h, [v + h * k for v, k in zip(y, k3)])
        y = [v + h / 6 * (a + 2 * b + 2 * c + d) for v, a, b, c, d in zip(y, k1, k2, k3, k4)]
        t += h
    return y


def emat_b01_001():
    return _quad(lambda t: 9 - (t - 3)**2, 0, 6) / 6


def emat_b01_002():
    p = [(-5, 0), (-1, 1), (7, 2)]
    return sum(x * math.prod((0 - yj) / (yi - yj) for j, (yj, _) in enumerate(p) if j != i) for i, (yi, x) in enumerate(p))


def emat_b01_003():
    y = lambda x: exp(-3 * x) * cos(4 * x)
    x1, x2 = 0.3, 0.9
    r = [(_d(y, x), y(x), -_d2(y, x)) for x in (x1, x2)]
    det = r[0][0] * r[1][1] - r[0][1] * r[1][0]
    return (r[0][0] * r[1][2] - r[0][2] * r[1][0]) / det


def emat_b01_005():
    return _ode(lambda x, y: [6 * x**2 / (2 * y[0] + 3)], [1.0], 0, 2)[0]


def emat_b01_006():
    return 0.5 * erfc((28 - 27) / (2 / sqrt(16)) / sqrt(2))


def emat_b01_007():
    x = 4.0
    for _ in range(2):
        x = x - (x**3 - 20) / _d(lambda t: t**3 - 20, x)
    return x


def emat_b01_008():
    return 4.8 / (1 - 3.84 / 4.8)


def emat_b01_009():
    return (50 - (20 - 12)) / 50


def emat_b01_010():
    return _quad(lambda s: 9.81 * (1.5 + s) * 2 * s, 0, 2)


def emat_b01_012():
    x = 10 / 3
    return abs(6 * x + 8 * 0 + 25) / hypot(6, 8)


def emat_b01_013():
    return sqrt(1000 / (pi * _quad(lambda x: (x * (6 - x))**2, 0, 6)))


def emat_b01_015():
    x = 1e-4
    return (expm1(3 * x) - 3 * x) / (x * sin(2 * x))


def emat_b01_016():
    s = list(itertools.combinations(range(12), 4))
    return sum(1 for c in s if sum(x < 3 for x in c) == 1) / len(s)


def emat_b01_017():
    n, a, b = 0, 0.0, 8.0
    while (b - a) / 2 > 0.01:
        b = (a + b) / 2
        n += 1
    return 2 + n


def emat_b01_018():
    s = lambda t: _d(lambda u: u**3 - u, t) / _d(lambda u: u**2 + 1, t)
    return _d(s, 1, 1e-3) / _d(lambda u: u**2 + 1, 1)


def emat_b01_019():
    g = lambda t: 4 / sin(t) + 1.5 / cos(t)
    t = _max(lambda t: -g(t), 0.05, 1.5)
    return g(t)


def emat_b01_021():
    def g(a, b, x):
        return 2 * x**3 + a * x**2 + b * x - 6
    c1, c2 = 20 - g(0, 0, 2), -g(0, 0, -3)
    det = 4 * (-3) - 2 * 9
    return (c1 * (-3) - 2 * c2) / det


def emat_b01_022():
    return 35 * tan(radians(47.5)) - 35 * tan(radians(40))


def emat_b01_023():
    p = {(0, 0): .4, (0, 1): .2, (1, 0): .1, (1, 1): .3}
    mx = sum(x * v for (x, y), v in p.items())
    my = sum(y * v for (x, y), v in p.items())
    return sum((x - mx) * (y - my) * v for (x, y), v in p.items())


def emat_b01_024():
    return log(2.5) / log(1 + 6 / 100)


def emat_b01_025():
    f = lambda t: _ode(lambda s, y: [(1500 - 25 * (y[0] - 30)) / 200000], [30.0], 0, t, 400)[0] - 70
    return _root(f, 100, 30000) / 3600
