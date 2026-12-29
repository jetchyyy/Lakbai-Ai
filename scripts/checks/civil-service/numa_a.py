"""Answer checks for numa-a (Philippine Civil Service Exam)."""

import math


def numa_001():
    return 48 - 12 // 3 * 2 + (5 - 2) ** 2


def numa_002():
    total, parts = 36000, (4, 3, 5)
    medicine = total * parts[0] / sum(parts)
    return medicine * 1.15


def numa_003():
    seq = [3, 7, 15, 27, 43]
    diffs = [b - a for a, b in zip(seq, seq[1:])]
    step = diffs[-1] + (diffs[-1] - diffs[-2])
    return seq[-1] + step


def numa_004():
    odd_terms = [4, 12, 36]
    ratio = odd_terms[1] // odd_terms[0]
    return odd_terms[-1] * ratio


def numa_005():
    return 72 // 8 + 4 * 3 - 5


def numa_006():
    return 3 / 4 + 2 / 5


def numa_007():
    return 5.4 * 0.25


def numa_008():
    return 14.4 / 0.12


def numa_009():
    return math.gcd(36, 54, 90)


def numa_010():
    return math.lcm(12, 15, 20)


def numa_011():
    n = "4839.275"
    tens = int(n.split(".")[0][-2])
    hundredths = int(n.split(".")[1][1])
    return tens + hundredths


def numa_012():
    return 60 - 2 * (18 // (9 - 3) + 4 ** 2)


def numa_013():
    return ((2 + 1 / 3) - (1 + 3 / 4)) * 12


def numa_014():
    return (3 / 4 + 1 / 2) / (3 / 4 - 1 / 2)


def numa_015():
    return 0.36 * 2.5 / 0.15


def numa_016():
    return max(5 / 8, 0.58, 7 / 10, 3 / 5)


def numa_017():
    return (4 + 1 / 2) - (2 + 3 / 4) + (1 + 5 / 8)


def numa_018():
    return (0.048 / 0.012) + (1.25 * 0.8)


def numa_019():
    return 4387 % 13


def numa_020():
    num = 54 / (3 / 8)
    return (5 / 6) * num


def numa_021():
    return (-3) ** 3 + (-4) ** 2 - 2 * (-5)


def numa_022():
    return math.lcm(4, 5, 6) + 3


def numa_023():
    return (3 / 4) ** 2 / (9 / 8) + 1 / 2


def numa_024():
    return int(12.6 / 0.45)


def numa_025():
    return (1 / 2 + 1 / 3) * (1 / 4 + 1 / 5)


def numa_026():
    return math.gcd(18, 24) * math.lcm(18, 24)


def numa_027():
    return (2.4 * 10 ** 3) / (8 * 10 ** 1)


def numa_028():
    full = 360 / (4 / 5)
    return (2 / 3) * full


def numa_029():
    return (3 + 1 / 2) / (1 - 1 / 8)


def numa_030():
    lcm = math.lcm(12, 15)
    return (999 // lcm) * lcm


def numa_031():
    return 0.75 + 3 / 8 - 0.125


def numa_032():
    return (3 + 2 / 5) / (1 / 5)


def numa_033():
    return (15 - 3 ** 2) * (12 // 4 + 1) - 8


def numa_034():
    return 7.25 / 0.025


def numa_035():
    return (1 / 2 + 2 / 3 + 5 / 6) / 3


def numa_036():
    return (3 / 4 * ((2 + 2 / 3) - (1 + 1 / 2))) / (7 / 8 - 1 / 2)


def numa_037():
    return next(n for n in range(21, 200) if n % 5 == 2 and n % 4 == 3)


def numa_038():
    return (0.125 * 64 + 0.375 * 24) / (1.5 - 0.65)


def numa_039():
    def _is_prime(k):
        return k > 1 and all(k % d != 0 for d in range(2, int(k ** 0.5) + 1))

    return sum(k for k in range(31, 50) if _is_prime(k))


def numa_040():
    pieces = int((15 + 3 / 4) / (1 + 1 / 8))
    return pieces * (1 - 2 / 7)


def numa_041():
    x, y, z = 3 / 4, 1 / 2, 1 / 4
    return (x ** 2 - y * z) / (x - z)


def numa_042():
    gcf, lcm, a = 12, 180, 36
    b = (gcf * lcm) // a
    return a + b


def numa_043():
    return (2.5 ** 2 - 1.5 ** 2) / (0.4 * 0.25) + 3.2 / 0.8


def numa_044():
    wrong = 45
    n = wrong / (3 / 5)
    correct = n / (3 / 5)
    return correct - wrong


def numa_045():
    return sum(1 for n in range(1, 100) if (n % 4 == 0) ^ (n % 6 == 0))


def numa_046():
    prod = 1.0
    for k in range(2, 11):
        prod *= 1 - 1 / k
    return prod


def numa_047():
    interval_min = math.lcm(12, 15, 18) // 60
    return 15 // interval_min


def numa_048():
    n = 28 / 0.35
    return (1 / 4) * (1.5 * n)
