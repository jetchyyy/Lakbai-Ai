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
    return next(n for n in range(4, 1000) if n % 4 == n % 5 == n % 6 == 3)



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


def numa_049():
    return 0.25 * 320


def numa_050():
    return (45 / 180) * 100


def numa_051():
    return 60 / 0.15


def numa_052():
    return 1500 * 3 / (2 + 3)


def numa_053():
    return (100 / 4) * 9


def numa_054():
    return (3 / 8) * 100


def numa_055():
    return (18 / (18 + 22)) * 100


def numa_056():
    return 800 * 1.25 * 0.80


def numa_057():
    return ((27600 - 24000) / 24000) * 100


def numa_058():
    return (350 / 5) * 2


def numa_059():
    return (6 * 10) / 15


def numa_060():
    return 45000 * (4 - 2) / (2 + 3 + 4)


def numa_061():
    return 0.125 * 640


def numa_062():
    n = 42 * 3
    return 0.50 * n


def numa_063():
    return 4.8 * 25


def numa_064():
    return ((14000 - 12500) / 12500) * 100


def numa_065():
    b = 12 * 4 / 3
    return b * 5 / 2


def numa_066():
    cap = 140 / 0.35
    return cap - 140


def numa_067():
    return (180 / 3) * 12


def numa_068():
    return ((1600 - 1280) / 1600) * 100


def numa_069():
    part = 27 / (8 - 5)
    return 8 * part


def numa_070():
    x = 240 / 0.80
    return 0.35 * x


def numa_071():
    return 350 / (210 / 15)


def numa_072():
    return 500 * (1 - 0.64 - 0.28)


def numa_073():
    return 24 * (15 / 10)


def numa_074():
    return 250 * 1.40


def numa_075():
    return (18 / (18 + 12)) * 100


def numa_076():
    return (12 * 9) / 6


def numa_077():
    return 54 * 2 / (2 + 7)


def numa_078():
    return 6000 / (1 - 0.25)


def numa_079():
    return 7500 * 6


def numa_080():
    discounted = 4480 / 1.12
    return discounted / (1 - 0.20)


def numa_081():
    remaining_work = 12 * 20 - 12 * 5
    return remaining_work / (12 - 3)


def numa_082():
    girls = 0.55 * 600
    boys = 600 - girls
    club = 0.10 * girls + 0.20 * boys
    return (club / 600) * 100


def numa_083():
    x = (1200 * 2) / (5 - 3)
    return 7 * x


def numa_084():
    return (1 - 1.20 * 0.70) * 100


def numa_085():
    k = (5 * 6 - 8 * 6) / (8 * 4 - 5 * 7)
    return (4 + 7) * k


def numa_086():
    cap = 150 / (0.55 - 0.30)
    return 0.45 * cap


def numa_087():
    # 5:3 = 25:15, 7:3 = 28:12 -> 3 parts = 12 -> 1 part = 4 -> total 40*4
    parts_diff = (7 * 4) - (5 * 5)
    return 40 * (12 / parts_diff)


def numa_088():
    cost = 5000 * 0.80
    sell = 5000 * 1.15
    return ((sell - cost) / cost) * 100


def numa_089():
    return (1.25 * 0.80 * 1.10 - 1) * 100


def numa_090():
    # C = 4 parts, B = 3 parts, A = 2 parts
    return 72000 * 4 / (2 + 3 + 4)


def numa_091():
    fiction = 0.45 * 800 - 100
    total = 800 - 100 + 100
    return (fiction / total) * 100


def numa_092():
    c = 100
    b = 0.75 * c
    a = (0.60 * b) / 0.40
    return (a / c) * 100


def numa_093():
    seq = [5, 11, 17, 23, 29]
    return seq[-1] + (seq[1] - seq[0])


def numa_094():
    seq = [84, 77, 70, 63, 56]
    return seq[-1] + (seq[1] - seq[0])


def numa_095():
    seq = [3, 6, 12, 24, 48]
    return seq[-1] * (seq[1] // seq[0])


def numa_096():
    seq = [320, 160, 80, 40, 20]
    return seq[-1] * (seq[1] / seq[0])


def numa_097():
    return 7 ** 2


def numa_098():
    seq = [2.5, 4.0, 5.5, 7.0, 8.5]
    return seq[-1] + (seq[1] - seq[0])


def numa_099():
    seq = [4, 6, 10, 16, 24, 34]
    diffs = [b - a for a, b in zip(seq, seq[1:])]
    return seq[-1] + diffs[-1] + (diffs[1] - diffs[0])


def numa_100():
    seq = [1, 1, 2, 3, 5, 8, 13]
    return seq[-1] + seq[-2]


def numa_101():
    seq = [2, 5, 11, 23, 47]
    return seq[-1] * 2 + 1


def numa_102():
    seq = [80, 78, 74, 68, 60]
    diffs = [b - a for a, b in zip(seq, seq[1:])]
    return seq[-1] + diffs[-1] + (diffs[1] - diffs[0])


def numa_103():
    seq = [1 / 16, 1 / 8, 1 / 4, 1 / 2, 1]
    return seq[-1] * (seq[1] / seq[0])


def numa_104():
    return 6 ** 3


def numa_105():
    seq = [5, 10, 8, 16, 14, 28]
    return seq[-1] - 2


def numa_106():
    seq = [3, 9, 27, 81, 243]
    return seq[-1] * (seq[1] // seq[0])


def numa_107():
    seq = [12, 15, 21, 30, 42]
    diffs = [b - a for a, b in zip(seq, seq[1:])]
    return seq[-1] + diffs[-1] + (diffs[1] - diffs[0])


def numa_108():
    seq = [100, 95, 85, 70, 50]
    diffs = [b - a for a, b in zip(seq, seq[1:])]
    return seq[-1] + diffs[-1] + (diffs[1] - diffs[0])


def numa_109():
    seq = [2, 6, 18, 54, 162]
    return seq[-1] * (seq[1] // seq[0])


def numa_110():
    seq = [1, 3, 7, 15, 31]
    return seq[-1] * 2 + 1


def numa_111():
    seq = [1440, 720, 240, 60, 12]
    return seq[-1] / 6


def numa_112():
    seq = [4, 10, 22, 46, 94]
    return seq[-1] * 2 + 2


def numa_113():
    seq = [2, 3, 5, 7, 11, 13]
    n = seq[-1] + 1
    while any(n % d == 0 for d in range(2, int(n ** 0.5) + 1)):
        n += 1
    return n


def numa_114():
    seq = [0.2, 0.6, 1.8, 5.4, 16.2]
    return seq[-1] * (seq[1] / seq[0])


def numa_115():
    seq = [3, 4, 7, 11, 18, 29]
    return seq[-1] + seq[-2]


def numa_116():
    seq = [9, 13, 21, 33, 49]
    diffs = [b - a for a, b in zip(seq, seq[1:])]
    return seq[-1] + diffs[-1] + (diffs[1] - diffs[0])


def numa_117():
    seq = [1 / 4, 3 / 4, 9 / 4, 27 / 4]
    return seq[-1] * (seq[1] / seq[0])


def numa_118():
    seq = [64, 32, 48, 24, 36, 18]
    return seq[-1] * 1.5


def numa_119():
    return 11 * 12


def numa_120():
    return 6 ** 3 + 5


def numa_121():
    t7 = 7 ** 2 + 1
    t9 = 9 ** 2 + 1
    return t9 - t7


def numa_122():
    return math.factorial(6)


def numa_123():
    seq = [2, 5, 14, 41, 122]
    return seq[-1] * 3 - 1


def numa_124():
    seq = [10, 14, 23, 39, 64]
    return seq[-1] + 6 ** 2


def numa_125():
    p = 4
    for _ in range(5):
        p = 2 * p + 1
    q = 100 - (5 + 10 + 15 + 20 + 25)
    return p - q


def numa_126():
    seq = [1, 3, 12, 60, 360]
    return seq[-1] * 7


def numa_127():
    term = 2
    for _ in range(6):
        term = 2 * term + 2
    return term % 11


def numa_128():
    seq = [16, 24, 36, 54, 81]
    return seq[-1] * (seq[1] / seq[0])


def numa_129():
    seq = [4, 5, 8, 17, 44]
    diffs = [b - a for a, b in zip(seq, seq[1:])]
    return seq[-1] + diffs[-1] * 3


def numa_130():
    seq = [50, 48, 44, 36, 20]
    diffs = [b - a for a, b in zip(seq, seq[1:])]
    return seq[-1] + diffs[-1] * 2
