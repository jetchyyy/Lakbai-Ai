"""Recompute answers from stem givens for b03-numa."""
from fractions import Fraction


def _is_prime(n):
    return n > 1 and all(n % d != 0 for d in range(2, int(n**0.5) + 1))


def numa_b03_001():
    return 96 - 42 // 7 * 4 + 4**2


def numa_b03_002():
    return float((Fraction(5, 6) - Fraction(3, 8)) / Fraction(11, 12))


def numa_b03_003():
    return next(n for n in range(31, 200) if n % 5 == 2 and n % 7 == 3)


def numa_b03_004():
    p = Fraction(1, 1)
    for k in range(3, 11):
        p *= 1 - Fraction(1, k)
    return float(p)


def numa_b03_005():
    a, b, c = Fraction(3, 4), Fraction(1, 2), Fraction(1, 6)
    return float((a**2 - b**2) / (b - c))


def numa_b03_006():
    return (45 / 0.125) * 0.40


def numa_b03_007():
    return 28 * 5 // 7 - 12


def numa_b03_008():
    return (0.40 * 60 + 15) / (60 + 15) * 100


def numa_b03_009():
    part = 90000 // (2 + 3 + 4)
    return 2 * part + 0.25 * (4 * part) / 2


def numa_b03_010():
    unripe = 0.15 * 800 - 40
    ripe = 0.85 * 800 - 120
    return ripe / (ripe + unripe) * 100


def numa_b03_011():
    return 512 * 4


def numa_b03_012():
    return 65 - 15


def numa_b03_013():
    return 60 * 2 - 1


def numa_b03_014():
    return 5**2


def numa_b03_015():
    return 13 * 17


def numa_b03_016():
    return 24000 * 0.05 * 1.5


def numa_b03_017():
    return 34000 / 0.85


def numa_b03_018():
    return (50 * 160 * 1.35) / (50 - 5)


def numa_b03_019():
    return (18000 + 2000) / 0.80


def numa_b03_020():
    return 25000 * (0.80 * 0.88 - 0.70)


def numa_b03_021():
    return (450 * 4 / 5) / 18


def numa_b03_022():
    return (180 + 220) / (72 / 3.6)


def numa_b03_023():
    rem = 1 - 2 * (Fraction(1, 6) + Fraction(1, 8) - Fraction(1, 12))
    return float(rem / (Fraction(1, 6) + Fraction(1, 8)))


def numa_b03_024():
    return 64 * (1 - 10 / 40) ** 2


def numa_b03_025():
    return 60 / (16 + 4) + 60 / (16 - 4)


def numa_b03_026():
    return 24 + 3


def numa_b03_027():
    return (600 // 30) * (450 // 30)


def numa_b03_028():
    return 10 + 16


def numa_b03_029():
    return (24 - 4) * (16 - 4)


def numa_b03_030():
    return 2 * (375 // 15) - 5
