"""Answer checks for EEPS part E (eeps-321 to eeps-400)."""
from math import acos, atan, cos, degrees, exp, log, pi, radians, sin, sqrt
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


def eeps_321():
    v = 115e3 / sqrt(3)
    i = 100e6 / 3 / v
    return v / i


def eeps_322():
    ohms = 0.20 * 13.8 ** 2 / 50
    return ohms / (13.2 ** 2 / 100)


def eeps_323():
    ohms_hv = 0.08 * 115 ** 2 / 40
    return ohms_hv / (110 ** 2 / 100)


def eeps_324():
    z = (0.1 + 0.4j) * 60
    return complex(z / (138 ** 2 / 100))


def eeps_325():
    return 50e6 / 3 / (13.8e3 / sqrt(3))


def eeps_326():
    hv = 12.5 * 115 / 13.8
    return hv * 11 / 110


def eeps_327():
    s = polar(0.8, degrees(acos(0.6)))       # per unit of the 100 MVA base
    return complex(1.0 / s.conjugate())


def eeps_328():
    i = polar(1.0, -degrees(acos(0.8)))
    return abs(1.0 + i * 0.4j)


def eeps_330():
    return 0.2 * 100 / 50 + 0.1 * 100 / 50 + 40 / (132 ** 2 / 100)


def eeps_331():
    return 2e-7 * log(4 / 0.012) * 1000 * 1000


def eeps_332():
    d = 6.0
    return (d * d * 2 * d) ** (1 / 3)


def eeps_333():
    r, d = 1.2, 40.0
    return sqrt(r * d)


def eeps_334():
    r, d = 0.012, 3.0
    # potential difference between two equal and opposite line charges gives the line-to-neutral capacitance
    v = _integral(lambda x: (1 / x + 1 / (d - x)) / (2 * pi * 8.854e-12), r, d - r)
    return 1 / (v / 2) * 1000 * 1e9


def eeps_341():
    vr = 33e3 / sqrt(3)
    i = polar(5e6 / (sqrt(3) * 33e3), -degrees(acos(0.8)))
    _, cur = solve([('V', 'r', 0, vr), ('I', 'r', 0, i), ('R', 's', 'r', 4 + 8j), ('V', 's', 0, vr + i * (4 + 8j))])
    return abs(vr + i * (4 + 8j)) * sqrt(3) / 1000


def eeps_342():
    vr = 11000 / sqrt(3)
    i = 2e6 / (sqrt(3) * 11000 * 0.8)
    drop = (polar(i, -degrees(acos(0.8))) * (1.5 + 3j)).real      # approximate (in-phase) method
    return drop / vr * 100


def eeps_343():
    y, z = 1.2e-3j, 40 + 200j
    # open receiving end: A = Vs / Vr
    v, _ = solve([('V', 's', 0, 1), ('R', 's', 0, 2 / y), ('R', 's', 'r', z), ('R', 'r', 0, 2 / y)])
    return complex(1 / v['r'])


def eeps_344():
    y, z = 1.2e-3j, 200j
    # C = Is / Vr with the receiving end open
    v, i = solve([('V', 's', 0, 1), ('R', 's', 0, 2 / y), ('R', 's', 'r', z), ('R', 'r', 0, 2 / y)])
    return abs(-i[0] / v['r']) * 1000


def eeps_345():
    return 2 * pi * 60 * 9e-9 * 150 * 115e3 / sqrt(3)
