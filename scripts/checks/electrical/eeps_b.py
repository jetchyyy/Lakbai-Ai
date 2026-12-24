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


def eeps_096():
    r, l, c = 8, 10e-3, 20e-6
    y = lambda w: (1 / (r + 1j * w * l) + 1j * w * c).imag
    return _root(y, 500.0, 5000.0) / (2 * pi)


def _wye(vphase, za, zb, zc, neutral=True):
    """Line currents of a wye load on a balanced abc source of phase voltage vphase."""
    parts = [('V', 'a', 0, polar(vphase, 0)), ('V', 'b', 0, polar(vphase, -120)), ('V', 'c', 0, polar(vphase, 120)),
             ('R', 'a', 'n', za), ('R', 'b', 'n', zb), ('R', 'c', 'n', zc)]
    if neutral:
        parts.append(('V', 'n', 0, 0))
    return solve(parts)


def eeps_098():
    _, i = _wye(400 / sqrt(3), 8 + 6j, 8 + 6j, 8 + 6j)
    return abs(i[3])


def eeps_099():
    a, b, c = polar(230, 0), polar(230, -120), polar(230, 120)
    _, i = solve([('V', 'a', 0, a / (1 - polar(1, -120))), ('V', 'b', 0, b / (1 - polar(1, -120))),
                  ('V', 'c', 0, c / (1 - polar(1, -120))), ('R', 'a', 'b', 12 + 9j), ('R', 'b', 'c', 12 + 9j),
                  ('R', 'c', 'a', 12 + 9j)])
    return abs(i[0])


def eeps_100():
    r = (400 / sqrt(3)) ** 2 / (6000 / 3)
    return 3 * 400 ** 2 / r / 1000


def eeps_101():
    _, i = solve([('V', 'a', 0, 230), ('R', 'a', 'b', 0.5 + 1j), ('R', 'b', 0, 11.5 + 8j)])
    return abs(i[2] * (11.5 + 8j)) * sqrt(3)


def eeps_102():
    def diff(phi):
        w1 = cos(radians(30) - phi)
        w2 = cos(radians(30) + phi)
        return w1 / w2 - 8 / 3
    return cos(_root(diff, 0.0, radians(59)))


def eeps_103():
    s = 10e3 / 0.4
    phi = acos(0.4)
    il = s / (sqrt(3) * 400)
    return 400 * il * cos(phi + radians(30)) / 1000


def eeps_104():
    r = 400 ** 2 / 9000                                    # each wye element: 3 kW at 230.9 V
    r = (400 / sqrt(3)) ** 2 / 3000
    return 400 ** 2 / (2 * r) / 1000


def eeps_105():
    _, i = _wye(230, 23, 230 / 6, 57.5)
    return abs(i[6])


def eeps_106():
    v, _ = _wye(230, 10, 20, 20, neutral=False)
    return abs(v['n'])


def eeps_107():
    iab, ica = polar(10, -30), polar(8, 120)
    return complex(iab - ica)


def eeps_109():
    return _rms(lambda t: 100 + 80 * sin(t) + 60 * sin(3 * t), 2 * pi)


def eeps_110():
    v = lambda t: 200 * sin(t) + 40 * sin(5 * t)
    i = lambda t: 10 * sin(t - radians(30)) + 2 * sin(5 * t - radians(60))
    return _integral(lambda t: v(t) * i(t), 0.0, 2 * pi) / (2 * pi)


def eeps_111():
    z = lambda h: abs(10 + 1j * h * 5)
    return sqrt((100 / z(1)) ** 2 + (30 / z(3)) ** 2)


def eeps_113():
    return _root(lambda a: a ** 2 * 8 - 800, 1.0, 100.0)


def eeps_114():
    m = 0.6 * sqrt(40e-3 * 90e-3)
    i = lambda t: 2 * sqrt(2) * sin(500 * t)
    h = 1e-8
    return max(abs(m * (i(t + h) - i(t - h)) / (2 * h)) for t in [k * 1e-6 for k in range(13000)]) / sqrt(2)


def eeps_115():
    v, _ = solve([('I', 0, 'a', 1), ('R', 'a', 'm', 4), ('R', 'm', 0, 12), ('R', 'm', 'b', 6), ('R', 'b', 0, 1e12)])
    return v['b']                  # z21 = V2 / I1 with port 2 open


def eeps_116():
    _, i = solve([('V', 'a', 0, 1), ('R', 'a', 'b', 2j), ('R', 'b', 0, -5j)])
    v2 = 1 - 2j * i[1]
    return complex(i[1] / v2)


def eeps_117():
    return complex(polar(120, 0) / polar(8, 36.87))


def eeps_118():
    return _root(lambda c: (100 + 140 * c) ** 2 + (140 * sqrt(1 - c * c)) ** 2 - 200 ** 2, 0.0, 1.0)


def eeps_119():
    w = _root(lambda w: abs(12 / (8 + 1j * w * 20e-3)) - 0.5 * 12 / 8, 1.0, 5000.0)
    return w / (2 * pi)


def eeps_120():
    dc = 24 / 12
    ac = abs(100 / (12 + 16j))
    return sqrt(dc ** 2 + ac ** 2)


def eeps_121():
    vm = 12 * sqrt(2)
    return _integral(lambda t: max(vm * sin(t) - 0.7, 0.0), 0.0, 2 * pi, 20000) / (2 * pi)


def eeps_122():
    charge = 0.5 / 120                 # load charge drawn between peaks
    return charge / 2200e-6


def eeps_123():
    v, i = solve([('V', 's', 0, 20), ('R', 's', 'a', 200), ('R', 'a', 0, 600), ('V', 'a', 0, 12)])
    return i[3] * 1000


def eeps_124():
    return _root(lambda rl: (18 - 10) / 160 - 10 / rl - 0.005, 50.0, 100000.0)


def eeps_125():
    # diodes as a 0.7 V drop plus a very small forward resistance; KCL at the common cathode
    def surplus(va):
        return sum(max(0.0, v - 0.7 - va) / 1e-3 for v in (9, 5)) - va / 2200
    return _root(surplus, 0.0, 20.0) / 2200 * 1000


def eeps_126():
    ib = (12 - 0.7) / 470e3
    return 12 - 100 * ib * 2200


def eeps_127():
    # nodal solution with the base-emitter as a 0.7 V drop and the collector current source beta * IB
    v, i = solve([('V', 'cc', 0, 15), ('R', 'cc', 'b', 33e3), ('R', 'b', 0, 10e3), ('V', 'b', 'e', 0.7),
                  ('R', 'e', 0, 1e3), ('F', 'cc', 'e', 100, 3)])
    return i[4] * 1000


def eeps_128():
    return _root(lambda rb: 30 * (5 - 0.7) / rb - 5 * (24 - 0.2) / 240, 100.0, 1e6)


def eeps_129():
    k = 8e-3 / (4 - 2) ** 2
    return k * (3.5 - 2) ** 2 * 1000


def eeps_130():
    v, _ = solve([('V', 'i', 0, 0.5), ('R', 'i', 'n', 4.7e3), ('R', 'n', 'o', 47e3), ('E', 'o', 0, 1e9, 0, 'n')])
    return v['o']


def eeps_131():
    v, _ = solve([('V', 'x', 0, 1), ('V', 'y', 0, -3), ('R', 'x', 'n', 10e3), ('R', 'y', 'n', 20e3),
                  ('R', 'n', 'o', 40e3), ('E', 'o', 0, 1e9, 0, 'n')])
    return v['o']


def eeps_132():
    vm = 2.0
    out = lambda t: max(-12.0, min(12.0, 10 * vm * sin(t)))
    return _integral(lambda t: 1.0 if out(t) >= 11.999999 or out(t) <= -11.999999 else 0.0, 0.0, 2 * pi, 200000) / (2 * pi) * 100


def eeps_133():
    return _integral(lambda t: -2.0 / (100e3 * 1e-6), 0.0, 0.3)


def eeps_135():
    return 2e-3 * 10 ** (-6 / 10) * 10 ** (30 / 10) * 10 ** (-3 / 10) * 1000


def eeps_136():
    m = (150 - 50) / (150 + 50)
    carrier = (150 + 50) / 2
    wc, wm = 2 * pi * 50, 2 * pi
    p = lambda a: _integral(lambda t: (a(t) * cos(wc * t)) ** 2, 0.0, 1.0, 20000)
    total = p(lambda t: carrier * (1 + m * cos(wm * t)))
    return (total / p(lambda t: carrier) - 1) / (total / p(lambda t: carrier)) * 100


def eeps_137():
    deviation, fm = 75e3, 15e3
    beta = deviation / fm
    return 2 * fm * (beta + 1) / 1000


def eeps_138():
    fs, f = 1000, 780
    return min(abs(f - k * fs) for k in range(4))


def eeps_139():
    fif, f = 455e3, 1000e3
    lo = f + fif
    return (lo + fif) / 1000


def eeps_143():
    vm = 230 * sqrt(2)
    return _integral(lambda t: vm * sin(t), radians(60), pi) / (2 * pi)


def eeps_144():
    vm = 230 * sqrt(2)
    a = radians(120)
    return _integral(lambda t: vm * sin(t), a, a + pi) / pi


def eeps_145():
    vm = 230 * sqrt(2)
    target = 150
    return degrees(_root(lambda a: _integral(lambda t: vm * sin(t), a, pi) / pi - target, 0.01, 3.1))


def eeps_146():
    vm = 230 * sqrt(2)
    a = radians(90)
    mean_square = 2 * _integral(lambda t: (vm * sin(t)) ** 2, a, pi) / (2 * pi)
    return mean_square / 46 / 1000


def eeps_147():
    r, c, eta = 20e3, 0.1e-6, 0.65
    t = _root(lambda t: (1 - exp(-t / (r * c))) - eta, 1e-6, 0.1)
    return 1 / t


def eeps_149():
    # inductor volt-seconds balance over one period, then the ripple during the on time
    d = _root(lambda d: (48 - 12) * d - 12 * (1 - d), 0.0, 1.0)
    return (48 - 12) / 100e-6 * d / 50e3


def eeps_150():
    d = _root(lambda d: 24 * d + (24 - 60) * (1 - d), 0.0, 1.0)
    return 2.0 / (1 - d)


def eeps_152():
    return 460 / 60 * 45


def eeps_153():
    period = 2 * pi
    wave = lambda t: 200 if t % period < pi else -200
    b1 = 2 / period * (_integral(lambda t: 200 * sin(t), 0, pi) + _integral(lambda t: -200 * sin(t), pi, 2 * pi))
    return b1 / sqrt(2)


def eeps_157():
    return _root(lambda c: 30 / c - 200e6, 1e-9, 1e-3) * 1e6


def eeps_158():
    return _root(lambda tj: (tj - 40) / (0.8 + 0.3 + 1.9) - 25, 0.0, 500.0)


def eeps_160():
    return _root(lambda p: 4 + p / 10 * 16 - 13.6, 0.0, 10.0)
