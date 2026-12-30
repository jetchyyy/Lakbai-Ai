"""Answer checks for EMAT part F (emat-481 to emat-580)."""
from math import atan, cos, e, exp, log, pi, radians, sin, sqrt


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
    n = _max(lambda n: (60 + 2 * n) * (200 - 4 * n), 0, 50)
    return 60 + 2 * n


def emat_506():
    return _root(lambda x: _d(lambda u: u * u - 3 * u + 2, x) - 5, 0, 10)


def emat_508():
    return _d(lambda x: sin(2 * x) ** 3, radians(15))


def emat_509():
    f = lambda x: x * x * exp(-x)
    return f(_max(f, 0.5, 6))


def emat_510():
    a = lambda x: (0.02 * x * x + 4 * x + 800) / x
    return a(_max(lambda x: -a(x), 1, 2000))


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
    area = lambda x: 2 * x * (12 - x * x)
    return area(_max(area, 0, sqrt(12)))


def emat_520():
    p = lambda t: 1000 / (1 + 9 * exp(-0.5 * t))
    return _d(p, _max(lambda t: _d(p, t), 0, 20))
