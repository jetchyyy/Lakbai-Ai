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


def _wire(i, r):
    """Flux density of a long straight conductor, by summing Biot-Savart pieces."""
    return _integral(lambda a: _MU * i * cos(a) / (4 * pi * r), -pi / 2, pi / 2)


def eeps_016():
    return _wire(10e3, 0.2) * 10e3


def eeps_017():
    return abs(_wire(60, 0.1) - _wire(40, 0.1)) * 1e6


def eeps_018():
    one = _integral(lambda a: _MU * 2 * 0.08 * 0.08 / (4 * pi * 0.08 ** 3), 0.0, 2 * pi)
    return 50 * one * 1e6


def eeps_019():
    h = 500 * 1.2 / (2 * pi * 0.10)
    return _MU * 800 * h


def eeps_020():
    phi = 1.0 * 1e-3                       # per 1e-3 m2
    r_core = 0.40 / (_MU * 2000 * 1e-3)
    r_gap = 0.001 / (_MU * 1e-3)
    return phi * (r_core + r_gap) / 500


def eeps_021():
    v, i = solve([('V', 'a', 0, 600), ('R', 'a', 'b', 1e5), ('R', 'b', 0, 4e5), ('R', 'b', 0, 4e5)])
    return i[2] * 1000


def eeps_022():
    r = 0.30 / (_MU * 1000 * 4e-4)
    return 200 * (200 / r) * 1000


def eeps_024():
    b = (0.8 * cos(pi / 6), 0.8 * sin(pi / 6))
    current = (25 * 0.6, 0.0)
    return abs(current[0] * b[1] - current[1] * b[0])


def eeps_025():
    q, m = 1.602e-19, 9.109e-31
    v = sqrt(2 * q * 2000 / m)
    return m * v / (q * 5e-3) * 100


def eeps_026():
    plane = pi / 3                          # plane of coil to field
    energy = lambda a: -100 * 3 * 0.02 * 0.5 * cos(a)
    a, h = pi / 2 - plane, 1e-6
    return abs(energy(a + h) - energy(a - h)) / (2 * h)


def eeps_027():
    kh, ke = 80 / 50, 40 / 50 ** 2
    return kh * 60 + ke * 60 ** 2


def eeps_030():
    flux = lambda t: 4e-3 * sin(377 * t)
    h = 1e-7
    return max(abs(150 * (flux(t + h) - flux(t - h)) / (2 * h)) for t in [k * 1e-5 for k in range(2000)])


def eeps_031():
    vx, vy = 12 * cos(pi / 3), 12 * sin(pi / 3)     # field along x, rod along z
    return abs(0.4 * vy - 0.0 * vx) * 0.5


def eeps_032():
    w = 300 * 2 * pi / 60
    return _integral(lambda r: 0.5 * w * r, 0.0, 0.4)


def eeps_034():
    return _root(lambda m: (30 - 2 * m) - (14 + 2 * m), 0.0, 20.0)


def eeps_035():
    m = (202 - 40 - 90) / 2
    return m / sqrt(40 * 90)


def eeps_036():
    return 400 * 0.70 * 0.6e-3 / 5 * 1000


def eeps_037():
    energy = lambda g: 2 * (1.2 ** 2 / (2 * _MU)) * 0.01 * g
    return (energy(0.002) - energy(0.001)) / 0.001 / 1000


def eeps_038():
    # LC circuit: peak capacitor voltage after the switch opens
    w = 1 / sqrt(0.5 * 2e-6)
    s = [20.0, 0.0]
    f = lambda t, y: [-y[1] / 0.5, y[0] / 2e-6]
    s = _rk4(f, 0.0, s, pi / (2 * w), 4000)
    return s[1] / 1000


def eeps_039():
    return 3e8 / sqrt(2.25) / 1e6


def eeps_041():
    v, i = solve([('V', 'a', 0, 24), ('R', 'a', 'b', 4), ('R', 'b', 0, 6), ('R', 'b', 'c', 3), ('I', 0, 'c', 2)])
    return i[2]


def eeps_042():
    v, i = solve([('V', 'a', 0, 20), ('R', 'a', 'b', 5), ('R', 'b', 0, 10), ('R', 'b', 'c', 2), ('V', 'c', 0, 8)])
    return i[2]


def eeps_043():
    v, i = solve([('V', 'a', 0, 0), ('R', 'a', 'b', 6), ('R', 'b', 0, 3), ('I', 0, 'b', 4)])
    return v['b']


def eeps_044():
    v, i = solve([('V', 'a', 0, 36), ('R', 'a', 'b', 12), ('R', 'b', 0, 6), ('I', 0, 'b', 1), ('R', 'b', 't', 4), ('R', 't', 0, 1e12)])
    return v['t']


def eeps_045():
    # independent source off, 1 A test current into the terminals
    v, i = solve([('R', 0, 'a', 4), ('F', 0, 'a', 3, 0), ('I', 0, 'a', 1)])
    return v['a']


def eeps_046():
    def power(rl):
        v, i = solve([('V', 'a', 0, 30), ('R', 'a', 'b', 6), ('R', 'b', 0, 3), ('R', 'b', 'c', 4), ('R', 'c', 0, rl)])
        return i[4] ** 2 * rl
    lo, hi = 0.1, 100.0
    for _ in range(200):
        a, b = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        lo, hi = (a, hi) if power(a) < power(b) else (lo, b)
    return power(lo)


def eeps_047():
    v, i = solve([('V', 'a', 0, 40), ('R', 'a', 'b', 10), ('R', 'b', 0, 40), ('R', 'b', 't', 8), ('V', 't', 0, 0)])
    return i[4]


def eeps_048():
    v, i = solve([('V', 's', 0, 10), ('R', 's', 'a', 100), ('R', 'a', 0, 200), ('R', 's', 'b', 300), ('R', 'b', 0, 200),
                  ('R', 'a', 'b', 80)])
    return i[5] * 1000


def eeps_049():
    v, i = solve([('I', 0, 'a', 1), ('R', 'a', 'b', 4), ('R', 'b', 0, 12), ('R', 'b', 'c', 2), ('R', 'c', 0, 12),
                  ('R', 'c', 'd', 2), ('R', 'd', 0, 4)])
    return v['a']


def eeps_050():
    v, i = solve([('I', 0, 'a', 6), ('R', 'a', 0, 2), ('V', 'a', 'b', 10), ('R', 'b', 0, 4)])
    return v['a']


def eeps_051():
    v, i = solve([('V', 's', 0, 12), ('R', 's', 'a', 2), ('R', 'a', 0, 6), ('R', 'a', 'b', 4), ('H', 'b', 0, 2, 1)])
    return i[1]


def eeps_052():
    v, i = solve([('I', 0, 'a', 9), ('R', 'a', 0, 6), ('R', 'a', 0, 3), ('R', 'a', 0, 2)])
    return i[1]


def eeps_053():
    v, i = solve([('I', 0, 'a', 1), ('R', 'a', 'c', 10), ('R', 'a', 'd', 20), ('R', 'c', 'd', 30), ('R', 'c', 0, 25),
                  ('R', 'd', 0, 5)])
    return v['a']


def eeps_054():
    f = lambda t, y: [((24 - y[0]) / 6000 - y[0] / 3000) / 100e-6]
    return _rk4(f, 0.0, [0.0], 0.3)[0]


def eeps_055():
    v, _ = solve([('V', 's', 0, 20), ('R', 's', 'a', 4000), ('R', 'a', 0, 6000)])
    return _rk4(lambda t, y: [-y[0] / (6000 * 50e-6)], 0.0, [v['a']], 0.6)[0]


def eeps_056():
    def slope(t, y):
        v, _ = solve([('V', 's', 0, 12), ('R', 's', 'a', 4), ('R', 'a', 0, 12), ('I', 'a', 0, y[0])])
        return [v['a'] / 2]
    return _rk4(slope, 0.0, [0.0], 1.0, 400)[0]


def eeps_057():
    _, i = solve([('V', 's', 0, 60), ('R', 's', 'a', 10), ('R', 'a', 0, 40), ('R', 'a', 'b', 10), ('V', 'b', 0, 0)])
    il = i[3]
    v, _ = solve([('R', 'a', 0, 40), ('I', 'a', 'b', il), ('R', 'b', 0, 10)])
    return abs(v['a'] - v['b'])


def eeps_058():
    _, i = solve([('V', 's', 0, 12), ('R', 's', 'a', 4), ('R', 'a', 0, 8), ('V', 'a', 0, 4)])
    return i[3]


def eeps_059():
    v, i = solve([('V', 's', 0, 20), ('R', 's', 'a', 5), ('V', 'a', 'b', 0), ('R', 'b', 0, 15)])
    return 0.5 * 2 * i[2] ** 2 + 0.5 * 10e-3 * v['b'] ** 2


def eeps_060():
    v, _ = solve([('V', 's', 0, 100), ('R', 's', 'a', 100e3), ('R', 'a', 0, 100e3), ('R', 'a', 0, 200e3)])
    return v['a']


def eeps_061():
    _, i = solve([('V', 'a', 0, 12), ('I', 0, 'a', 3), ('R', 'a', 0, 8)])
    return 12 * i[0]


def eeps_062():
    v, i = solve([('V', 's', 0, 20), ('R', 's', 'a', 2), ('I', 0, 'a', 3), ('R', 'a', 'b', 4), ('V', 'b', 0, 6)])
    return i[3]


def eeps_063():
    total = lambda rx: solve([('V', 's', 0, 24), ('R', 's', 'a', 2), ('R', 'a', 0, 10), ('R', 'a', 0, rx)])[1][1]
    return _root(lambda rx: total(rx) - 3.0, 1.0, 1000.0)


def eeps_064():
    v, _ = solve([('V', 's', 0, 2), ('R', 's', 'b', 20e3), ('V', 'b', 0, 0), ('F', 0, 'c', 50, 1), ('R', 'c', 0, 2e3),
                  ('R', 'c', 0, 3e3)])
    return v['c']


def eeps_065():
    return 2.0 * (1 + (75 - 20) / (234.5 + 20))


def eeps_066():
    return _root(lambda t: 0.80 * (234.5 + t) / (234.5 + 25) - 0.96, 0.0, 300.0)


def eeps_068():
    r = 1.0
    i1, i2 = sqrt(9 / r), sqrt(4 / r)
    return (i1 + i2) ** 2 * r


def eeps_069():
    r = _root(lambda r: (11.5 + 5 * r) - (10.5 + 15 * r), 0.0, 5.0)
    return (11.5 + 5 * r) / r


def eeps_072():
    def volts(r):
        return _rk4(lambda t, y: [(12 - y[0]) / (r * 470e-6)], 0.0, [0.0], 5.0, 500)[0]
    return _root(lambda r: volts(r) - 8, 2000.0, 100000.0) / 1000


def eeps_073():
    def volts(r):
        return _rk4(lambda t, y: [-y[0] / (r * 2000e-6)], 0.0, [400.0], 60.0, 500)[0]
    return _root(lambda r: volts(r) - 50, 5000.0, 100000.0) / 1000


def eeps_074():
    r, c, vs = 1000.0, 100e-6, 200.0
    tau = r * c
    return _integral(lambda t: (vs / r * exp(-t / tau)) ** 2 * r, 0.0, 30 * tau, 6000)


def eeps_075():
    i = lambda t: _rk4(lambda s, y: [-40 * y[0] / 0.8], 0.0, [1.0], t, 500)[0]
    return _root(lambda t: i(t) - 0.10, 0.001, 0.2) * 1000


def eeps_077():
    l, c = 8e-3, 20e-6
    # parallel RLC: s^2 + s/(RC) + 1/(LC) has a repeated root
    return _root(lambda r: (1 / (r * c)) ** 2 - 4 / (l * c), 0.5, 1000.0)


def eeps_079():
    r40, r100 = 230 ** 2 / 40, 230 ** 2 / 100
    _, i = solve([('V', 'a', 0, 230), ('R', 'a', 'b', r40), ('R', 'b', 0, r100)])
    return i[1] ** 2 * r40
