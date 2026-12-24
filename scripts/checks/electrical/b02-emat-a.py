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


def emat_b02_001():
    return _quad(lambda x: x * x * log(x), 1, e)


def emat_b02_002():
    x = [1.0, 0.0]
    for _ in range(60):
        y = [2 * x[0] + x[1], x[0] + 2 * x[1]]
        lam = max(y) / max(x)
        x = [v / max(y) for v in y]
    return lam


def emat_b02_005():
    y = 1.0
    for _ in range(2):
        y = _root(lambda z: z - y + 4 * z, -10, 10)
    return y


def emat_b02_006():
    tip = lambda t: _root(lambda s: (s - 1.5 * t) / s - 1.8 / 7.2, 1.5 * t + 1e-9, 1000)
    return _d(tip, 2.0, 1e-3)


def emat_b02_007():
    return _ode(lambda x, y: [(x + y[0])**2], [0.0], 0, 1)[0]


def emat_b02_008():
    return (lambda f: f(_max(f, 0, pi / 2)))(lambda t: 4 * (sqrt(50) * cos(t) + sqrt(18) * sin(t)))


def emat_b02_009():
    f = lambda x: 2 * sin(x)**2 + 3 * cos(x)
    n = 100000
    v = [f(4 * pi * k / n) for k in range(n + 1)]
    return sum(1 for a, b in zip(v, v[1:]) if (a > 0) != (b > 0))


def emat_b02_010():
    y = lambda x: (-x + sqrt(x * x - 4 * (x * x - 7))) / 2
    return _d2(y, 1.0)


def emat_b02_011():
    a = [1, 2, 3, 4, 5]; b = [2, 1, 4, 5, 3]
    return sum((x - 3) * (y - 3) for x, y in zip(a, b)) / sum((x - 3)**2 for x in a)


def emat_b02_012():
    return _quad(lambda t: 13 * exp(-2 * t) * sin(3 * t), 0, 30, 20000)


def emat_b02_013():
    x = 4.0
    for _ in range(2):
        x = x - (x * x - 30) / (2 * x)
    return x


def emat_b02_014():
    return sqrt(sum(4**2 for _ in range(3)))


def emat_b02_015():
    return _ode(lambda x, y: [y[1], 30 / 2 * (2 - x)**2 / 500], [0.0, 0.0], 0, 2)[0] * 1000


def emat_b02_016():
    seen = 0
    for p in itertools.permutations(range(1, 8)):
        ring = (0,) + p
        if 1 in (ring[1], ring[-1]):
            seen += 1
    return seen


def emat_b02_017():
    return 2.4 + 2 * sum(2.4 * 0.6**k for k in range(1, 200))


def emat_b02_018():
    return _quad(lambda y: 200 + 15 * (20 - y), 0, 20)


def emat_b02_019():
    return 12 / (3 + 2 * cos(0)) + 12 / (3 + 2 * cos(pi))


def emat_b02_020():
    return 150 / 5000 + 3 * sqrt(150 / 5000 * (1 - 150 / 5000) / 200)


def emat_b02_022():
    return _quad(lambda s: 9.81 * s * 3 * (1 - s / 2), 0, 2)


def emat_b02_023():
    f = lambda x: x**3 - 6 * x**2 + 11 * x - 4
    r1 = _root(f, 0, 1)
    b, c = r1 - 6, r1 * (r1 - 6) + 11
    d = cmath.sqrt(b * b - 4 * c)
    return (r1**2 + ((-b + d) / 2)**2 + ((-b - d) / 2)**2).real


def emat_b02_024():
    return min(52 - 50.4, 50.4 - 48) / (3 * 0.5)


def emat_b02_025():
    return _root(lambda t: _ode(lambda s, v: [9.81 - 4 * v[0]], [0.0], 0, t, 400)[0] - 0.9 * 9.81 / 4, 0.01, 5)


def emat_b02_026():
    return _root(lambda c: _d(lambda x: x**3 - 4 * x, c) - (27 - 12) / 3, 0, 3)


def emat_b02_027():
    return (1j**1j).real


def emat_b02_028():
    import statistics as st
    return 4 * st.variance([20, 24, 31]) / 15


def emat_b02_029():
    def det(m):
        if len(m) == 1:
            return m[0][0]
        return sum((-1)**j * m[0][j] * det([r[:j] + r[j + 1:] for r in m[1:]]) for j in range(len(m)))
    A = [[9, 6, 3], [6, 8, 6], [3, 6, 14]]
    return sqrt(det(A) / det([r[:2] for r in A[:2]]))


def emat_b02_030():
    return _ode(lambda x, y: [y[1], (3 * x * y[1] - 4 * y[0]) / x**2], [2.0, 1.0], 1, e)[0]


def emat_b02_031():
    a, b, c = 13, 14, 15
    C = acos((a * a + b * b - c * c) / (2 * a * b))
    return 0.5 * a * b * sin(C) / ((a + b + c) / 2)


def emat_b02_032():
    return _quad(lambda t: 0.5 * (1 + 2 * cos(t))**2, 2 * pi / 3, 4 * pi / 3)


def emat_b02_033():
    return degrees(cmath.phase(complex(24, 800 * 0.040)))


def emat_b02_034():
    return _root(lambda y: hypot(13, y) - hypot(3, y) - 8, 0, 100)


def emat_b02_035():
    return _quad(lambda t: 6 * sin(t) * 6, 0, pi) / (6 * pi)


def emat_b02_036():
    return cos(1e-3)**(1 / 1e-6)


def emat_b02_037():
    return ((2.5 - 2.2) * 0.6931 + (2.2 - 2.0) * 0.9163) / 0.5


def emat_b02_039():
    A = [[4, 0, 0], [0, 1, 0], [0, 0, 1]]
    return math.prod(2 / A[i][i] for i in range(3))


def emat_b02_041():
    return _quad(lambda t: exp(-t / 3000) * exp(-t / 6000), 0, 60000, 6000)


def emat_b02_042():
    p = sum(a * b for a, b in zip((.5, .3, .2), (.01, .02, .04)))
    return 2 * p * (1 - p) + p * p


def emat_b02_043():
    return 0.5 * abs((7 - 1) * (8 - 2) - (3 - 1) * (4 - 2))


def emat_b02_045():
    return sum([52, 55, 61, 58, 64][-3:]) / 3


def emat_b02_046():
    return _ode(lambda x, y: [-(3 * x * y[0] + y[0]**2) / (x * x + x * y[0])], [2.0], 1, 2)[0]


def emat_b02_047():
    return sqrt(_quad(lambda x: x * x / 1.2, -0.6, 0.6))


def emat_b02_048():
    f = lambda x, y: x + y
    return 1.24 + 0.2 * (1.5 * f(0.2, 1.24) - 0.5 * f(0, 1))


def emat_b02_049():
    return (lambda V: V(_max(V, 0, 15)))(lambda x: x * (30 - 2 * x) * (48 - 2 * x))


def emat_b02_050():
    return _root(lambda b: _quad(lambda x: 2 * x / (x * x + 9), 0, b) - log(5), 0.1, 30)
