"""Answer checks for RME mock board 2, MTEC."""
import math


def mtec_b02_004():
    return math.sqrt(2 * 4700)


def mtec_b02_007():
    return 10 / 0.003 / 1000


def mtec_b02_008():
    from netlist import solve
    v, i = solve([('V', 'live', 's', 230), ('R', 's', 0, 5), ('R', 'live', 0, 25)])
    return v['live']


def mtec_b02_009():
    ab, bc, ca = 1.70, 2.00, 1.70
    return (ab + ca - bc) / 2


def mtec_b02_012():
    return (1310 - 1254) * (200 / 5) * 11


def mtec_b02_013():
    r = 24 / 3.00
    z = 230 / 11.5
    return math.sqrt(z**2 - r**2)


def mtec_b02_014():
    r = [36, 27, 35, 34, 28]
    return sum(r) / len(r)


def mtec_b02_017():
    return math.floor((5 - 1.4) / 0.75)


def mtec_b02_018():
    line = 13800 * 220 / 230
    taps = [14490, 14145, 13800, 13455, 13110]
    return min(taps, key=lambda t: abs(line * 230 / t - 230))


def mtec_b02_019():
    return 100 / (0.250 - 100 / 2000)


def mtec_b02_021():
    n = 100000
    peak = 24 * math.sqrt(2)
    return sum(max(0.0, peak * math.sin(2 * math.pi * (k + 0.5) / n)) for k in range(n)) / n


def mtec_b02_022():
    return 2 + math.ceil((150 - 2 * 30) / 60)


def mtec_b02_029():
    hours = 27 / 3
    return hours / 24 * 100


def mtec_b02_032():
    from netlist import solve
    v, i = solve([('V', 'p', 0, 24), ('R', 'p', 'a', 10), ('R', 'a', 0, 20), ('R', 'p', 'b', 30), ('R', 'b', 0, 60), ('R', 'a', 'b', 15)])
    return -i[0]


def mtec_b02_036():
    return 10 + 6


def mtec_b02_037():
    return (61.5 - 58.5) / 60 * 100


def mtec_b02_042():
    return 5.5 / 0.85 - 5.5


def mtec_b02_047():
    return 4000 / (16 * 6)


def mtec_b02_049():
    return 1.68 / (2 * 7.0) * 1000
