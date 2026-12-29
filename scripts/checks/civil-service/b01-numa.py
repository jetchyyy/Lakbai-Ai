"""Recompute answers from stem givens for b01-numa."""
from fractions import Fraction
import math


def numa_b01_001():
    return 54 - 24 // 4 * 3 + 2**3


def numa_b01_002():
    return float((Fraction(7, 8) - Fraction(1, 4)) / Fraction(5, 12))


def numa_b01_003():
    return (0.36 * 2.5) / 0.045


def numa_b01_004():
    return math.lcm(18, 24, 30) // 60


def numa_b01_005():
    return float(((Fraction(3, 4) + Fraction(2, 5)) / Fraction(23, 30)) ** 2 - Fraction(1, 4))


def numa_b01_006():
    return 0.35 * 240


def numa_b01_007():
    return (6000 - 4800) / 4800 * 100


def numa_b01_008():
    part = 54000 // (2 + 3 + 4)
    return (4 - 2) * part


def numa_b01_009():
    return (14 * 15) / 21


def numa_b01_010():
    # 4/5 = 8/10 -> 10 - 7 = 3 parts = 36
    part = 36 // (10 - 7)
    return 8 * part


def numa_b01_011():
    return 39 + 8


def numa_b01_012():
    return 35 + 32


def numa_b01_013():
    return 47 * 2


def numa_b01_014():
    return 76 - 12


def numa_b01_015():
    return 6**3 - 6**2


def numa_b01_016():
    return 1800 * (1 - 0.20)


def numa_b01_017():
    return 18000 * 0.06 * 2.5


def numa_b01_018():
    return (1020 - 850) / 850 * 100


def numa_b01_019():
    gross, returns = 200000, 15000
    return (gross - returns) * 4 / 100



def numa_b01_020():
    return 1260 / (1.40 * 0.75)


def numa_b01_021():
    return float(18 * (2 + Fraction(20, 60)))


def numa_b01_022():
    return float(1 / (Fraction(1, 8) + Fraction(1, 12)))


def numa_b01_023():
    sugar = 0.24 * 30
    return sugar / 0.15 - 30


def numa_b01_024():
    t = 120 / 60 + 1 + 120 / 40
    return (120 + 120) / t


def numa_b01_025():
    rem = 1 - 4 * (Fraction(1, 12) + Fraction(1, 18))
    return float(rem / Fraction(1, 18))


def numa_b01_026():
    return 4.25 * 1000


def numa_b01_027():
    return 6 * 78 - 5 * 74


def numa_b01_028():
    # 3s + 12 = 2(s + 12) => s = 12
    return 24 - 12


def numa_b01_029():
    return (2 * 108) / 18


def numa_b01_030():
    vol_cm3 = Fraction(22, 7) * 70 * 70 * 100
    return float((vol_cm3 / 1000) * Fraction(3, 4))
