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


def emat_b03_001():
    return 0.5 * erfc(10 / (1.5 * sqrt(20)) / sqrt(2))


def emat_b03_002():
    p = list(itertools.permutations(range(4)))
    return sum(all(a != i for i, a in enumerate(x)) for x in p) / len(p)


def emat_b03_003():
    return _quad(lambda x: x * 2 * x / 144, 0, 12)


def emat_b03_004():
    return (lambda A: A(_max(A, 0, pi / 2)))(lambda t: (10 + 10 * cos(t)) * 10 * sin(t))


def emat_b03_005():
    a, b, c, d = 20, 30, 50, 70
    cb = (a*a + b*b - c*c - d*d) / (2 * (a*b + c*d))
    return 0.5 * (a*b + c*d) * sqrt(1 - cb*cb)


def emat_b03_006():
    return next(n for n in range(1, 50) if abs(((3**0.5 + 1j)**n).imag) < 1e-6 and ((3**0.5 + 1j)**n).real < 0)


def emat_b03_008():
    p = 26 / 300
    return (18 / 150 - 8 / 150) / sqrt(p * (1 - p) / 150 + p * (1 - p) / 150)


def emat_b03_009():
    pts = [_root(lambda x: abs(x - 6) - 2 * abs(x), 0, 6), _root(lambda x: abs(x - 6) - 2 * abs(x), -20, 0)]
    return abs(pts[0] - pts[1]) / 2


def emat_b03_010():
    return _d(lambda t: cos(t)**2 * exp(2 * t) + exp(6 * t), 0)


def emat_b03_011():
    return max(P * (4 - P) for P in [i / 1000 for i in range(0, 4001)])


def emat_b03_012():
    return _quad(lambda t: 2 * pi * (7 + 3 * cos(t)) * 3, 0, 2 * pi)


def emat_b03_013():
    return 0.6 * sqrt(18 - 2) / sqrt(1 - 0.6**2)


def emat_b03_014():
    # y = (34 - 8x) / 6 in x^2 + y^2 = 25
    a, b, c = 36 + 64, -2 * 34 * 8, 34**2 - 36 * 25
    return sqrt(b*b - 4*a*c) / a * hypot(1, 8 / 6)


def emat_b03_016():
    return _ode(lambda y, x: [(x[0] + 2 * y * y) / y], [3.0], 1, 2)[0]


def emat_b03_017():
    r = lambda t: 2 * (1 + cos(t))
    return _d(lambda t: r(t) * sin(t), pi / 2) / _d(lambda t: r(t) * cos(t), pi / 2)


def emat_b03_018():
    return _quad(lambda V: 500 * (2 / V)**1.4, 2, 6)


def emat_b03_019():
    v = [1.0, 1.0]
    for _ in range(2):
        v = [-v[1] / 4, -2 * v[0] / 5]
    return sqrt(abs(v[0]))


def emat_b03_020():
    return sum(1 / (1 + x**3) for x in (0.5, 1.5)) * 1.0


def emat_b03_021():
    return _quad(lambda y: 1 / (1 + y * y), 1, 2000) + atan(1 / 2000)


def emat_b03_022():
    return _max(lambda x: atan(5 / x) - atan(2 / x), 0.1, 20)


def emat_b03_023():
    return _quad(lambda y: pi * (9 - y * y), -3, -1)


def emat_b03_024():
    p = lambda t: (100 * sin(t) + 30 * sin(3 * t)) * (8 * sin(t - pi / 3) + 2 * sin(3 * t))
    return _quad(p, 0, 2 * pi) / (2 * pi)


def emat_b03_025():
    # y1, y2: -3 y1 + y2 = 0 and y1 - 3 y2 = -1
    det = (-3) * (-3) - 1 * 1
    y2 = ((-3) * (-1) - 1 * 0) / det
    return y2


def emat_b03_026():
    return _quad(lambda x: _quad(lambda y: x + y, 0, 1 - x, 50), 0, 1, 200)


def emat_b03_027():
    rolls = list(itertools.product(range(1, 7), repeat=3))
    return sum(max(r) == 5 for r in rolls) / len(rolls)


def emat_b03_028():
    # y(8) is linear in the unknown slope; choose the slope that removes the growing term
    f = lambda s: _ode(lambda x, y: [y[1], y[1] + 6 * y[0]], [5.0, s], 0, 4)[0]
    return -f(0) / (f(1) - f(0))


def emat_b03_029():
    return _root(lambda t: 2 * 2**(-t / 3) - 2**(-t / 6), 0.1, 30)


def emat_b03_030():
    return _d(lambda x: _quad(lambda t: (x - t) * t * t, 0, x) + _quad(lambda t: t, x, x * x), 2)


def emat_b03_031():
    return 1 + 1.2 * ((14 - 2 * 2) / 5 - 1)


def emat_b03_032():
    return 8 * _quad(lambda r: r**4, 0, 0.2) / _quad(lambda r: r**2, 0, 0.2)


def emat_b03_033():
    h = 0.05
    g = lambda x: (log(cos(x)) + x * x / 2) / x**4
    return (4 * g(h / 2) - g(h)) / 3


def emat_b03_034():
    xs, ys = [0, 1, 2, 4], [1, 2, 11, 77]
    return sum(y * math.prod((3 - b) / (a - b) for b in xs if b != a) for a, y in zip(xs, ys))


def emat_b03_035():
    return _root(lambda c: c * c - 4 * 2 * 50, 0, 100)


def emat_b03_036():
    return _quad(lambda h: pi * (h / 2)**2 / (0.01 * sqrt(h)), 1e-12, 1)


def emat_b03_038():
    return exp(-(1000 / 1000)**2) / exp(-(500 / 1000)**2)


def emat_b03_040():
    f = lambda x: 5 * x + 0.7 * (x - 3)**2
    h = 1e-6
    return (f(3 + 2 * h) - f(3 - h)) / h


def emat_b03_041():
    return _root(lambda k: (k - 2)**2 - 4 * (k + 1), 1, 50)


def emat_b03_042():
    y1 = lambda x: 1 + _quad(lambda t: t + 1, 0, x, 20)
    return 1 + _quad(lambda t: t + y1(t), 0, 0.5, 20)


def emat_b03_043():
    return (lambda V: V(_max(V, 0, 18)))(lambda h: pi * h * h * (18 - h) / 3)


def emat_b03_044():
    return 2 - 2 * (2**3 - 3 * 2 + 2) / _d(lambda x: x**3 - 3 * x + 2, 2)


def emat_b03_045():
    p = lambda m, k: exp(-m) * m**k / factorial(k)
    return sum(p(1.5, k) * p(2.5, 2 - k) for k in range(3))


def emat_b03_046():
    B = complex(80 * cos(radians(10)), 80 * sin(radians(10)))
    t1, t2 = tan(radians(30)), tan(radians(50))
    x = (B.imag - t2 * B.real) / (t1 - t2)
    return t1 * x


def emat_b03_047():
    return max(3 * -2 * cos(k * pi / 200000) + sqrt(13) * sin(k * pi / 200000) for k in range(200001))


def emat_b03_048():
    return _quad(lambda u: 2 * u * exp(u), 0, 1)


def emat_b03_049():
    def cross(t):
        c, s = cos(t), sin(t)
        return -2 * 5 * c * s + 4 * (c * c - s * s) + 2 * 2 * s * c
    return degrees(_root(cross, 0, pi / 4))


def emat_b03_050():
    return 2.101 * sqrt(2**2 + 2**2 / 20)
