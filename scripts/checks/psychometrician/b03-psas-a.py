import math


def psas_b03_015():
    x = [10, 12, 14, 16, 18]
    mean = sum(x) / len(x)
    sd = math.sqrt(sum((v - mean) ** 2 for v in x) / len(x))
    return (18 - mean) / sd


def psas_b03_017():
    z = (74 - 60) / 8
    return 40 + 6 * z


def psas_b03_020():
    return 10 + 2 * 25


def psas_b03_025():
    x = [3 * v for v in [3, 5, 7, 9, 11]]
    mean = sum(x) / len(x)
    return math.sqrt(sum((v - mean) ** 2 for v in x) / len(x))


def psas_b03_029():
    x, y = [1, 2, 3], [1, 3, 2]
    x = [v + 10 for v in x]
    mx, my = sum(x) / 3, sum(y) / 3
    top = sum((a - mx) * (b - my) for a, b in zip(x, y))
    return top / math.sqrt(sum((a - mx) ** 2 for a in x) * sum((b - my) ** 2 for b in y))


def psas_b03_030():
    z = (70 - 100) / 15
    return 500 + 100 * z


def psas_b03_037():
    return math.sqrt(6 ** 2 + 8 ** 2)


def psas_b03_048():
    return math.sqrt(360 / (10 - 1))


def psas_b03_052():
    return min(9, max(1, round(5 + 2 * (45 - 30) / 6)))


def psas_b03_058():
    return (115 - 100) / 15 - (7 - 10) / 3


def psas_b03_004():
    reliability = 0.90 ** 2
    return 10 * math.sqrt(1 - reliability)


def psas_b03_013():
    return 20 / 2 + 0.40 * 20 / 2


def psas_b03_014():
    cvr = [0.80, 0.60, 1.00]
    return sum(cvr) / len(cvr)


def psas_b03_018():
    return 100 * (18 + 14 + 8) / 50


def psas_b03_019():
    return 27 / 45


def psas_b03_023():
    return 0.50 * 0.36


def psas_b03_034():
    return (100 - 95) / 2


def psas_b03_035():
    mean = 120
    sd = (mean - 96) / 1.2
    return mean + 0.5 * sd


def psas_b03_047():
    flagged, confirmed, total, affected = 300, 90, 1000, 100
    unaffected = total - affected
    return (unaffected - (flagged - confirmed)) / unaffected


def psas_b03_049():
    return math.sqrt((6 ** 2 + 8 ** 2) / 2)


def psas_b03_054():
    return 100 * 0.38 ** 2


def psas_b03_055():
    return 5 * 4 / 2


def psas_b03_056():
    return 100 * (0.52 ** 2 - 0.31 ** 2)


def psas_b03_057():
    return 1.96 * 15 * math.sqrt(1 - 0.91)
