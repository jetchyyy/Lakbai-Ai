"""Answer checks for scripts/mechanical-bank/ippe-c."""
from math import pi, sqrt, log, exp, log10, tan, acos

from props import air, saturated

_G = 9.81


def _close(a, b):
    assert abs(a / b - 1) < 0.005, (a, b)


def _darcy(f, L, D, V):
    return f * L / D * V ** 2 / (2 * _G)


def ippe_162():
    return _darcy(0.020, 180, 0.100, 0.018 / (pi * 0.1 ** 2 / 4))


def ippe_163():
    return 0.005 * 4 * (500 / (6 / 12)) * 8 ** 2 / (2 * 32.2)


def ippe_164():
    # same head loss in both branches: solve for the flow in A by bisection
    lo, hi = 0.0, 0.050
    for _ in range(60):
        a = (lo + hi) / 2
        ha = 200 * (a / 0.150 ** 2) ** 2 / 0.150
        hb = 100 * ((0.050 - a) / 0.100 ** 2) ** 2 / 0.100
        lo, hi = (a, hi) if ha < hb else (lo, a)
    return a * 1000


def ippe_165():
    D = 0.075
    L = 60 + sum(n * r * D for n, r in ((4, 30), (2, 8), (1, 340)))
    return _darcy(0.022, L, D, 2.0)


def ippe_166():
    _close(0.1943, saturated(P=1000)[1].v)
    return 1000 * sqrt(5400 * 0.1943 / 3600 / 30 * 4 / pi)


def ippe_167():
    D = 0.15
    V = sqrt(2 * _G * (30 - 18) / (0.02 * 250 / D + 8))
    return 1000 * V * pi * D ** 2 / 4


def ippe_168():
    return 6.5e-6 * (388 - 70) * 200 * 12


def ippe_169():
    strain = 11.7e-6 * 80
    return strain * 200e9 * pi * (0.1143 ** 2 - 0.1023 ** 2) / 4 / 1000


def ippe_170():
    pressure_wall = 4.0 * 219.1 / (2 * 118)
    return (pressure_wall + 1.5) / (1 - 0.125)


def ippe_171():
    r1 = 168 / 2
    return r1 * (exp(2 * pi * 0.070 * (220 - 50) / 120) - 1)


def ippe_172():
    mass = 18 / (1.9 * 12)  # kg/s
    return mass / (0.88 * 1000) * 1000 * 60  # L/min


def ippe_173():
    R, P = 0.287, 101.325
    return 45 * P / R * (1 / (30 + 273.15) - 1 / (260 + 273.15))


def ippe_174():
    return 18 / (1 - 0.20) / (1.15 - 0.65)


def ippe_175():
    head_pa = 25 * 9.81  # 25 mm of water
    V = 0.40 * sqrt(2 * head_pa / 0.70)
    return sqrt(4 * (15 / 0.70) / (pi * V))


def ippe_176():
    air_hp_ft_lbf = 80000 / 60 / 0.047 * (7 * 5.2)
    return air_hp_ft_lbf / 33000 / 0.65


def ippe_177():
    return 0.086 / (0.88 * 1000) / 1e-6


def ippe_178():
    U, L, H = 62, 100, 55
    return (L - U) / (L - H) * 100


def ippe_181():
    machine = 8000
    return (machine + 4 * machine) * _G / (96e3 / 2)


def ippe_182():
    return 6 * 12 * 4 * 150 * 0.5 / 100


def ippe_183():
    return 0.11 * 5200 * 750 ** 0.5 / 2400


def ippe_184():
    return 32 * 38e-6 * 12 * 1.5 / (_G * 0.025 ** 2)


def ippe_185():
    h = lambda D: _darcy(0.02, 100, D, 0.02 / (pi * D ** 2 / 4))
    return 100 * (h(0.100) - h(0.125)) / h(0.100)


def ippe_186():
    l, v = saturated(P=700)
    _close(697.1, l.h)
    _close(2762.7, v.h)
    return 95 * 60 * 3600 / ((2762.7 - 697.1) * 1000)


def ippe_190():
    dry = 4000 * (1 - 0.35)
    return 4000 * 0.35 - dry * 8 / 92


def ippe_191():
    water_frac_in, water_frac_out = 0.45, 0.06
    return 1500 * (1 - water_frac_out) / (1 - water_frac_in)


def ippe_192():
    dry = 500 / (1 + 0.12)
    return 500 - dry * (1 + 0.04)


def ippe_193():
    a = air(T=30, w=0.012)
    _close(0.875, a.v)
    return 420 / (0.040 - 0.012) * 0.875


def ippe_194():
    _close(71.1, air(T=30, w=0.016).h)
    _close(133.2, air(T=90, w=0.016).h)
    return 200 / (0.034 - 0.016) * (133.2 - 71.1) / 3600


def ippe_195():
    dry = 1000 * 0.8
    product = dry / 0.95
    hv, hf = 2650, 125.7
    enthalpy_in = dry * 1.5 * 30 + 200 * hf
    enthalpy_out = dry * 1.5 * 80 + (product - dry) * (hf + 4.19 * 50) + (1000 - product) * hv
    return (enthalpy_out - enthalpy_in) / 3600


def ippe_196():
    l, v = saturated(P=600)
    _close(2085.6, v.h - l.h)
    return 520000 / (1 - 0.15) / 2085.6


def ippe_197():
    released = 300 * 3600 / 0.80
    return released / 42500


def ippe_198():
    water = 180 * 0.60 - 180 * 0.25
    return water / (0.30 * 40)


def ippe_199():
    return (108 - 90) / (108 - 80) * 100


def ippe_200():
    E = 500 * 1000 * 4.187 * 8 / 2420 / 1000
    D = 0.001 * 500
    B = E / (4 - 1)
    return E + D + B


def ippe_201():
    lb_per_h = 900 * 500
    return lb_per_h * (95 - 85) / 15000


def ippe_202():
    a1, a2 = air(T=32, wb=27), air(T=36, rh=0.95)
    for given, got in ((84.8, a1.h), (130.5, a2.h), (0.0206, a1.w), (0.0367, a2.w)):
        _close(given, got)
    # water in enthalpy + air in = water out + air out
    c, mw = 4.187, 80
    return (mw * c * 40 - mw * c * 30) / ((130.5 - 84.8) - (0.0367 - 0.0206) * c * 30)


def ippe_203():
    cold, wb, rng = 30.2, 26, 8
    return rng / (rng + cold - wb) * 100


def ippe_204():
    lb_per_ft = 0.65 * 0.75 * 50
    return 200 * 2000 / 60 / lb_per_ft


def ippe_205():
    kg_per_m = 4.5 / 1000 * 0.75 * 720 / 0.45
    return 60000 / 3600 / kg_per_m


def ippe_206():
    hp = 80 * 2000 / 3600 * 100 / 550
    return hp / 0.65 / 0.9


def ippe_207():
    lift_hp = 300 * 2000 * 40 / 3600 / 550
    return (lift_hp + 6.5) / 0.90


def ippe_208():
    swept = pi * 0.15 ** 2 * 0.25 * 60 * 60  # m3/h
    return swept * 0.30 * 650 / 1000


def ippe_209():
    air_volume = 12000 / 8 / 1.2 / 3600
    return air_volume / (pi * 0.075 ** 2)


def ippe_210():
    water_in = 50 * 0.85
    solids = 50 * 0.15
    return water_in - solids * 40 / 60


def ippe_211():
    solids = 20000 * 0.10
    return (20000 - solids / 0.50) / 6400


def ippe_218():
    sync = 60 / 3 * 60  # three pole pairs
    return (sync - 1164) / sync * 100


def ippe_219():
    input_w = 30000 / 0.91
    return input_w / 0.86 / (3 * 440 / sqrt(3))


def ippe_220():
    rev_per_s = 360 * 2.5 / 60
    return 2 * 60 / rev_per_s


def ippe_221():
    q = lambda pf: 200 * sqrt(1 / pf ** 2 - 1)
    return q(0.72) - q(0.95)


def ippe_222():
    phase_va = 500e3 / 3
    return phase_va / (480 / sqrt(3))


def ippe_223():
    k = (240 - 10 * 0.5) / 1200
    return (240 - 40 * 0.5) / k


def ippe_224():
    motor = 30 / 0.90
    s = complex(motor, motor / 0.85 * sqrt(1 - 0.85 ** 2)) + 20
    return abs(s)


def ippe_225():
    return 0 + (13.6 - 4) * (300 - 0) / (20 - 4)


def ippe_226():
    return -40 + (9.6 - 4) * (360 - (-40)) / (20 - 4)


def ippe_227():
    A1, A2 = pi * 0.15 ** 2 / 4, pi * 0.075 ** 2 / 4
    Q = 0.98 * sqrt(2 * 35000 / 1000 / (1 / A2 ** 2 - 1 / A1 ** 2))
    return Q * 1000


def ippe_228():
    return (157.3 - 100) / (100 * 0.00385)


def ippe_229():
    return (13.6 * 62.4 - 62.4) * (7 / 12) / 144


def ippe_230():
    band = 0.40 * 200  # degrees for full output travel
    return 50 + (120 - 104) / band * 100


def ippe_231():
    y = 0.0
    for _ in range(2000):  # settle the loop
        y += 0.05 * (4 * 2.5 * (10 - y) - y)
    return 10 - y


def ippe_232():
    return 10 * log10(sum(10 ** (x / 10) for x in (88, 85, 82)))


def ippe_233():
    intensity_ratio = (6 / 48) ** 2
    return 92 + 10 * log10(intensity_ratio)


def ippe_234():
    return (8.6 - 4.1) * 300 / 9


def ippe_235():
    volume_ratio = (25 + 273.15) / (180 + 273.15)
    return 220 / volume_ratio


def ippe_236():
    after_cyclone = 12 * 1000 - 0.75 * 12 * 1000
    return after_cyclone - 0.98 * after_cyclone


def ippe_237():
    lbmol = 4000 * 2.5 / 100 / 32
    return lbmol * (32 + 2 * 16)


def ippe_238():
    target = 30 + (1 - exp(-1)) * 100
    pts = [(0, 30), (2, 52.1), (4, 69.3), (8, 93.2), (12, 107.7), (16, 116.5)]
    for (t0, a), (t1, b) in zip(pts, pts[1:]):
        if a <= target <= b:
            return t0 + (t1 - t0) * (target - a) / (b - a)


def ippe_239():
    test = 1.40 * 1.2
    return test + test * 6 / 100


def ippe_240():
    return 12 * 8 * 4 * 8
