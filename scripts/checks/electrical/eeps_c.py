"""Answer checks for EEPS part C (eeps-161 to eeps-260)."""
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


def eeps_161():
    revs = 1200 / 60
    cut_per_conductor = 4 * 0.03 * revs          # volts in one conductor
    return cut_per_conductor * 480 / 4


def eeps_162():
    k = (230 - 10 * 0.5) / 1200
    return (230 - 50 * 0.5) / k


def eeps_163():
    k = (240 - 20 * 1.0) / 800
    ia = 20 / 0.75
    return (240 - ia * 1.0) / (0.75 * k)


def eeps_164():
    ia = 42 - 220 / 110
    e = 220 - ia * 0.25
    return e * ia / (1000 * 2 * pi / 60)


def eeps_165():
    return _root(lambda r: 230 / (0.3 + r) - 1.5 * 40, 0.0, 50.0)


def eeps_166():
    def terminal(e):
        v, _ = solve([('V', 'g', 0, e - 2), ('R', 'g', 't', 0.5), ('R', 't', 0, 50), ('I', 't', 0, 80)])
        return v['t'] - 250
    e = _root(terminal, 250.0, 400.0)
    _, i = solve([('V', 'g', 0, e - 2), ('R', 'g', 't', 0.5), ('R', 't', 0, 50), ('I', 't', 0, 80)])
    return e * -i[0] / 1000


def eeps_168():
    i2 = 30 * sqrt(2)
    n2 = lambda n: (400 - i2 * 0.5) / i2 / n - (400 - 30 * 0.5) / 30 / 900
    return _root(n2, 100.0, 5000.0)


def eeps_169():
    eff = lambda i: 250 * i / (250 * i + 980 + i * i * 0.2)
    return _peak(eff, 1.0, 500.0)


def eeps_171():
    flux = 1.2 * 80e-4
    peak_rate = 2 * pi * 60 * flux
    return 240 * sqrt(2) / peak_rate


def eeps_172():
    x = 0.75
    return 300 + x * x * 700


def eeps_173():
    v2 = 1.0
    i = polar(1.0, -degrees(acos(0.8)))
    v1 = v2 + i * complex(0.012, 0.05)
    return (v1.real - v2) / v2 * 100      # in-phase (approximate) drop


def eeps_174():
    eff = lambda s: s * 0.8 / (s * 0.8 + 0.95 + 1.4 * (s / 100) ** 2)
    return _peak(eff, 1.0, 300.0)


def eeps_175():
    profile = [(1.0, 8), (0.5, 6), (0.0, 10)]
    return sum((150 + 400 * x * x) * h for x, h in profile) / 1000


def eeps_176():
    zbase = 400 ** 2 / 500e3
    return 400 / sqrt(3) / (0.05 * zbase) / 1000


def eeps_177():
    winding = 10e3 / 23
    return 253 * winding / 1000


def eeps_178():
    phase_current = 50e3 / 230
    return sqrt(3) * 230 * phase_current / 1000


def eeps_179():
    z1, z2 = 0.04 / 200, 0.05 / 300
    return 400 * z2 / (z1 + z2)
