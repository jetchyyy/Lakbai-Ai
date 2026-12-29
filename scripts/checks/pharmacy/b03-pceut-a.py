"""Answer checks for PhLE mock board b03-pceut-a (Pharmaceutics)."""

import math


def pceut_b03_002():
    return 10 ** (4.50 - 4.20)


def pceut_b03_003():
    return -1.86 * (0.20 * 1 + 0.10 * 1.85)


def pceut_b03_006():
    k, pka, ph = 12.0, 4.8, 3.8
    d = k / (1 + 10 ** (ph - pka))
    return 100 * d / (1 + d)


def pceut_b03_007():
    s0, pka, ph = 0.50, 7.8, 6.8
    return s0 * (1 + 10 ** (pka - ph))


def pceut_b03_012():
    v0, vf = 100.0, 78.0
    return (v0 - vf) / v0 * 100


def pceut_b03_013():
    eta0, phi = 0.89, 0.05
    return eta0 * (1 + 2.5 * phi)


def pceut_b03_016():
    d_cm, rho = 2.5e-4, 1.25
    return 6 / (rho * d_cm) / 1e4


def pceut_b03_017():
    f, length, beta = 580.0, 6.0, 0.96
    return f * beta / (2 * length)


def pceut_b03_022():
    c0, k0 = 50.0, 1.2
    return 0.10 * c0 / k0


def pceut_b03_023():
    k = math.log(1 / 0.90) / 12
    return 0.693 / k


def pceut_b03_026():
    k40, ea, r = 5.0e-3, 75000.0, 8.314
    k25 = k40 * math.exp(-ea / r * (1 / 298.15 - 1 / 313.15))
    return 0.105 / k25


def pceut_b03_027():
    c0, k = 0.040, 0.25
    return 1 / (k * c0)


def pceut_b03_033():
    core_mg, gain, n, solids = 350.0, 0.040, 20000, 0.15
    return core_mg * gain * n / solids / 1e6


def pceut_b03_034():
    f, d, t = 90.0, 12.0, 4.0
    return 2 * f / (math.pi * d * t)


def pceut_b03_038():
    m, d, h, true = 0.500, 1.00, 0.50, 1.45
    apparent = m / (math.pi * (d / 2) ** 2 * h)
    return 100 * (1 - apparent / true)


def pceut_b03_039():
    capsules, dose, source, contents, size, grain = 60, 125, 250, 300, 2, 65
    total = capsules * (7 - size) * grain
    used = capsules * dose / source * contents
    return (total - used) / 1000


def pceut_b03_040():
    au, as_, cs, dilution, vol, label = 0.420, 0.500, 0.05, 2, 900, 100
    return au / as_ * cs * dilution * vol / label * 100


def pceut_b03_046():
    high, low, target, total = 5.0, 0.5, 2.0, 90.0
    return total * (target - low) / (high - low)


def pceut_b03_047():
    oil = 60.0
    return oil * 1 / 4
