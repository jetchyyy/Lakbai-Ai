import math


def psas_b01_002():
    return 20 / 80


def psas_b01_004():
    return 10 + 0.50 * 40 + 2 * 6


def psas_b01_005():
    return 50 + 34


def psas_b01_009():
    return 12 / (4 * 5)


def psas_b01_012():
    r, n = 0.60, 45 / 15
    return n * r / (1 + (n - 1) * r)


def psas_b01_013():
    return 100 + 15 * (13 - 10) / 3


def psas_b01_014():
    return 540 + 1.96 * 100 * math.sqrt(1 - 0.91)


def psas_b01_018():
    return 1.96 * 15 * math.sqrt(2 - 0.95 - 0.95)


def psas_b01_020():
    return (106 - 100) / (15 / math.sqrt(25))


def psas_b01_021():
    k, r = 20, 0.20
    return k * r / (1 + (k - 1) * r)


def psas_b01_023():
    return 100 * (0.60 ** 2 - 0.30 ** 2)


def psas_b01_031():
    return 200 + 1 * 25


def psas_b01_033():
    return 18 / 36


def psas_b01_035():
    return (3 - 1) * (4 - 1)


def psas_b01_039():
    return (65 - 50) / 10 - (30 - 28) / 4


def psas_b01_046():
    r, n = 0.70, (40 + 20) / 40
    return n * r / (1 + (n - 1) * r)


def psas_b01_052():
    base, sens, spec = 0.20, 0.80, 0.90
    return base * sens + (1 - base) * spec


def psas_b01_054():
    return math.sqrt(225) * math.sqrt(1 - 0.84)


def psas_b01_055():
    counts = {2: 4, 3: 10, 5: 6}
    return sum(k * v for k, v in counts.items()) / sum(counts.values())


def psas_b01_057():
    return 0.30 / math.sqrt(0.64)


def psas_b01_058():
    return (20 + 8) / (25 + 25)


def psas_b01_059():
    return 45 / 300
