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
    nu, V, D = 1.2e-4, 1.5, 0.05
    # Hagen-Poiseuille
    return 32 * nu * 40 * V / (_G * D ** 2)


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
    r1 = 0.114 / 2
    r2 = r1 + 0.050
    R = log(r2 / r1) / (2 * pi * 0.055) + 1 / (10 * 2 * pi * r2)
    return (180 - 30) / R


def ippe_171():
    r1 = 168 / 2
    return r1 * (exp(2 * pi * 0.070 * (220 - 50) / 120) - 1)


def ippe_172():
    return (0.17 / 8 - 0.020 / 2) * 1000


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
    water = 1000 * _G * 0.180
    return 38000 / 0.75 / 3600 * water / 0.65 / 1000


def ippe_177():
    return 0.086 / (0.88 * 1000) / 1e-6


def ippe_178():
    U, L, H = 62, 100, 55
    return (L - U) / (L - H) * 100


def ippe_181():
    machine = 8000
    return (machine + 4 * machine) * _G / (96e3 / 2)


def ippe_182():
    return 2.0 * 3.5 * 1.2 * 2400 * 0.5 / 100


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
    dry = 2000 * (1 - 0.35)
    return 2000 * 0.35 - dry * 8 / 92


def ippe_191():
    water_frac_in, water_frac_out = 0.45, 0.06
    return 1500 * (1 - water_frac_out) / (1 - water_frac_in)


def ippe_192():
    dry = 250 / (1 + 0.12)
    return 250 - dry * (1 + 0.04)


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
    water = 80 * 0.60 - 80 * 0.25
    return water / (1.5 * 4)


def ippe_199():
    return (42 - 32) / (42 - 27) * 100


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
    kg_per_m = 0.060 * 0.75 * 800
    return 180 * 1000 / 3600 / kg_per_m


def ippe_205():
    kg_per_m = 4.5 / 1000 * 0.75 * 720 / 0.45
    return 60000 / 3600 / kg_per_m


def ippe_206():
    energy_per_hour = 80000 * _G * 30  # J
    return energy_per_hour / 3600 / 0.65 / 0.9 / 1000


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
    solids = 10000 * 0.10
    return (10000 - solids / 0.50) / 3200
