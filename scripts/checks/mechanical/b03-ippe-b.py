"""Answer checks for IPPE mock board 3, items 051-100."""
from math import log, sqrt, pi, exp
from props import steam, saturated, air


def ippe_b03_051():
    m, X, T = 500, [1.20, 0.90, 0.35, 0.10], [25, 60, 65, 85]
    vent = [(14000, 65), (5000, 75), (4000, 95)]
    duties = []
    for z in range(3):
        dT = T[z + 1] - T[z]
        q = m * (X[z] - X[z + 1]) * 2400 + m * 1.40 * dT + m * X[z + 1] * 4.19 * dT
        q += vent[z][0] * 1.01 * (vent[z][1] - 30)
        duties.append(q / 3600 + 10)
    return max(duties)


def ippe_b03_052():
    sens, lat, oa = 62, 14, 36
    per = 0.075 + 0.055 + 8 * 0.045
    fan = (1.23 * 6000 * 11 / 1000 - sens) / 0.075
    coil = (140 - sens - lat - oa) / per
    chiller = (40 * 3.516 - 5 - sens - lat - oa) / per
    return int(min(fan, coil, chiller))


def ippe_b03_053():
    annual = 12 * (265000 + 9000 * 10.6)
    assert annual > 4_000_000
    return (annual - 4_000_000) / annual * 100


def ippe_b03_054():
    product = 8000 * (3.2 * (10 + 2.2) + 250 + 1.7 * (18 - 2.2)) / (12 * 3600)
    load = product + 360000 / 86400
    unit = min(c for c in (68, 80) if load / c <= 0.85)
    return load / unit * 100


def ippe_b03_055():
    c = 120 * 10 / (10 + 0.70 * 14)
    return 0.70 * c * 14


def ippe_b03_056():
    best = 0
    for hf, hg, h2 in ((762.5, 2777.1, 2086), (640.1, 2748.1, 2160), (504.7, 2706.2, 2257)):
        ms = 80 * (1100 - hf) / (hg - hf)
        best = max(best, ms * 0.80 * (hg - h2) / 1000)
    for P, hf, hg, h2 in ((1000, 762.5, 2777.1, 2086), (500, 640.1, 2748.1, 2160), (200, 504.7, 2706.2, 2257)):
        f, g = saturated(P=P)
        assert abs(f.h / hf - 1) < 0.005 and abs(g.h / hg - 1) < 0.005
        assert abs(steam(P=10, s=g.s).h / h2 - 1) < 0.005
    return best


def ippe_b03_057():
    demand = 40000 * 1050
    recovered = 170000 * 0.26 * (950 - 350) * (1 - 0.03)
    return (demand - recovered) / 0.92 / 1e6


def ippe_b03_058():
    pd = 92.0 - 0.70 * 5.03
    return 150 * (99.0 / pd) * sqrt((33 + 273) / 298)


def ippe_b03_060():
    def q(hr):
        return (180 - 30) / (0.85 + 1 / ((6.0 + hr) * pi * 0.25))
    return q(5.5) - q(0.60)


def ippe_b03_062():
    pts = [(0, 1.0), (30, 0.95), (60, 0.90), (90, 0.84), (120, 0.78)]
    factor = dict(pts)[90]
    return 0.75 * 70 - 56 * factor
