"""Answer checks for practice bank part ippe-a (fuels and diesel; steam, gas turbine and combined cycle plants)."""
from math import exp, log, pi, sqrt

from props import saturated, steam


def _near(printed, computed):
    assert abs(printed / computed - 1) < 0.005, (printed, computed)


def ippe_001():
    api = 141.5 / 0.910 - 131.5
    return 41130 + 139.6 * api


def ippe_002():
    rho = 1000 * 0.920 * (1 - 0.0007 * (55 - 15.6))
    return rho * 45


def ippe_003():
    litre_per_h = 800 * 0.240 / 0.870
    return litre_per_h * 18


def ippe_004():
    c, h, o, s = 0.720, 0.048, 0.096, 0.012
    free_h = h - o / 8
    return 33820 * c + 144212 * free_h + 9304 * s


def ippe_005():
    water = 0.050 * 9 + 0.220
    return 21000 - water * 2442


def ippe_006():
    return sum((11.5 * 0.66, 34.5 * (0.045 - 0.080 / 8), 4.3 * 0.030))


def ippe_007():
    carbon, hydrogen = 12, 26
    theoretical = 137.3 * (carbon + hydrogen / 4) / (12 * carbon + hydrogen)
    return 180 * theoretical * (1 + 0.60)


def ippe_008():
    air = 5000 * 1.30 * (11.5 * 0.70 + 34.5 * (0.045 - 0.070 / 8) + 4.3 * 0.015)
    burnt_fuel = 5000 - 5000 * 0.105
    return air + burnt_fuel


def ippe_009():
    spare = 5.5 - 0.4 / 2
    supplied = 81.1 * 0.264
    return 100 * spare / (supplied - spare)


def ippe_010():
    return 24600 * 100 / (100 - 12 - 14)


def ippe_011():
    dry = 100 - 9.0
    return 100 * (dry - 31.0 - 11.0) / dry


def ippe_012():
    work_per_cycle = 4800 * 4 * pi          # N.m over two revolutions
    swept = 6 * pi * 0.170 ** 2 / 4 * 0.220
    return work_per_cycle / swept / 1000


def ippe_013():
    per_cylinder = 900 / 8
    swept = per_cylinder / 1100 / (720 / 60 / 2)
    return 1000 * (swept * 4 / (pi * 1.3)) ** (1 / 3)


def ippe_014():
    swept_in3 = 6 * pi * 2.5 ** 2 * 6.0
    return 100 * 330 * 1728 / (swept_in3 * 1800 / 2)


def ippe_015():
    mep = 45 * 1850 / 75                     # kPa
    ip = 4 * mep * (pi * 0.125 ** 2) * 0.300 * 450 / 2 / 60
    return ip - 215


def ippe_016():
    energy_in = 12.5 * 42700
    work_out = 320 * 9 * 60
    return 100 * work_out / energy_in


def ippe_017():
    return 5400 * 0.860 * 45000 / 21600


def ippe_018():
    fuel = 600 * 100 / 36
    return fuel * 28 / 100


def ippe_019():
    per_m3 = 1000 * 4.187 * (79 - 68)        # kJ per m3 of water
    return 480 * 3600 / per_m3


def ippe_020():
    p = 101.325 - 83.312 * 2000 / 1000 * 0.133322
    return 1000 * p / 101.325 / sqrt((42 + 273.15) / (25 + 273.15))


def ippe_021():
    displacement, clearance = 1.0, 0.075
    ratio = (displacement + clearance) / clearance
    return 100 * (1 - ratio ** (1 - 1.4))


def ippe_022():
    r, rc, k = 18, 2.2, 1.4
    t2 = r ** (k - 1)
    t3 = t2 * rc
    t4 = t3 * (rc / r) ** (k - 1)
    cv = 1.0
    return 100 * (1 - cv * (t4 - 1) / (k * cv * (t3 - t2)))


def ippe_023():
    t2 = 310 * exp(0.4 * log(17))
    return 1 + 1100 / (1.005 * t2)


def ippe_028():
    useful = 2545
    fuel = 0.38 * 19400
    return 100 * useful / fuel
