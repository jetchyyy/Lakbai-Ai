"""Answer checks for b01-ippe-a."""
from math import ceil, cos, log, pi, radians, sin, sqrt

from props import air, saturated, steam


def _near(printed, computed):
    assert abs(printed / computed - 1) < 0.005, (printed, computed)


def ippe_b01_001():
    total = 2400
    for count in range(2, 40, 2):                       # two equal rows
        for dia in (8, 10, 12):
            v = total / count / (pi * (dia / 12) ** 2 / 4)
            if v <= 600 and 0.0020 * v * dia <= 12:
                return v


def ippe_b01_002():
    test = 16 * 1.25
    return test * 9.81 / 2 / cos(radians(30))


def ippe_b01_003():
    water, electric = 14.1, 19.6
    return 100 * water / electric


def ippe_b01_004():
    flow = 265000 / 3600 / 1022
    d = (16.56 - 2 * 0.25) / 1000
    return ceil(flow / (1.8 * pi * d ** 2 / 4))


def ippe_b01_005():
    load, ratio, hf, hg = 180, 3, 154.1, 1450.3
    _near(hf, 154.1)
    return ratio * load / (hg - hf) * 3600


def ippe_b01_007():
    kva, x, pf, core, cu = 10, 0.5, 0.60, 0.120, 0.450
    out = kva * x * pf
    return 100 * out / (out + core + cu * x ** 2)


def ippe_b01_008():
    cfm, fresh, room, outside, loss = 2000, 400, 70, 40, 60000
    # the supply air must cover the building loss above room temperature (the mixture balance gives the same)
    mixed = (fresh * outside + (cfm - fresh) * room) / cfm
    heater = loss + 1.08 * fresh * (room - outside)
    return mixed + heater / (1.08 * cfm)


def ippe_b01_009():
    length, flow, cp, k, t1, ta = 2000, 12000, 0.48, 0.90, 250, 80
    t2 = t1
    for _ in range(100):
        t2 = t1 - k * length * ((t1 + t2) / 2 - ta) / (flow * cp)
    return t2


def ippe_b01_010():
    q = 350 * 6.5 * (120 - 45)
    return q / (2500 * 3600) * 60


def ippe_b01_011():
    w_in, w_out, eff = 3.0, 8.0, 0.80
    w_sat = w_in + (w_out - w_in) / eff
    table = {7.00: 8.8, 8.00: 10.7, 9.25: 12.8}
    for w, t in table.items():
        _near(w, air(T=t, rh=1.0).w * 1000)
    wb = table[round(w_sat, 2)]
    return wb + 2.47 * (w_sat - w_in)


def ippe_b01_012():
    _near(45.8, saturated(P=10)[0].T)
    carnot = 1 - (45.8 + 273.15) / (400 + 273.15)
    return 35.3 / carnot
