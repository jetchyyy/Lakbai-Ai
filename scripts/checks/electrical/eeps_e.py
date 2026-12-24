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


def eeps_339():
    zc = sqrt((1.0e-3 / 1000) / (11.5e-9 / 1000))
    return 230e3 ** 2 / zc / 1e6


def eeps_340():
    y, z = 1.0e-3j, 100j
    v, _ = solve([('V', 's', 0, 220), ('R', 's', 0, 2 / y), ('R', 's', 'r', z), ('R', 'r', 0, 2 / y)])
    return abs(v['r'])


def eeps_346():
    w, l, t = 0.85 * 9.81, 250, 20000
    a = t / w                                  # catenary parameter
    return a * ((exp(l / 2 / a) + exp(-l / 2 / a)) / 2 - 1)


def eeps_347():
    weight, ice, wind = 8.0, 3.0, 12.0
    resultant = abs(complex(wind, weight + ice))
    return resultant * 200 ** 2 / (8 * 25000)


def eeps_348():
    k = 0.1
    # ladder of three equal units with shunt capacitance k at each junction, solved as impedances
    v, _ = solve([('V', 't', 0, 1), ('R', 't', 'b', -1j), ('R', 'b', 0, -1j / k), ('R', 'b', 'a', -1j),
                  ('R', 'a', 0, -1j / k), ('R', 'a', 0, -1j)])
    drops = [abs(v['a']), abs(v['b'] - v['a']), abs(1 - v['b'])]
    return 1 / (3 * max(drops)) * 100


def eeps_349():
    p = lambda x: 1.0 * 1.0 / x
    return (p(0.5 * (1 - 0.3)) - p(0.5)) / p(0.5) * 100


def eeps_352():
    z = complex(0, 50)
    y = 0.002j
    m1 = [[1, z], [0, 1]]
    m2 = [[1, 0], [y, 1]]
    return complex(sum(m1[0][k] * m2[k][0] for k in range(2)))


def eeps_353():
    vs, vr = polar(1.05, 20), polar(1.0, 0)
    i = (vs - vr) / 0.4j
    return (vs * i.conjugate()).imag


def _seq(va, vb, vc):
    a = polar(1, 120)
    return ((va + vb + vc) / 3, (va + a * vb + a * a * vc) / 3, (va + a * a * vb + a * vc) / 3)


def eeps_354():
    return complex(_seq(polar(10, 0), polar(10, -90), polar(10, 120))[0])


def eeps_355():
    return complex(_seq(polar(230, 0), polar(230, -120), 0)[1])


def eeps_356():
    return complex(polar(0.1, 180) + polar(0.9, 0) + polar(0.2, 180))


def eeps_357():
    return abs(3 * polar(2.5, -35))


def eeps_362():
    _, v1, v2 = _seq(polar(231, 0), polar(220, -120), polar(220, 120))
    return abs(v2) / abs(v1) * 100


def _fault(z1, z2, z0, kind, zf=0, e=1.0):
    """Fault current in per unit from the phase boundary conditions, by solving the interconnected sequence circuits."""
    if kind == '3ph':
        _, i = solve([('V', 'e', 0, e), ('R', 'e', 'f', z1), ('R', 'f', 0, zf if zf else 1e-12)])
        return abs(i[2])
    if kind == 'lg':
        _, i = solve([('V', 'e', 0, e), ('R', 'e', 'a', z1), ('R', 'a', 'b', z2), ('R', 'b', 'c', z0),
                      ('R', 'c', 0, 3 * zf if zf else 1e-12)])
        return 3 * abs(i[1])
    a = polar(1, 120)
    if kind == 'll':
        _, i = solve([('V', 'e', 0, e), ('R', 'e', 'f', z1), ('R', 'f', 0, z2)])
        i1 = i[1]
        return abs(a * a * i1 - a * i1)
    v, i = solve([('V', 'e', 0, e), ('R', 'e', 'f', z1), ('R', 'f', 0, z2), ('R', 'f', 0, z0 + 3 * zf)])
    return i                                    # [source, z1, z2, z0]


def eeps_363():
    zth = par(0.2j + 0.1j, 0.6j)
    return _fault(zth, zth, zth, '3ph')


def eeps_364():
    return 100 / 0.25


def eeps_365():
    ib = 20e3 / (sqrt(3) * 13.8)
    return _fault(0.25j, 0.2j, 0.1j, 'lg') * ib / 1000


def eeps_366():
    zn = 0.4 / (13.8 ** 2 / 20)
    return _fault(0.2j, 0.2j, 0.08j + 3 * 1j * zn, 'lg')


def eeps_367():
    ib = 50e3 / (sqrt(3) * 11)
    return _fault(0.2j, 0.25j, 1j, 'll') * ib / 1000


def eeps_368():
    return abs(_fault(0.2j, 0.2j, 0.1j, 'dlg')[1])


def eeps_369():
    _, i = solve([('V', 'g', 0, 1), ('R', 'g', 'f', 0.2j), ('V', 'm', 0, 1), ('R', 'm', 'f', 0.3j), ('R', 'f', 0, 1e-12)])
    return abs(i[4])


def eeps_370():
    x = 0.15 + 0.10 + 40 / (115 ** 2 / 100)
    return 100e3 / (sqrt(3) * 115) / x


def eeps_371():
    zf = 5 / (13.8 ** 2 / 10)
    return _fault(0.15j, 0.15j, 0.05j, 'lg', zf)


def eeps_372():
    # two-bus network whose bus impedance matrix has the stated entries: solve with a voltage source and a short at bus 2
    z = [[0.20j, 0.12j], [0.12j, 0.25j]]
    i_fault = 1.0 / z[1][1]
    return abs(1.0 - z[0][1] * i_fault)


def eeps_373():
    target = 100 / 250
    return _root(lambda x: x + 0.15 - target, 0.0, 2.0) * (11 ** 2 / 100)


def eeps_375():
    i_ac, i_dc = 8.0, 6.0
    wave = lambda t: i_dc + i_ac * sqrt(2) * sin(t)
    return sqrt(_integral(lambda t: wave(t) ** 2, 0.0, 2 * pi) / (2 * pi))


def eeps_378():
    a = polar(1, 120)
    va, vb, vc = 0, polar(1, -120), polar(1, 120)
    shift = -polar(1, 0)                        # ungrounded neutral moves so that phase a sits at ground
    return abs(vb + shift) * 13.8 / sqrt(3)


def eeps_379():
    return complex(1 / 0.1j + 1 / 0.2j + 1 / 0.25j)


def eeps_380():
    return complex(-(1 / complex(0.02, 0.1)))


def eeps_382():
    y = 1 / 0.2j
    s = complex(-0.8, -0.4)
    v1, v2 = 1.0 + 0j, 1.0 + 0j
    v2 = (s.conjugate() / v2.conjugate() + y * v1) / y
    return complex(v2)


def eeps_383():
    # DC power flow: susceptances as conductances, injections as current sources, angles as node voltages
    v, i = solve([('R', 'a', 'b', 0.2), ('R', 'b', 'c', 0.25), ('R', 'a', 'c', 0.5),
                  ('I', 'b', 0, 0.5), ('I', 'c', 0, 0.9), ('V', 'a', 0, 0)])
    return i[0] * 100


def eeps_385():
    cost = lambda p1: 8 * p1 + 0.01 * p1 ** 2 + 10 * (600 - p1) + 0.008 * (600 - p1) ** 2
    lo, hi = 0.0, 600.0
    for _ in range(200):
        u, v = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        lo, hi = (lo, v) if cost(u) < cost(v) else (u, hi)
    return (lo + hi) / 2


def eeps_386():
    cost = lambda p1: 6 * p1 + 0.005 * p1 ** 2 + 8 * (600 - p1) + 0.01 * (600 - p1) ** 2
    best = min((cost(p), p) for p in range(100, 401))[1]
    return 600 - best


def eeps_387():
    return 20 / (1 - 0.15)


def eeps_388():
    h, f, pa = 5.0, 60, 0.4
    return pa * pi * f / h * 180 / pi


def eeps_389():
    energy = 4.0 * 250                  # MJ stored
    return energy / 100


def _dcr(d0):
    """Critical clearing angle by equating accelerating and decelerating areas."""
    pm = sin(d0)
    dmax = pi - d0

    def net(dc):
        accel = pm * (dc - d0)
        decel = _integral(lambda d: sin(d) - pm, dc, dmax, 400)
        return accel - decel
    return _root(net, d0, dmax)


def eeps_390():
    return degrees(_dcr(radians(30)))


def eeps_391():
    d0, dc, h, f, pm = 0.5, 1.4, 4.0, 60, 1.0
    accel = pi * f * pm / h
    return _root(lambda t: d0 + 0.5 * accel * t * t - dc, 0.0, 5.0)


def eeps_392():
    kinetic = lambda freq: 5.0 * 500 * (freq / 60) ** 2
    h = 1e-4
    dE = (kinetic(60 + h) - kinetic(60 - h)) / (2 * h)
    return 50 / dE


def eeps_394():
    secondary = 3000 / (400 / 5)
    return secondary / (5 * 1.25)


def eeps_395():
    m, tms = 5.0, 0.3
    return tms * 0.14 / (exp(0.02 * log(m)) - 1)


def eeps_396():
    i1, i2 = 4.8, 4.0
    return 0.2 * (i1 + i2) / 2


def eeps_397():
    v_secondary = (0.8 * 20) * 100 / (132e3 / 110)
    i_secondary = 100 / (600 / 1)
    return v_secondary / i_secondary


def eeps_398():
    downstream, breaker, margin = 0.4, 0.08, 0.22
    return downstream + breaker + margin
