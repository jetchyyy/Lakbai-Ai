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


def eeps_181():
    ns = 120 * 60 / 6
    return (ns - 1164) / ns * 60


def eeps_182():
    ns = 120 * 60 / 4
    n = 1710
    rotor_field_wrt_rotor = ns - n
    return rotor_field_wrt_rotor


def eeps_183():
    pag = 40 - 1.5 - 0.5
    return pag * 0.04


def eeps_184():
    pag = 40 - 1.5 - 0.5
    pout = pag * (1 - 0.04) - 0.9
    return pout / 40 * 100


def eeps_185():
    ws = 2 * pi * 1200 / 60
    pm, w = 30e3, ws * (1 - 0.05)
    return pm / w


def _rotor_power(s):
    _, i = solve([('V', 'a', 0, 230), ('R', 'a', 'b', 0.3 + 0.6j), ('R', 'b', 0, 0.25 / s + 0.6j)])
    return abs(i[2]) ** 2 * 0.25 / s


def eeps_186():
    return _peak(_rotor_power, 1e-3, 1.0) * 100


def eeps_187():
    torque = lambda s: (0.2 / s) / ((0.2 / s) ** 2 + 1.0)      # stator impedance neglected, X = 1, R = 0.2
    sm = _peak(torque, 1e-3, 1.0)
    return 250 * torque(1.0) / torque(sm)


def eeps_188():
    z = 400 / (240 / sqrt(3))                       # per-phase standstill impedance of the delta winding
    return (400 / sqrt(3)) / z


def eeps_189():
    motor = 0.65 * 300
    return motor * 0.65


def eeps_190():
    xr, r2 = 1.2, 0.3
    torque = lambda rx: ((r2 + rx)) / ((r2 + rx) ** 2 + xr ** 2)
    return _peak(torque, 0.0, 10.0)


def eeps_191():
    return (1 - 0.9 ** 2) * 100


def eeps_194():
    _, i = solve([('V', 'a', 0, 230), ('R', 'a', 'b', 0.4 + 1j), ('R', 'b', 0, 30j), ('R', 'b', 0, 0.3 / 0.03 + 1j)])
    return abs(i[3])


def eeps_196():
    return 2 * 60 / (300 / 60)


def eeps_197():
    q, gamma = 3, radians(20)
    total = sum(cmath.exp(1j * k * gamma) for k in range(q))
    return abs(total) / q


def eeps_198():
    ph = 4.44 * 0.96 * 60 * 0.05 * 120
    return abs(ph - ph * cmath.exp(-2j * pi / 3)) 


def eeps_199():
    i = polar(1.0, -degrees(acos(0.8)))
    e = 1.0 + i * 1j * 0.8
    return (abs(e) - 1.0) * 100


def eeps_200():
    i = polar(1.0, degrees(acos(0.8)))
    e = 1.0 + i * 1j * 0.8
    return (abs(e) - 1.0) * 100


def eeps_202():
    e, v = polar(4000, 20), 6600 / sqrt(3)
    i = (e - v) / 5j
    return 3 * (v * i.conjugate()).real / 1e6


def eeps_203():
    pmax = 1.6 * 0.8
    return degrees(_root(lambda d: pmax * sin(d) - 0.8, 0.0, pi / 2))


def eeps_204():
    f = _root(lambda f: (61 - f) * 1.0 + (60.5 - f) * 1.0 - 2.5, 55.0, 65.0)
    return (61 - f) * 1.0


def eeps_205():
    return 2 * pi / (2 * pi * 60.2 - 2 * pi * 60)


def eeps_207():
    q_plant = 500 * sqrt(1 - 0.7 ** 2) / 0.7
    pf = lambda qc: 600 / abs(complex(600, q_plant - qc))
    return _root(lambda qc: pf(qc) - 0.95, 0.0, q_plant)


def eeps_210():
    v, e, xd, xq, d = 1.0, 1.4, 1.0, 0.6, radians(30)
    iq = v * sin(d) / xq
    idr = (e - v * cos(d)) / xd
    return v * sin(d) * idr + v * cos(d) * iq


def eeps_214():
    ns = 1800
    s = (ns - 1725) / ns
    return (2 - s) * 60


def eeps_215():
    main_angle = atan2(3.7, 4.5)
    w = 2 * pi * 60

    def gap(c):
        aux = complex(9.5, 3.5 - 1 / (w * c))
        return (main_angle - cmath.phase(aux)) - pi / 2
    return _root(gap, 20e-6, 5000e-6) * 1e6


def eeps_216():
    voc = 3300.0
    isc = 150.0
    return voc / sqrt(3) / isc


def eeps_217():
    field_for_rated_voltage, field_for_rated_current = 0.8, 1.0
    scr = field_for_rated_voltage / field_for_rated_current
    return 1 / scr


def eeps_219():
    ns = 120 * 60 / 6
    return (-ns - 1140) / -ns


def eeps_221():
    def meter_current(rsh):
        v, i = solve([('I', 0, 'a', 10e-3), ('R', 'a', 0, 50), ('R', 'a', 0, rsh)])
        return i[1]
    return _root(lambda r: meter_current(r) - 1e-3, 0.1, 49.0)


def eeps_222():
    return _root(lambda r: 3.0 / (r + 100) - 1e-3, 10.0, 1e6)


def eeps_223():
    return _integral(lambda t: 10 * sin(t), 0.0, pi) / (2 * pi)


def eeps_224():
    average_of_square = 100.0
    form = (1 / sqrt(2)) / (2 / pi)               # scale factor built in for sine waves
    return average_of_square * form


def eeps_225():
    return (0.015 * 150) / 60 * 100


def eeps_226():
    return 300 * (200 / 5) * (4800 / 120) / 1000


def eeps_228():
    length = 2000
    return _root(lambda x: 300 / 100 - (2 * length - x) / x, 1.0, 3999.0)


def eeps_229():
    w = 1000.0
    z1 = par(1000, 1 / (1j * w * 0.5e-6))
    zx = 600 * 400 / z1                            # balance: Z1 Zx = R2 R3
    return zx.imag / w * 1000


def eeps_230():
    steps = 1
    for _ in range(12):
        steps *= 2
    return 10 / steps * 1000


def eeps_231():
    energy_kwh = 15 / 750
    return energy_kwh / (40 / 3600)


def eeps_232():
    return 2.1 * 500e-6 * 120


def eeps_233():
    return _root(lambda t: 100 * (1 + 0.00385 * t) - 127, -100.0, 500.0)


def eeps_235():
    # solve the loop equations for R = 1: e = R - C, m = 4 e, C = 5 (m - 0.2 C)
    c = _root(lambda c: 5 * (4 * (1 - c) - 0.2 * c) - c, 0.0, 2.0)
    return c


def eeps_236():
    g = lambda s: 20 / (s + 4)
    c = _root(lambda c: g(0) * (1 - 0.5 * c) - c, 0.0, 10.0)
    return c


def eeps_237():
    return _root(lambda c: (6 + 4) * (1 - 0.2 * c) - c, 0.0, 20.0)


def eeps_238():
    return _root(lambda c: 5 * (8 * (0 - c) + 1) - c, -5.0, 5.0)


def eeps_239():
    y, dy, peak, t, h = 0.0, 0.0, 0.0, 0.0, 1e-3
    for _ in range(5000):
        k1 = (dy, 25 * (1 - y) - 4 * dy)
        k2 = (dy + h / 2 * k1[1], 25 * (1 - y - h / 2 * k1[0]) - 4 * (dy + h / 2 * k1[1]))
        k3 = (dy + h / 2 * k2[1], 25 * (1 - y - h / 2 * k2[0]) - 4 * (dy + h / 2 * k2[1]))
        k4 = (dy + h * k3[1], 25 * (1 - y - h * k3[0]) - 4 * (dy + h * k3[1]))
        y += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])
        dy += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
        peak = max(peak, y)
    return (peak - 1) * 100


def eeps_240():
    a1 = 4                        # s^2 + a1 s + a0: the envelope decays as exp(-a1 t / 2)
    return 4 / (a1 / 2)


def eeps_241():
    zeta = lambda k: 4 / (2 * sqrt(k))
    return _root(lambda k: zeta(k) - 0.5, 1.0, 1000.0)


def eeps_242():
    # at the stability limit s = jw satisfies (jw)^3 + 6 (jw)^2 + 8 jw + K = 0
    w = _root(lambda w: 8 * w - w ** 3, 1.0, 10.0)      # imaginary part
    return 6 * w ** 2                                   # real part gives K


def eeps_243():
    s = 1e-7
    g = 20 * (s + 2) / (s * (s + 4) * (s + 5))
    return 3 / s ** 2 / (1 + g) * s


def eeps_244():
    g0 = 9 * 4 / (0 + 2)
    c = _root(lambda c: g0 * (1 - c) - c, 0.0, 2.0)
    return (1 - c) * 100


def eeps_245():
    t = lambda g: g / (1 + 0.09 * g)
    d = 1e-4
    return (t(100 * (1 + d)) - t(100)) / t(100) / d * 10


def eeps_246():
    # C/R = 10/(s + 12): time to reach 63.2 percent of the final value, integrated numerically
    c, t, h = 0.0, 0.0, 1e-6
    final = 10 / 12
    while c < (1 - exp(-1)) * final:
        c += h * (10 * (1 - c) - 2 * c)
        t += h
    return t


def _loop(w, k, poles):
    s = 1j * w
    g = k / s
    for p in poles:
        g /= s + p
    return g


def eeps_249():
    w = _root(lambda w: _loop(w, 2, (1, 2)).imag, 0.5, 3.0)
    return 20 * log10(1 / abs(_loop(w, 2, (1, 2))))


def eeps_250():
    w = _root(lambda w: abs(_loop(w, sqrt(2), (1,))) - 1, 0.1, 10.0)
    return 180 + degrees(cmath.phase(_loop(w, sqrt(2), (1,))))


def eeps_251():
    # low-frequency asymptote 20 log K - 20 log w passes through 20 dB at w = 1
    return _root(lambda k: 20 * log10(k / 1.0) - 20, 0.1, 1000.0)


def eeps_252():
    gain = lambda s: -s * (s + 2) * (s + 4)
    return _peak(gain, -2.0, 0.0)


def eeps_256():
    sizes = [240, 210, 150]
    return 80 * sizes[2] / sum(sizes)
