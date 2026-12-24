"""Answer checks for EEPS part B (eeps-081 to eeps-160)."""
from math import acos, asin, atan, atan2, cos, degrees, exp, log, log10, pi, radians, sin, sqrt
import cmath

from netlist import par, polar, solve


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


def _peak(f, a, b):
    """x that maximizes f on [a, b] (one maximum), by ternary search."""
    for _ in range(200):
        u, v = a + (b - a) / 3, b - (b - a) / 3
        a, b = (u, b) if f(u) < f(v) else (a, v)
    return (a + b) / 2


def _rms(f, period):
    return sqrt(_integral(lambda t: f(t) ** 2, 0.0, period) / period)


def eeps_081():
    _, i = solve([('V', 'a', 0, 230), ('R', 'a', 'b', 12), ('R', 'b', 0, 16j)])
    return complex(i[1])


def eeps_082():
    w = 2 * pi * 60
    return complex(20 + 1j * w * 0.15 + 1 / (1j * w * 100e-6))


def eeps_083():
    _, i = solve([('V', 'a', 0, 230), ('R', 'a', 0, 23), ('R', 'a', 0, 46j), ('R', 'a', 0, -115j)])
    return complex(sum(i[1:]))


def eeps_084():
    return _rms(lambda t: 10 * sin(t) + 10 * sin(t + pi / 3), 2 * pi)


def eeps_085():
    v, _ = solve([('V', 'a', 0, 100), ('R', 'a', 'n', 10), ('R', 'n', 0, -10j), ('R', 'n', 'c', 10j), ('V', 'c', 0, 100j)])
    return complex(v['n'])


def eeps_086():
    v, _ = solve([('V', 'a', 0, 120), ('R', 'a', 'b', 8j), ('R', 'b', 0, -4j), ('R', 'b', 't', 6), ('R', 't', 0, 1e12)])
    return complex(v['t'])


def _power(rl, zl=None):
    _, i = solve([('V', 'a', 0, 120), ('R', 'a', 'b', 6 + 8j), ('R', 'b', 0, zl if zl is not None else complex(rl))])
    return abs(i[2]) ** 2 * (complex(zl).real if zl is not None else rl)


def eeps_087():
    x = _peak(lambda x: _power(None, complex(6, x)), -30.0, 30.0)
    r = _peak(lambda r: _power(None, complex(r, x)), 0.1, 60.0)
    return _power(None, complex(r, x))


def eeps_088():
    return _power(_peak(_power, 0.1, 100.0))


def eeps_089():
    v = lambda t: 170 * cos(t + radians(20))
    i = lambda t: 8 * cos(t - radians(25))
    return _integral(lambda t: v(t) * i(t), 0.0, 2 * pi) / (2 * pi)


def eeps_090():
    s = polar(230, 10) * polar(5, -20).conjugate()
    return s.imag


def eeps_091():
    w = 2 * pi * 60

    def pf(c):
        load = 10e3 - 1j * 10e3 * sqrt(1 - 0.7 ** 2) / 0.7        # conjugate of S: V* I
        current = load / 230 + 1j * w * c * 230
        return current.real / abs(current)
    return _root(lambda c: (current_q(c, w)) , 0.0, 2e-3) * 1e6


def current_q(c, w):
    """Net reactive power left after a capacitor c, minus the target for 0.95 lagging."""
    q1 = 10e3 * sqrt(1 - 0.7 ** 2) / 0.7
    target = 10e3 * sqrt(1 - 0.95 ** 2) / 0.95
    return q1 - w * c * 230 ** 2 - target


def eeps_092():
    motor = complex(12, 12 * sqrt(1 - 0.6 ** 2) / 0.6)
    heater = 8
    s = motor + heater
    return s.real / abs(s)


def eeps_093():
    i1, i2 = 1 / 0.70, 1 / 0.95
    return (i1 ** 2 - i2 ** 2) / i1 ** 2 * 100


def eeps_094():
    def vc(w):
        z = 5 + 1j * w * 20e-3 + 1 / (1j * w * 50e-6)
        return abs(10 / z / (1j * w * 50e-6))
    return vc(1 / sqrt(20e-3 * 50e-6))


def eeps_095():
    cur = lambda f: abs(1 / (10 + 1j * (2 * pi * f * 0.05 - 1 / (2 * pi * f * 2e-6))))
    f0 = _peak(cur, 100.0, 2000.0)
    half = cur(f0) / sqrt(2)
    return _root(lambda f: cur(f) - half, f0, f0 + 200) - _root(lambda f: cur(f) - half, f0 - 200, f0)
