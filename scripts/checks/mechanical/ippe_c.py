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
