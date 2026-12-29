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
    bulk, ci = 0.50, 22.0
    return bulk / (1 - ci / 100)


def pceut_b03_013():
    mass, true, volume, eta0 = 8.0, 1.60, 100.0, 0.89
    phi = mass / true / volume
    return eta0 * (1 + 2.5 * phi)


def pceut_b03_016():
    sw_cm2, rho = 3.0 * 1e4, 1.25
    return 6 / (rho * sw_cm2) * 1e4


def pceut_b03_017():
    gamma, f, length = 72.0, 900.0, 6.0
    return 2 * length * gamma / f


def pceut_b03_022():
    label, c0, k0 = 50.0, 55.0, 1.2
    return (c0 - 0.90 * label) / k0


def pceut_b03_023():
    k = math.log(1 / 0.90) / 12
    return 100 * math.exp(-k * 48)


def pceut_b03_026():
    k40, ea, r = 5.0e-3, 75000.0, 8.314
    k25 = k40 * math.exp(-ea / r * (1 / 298.15 - 1 / 313.15))
    return 0.105 / k25


def pceut_b03_027():
    c0, k = 0.040, 0.25
    return (1 / (0.25 * c0) - 1 / c0) / k


def pceut_b03_033():
    core_mg, gain, n, solids, sprayed_kg = 350.0, 0.040, 20000, 0.15, 2.50
    return 100 * core_mg * n / 1e6 * gain / (sprayed_kg * solids)


def pceut_b03_034():
    sigma, d, t = 1.5, 12.0, 4.0
    return sigma * math.pi * d * t / 2


def pceut_b03_038():
    m, d, porosity, true = 0.500, 1.00, 0.120, 1.45
    return 10 * m / (true * (1 - porosity) * math.pi * (d / 2) ** 2)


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
    acacia = 12.5
    return 4 * acacia
