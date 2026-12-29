import math


def psas_b02_002():
    low = 50 + 10 * -1
    high = 50 + 10 * 2
    return high - low


def psas_b02_008():
    return 0.60 ** 2 / 0.90


def psas_b02_010():
    return 0.75 * 40


def psas_b02_014():
    scores = [6] * 4 + [7] * 10 + [8] * 5 + [9] * 6
    return sorted(scores)[len(scores) // 2]


def psas_b02_016():
    return 500 * 0.08 * (1 - 0.75)


def psas_b02_017():
    return sum([4, 7, 12, 17, 20, 17, 12, 7, 4][3:6])


def psas_b02_020():
    return sum((n - 5) / 5 >= 0.60 for n in [9, 8, 7, 10, 5])


def psas_b02_024():
    return 80 - (20 + 1.2 * 55)


def psas_b02_025():
    x = [2, 4, 4, 4, 5, 5, 7, 9]
    mean = sum(x) / len(x)
    return math.sqrt(sum((v - mean) ** 2 for v in x) / len(x))


def psas_b02_028():
    return 50 - 34


def psas_b02_030():
    return sum((o - 25) ** 2 / 25 for o in [30, 20, 20, 30])


def psas_b02_034():
    return 50 + 10 * (8 - 5.5) / 2


def psas_b02_035():
    return -math.sqrt(0.64)


def psas_b02_036():
    r = 2 * 0.60 / (1 + 0.60)
    return 10 * math.sqrt(1 - r)


def psas_b02_041():
    return (75 - 20) / 1.1


def psas_b02_042():
    table = {50: (30, 25), 60: (40, 30), 70: (34, 42), 80: (20, 48)}
    return max(table, key=lambda c: sum(table[c]))


def psas_b02_045():
    stress = (18 - 24) / 4
    sleep = (17 - 12) / 5
    return (stress + sleep) / 2


def psas_b02_050():
    return 130 - 20 * math.sqrt(1 - 0.96)


def psas_b02_052():
    return 0.05 / 5


def psas_b02_037():
    return 100 + 1.96 * 5


def psas_b02_051():
    return 34 + 95 / 2


def psas_b02_056():
    return 3 * 12 - 3
