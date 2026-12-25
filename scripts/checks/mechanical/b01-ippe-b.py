"""Answer checks for mock board 1, IPPE part b (ippe-b01-051 to 100)."""
from math import pi, sqrt, ceil, floor, log, log10

def ippe_b01_054():
    V = 8 * 6 * 3
    return V / 0.877 * 64.2

def ippe_b01_055():
    q = 500 * 12000 * 1.055 / 3600          # kW
    elec = q / 5.0 * 5000 * 10
    steam_t = q / 0.70 * 5000 * 3600 / 2200 / 1000
    return elec - (steam_t * 300 + 40 * 5000 * 10)

def ippe_b01_056():
    T1, T3, r = 80 + 460, 2000 + 460, 10
    x = r ** (0.4 / 1.4)
    wc = 0.24 * (T1 * x - T1) / 0.84
    wt = 0.24 * (T3 - T3 / x) * 0.88
    return 5000 * 2544 / 3600 / (wt - wc)

def ippe_b01_057():
    return 480 * 28.01 / 22.414 - 500

def ippe_b01_058():
    return 2100 - (150 + 1750 + 120)

def ippe_b01_059():
    ns = 120 * 60 / 6
    s = 3.0 / 60
    slip_rps = (ns - ns * (1 - s)) / 60
    return 750 * 2 * pi * slip_rps * 60 / 33000

def ippe_b01_060():
    return ceil(46 / (6.8 * 0.88)) - ceil(46 / (13.5 * 0.92))

def ippe_b01_061():
    sg = 141.5 / (131.5 + 14) * (1 - 0.00039 * (140 - 60))
    return 150 / (sg * 8.33 * (17685 + 60 * 14)) * 1e6
