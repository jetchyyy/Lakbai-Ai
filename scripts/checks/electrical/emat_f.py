"""Answer checks for EMAT part F (emat-481 to emat-580)."""
from math import asin, cos, e, exp, log, pi, radians, sin, sqrt, tan


def _d(f, x, h=1e-5):
    """Central difference f'(x)."""
    return (f(x + h) - f(x - h)) / (2 * h)


def _d2(f, x, h=1e-3):
    return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h)


def _root(f, a, b):
    """Root of f bracketed by a and b, by bisection."""
    fa = f(a)
    for _ in range(100):
        m = (a + b) / 2
        if (f(m) > 0) == (fa > 0):
            a = m
        else:
            b = m
    return (a + b) / 2


def _max(f, a, b):
    """x of the single maximum of f on [a, b], by ternary search."""
    for _ in range(200):
        p, q = a + (b - a) / 3, b - (b - a) / 3
        if f(p) < f(q):
            a = p
        else:
            b = q
    return (a + b) / 2


def _int(f, a, b, n=2000):
    """Simpson's rule."""
    h = (b - a) / n
    return (f(a) + f(b) + sum((4 if k % 2 else 2) * f(a + k * h) for k in range(1, n))) * h / 3


def _rk4(f, x0, y0, x1, n=4000):
    """y(x1) for y' = f(x, y); y may be a number or a list."""
    h = (x1 - x0) / n
    x, y = x0, y0
    vec = isinstance(y0, list)
    add = (lambda a, k, c: [p + c * q for p, q in zip(a, k)]) if vec else (lambda a, k, c: a + c * k)
    for _ in range(n):
        k1 = f(x, y)
        k2 = f(x + h / 2, add(y, k1, h / 2))
        k3 = f(x + h / 2, add(y, k2, h / 2))
        k4 = f(x + h, add(y, k3, h))
        for k, w in ((k1, 1), (k2, 2), (k3, 2), (k4, 1)):
            y = add(y, k, w * h / 6)
        x += h
    return y


def emat_481():
    f = lambda x: (x * x - 16) / (x - 4)
    return (f(4 + 1e-6) + f(4 - 1e-6)) / 2


def emat_483():
    return _d(lambda x: 5 * x**3 - 2 * x**2 + 7 * x - 9, 2)


def emat_484():
    return _d(sqrt, 25)


def emat_485():
    return _d(lambda x: (x * x + 1) * (2 * x - 5), 3)


def emat_486():
    return _d(lambda x: (3 * x - 5) ** 4, 2)


def emat_487():
    return _d(lambda x: 4 * sin(3 * x), 0)


def emat_488():
    return _d(lambda x: log(5 * x), 4)


def emat_489():
    return _d(lambda x: 6 * exp(0.5 * x), 2)


def emat_490():
    return _d(lambda x: (2 * x + 3) / (x + 1), 1)


def emat_491():
    return _d(lambda t: t**3 - 6 * t**2 + 20 * t, 5)


def emat_493():
    return -1 / _d(lambda x: x * x - 4 * x + 7, 5)


def emat_494():
    return _max(lambda x: 80 * x - 0.5 * x * x - 1000, 0, 300)


def emat_495():
    return _d(lambda y: 3 * 2**2 * y + y**3, 1)


def emat_497():
    x = 1e7
    return (6 * x * x + 5 * x) / (2 * x * x - 7)


def emat_498():
    return _d2(lambda x: x**4 - 3 * x**2, 2)


def emat_499():
    fx = _d(lambda x: x * x + x * 2 + 8, 1)
    fy = _d(lambda y: 1 + y + y**3, 2)
    return -fx / fy


def emat_500():
    t = radians(30)
    return _d(lambda u: 5 * sin(u), t) / _d(lambda u: 3 * cos(u), t)


def emat_501():
    f = lambda x: (exp(4 * x) - 1) / sin(2 * x)
    return (f(1e-6) + f(-1e-6)) / 2


def emat_502():
    f = lambda x: (exp(x) - 1 - x) / x**2
    return (f(1e-3) + f(-1e-3)) / 2


def emat_503():
    return _d(lambda t: pi * (12 + 0.5 * t) ** 2, 0)


def emat_504():
    return _d(lambda t: sqrt((30 + 6 * t) ** 2 + 40**2), 0)


def emat_505():
    s = lambda t: t**3 - 9 * t**2 + 24 * t
    second_stop = _root(lambda t: _d(s, t), 3, 8)
    return _d2(s, second_stop)


def emat_506():
    return _root(lambda x: _d(lambda u: u * u - 3 * u + 2, x) - 5, 0, 10)


def emat_508():
    return _d(lambda x: sin(2 * x) ** 3, radians(15))


def emat_509():
    return _d(lambda x: asin(2 * x), 0.3)


def emat_510():
    f = lambda x: x / tan(3 * x)
    return (f(1e-6) + f(-1e-6)) / 2


def emat_511():
    v = lambda s: pi * (5 + 0.02 * s) ** 2 * (12 - 0.05 * s)
    return _d(v, 0)


def emat_512():
    return sum((-1) ** k * 0.4 ** (2 * k + 1) / (1 if k == 0 else 6) for k in range(2))


def emat_514():
    f = lambda x: x * x
    return (1 + _d(f, 0.5) ** 2) ** 1.5 / abs(_d2(f, 0.5))


def emat_515():
    volume = lambda h: _int(lambda y: 1.0 * y / 0.8 * 4, 0, h, 10)
    return 0.06 / _d(volume, 0.5)


def emat_516():
    cost = lambda r: 2 * pi * r * r + 2 * pi * r * (2000 / (pi * r * r))
    return _max(lambda r: -cost(r), 1, 40)


def emat_517():
    slope = lambda x: _d(lambda u: u / (u * u + 4), x)
    return slope(_max(lambda x: -slope(x), 1, 10))


def emat_520():
    p = lambda t: 1000 / (1 + 9 * exp(-0.5 * t))
    return _d(p, _max(lambda t: _d(p, t), 0, 20))


def emat_521():
    return _int(lambda x: 2 * x + 5, 0, 3)


def emat_523():
    return _int(lambda x: 3 * sqrt(x), 1, 4)


def emat_524():
    return _int(lambda x: 4 / x, 1, 5)


def emat_525():
    return _int(lambda x: exp(3 * x), 0, 2)


def emat_526():
    return _int(lambda x: x * x, 0, 6)


def emat_527():
    return _int(lambda x: 8 * cos(x), 0, pi / 6)


def emat_528():
    return _int(lambda t: 24 + 0.5 * t * t, 0, 6) / 6


def emat_529():
    return _int(lambda t: 3 * t * t + 2, 1, 3)


def emat_530():
    return _int(lambda x: 6 * x * (x * x + 1) ** 2, 0, 1)


def emat_533():
    return _int(lambda x: abs(x - 1), 0, 1) + _int(lambda x: abs(x - 1), 1, 4)


def emat_534():
    return _root(lambda k: _int(lambda x: 4 * x, 0, k, 20) - 50, 0, 20)


def emat_535():
    return _int(lambda x: pi * x * x, 0, 3)


def emat_536():
    return _int(lambda x: _int(lambda y: x * y, 0, 2, 20), 0, 3, 20)


def emat_537():
    return _int(lambda x: x * exp(x), 0, 2)


def emat_538():
    return _int(lambda x: 6 * sin(x) ** 2, 0, pi / 4)


def emat_539():
    return _int(lambda x: 1 / (x * x - 1), 2, 5)


def emat_540():
    return _int(lambda x: 1 / sqrt(16 - x * x), 0, 2)


def emat_541():
    return _int(lambda y: 4 - y * y, -2, 2)


def emat_542():
    # washers along y: outer radius 2, inner radius sqrt(y)
    return _int(lambda y: pi * (4 - y), 0, 4)


def emat_543():
    f = lambda x: 2 / 3 * x**1.5
    n = 20000
    return sum(sqrt((3 / n) ** 2 + (f(3 * (k + 1) / n) - f(3 * k / n)) ** 2) for k in range(n))


def emat_544():
    return _int(lambda x: x * x * x, 0, 4) / _int(lambda x: x * x, 0, 4)


def emat_545():
    return _int(lambda t: 100 * sin(t), 0, pi) / (2 * pi)


def emat_546():
    return _int(lambda t: 5 * exp(-0.2 * t), 0, 200, 20000)


def emat_549():
    return _int(lambda x: cos(x) / (1 + sin(x)), 0, pi / 2)


def emat_550():
    return _int(lambda t: 0.5 * (2 + cos(t)) ** 2, 0, 2 * pi)


def emat_551():
    return _int(lambda y: 9810 * pi * (y / 2) ** 2 * (4 - y), 0, 4) / 1000


def emat_552():
    # washers along y: from x = 0 to x = sqrt(y), about x = 3
    return _int(lambda u: pi * (9 - (3 - u) ** 2) * 2 * u, 0, 2)


def emat_553():
    return _int(lambda x: _int(lambda y: exp(-(x * x + y * y)), 0, sqrt(1 - x * x), 200), 0, 1, 4000)


def emat_557():
    return _rk4(lambda x, y: 3 * x * x, 1, 4, 2)


def emat_558():
    return _rk4(lambda t, y: 0.2 * y, 0, 50, 5)


def emat_559():
    return _rk4(lambda x, y: 2 * y / x, 3, 36, 5)


def emat_561():
    return exp(_int(lambda x: 3 / x, 1, 2))


def emat_562():
    return _rk4(lambda t, y: 6 - 2 * y, 0, 0, 1)


def emat_563():
    return _rk4(lambda t, n: -log(2) / 6 * n, 0, 80, 15)


def emat_564():
    f = lambda r: r * r - 7 * r + 10
    return _root(f, 3.5, 20)


def _second(acc, y0, v0, t1):
    """y(t1) for y'' = acc(t, y, y')."""
    return _rk4(lambda t, s: [s[1], acc(t, s[0], s[1])], 0, [y0, v0], t1)[0]


def emat_565():
    return _second(lambda t, y, v: -16 * y, 3, 0, pi / 12)


def emat_567():
    return _rk4(lambda x, y: y * cos(x), 0, 2, pi / 2)


def emat_568():
    # line integral of M dx + N dy from (0,0): along x with y = 0, then up x = 1
    return _int(lambda x: 2 * x * 0 + 3, 0, 1) + _int(lambda y: 1 + 4 * y, 0, 2)


def emat_569():
    return _rk4(lambda x, y: (x + y) / x, 1, 2, e)


def emat_570():
    current = lambda t: _rk4(lambda s, i: (20 - 10 * i) / 0.5, 0, 0, t, 400)
    return 1000 * _root(lambda t: current(t) - 1.5, 0.001, 0.3)


def emat_571():
    return _rk4(lambda t, v: 9.81 - 0.5 * v, 0, 0, 2)


def emat_572():
    # time between successive downward zero crossings of the simulated response
    h, t, y, v, hits = 1e-4, 0.0, 1.0, 0.0, []
    while len(hits) < 2:
        ym, vm = y + h / 2 * v, v + h / 2 * (-2 * v - 5 * y)
        new, v = y + h * vm, v + h * (-2 * vm - 5 * ym)
        t += h
        if y > 0 >= new:
            hits.append(t)
        y = new
    return hits[1] - hits[0]


def emat_573():
    left = lambda a: _d2(lambda x: a * exp(x), 0) + 3 * _d(lambda x: a * exp(x), 0) + 2 * a
    return _root(lambda a: left(a) - 12, 0, 100)


def emat_575():
    return _int(lambda t: (3 * t * t + 4) * exp(-2 * t), 0, 40, 20000)


def emat_576():
    y = lambda t: _rk4(lambda s, v: 6 - 3 * v, 0, 5, t, 40) if t else 5
    # transform of the numerical solution up to t = 6, plus the steady value 2 beyond it
    return _int(lambda t: y(t) * exp(-2 * t), 0, 6, 600) + 2 * exp(-12) / 2


def emat_577():
    v2 = _rk4(lambda t, v: 5 - 0.5 * v, 0, 0, 2)
    return _rk4(lambda t, v: -0.5 * v, 2, v2, 4)


def emat_578():
    return _second(lambda t, y, v: 3 * sin(t) - 4 * y, 0, 0, pi / 4)


def emat_580():
    return _rk4(lambda x, s: [s[1], (3 * x * s[1] - 4 * s[0]) / x**2], 1, [2, 5], 3)[0]
