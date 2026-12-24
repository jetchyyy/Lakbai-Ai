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
    return _root(lambda c: _quad(lambda x: x**2, 0, c) - _quad(lambda x: x**2, 0, 4) / 2, 0, 4)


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
    x, y = 2, 10
    C = (y - x) / x**2
    return _d(lambda t: C * t**2 + t, x)


def emat_b01_006():
    p, n = 0.040, 150
    return p + 3 * sqrt(p * (1 - p) / n)


def emat_b01_007():
    A = [[4, 2, 2], [2, 10, 7], [2, 7, 21]]
    L = [[0.0] * 3 for _ in range(3)]
    for i in range(3):
        for j in range(i + 1):
            s = A[i][j] - sum(L[i][k] * L[j][k] for k in range(j))
            L[i][j] = sqrt(s) if i == j else s / L[j][j]
    return L[2][2]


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
    g = lambda y: _root(lambda x: x**3 + 2 * x + 1 - y, -5, 5)
    return _d(g, 4)


def emat_b01_016():
    s = list(itertools.combinations(range(12), 4))
    return sum(1 for c in s if sum(x < 3 for x in c) == 1) / len(s)


def emat_b01_017():
    e1, e2, e3 = 4.0e-2, 8.0e-3, 5.9e-4
    return log(e3 / e2) / log(e2 / e1)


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
    return _quad(lambda v: v / (2 + 0.02 * v**2), 0, 20)


def emat_b01_026():
    return sum((0.92 if a else 0.08) * (0.85 if b else 0.15) for a in (0, 1) for b in (0, 1) if a + b == 1)


def emat_b01_027():
    # x^2 + (x+1)^2 - 6x - 4(x+1) - 12 = 0
    a, b, c = 2, 2 - 6 - 4, 1 - 4 - 12
    return sqrt(b * b - 4 * a * c) / a * sqrt(2)


def emat_b01_029():
    A = [[6, 1, 1], [2, 9, 1], [1, 1, 3]]
    return max(A[i][i] + sum(abs(a) for j, a in enumerate(A[i]) if j != i) for i in range(3))


def emat_b01_030():
    return _root(lambda k: _quad(lambda x: k * x * x + 2, 0, 3) / 3 - 14, 0, 20)


def emat_b01_031():
    d = [.3, .5, .1, .4, .2]
    m = sum(d) / len(d)
    s = sqrt(sum((x - m)**2 for x in d) / (len(d) - 1))
    return m * sqrt(len(d)) / s


def emat_b01_032():
    return 100 * abs(22 / 7 - 3.14159265) / 3.14159265


def emat_b01_033():
    z = cmath.rect(2, radians(100))**3
    roots = [cmath.rect(abs(z)**(1/3), (cmath.phase(z) + 2 * pi * k) / 3) for k in range(3)]
    return next(r for r in roots if r.real > 0 and r.imag < 0).real


def emat_b01_035():
    a11, a12 = 6 * 2, 2
    a21, a22 = 3 * 2**2, 2 * 2
    return (0 * a22 - a12 * (-24)) / (a11 * a22 - a12 * a21)


def emat_b01_037():
    a = [1.0, 0.0, 0.0]
    for n in range(1, 5):
        a.append(a[n - 1] / ((n + 2) * (n + 1)))
    return a[6]


def emat_b01_038():
    v = lambda t: 10 * (exp(-2 * t) - exp(-5 * t))
    return v(_max(v, 0, 2))


def emat_b01_039():
    return _quad(lambda x: 40 / 0.025 * x, 0.025, 0.060)


def emat_b01_040():
    return _quad(lambda x: sqrt(3) / 4 * (2 * sqrt(max(0, 9 - x * x)))**2, -3, 3)


def emat_b01_041():
    d = .02; s = 1 - d
    return d * .95 * .95 / (d * .95 * .95 + s * .06 * .06)


def emat_b01_042():
    return sum(math.prod(0.9 if s else 0.1 for s in st) for st in itertools.product((0, 1), repeat=3) if sum(st) >= 2)


def emat_b01_043():
    return 2 * _root(lambda a: 64 / a**2 - 27 / (0.75 * a)**2 - 1, 0.5, 7.9)


def emat_b01_044():
    return 28 - ((25 - 1.8 * 12) + 1.8 * 15)


def emat_b01_045():
    x = 1.0
    for _ in range(3):
        x = 2 * exp(-x)
    return x


def emat_b01_047():
    a = cmath.rect(24, radians(90 - 25))
    b = cmath.rect(18, radians(-(90 - 70)))
    return abs(a - b)


def emat_b01_048():
    d = lambda x: hypot(x - 4, sqrt(x))
    return d(_max(lambda x: -d(x), 0, 8))


def emat_b01_049():
    return _ode(lambda t, y: [20 * exp(-3 * t) - 5 * y[0]], [0.0], 0, 0.4)[0]


def emat_b01_050():
    ratio = 8.0 / 2.0
    return _root(lambda z: exp(2 * pi * z / sqrt(1 - z * z)) - ratio, 1e-6, 0.99)
