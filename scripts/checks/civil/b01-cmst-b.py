"""Recomputes each board 1 CMST (second half) problem from its givens, in the unit of its options."""
from math import ceil, pi, radians, sin, sqrt


def cmst_b01_039():  # Webster optimum cycle (s)
    y, lost = (0.30, 0.25, 0.15), 12
    return (1.5 * lost + 5) / (1 - sum(y))


def cmst_b01_041():  # tie wire (kg)
    nx, ny = round(6.0 / 0.2) + 1, round(4.0 / 0.2) + 1
    return nx * ny * 0.300 / 53


def cmst_b01_042():  # injury frequency rate
    hours = 250 * 8 * 25 * 6
    return 4 * 1e6 / hours


def cmst_b01_044():  # grader time (h)
    return sum(2 * 4 / v for v in (4, 6, 8)) / 0.75


def cmst_b01_046():  # extra widening (m)
    n, r, wb, v = 2, 150, 6.1, 60
    return n * (r - sqrt(r**2 - wb**2)) + v / (9.5 * sqrt(r))


def cmst_b01_047():  # fineness modulus
    retained, pan = (15, 60, 100, 100, 125, 85), 15
    total = sum(retained) + pan
    return sum(100 * sum(retained[: i + 1]) / total for i in range(len(retained))) / 100


def cmst_b01_048():  # project duration (days)
    a_ef = 8
    b_ef = 0 + 3 + 10
    c_ef = a_ef + 4
    return max(b_ef, c_ef) + 5


def cmst_b01_051():  # plywood sheets with reuse
    area = (16 / 4) * 4 * 0.400 * 3.0
    return ceil(area * 1.10 / (1.22 * 2.44))


def cmst_b01_053():  # luminaires
    return ceil(300 * 9 * 12 / (3600 * 0.60 * 0.80))


def cmst_b01_054():  # bus fleet
    headway = 60 / (900 / (60 * 0.85))
    cycle = 2 * (14 / 20 * 60 + 6)
    return ceil(cycle / headway - 1e-9)


def cmst_b01_056():  # net billing (pesos)
    gross = 4_000_000
    return gross - 0.15 * gross - 0.10 * gross


def cmst_b01_057():  # sling leg tension (kN)
    return 40 / (2 * sin(radians(30)))


def cmst_b01_058():  # lower unit cost (pesos per m3)
    def unit(n):
        output = min(n * 10 * 60 / 22, 10 * 60 / 4)
        return (3000 + 1500 * n) / output
    return min(unit(5), unit(6))


def cmst_b01_060():  # stair concrete (m3)
    width, n, t, r, waist = 1.20, 12, 0.280, 0.175, 0.150
    return width * (waist * sqrt((n * t) ** 2 + (n * r) ** 2) + n * t * r / 2)


def cmst_b01_065():  # Engineering News safe load (kN)
    return 30 * 1500 / (6 * (50 / 10 + 2.54))


def cmst_b01_067():  # stair run (m)
    risers = ceil(3150 / 180)
    return (risers - 1) * 0.280


def cmst_b01_068():  # least stock bars, by exact search over cutting patterns (lengths in dm)
    from functools import lru_cache
    patterns = []
    for long in range(120 // 26 + 1):
        patterns.append((long, (120 - 26 * long) // 15))

    @lru_cache(maxsize=None)
    def bars(long, short):
        if long <= 0:
            return ceil(max(short, 0) / 8)
        return 1 + min(bars(long - a, max(short - b, 0)) for a, b in patterns if a)

    return bars(90, 60)


def cmst_b01_069():  # crashes per million entering vehicles
    return 18 * 1e6 / (22_000 * 365 * 3)


def cmst_b01_070():  # 95% completion time (days)
    return 52 + 1.645 * sqrt(2**2 + 3**2 + 3)


def cmst_b01_072():  # voids filled with asphalt (%)
    vma = 100 - 2.360 * (100 - 5.0) / 2.650
    return (vma - 4.0) / vma * 100
