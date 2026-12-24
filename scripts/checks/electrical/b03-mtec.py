"""Answer checks for RME mock board 3, MTEC."""
import math


def mtec_b03_001():
    on = 40**2 * 6
    return math.sqrt(on / 10)


def mtec_b03_003():
    from netlist import solve
    v, i = solve([('I', 0, 'a', 1), ('R', 'a', 'x', 30), ('R', 'x', 'a', 30), ('R', 'a', 'x', 30), ('V', 'x', 0, 0)])
    return v['a']


def mtec_b03_005():
    return 14.4 * 8 * 1.20 / 12


def mtec_b03_008():
    return math.floor(250 / (45.5 * 1.10))


def mtec_b03_010():
    return 1 / (1 / 40 + 1 / 60)


def mtec_b03_012():
    return 46200 / ((1.8 - 1.1) * 3000 * 11)


def mtec_b03_014():
    current = (230 - 222) / (2 * 0.12)
    return 222 * current / 1000


def mtec_b03_016():
    return 4800 / math.hypot(4800, 3600)


def mtec_b03_018():
    per_string = 55 / 12
    return 2 * math.ceil(20 / per_string)


def mtec_b03_025():
    return (9.6 - 6.0) / 6.0 * 100


def mtec_b03_026():
    return 48 / (0.012 + 0.004)


def mtec_b03_029():
    return max(24.0, 23.0) - 0.7


def mtec_b03_032():
    from netlist import solve
    v, i = solve([('V', 'a', 0, 230), ('R', 'a', 'b', 230**2 / 100), ('R', 'b', 0, 230**2 / 1000)])
    return v['a'] - v['b']


def mtec_b03_035():
    return math.sqrt(2) * 230 / 10


def mtec_b03_036():
    return 96 * (300 * 10 / 150)


def mtec_b03_044():
    return 0.005 * 110 * 27


def mtec_b03_045():
    return 400**2 / 100000


def mtec_b03_048():
    return 1200 / 40 + 1
