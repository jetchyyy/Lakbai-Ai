"""Answer checks for EEPS part A (eeps-001 to eeps-080)."""
from math import atan, cos, exp, log, pi, sin, sqrt

from netlist import par, solve

_E0 = 8.854e-12
_MU = 4e-7 * pi
_K = 1 / (4 * pi * _E0)


def _integral(f, a, b, n=4000):
    h = (b - a) / n
    return (f(a) + f(b) + sum((4 if k % 2 else 2) * f(a + k * h) for k in range(1, n))) * h / 3


def _root(f, a, b):
    """Root of f bracketed by a and b, by bisection."""
    fa = f(a)
    for _ in range(200):
        m = (a + b) / 2
        if (f(m) > 0) == (fa > 0):
            a = m
        else:
            b = m
    return (a + b) / 2


def _rk4(f, x0, y0, x1, n=4000):
    """State y (a list) at x1 for y' = f(x, y)."""
    h = (x1 - x0) / n
    x, y = x0, y0
    add = lambda a, k, c: [p + c * q for p, q in zip(a, k)]
    for _ in range(n):
        k1 = f(x, y)
        k2 = f(x + h / 2, add(y, k1, h / 2))
        k3 = f(x + h / 2, add(y, k2, h / 2))
        k4 = f(x + h, add(y, k3, h))
        for k, w in ((k1, 1), (k2, 2), (k3, 2), (k4, 1)):
            y = add(y, k, w * h / 6)
        x += h
    return y


def eeps_001():
    def force(q, pos):                      # on the 2 uC charge at the origin
        r = sqrt(pos[0] ** 2 + pos[1] ** 2)
        f = _K * 2e-6 * q / r ** 2
        return -f * pos[0] / r, -f * pos[1] / r
    a, b = force(4e-6, (0.3, 0.0)), force(-3e-6, (0.0, 0.4))
    return sqrt((a[0] + b[0]) ** 2 + (a[1] + b[1]) ** 2)


def eeps_002():
    return _root(lambda x: 9e-6 / x ** 2 - 4e-6 / (0.5 - x) ** 2, 0.01, 0.49) * 100


def eeps_003():
    return _integral(lambda r: _K * 5e-6 * 2e-6 / r ** 2, 0.2, 0.5)


def eeps_004():
    rho = 8e-9 / (4 / 3 * pi * 0.1 ** 3)
    enclosed = _integral(lambda r: rho * 4 * pi * r * r, 0.0, 0.05)
    return enclosed / (_E0 * 4 * pi * 0.05 ** 2)


def eeps_005():
    # superpose point charges along a long line
    d, lam = 0.04, 20e-9
    return _integral(lambda a: _K * lam * cos(a) / d, -pi / 2, pi / 2)


def eeps_006():
    sheet = lambda s, side: s / (2 * _E0) * side      # +x is positive; side = direction away from the sheet
    return sheet(30e-9, 1) + sheet(-10e-9, -1)


def eeps_007():
    q = 1e-9
    d_field = q / 0.02
    v = d_field / _E0 * 0.002 + d_field / (5 * _E0) * 0.002
    return q / v * 1e12


def eeps_009():
    energy = lambda d: 0.5 * _E0 * 0.05 / d * 3000 ** 2
    h = 1e-7
    return abs(energy(0.002 + h) - energy(0.002 - h)) / (2 * h)


def eeps_010():
    q = 1e-9
    v = _integral(lambda r: q / (2 * pi * r * 2.3 * _E0), 0.005, 0.015)
    return q / v * 1000 * 1e6


def eeps_011():
    def air_field(v):
        d = v / (2e-3 + 3e-3 / 6)      # flux density over eps0
        return d
    return _root(lambda v: air_field(v) - 3e6, 100.0, 1e5) / 1000


def eeps_012():
    c_par = 3e-6 + 9e-6
    q = 120 / (1 / 6e-6 + 1 / c_par)
    return q / c_par


def eeps_013():
    q = min(2e-6 * 300, 6e-6 * 200)
    return q / 2e-6 + q / 6e-6


def eeps_014():
    q = 100e-6 * 200
    v = q / 400e-6
    return 0.5 * 100e-6 * 200 ** 2 - 0.5 * 400e-6 * v ** 2
