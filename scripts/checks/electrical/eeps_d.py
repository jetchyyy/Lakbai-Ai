"""Answer checks for EEPS part D (eeps-261 to eeps-320)."""
from math import acos, atan, ceil, cos, pi, radians, sin, sqrt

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


def _first(ok, values):
    return next(v for v in values if ok(v))


def eeps_261():
    return _first(lambda n: n * 5000 * 0.6 * 0.8 / (12 * 8) >= 500, range(1, 200))


def eeps_262():
    useful = sum(6400 for _ in range(15)) * 0.55 * 0.75
    return useful / (10 * 7)


def _horizontal(i, h, x):
    d = sqrt(h * h + x * x)
    return i / d ** 2 * (h / d)


def eeps_263():
    return _horizontal(2000, 4, 3)


def eeps_264():
    d = sqrt(4 ** 2 + 3 ** 2)
    return 2000 / d ** 2 * (3 / d)


def eeps_265():
    return _horizontal(1000, 3, 4) + _horizontal(1000, 3, -4)


def eeps_266():
    old, new = 100 * 86 * 3000 / 1000, 100 * 40 * 3000 / 1000
    return (old - new) * 10


def eeps_267():
    wall = 2 * (12 + 8) * 2.25
    return 2.5 * wall / (12 * 8)


def eeps_268():
    out = 1.0
    for factor in (0.90, 0.85, 0.95):
        out *= factor
    return out


def eeps_269():
    return _root(lambda s: 15000 * 0.4 * 0.8 / (10 * s) - 15, 1.0, 500.0)


def eeps_272():
    va = 350 * 24
    return min(va, 3000) + 0.35 * max(0, min(va, 120000) - 3000)


def eeps_273():
    load = 600 * 28
    return _first(lambda n: n * 230 * 20 * 0.8 >= load, range(1, 50))


def eeps_274():
    va = 150 * 180 / 1000
    return min(va, 10) + 0.5 * max(0, va - 10)


def eeps_275():
    need = 32 + 0.25 * 32 + 12
    return _first(lambda r: r >= need, [15, 20, 25, 30, 40, 45, 50, 60, 70, 80, 90, 100])


def eeps_276():
    flc = [40, 28, 15]
    return sum(flc) + 0.25 * max(flc)


def eeps_277():
    return 55 * 0.91 * 0.70


def eeps_278():
    counted = 2 * 3
    factor = 0.8 if 4 <= counted <= 6 else 0.7
    return 60 * factor


def eeps_279():
    r = 3.3 * 60 / 1000
    _, i = solve([('I', 0, 'a', 40), ('R', 'a', 'b', r), ('R', 'b', 'c', (230 - 1) / 40), ('R', 'c', 0, r)])
    return 40 * 2 * r / 230 * 100


def eeps_280():
    z = complex(0.39, 0.09) * 0.150
    i = polar(100, -36.8698976)
    return sqrt(3) * (z * i).real      # in-phase part of the drop: the approximate method


def eeps_281():
    sizes = [(3.5, 5.2), (5.5, 3.3), (8.0, 2.3), (14, 1.3), (22, 0.83)]
    return _first(lambda s: 25 * r_of(s, sizes) * 0.080 * 2 <= 0.03 * 230, [s for s, _ in sizes])


def r_of(size, sizes):
    return dict(sizes)[size]


def eeps_282():
    return (40 + 60 + 30 + 50) / 150


def eeps_283():
    group = 60 * 0.9 + 150 * 0.6
    return group / 1.2 / 0.85


def eeps_284():
    zt = 0.04 * 230 ** 2 / 100e3
    return 230 / sqrt(3) / (zt + 0.01) / 1000


def eeps_287():
    return 50e3 / (sqrt(3) * 400) * 1.35


def eeps_290():
    return 5.0 - 2.8


def eeps_291():
    return _integral(lambda t: 200 * 0.45, 0, 720, 100)


def eeps_292():
    loads = [14, 9, 10]
    mean = sum(loads) / 3
    return max(abs(x - mean) for x in loads) / mean * 100


def eeps_294():
    return 12 / 0.8 * 1.25


def eeps_295():
    # generator as emf behind X'd feeding the starting impedance, per unit on the generator rating
    _, i = solve([('V', 'e', 0, 1), ('R', 'e', 't', 0.25j), ('R', 't', 0, 1j / (200 / 250))])
    return (1 - abs(i[2] * 1j / (200 / 250))) * 100


def eeps_296():
    return 1.5 * 2.1


def eeps_297():
    return _first(lambda n: n * 180000 * 0.7 * 0.75 / (100 * 60) >= 200, range(1, 100))


def eeps_299():
    intensity = 1256.6 / (4 * pi)
    return intensity / 2 ** 2


def eeps_300():
    # a Lambertian surface emits pi * L lumens per square metre
    exitance = 500 * 0.7
    hemisphere = _integral(lambda t: 2 * pi * cos(t) * sin(t), 0, pi / 2)
    return exitance / hemisphere


def eeps_301():
    day = [20] * 6 + [50] * 6 + [60] * 6 + [30] * 6
    return sum(day) / len(day) / max(day) * 100


def eeps_302():
    return 262800 / (50 * 6000) * 100


def eeps_303():
    return _integral(lambda t: 100 - 60 * t / 8760, 0, 8760, 100) / 1000


def eeps_304():
    mass_flow = 25 * 1000
    return mass_flow * 9.81 * 60 * 0.85 / 1e6


def eeps_305():
    heat_per_hour = 100e3 * 10500          # kJ
    return heat_per_hour / 23000 / 1000


def eeps_306():
    area = _integral(lambda r: 2 * pi * r, 0, 20, 100)
    air_power_per_s = 0.5 * (1.225 * area * 8) * 8 ** 2
    return 0.4 * air_power_per_s / 1000


def eeps_307():
    v, _ = solve([('V', 's', 0, 220), ('R', 's', 'a', 0.001 * 100), ('R', 'a', 'b', 0.001 * 150),
                  ('I', 'a', 0, 60), ('I', 'b', 0, 40)])
    return 220 - v['b']


def eeps_308():
    _, i = solve([('V', 'a', 0, 230), ('R', 'a', 'b', 0.1), ('R', 'b', 'c', 0.2), ('R', 'a', 'c', 0.2),
                  ('I', 'b', 0, 50), ('I', 'c', 0, 30)])
    return i[1]


def eeps_309():
    _, i = solve([('V', 'a', 0, 230), ('V', 'b', 0, 228), ('R', 'a', 'p', 0.1), ('R', 'p', 'q', 0.2), ('R', 'q', 'b', 0.2),
                  ('I', 'p', 0, 40), ('I', 'q', 0, 60)])
    return i[2]


def eeps_311():
    circuits = 6
    diameters = circuits // 2
    return diameters * 3


def eeps_312():
    units = [10, 10]
    return (sum(units) - max(units)) * 1.25


def eeps_314():
    return 13.8 / sqrt(3) * 1.05


def eeps_316():
    current = lambda v: 1 / v                # same power
    area = lambda v: current(v) ** 2         # loss = I^2 R with the same percentage, so area ~ I^2 / P
    return area(13.8) / area(4.16) * 100


def eeps_317():
    return (500 - 455 - 5) / 500 * 100


def eeps_319():
    s_new = 1000 * 0.70 / 0.95
    return 1000 - s_new
