"""Recompute answers from stem givens for b02-numa."""
from fractions import Fraction


def _is_prime(n):
    return n > 1 and all(n % d != 0 for d in range(2, int(n**0.5) + 1))


def numa_b02_001():
    return 85 - 36 // 6 * 5 + 3**2


def numa_b02_002():
    return float((Fraction(4, 5) - Fraction(1, 3)) * Fraction(15, 14))


def numa_b02_003():
    return 0.125 * 72 + 0.625 * 32


def numa_b02_004():
    primes = lambda lo, hi: sum(n for n in range(lo, hi + 1) if all(n % d for d in range(2, n)))
    return primes(50, 70) - primes(30, 40)



def numa_b02_005():
    n = 24 / (Fraction(2, 3) - Fraction(2, 5))
    return float(Fraction(5, 6) * n)


def numa_b02_006():
    return 56 / 160 * 100


def numa_b02_007():
    return (32000 - 27200) / 32000 * 100


def numa_b02_008():
    part = 27 // (8 - 5)
    return (5 + 8) * part


def numa_b02_009():
    return 20 * 1.40 * 10 * 0.85 - 20 * 10



def numa_b02_010():
    owners = 0.60 * 500
    non_owners = 0.40 * 500
    return (0.30 * owners + 0.50 * non_owners) / 500 * 100


def numa_b02_011():
    return 72 - 12


def numa_b02_012():
    return 163 * 3 - 2


def numa_b02_013():
    return 54 + 25


def numa_b02_014():
    return 64 // 2


def numa_b02_015():
    return 13 + 24 + 44


def numa_b02_016():
    return 2400 * 0.15


def numa_b02_017():
    return 3600 / (15000 * 3) * 100


def numa_b02_018():
    return 1600 * 1.25 * 0.90


def numa_b02_019():
    return 40 * 320 + 20 * 200 - 60 * 250


def numa_b02_020():
    y1 = 50000 * 1.10 - 20000
    return y1 * 1.10


def numa_b02_021():
    return 225 / (3 + 45 / 60)


def numa_b02_022():
    return float(1 / (Fraction(1, 9) - Fraction(1, 18)))


def numa_b02_023():
    return (90 + 90) / (90 / 45 + 90 / 30)


def numa_b02_024():
    alc = 0.30 * 40 + 0.15 * 60
    return alc / (40 + 60 + 20) * 100


def numa_b02_025():
    rem = 420 - 60 * 1.5
    return 1.5 + rem / (60 + 50)


def numa_b02_026():
    return 3.6 * 10000


def numa_b02_027():
    return (12 * 80 + 8 * 90) / 20


def numa_b02_028():
    return (14 + 22) / 2 * 9


def numa_b02_029():
    # 3b + 10 = 2(b + 10) => b = 10
    return 10 + 5


def numa_b02_030():
    # 3c - 2(50 - c) = 105 => 5c = 205
    return (105 + 2 * 50) // 5
