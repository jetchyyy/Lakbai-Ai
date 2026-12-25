"""Answer checks for mock board 2, IPPE items 001-050."""
from math import acos, atan, cos, exp, log, pi, sqrt, tan

from props import saturated, steam


def _near(printed, computed):
    assert abs(printed / computed - 1) < 0.005, (printed, computed)


def ippe_b02_001():
    f, rho = 1.1, 1.2
    at_j = f * 36 + 0.60 * rho * 5**2 / 2 + 45
    run_b = f * 14 + 0.90 * rho * 6**2 / 2 + 30
    return at_j - run_b


def ippe_b02_002():
    caught = 15 * 6.0 - 18 * 0.90
    return 100 * caught / (15 * 6.0)


def ippe_b02_006():
    n, v1, p1, px, p2 = 1.30, 500, 14.7, 44.1, 132.3
    t1, t3 = 70 + 459.67, 100 + 459.67
    v3 = v1 * (p1 / px) * (t3 / t1)
    def stage(p, v, ratio):
        return n / (n - 1) * p * 144 * v * (ratio ** ((n - 1) / n) - 1) / 33000
    return stage(p1, v1, px / p1) + stage(px, v3, p2 / px)


def ippe_b02_007():
    perimeter = 2.4 + 1.2 + 1.2
    q = 1.4 * perimeter * 0.90 * 0.30
    return 1.2 * q * (1 - 0.60) * (90 - 52)


def ippe_b02_013():
    total = 0
    for charge, compressors in ((6, 1), (9, 1), (12, 1), (45, 2)):
        if charge > 9:
            total += 2 * compressors + 1 + 1 + 1
    return total


def ippe_b02_015():
    motor_kw = 110 / 0.92
    p = 400 + motor_kw
    q = 400 * tan(acos(0.75)) - motor_kw * tan(acos(0.80))
    return p / sqrt(p * p + q * q)


def ippe_b02_016():
    c, l, w, f, rise = 800, 60, 94, 1.4, 8
    along = c * l * w * f / 1e6
    lift = c * w / 60 * rise / 33000
    return (along + lift) / 0.85


def ippe_b02_017():
    low, h2, h3, h5, h7 = 0.50, 1595, 1467.0, 341.6, 223.2
    flash = low * ((h2 - h3) + (h5 - h7)) / (h3 - h5)
    return low + flash


def ippe_b02_018():
    npshr, margin, friction = 4.0, 0.5, 1.2
    _near(115.2, saturated(P=170)[0].T)
    surface = 0.0  # vessel pressure minus vapor pressure, saturated water
    return npshr + margin + friction - surface


def ippe_b02_019():
    wf, wm, we, water = 0.015, 0.042, 0.060, 900
    through = water / (we - wm)
    fresh = water / (we - wf)
    return through - fresh


def ippe_b02_020():
    tons = 30 * 60 * (623.5 - 146.9) / 12000
    kw = 76 / 0.90 / 0.92 * 0.746
    return kw / tons


def ippe_b02_022():
    q_min = max(200, 240)
    return (1.23 * q_min * (24 - 13) - 1500) / 1000


def ippe_b02_023():
    m, r, t, n = 0.04 * 50, 0.1889, 40 + 273, 1.30
    w = n * r * t / (n - 1) * ((101.325 / 12) ** (1 - 1 / n) - 1)
    return m * w / 0.75


def ippe_b02_024():
    demand = 800 * 0.746 / 0.90
    energy = 2 * 0.25 * demand * 730
    return abs(7 * energy - (500 * demand + 5 * energy))


def ippe_b02_025():
    mg_cp, t_in, t_sat = 60 * 1.10, 540, 250.4
    h_sh, h_eco, h_fw = 3307.9, 1048.8, 443.1
    _near(h_sh, steam(P=4000, T=440).h)
    _near(h_eco, steam(P=4000, T=t_sat - 8).h)
    _near(h_fw, steam(P=4000, T=105).h)
    t_pinch = t_sat + 10
    ms = mg_cp * (t_in - t_pinch) / (h_sh - h_eco)
    total = ms * (h_sh - h_fw)
    return t_in - total / mg_cp
