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


def emat_b02_051():
    return 168 * 4**-1 / (90 / (6 * 5))


def emat_b02_052():
    return _quad(lambda x: cos(x)**4, 0, pi / 2)


def emat_b02_053():
    return abs(complex(60 * tan(radians(90 - 38)), 60 * tan(radians(90 - 25))))


def emat_b02_055():
    x = y = 0.0
    for _ in range(500):
        x -= 0.1 * (2 * x - 4)
        y -= 0.1 * (4 * y + 4)
    return x * x + 2 * y * y - 4 * x + 4 * y + 9


def emat_b02_056():
    u = (-2, 3, 0); v = (-2, 0, 6)
    n = (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
    return abs(2 * n[0]) / sqrt(sum(c * c for c in n))


def emat_b02_057():
    return (4.82 - 4.90) * sqrt(10) / 0.12


def emat_b02_059():
    p = 0.02
    q = (1 - p)**10
    return 1 * q + 11 * (1 - q)


def emat_b02_060():
    return _root(lambda x: 0.7 * 0.10 + 0.3 * x - 0.13, 0, 1)


def emat_b02_061():
    return _quad(lambda t: sqrt((4 * (1 + cos(t)))**2 + (4 * sin(t))**2), 0, 2 * pi)


def emat_b02_062():
    e1, e2 = 0.040, 0.0012
    return exp(log(e2) + 2 * (log(e2) - log(e1)))


def emat_b02_063():
    return _quad(lambda x: 1 / cos(x)**3, 0, pi / 3)


def emat_b02_066():
    return _ode(lambda t, y: [6 - 2 * y[0]], [0.0], 1, 2)[0]


def emat_b02_067():
    def length(t):
        k = -1 / (2 * t)
        other = k - t
        return hypot(other - t, other**2 - t**2)
    return min(length(0.05 + i * 1e-4) for i in range(30000))


def emat_b02_068():
    return _d(lambda x: 2 * x**3 - 3 * x**2 + 4 * x - 5, 2)


def emat_b02_069():
    return 0.5 * (600 / 200)**3


def emat_b02_070():
    return _d(lambda x: x**(1 / 3), 27) * 2


def emat_b02_071():
    return degrees(atan(2) + atan(3))


def emat_b02_072():
    return _root(lambda c: 1 / c**2 - _quad(lambda x: 1 / x**2, 1, 4) / 3, 1, 4)


def emat_b02_073():
    total = 0.0
    for s in itertools.product((1, 0), repeat=5):
        if s[4] == 1 and sum(s) == 2:
            total += 0.4**2 * 0.6**3
    return total


def emat_b02_074():
    return 2 * pi / sqrt(1 / (0.02 * 50e-6)) * 1000


def emat_b02_075():
    # pick Var X = Var Y = v and solve for v and c
    v = (40 + 16) / 4
    return 40 / 2 - v


def emat_b02_076():
    return sum((5 / 6)**(k - 1) / 6 for k in range(1, 400, 2))


def emat_b02_077():
    p0 = 0.95**10
    p1 = comb(10, 1) * 0.05 * 0.95**9
    return p0 + p1 * p0


def emat_b02_079():
    return exp(log(500) - 2 * (log(1620) - log(500)) / 4)


def emat_b02_080():
    A = [[1, 2], [3, 4]]
    d = A[0][0] * A[1][1] - A[0][1] * A[1][0]
    inv = [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]]
    n = lambda m: max(sum(map(abs, r)) for r in m)
    return n(A) * n(inv)


def emat_b02_081():
    return _quad(lambda x: 3 / 1.2 * x * x, -0.3, 0.9)


def emat_b02_082():
    return math.prod((2.5 - n) / (2 - n) for n in (1, 4))


def emat_b02_083():
    return sum((k % 3 == 0) != (k % 7 == 0) for k in range(1, 501))


def emat_b02_084():
    # any cubic with f(0) = 1, f(2) = 3, f'(2) = 5: f = 1 + bx + cx^2
    c = (2 * 5 - (3 - 1)) / 4
    b = 5 - 4 * c
    return _quad(lambda x: x * 2 * c, 0, 2)


def emat_b02_085():
    v = [cmath.rect(10, 2 * pi * k / 8) for k in range(8)]
    return 0.5 * sum((a.conjugate() * b).imag for a, b in zip(v, v[1:] + v[:1]))


def emat_b02_086():
    # envelope of the lines y = cx + c^2
    return min(c * 4 + c * c for c in [i / 1000 for i in range(-6000, 6001)])


def emat_b02_088():
    return _root(lambda x: (4 + 9 + 13 + x + 21) / 5 - 13, 0, 40)


def emat_b02_090():
    return next(n for n in range(1, 2000) if 1.96 * sqrt(4 / n + 4 / n) <= 0.5)


def emat_b02_091():
    return (240 / 3) / (64 / (20 - 3 - 1))


def emat_b02_092():
    return _root(lambda x: _d(lambda t: 8 / t**2 + 1 / (9 - t)**2, x), 1.0, 8.5)


def emat_b02_093():
    return _quad(lambda x: 1 / (x * x + x + 1), 0, 1)


def emat_b02_094():
    return _d(sinh, asinh(0.75))


def emat_b02_095():
    y0 = -50 / (2 * 25); x0 = 36 / (2 * 9)
    k = 164 + 9 * x0**2 + 25 * y0**2
    return 2 * sqrt(k / 9 - k / 25)


def emat_b02_096():
    return hypot(2 * 5, -3 * 4)


def emat_b02_098():
    return 1.96 * sqrt(40 * 210 / 250**3)


def emat_b02_099():
    return sqrt(_quad(lambda t: (-9 + 18 * t)**2, 0, 1))


def emat_b02_100():
    f = lambda t, y: [-y[0] / 20, (y[0] - y[1]) / 20]
    return max(_ode(f, [10.0, 0.0], 0, t)[1] for t in range(5, 41))
