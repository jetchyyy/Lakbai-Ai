"""Answer checks for RME mock board 1, MTEC."""
import math


def mtec_b01_001():
    from netlist import solve
    v, i = solve([('I', 0, 'a', 150), ('R', 'a', 0, 40), ('R', 'a', 0, 60)])
    return i[1]


def mtec_b01_002():
    r = 230**2 / 1000
    vrms = 230 / math.sqrt(2)
    return vrms**2 / r


def mtec_b01_003():
    from netlist import solve
    v, i = solve([('V', 'a', 0, 120), ('R', 'a', 'b', 10), ('R', 'b', 0, 30), ('R', 'b', 'c', 20), ('R', 'c', 0, 40)])
    return v['c']


def mtec_b01_004():
    torque = 7.5 * 746 / (2 * math.pi * 1750 / 60)
    return torque / 0.100


def mtec_b01_005():
    load = 4 * 9 + 12 + 60
    return 12 * 200 * 0.5 * 0.85 / load


def mtec_b01_008():
    water = 1000 * 9.81 * 0.006 * 25
    return water / 0.60 / 746


def mtec_b01_010():
    x50 = 230 / 0.120
    x60 = x50 * 60 / 50
    return 230 / x60


def mtec_b01_014():
    hot = 230**2 / 1000
    cold = hot / 12
    return 3 * 230 / cold


def mtec_b01_018():
    r = 230 / (8.70 / 2)
    return 230 / (r + r)


def mtec_b01_019():
    slip = (120 * 50 / 4 - 1380) / (120 * 50 / 4)
    return 120 * 60 / 4 * (1 - slip)


def mtec_b01_020():
    loop = 0.10 + 0.35 + 0.55
    return loop - 230 / 300


def mtec_b01_021():
    turns = 60 * 400 / 230
    return 60 * 1.00 / turns


def mtec_b01_022():
    return (242 - 220) / 220 * 100


def mtec_b01_039():
    return 30 * 0.0282 / 0.0172


def mtec_b01_040():
    return math.sqrt(2) * 230 * 1.10


def mtec_b01_048():
    current = math.sqrt(50 / 200)
    return current**2 * 50


def mtec_b01_016():
    from netlist import solve
    v, i = solve([('V', 'a', 0, 12.6), ('R', 'a', 'p', 0.05), ('V', 'b', 0, 12.0), ('R', 'b', 'p', 0.05), ('R', 'p', 0, 2)])
    return (v['p'] - 12.0) / 0.05


def mtec_b01_026():
    return 0.50 / 2


def mtec_b01_030():
    return math.ceil(47 / 3) - 1


def mtec_b01_031():
    return 1 / (8 * 2e-3)


def mtec_b01_034():
    return 42 * math.pi * 0.40
