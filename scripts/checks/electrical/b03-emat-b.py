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


def emat_b03_051():
    return 500 - 500 * 0.8**2


def emat_b03_052():
    v = [1.0, 1.0]
    n = 0
    while v[1] / v[0] > 0.001:
        v = [8 * v[0], 6 * v[1]]
        n += 1
    return n


def emat_b03_053():
    return _root(lambda s: 2 + 1.5 * s - 4, 0, 2)


def emat_b03_055():
    a, b = 1 / 2000, 1 / 8000
    return _quad(lambda t: a * exp(-(a + b) * t), 0, 60000, 20000)


def emat_b03_056():
    return sum((1 + 3 * n) / 5**n for n in range(80))


def emat_b03_057():
    return sqrt(240**2 + 60**2 - 2 * 240 * 60 * cos(radians(135)))


def emat_b03_058():
    s = [(a, b) for a in range(1, 7) for b in range(1, 7) if a + b >= 9]
    return sum(6 in p for p in s) / len(s)


def emat_b03_059():
    return _ode(lambda x, y: [y[1], y[2], y[1]], [3.0, 1.0, 5.0], 0, 1)[0]


def emat_b03_061():
    return _root(lambda s: (500 - 505) / s + 1.96, 0.5, 20)


def emat_b03_062():
    return _max(lambda s: -(s * s / 16 + (100 - s)**2 / (4 * pi)), 0, 100)


def emat_b03_063():
    return _quad(lambda x: tan(x)**2, 0, pi / 4)


def emat_b03_064():
    return _ode(lambda x, y: [y[1], y[1] / x], [2.0, 4.0], 1, 3)[0]


def emat_b03_065():
    k = 1 / _quad(lambda x: x * (2 - x), 0, 2)
    m = _quad(lambda x: k * x * x * (2 - x), 0, 2)
    return _quad(lambda x: k * (x - m)**2 * x * (2 - x), 0, 2)


def emat_b03_066():
    a = 1.0
    b = (4 - sqrt(a))**2
    m = _d(lambda x: (4 - sqrt(x))**2, a)
    return (b - m * a) + (a - b / m)


def emat_b03_067():
    return _quad(lambda u: 2 * u / (1 + u), 0, 2)


def emat_b03_068():
    X, Y = [0, 1, 2], [log(v) for v in (2.0, 5.4, 14.8)]
    mx, my = sum(X) / 3, sum(Y) / 3
    return sum((x - mx) * (y - my) for x, y in zip(X, Y)) / sum((x - mx)**2 for x in X)


def emat_b03_069():
    f = lambda d: sin(radians(2 * d)) - cos(radians(d))
    return sum(d for d in range(360) if abs(f(d)) < 1e-9)


def emat_b03_070():
    a, b = (2, -1, 2), (3, 6, -2)
    c = (a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0])
    d = abs(sum(x*y for x, y in zip(a, b)))
    return degrees(atan2(hypot(*c), d))


def emat_b03_071():
    return _d(lambda t: sqrt(89 - 80 * cos(pi / 3 + 0.1 * t)), 0)


def emat_b03_072():
    return sum((a**2 + (a + 1)**2) / 2 for a in range(3)) - _quad(lambda x: x * x, 0, 3)


def emat_b03_074():
    return _quad(lambda x: x * x / (1 + x**6), 0, 1)


def emat_b03_076():
    fails = [100, 200, 400]
    loglik = lambda th: sum(-log(th) - t / th for t in fails) - 7 * 500 / th
    return _max(loglik, 50, 20000)


def emat_b03_077():
    return sum(k * (3 * n * n + 5 * n) for n, k in ((20, 1), (19, -1)))


def emat_b03_078():
    return 2 * pi * _quad(lambda f: sin(f) * 8 / 3, 0, pi / 6)


def emat_b03_079():
    return _root(lambda h: _d(lambda t: t**2 + 1e-9 / t, h, 1e-8), 1e-4, 1e-2)


def emat_b03_080():
    env = lambda t: abs(2 * sin((10 - 9) * t / 2))
    peaks = [i / 1000 for i in range(1, 15000) if env(i / 1000) >= env((i - 1) / 1000) and env(i / 1000) > env((i + 1) / 1000)]
    return peaks[1] - peaks[0]


def emat_b03_081():
    return abs(3 + 4 * cmath.exp(1j * acos(0.5)))


def emat_b03_082():
    s = list(itertools.product(range(12), repeat=4))
    return sum(len(set(x)) < 4 for x in s) / len(s)


def emat_b03_083():
    return (lambda f: f(_max(f, 0, 12)))(lambda y: (24 - 2 * y) * y * y)


def emat_b03_085():
    m = [((6 * cos(t) + 10) / 2, 3 * sin(t)) for t in (0, pi)]
    return math.dist(*m) / 2


def emat_b03_086():
    return max((1 / (l - 5) for l in (1, 4.2, 9)), key=abs)


def emat_b03_088():
    sp2 = (5 * 3**2 + 7 * 4**2) / (6 + 8 - 2)
    return (52 - 48) / sqrt(sp2 / 6 + sp2 / 8)


def emat_b03_089():
    e_one = 0
    for _ in range(2000):
        e_one = 1 + 5 / 6 * e_one
    e = 0
    for _ in range(2000):
        e = 1 + 4 / 6 * e + 2 / 6 * e_one
    return e


def emat_b03_090():
    p = 0.0
    for _ in range(100):
        p = p * exp(-30 / 30) + 20
    return p


def emat_b03_092():
    return (lambda m: m * (0.2 - m) / 2 * exp(0.2))(_max(lambda x: x * (0.2 - x), 0, 0.2))


def emat_b03_093():
    return _quad(lambda x: x**3 * exp(-2 * x), 0, 40, 4000)


def emat_b03_094():
    return _quad(lambda t: sin(t * t), 0, 0.01) / 0.01**3


def emat_b03_095():
    return _quad(lambda t: exp(-(t / 2000)**2), 0, 20000, 4000)


def emat_b03_096():
    r = (2.3 - 2.5) / (2.5 - 3.0)
    return 2.3 + (2.3 - 2.5) * r / (1 - r)


def emat_b03_097():
    n = 2000
    h = 1 / n
    y = []
    for i in range(n + 1):
        y.append(i * h - h * sum((i - k) * h * y[k] for k in range(1, i)))
    return y[-1]


def emat_b03_098():
    r = sqrt(5**2 - 3**2)
    return _quad(lambda x: pi * ((25 - x * x) - r * r), -3, 3)


def emat_b03_099():
    # x = u^2 removes the singularity
    return _quad(lambda u: 4 * log(u) if u > 1e-12 else 4 * log(1e-12), 0, 1, 200000)


def emat_b03_100():
    return cos(3 * acos(1 / 3))
