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


def emat_b01_051():
    return _root(lambda x: log(x, 2) + log(x, 4) + log(x, 8) - 11, 1, 1000)


def emat_b01_052():
    def det(k):
        a = [[1, 2, 3], [2, k, 7], [3, 7, 10]]
        return sum((-1)**sum(p[i] > p[j] for i in range(3) for j in range(i + 1, 3)) * a[0][p[0]] * a[1][p[1]] * a[2][p[2]] for p in itertools.permutations(range(3)))
    return _root(det, -20, 40)


def emat_b01_054():
    g = lambda a: _quad(lambda t: 325 * sin(t), a, pi) / pi - 150
    return degrees(_root(g, 0, pi))


def emat_b01_055():
    return _quad(lambda h: 1 / (0.004 * sqrt(h)), 1, 4) / 60


def emat_b01_056():
    return _root(lambda p: 40**2 - 4 * p * 5, 1, 1000)


def emat_b01_058():
    f = lambda x: (x - 2)**2
    a, b, g = 0.0, 5.0, (sqrt(5) - 1) / 2
    for _ in range(2):
        p, q = b - g * (b - a), a + g * (b - a)
        a, b = (a, q) if f(p) < f(q) else (p, b)
    return (a + b) / 2


def emat_b01_059():
    roots = []
    for k in (1, 2):
        lo, hi = (k - 0.5) * pi / 2, (k + 0.5) * pi / 2
        roots.append(_root(lambda w: sin(2 * w), lo, hi)**2)
    return roots[1]


def emat_b01_060():
    A = pi + atan(3 / 4)
    B = acos(-5 / 13)
    return cos(A + B)


def emat_b01_062():
    xs, ys = [1.0, 1.2, 1.4], [2.718, 3.320, 4.055]
    def p(x):
        return sum(y * math.prod((x - b) / (a - b) for b in xs if b != a) for a, y in zip(xs, ys))
    return _d(p, 1.0)


def emat_b01_063():
    return _max(lambda x: 100 * x / (100 * x + 0.6 + 1.5 * x * x), 0.05, 2)


def emat_b01_064():
    return sqrt(9e10 + 12e5) - 3e5


def emat_b01_065():
    return _quad(lambda x: sqrt(sin(x)) / (sqrt(sin(x)) + sqrt(max(cos(x), 0))), 0, pi / 2)


def emat_b01_066():
    h, y0 = 0.5, 1.0
    return _root(lambda y: y - y0 + 2 * h * y**2, 0, 1)


def emat_b01_067():
    lam = 1 / 1000
    return _quad(lambda t: 1 - (1 - exp(-lam * t))**2, 0, 40000, 40000)


def emat_b01_068():
    return _d(lambda x: x**x, 2)


def emat_b01_069():
    x = lambda t: 2 * (t - sin(t))
    y = lambda t: 2 * (1 - cos(t))
    return _quad(lambda t: y(t) * _d(x, t), 0, 2 * pi)


def emat_b01_070():
    def var(x):
        d = [68, 72, 75, x]
        m = sum(d) / 4
        return sum((v - m)**2 for v in d) / 3 - 30
    return _root(var, 75, 120)


def emat_b01_071():
    b = 'R' * 5 + 'Y' * 4 + 'B' * 3
    s = list(itertools.combinations(b, 3))
    return sum(len(set(c)) == 3 for c in s) / len(s)


def emat_b01_072():
    return (518 - 482) / 2 / (1.96 / sqrt(49))


def emat_b01_073():
    return 0.5 * (erf((25.03 - 25) / 0.02 / sqrt(2)) - erf((24.96 - 25) / 0.02 / sqrt(2)))


def emat_b01_075():
    def p(lat, lon):
        a, b = radians(lat), radians(lon)
        return (cos(a) * cos(b), cos(a) * sin(b), sin(a))
    u, v = p(60, 20), p(60, 140)
    return 6371 * 2 * asin(math.dist(u, v) / 2)


def emat_b01_076():
    return _quad(lambda x: x / sqrt(2 * x + 1), 0, 4)


def emat_b01_077():
    return (-3)**2 * (40 - 6**2)


def emat_b01_078():
    return (412 - 396) / hypot(12 / sqrt(36), 9 / sqrt(27))


def emat_b01_079():
    return _quad(lambda x: x * (3 + 0.5 * x), 0, 4) / _quad(lambda x: 3 + 0.5 * x, 0, 4)


def emat_b01_081():
    return 10 * _quad(lambda t: exp(-t / 2000) / 2000, 1000, 60000, 6000)


def emat_b01_082():
    return _ode(lambda x, y: [y[0] * (1 - y[0] / 10)], [2.0], 0, 3)[0]


def emat_b01_083():
    a = (1, _d(lambda x: x**2, 1)); b = (1, _d(lambda x: x**3, 1))
    return degrees(acos((a[0] * b[0] + a[1] * b[1]) / (hypot(*a) * hypot(*b))))


def emat_b01_084():
    return sum(abs(p.index(0) - p.index(1)) != 1 for p in itertools.permutations(range(7)))


def emat_b01_085():
    A, x = [[5, 2], [2, 1]], [1, 1]
    Ax = [sum(a * v for a, v in zip(row, x)) for row in A]
    return sum(a * b for a, b in zip(x, Ax)) / sum(v * v for v in x)


def emat_b01_086():
    return -sqrt(0.81)


def emat_b01_088():
    return _ode(lambda x, y: [y[1], 2 * exp(-x) - 2 * y[1] - y[0]], [0.0, 0.0], 0, 2)[0]


def emat_b01_089():
    return _root(lambda X: _quad(lambda x: 200 / (1 + x)**2, 0, X) - 150, 0.01, 20)


def emat_b01_090():
    return (lambda f: f(_max(f, 0, pi)))(lambda t: 9 * cos(t) + 40 * sin(t) + 7)


def emat_b01_091():
    return _root(lambda y: 2 * hypot(3, y) - 10, 0, 10)


def emat_b01_092():
    return _root(lambda x: 0.3 * (40 - x) + 0.5 * x - 0.36 * 40, 0, 40)


def emat_b01_093():
    x = y = 0.0
    for _ in range(3):
        x, y = (9 - y) / 4, (16 - 2 * x) / 5
    return x


def emat_b01_094():
    return 2 * pi * _quad(lambda x: (3 - x) * (4 - x * x), 0, 2)


def emat_b01_095():
    slope = 36
    return 4 * _quad(lambda t: sqrt(max(slope - (sqrt(slope) * sin(t))**2, 0) / 4) * sqrt(slope) * cos(t), 0, pi / 2)


def emat_b01_096():
    return _d(lambda t: hypot(3 - 60 * t, 4 + 40 * t), 0, 1e-6)


def emat_b01_097():
    return next(n for n in range(1, 500) if 1 - 0.98**n > 0.5)


def emat_b01_099():
    x, y, h = 0.0, 1.0, 0.2
    f = lambda x, y: x + y**2
    d1 = f(x, y)
    d2 = _d(lambda t: f(x + t, y + d1 * t), 0.0)
    return y + h * d1 + h**2 / 2 * d2
