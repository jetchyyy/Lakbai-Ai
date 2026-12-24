"""Answer checks for Civil mock board 3, CMST second half."""
import math


def cmst_b03_039():  # layered subbase thickness
    up = lambda x: math.ceil(x * 2 - 1e-9) / 2
    have = 0.44 * up(2.60 / 0.44)
    have += 0.14 * 0.9 * up((3.80 - have) / (0.14 * 0.9))
    return up((4.70 - have) / (0.11 * 0.9))


def cmst_b03_041():  # smallest peak by enumeration
    best = 99
    for b in range(0, 4):
        for c in range(b + 4, 8):
            for d in range(0, 6):
                peak = max(4 + 5 * (b <= day < b + 4) + 4 * (c <= day < c + 3) + 3 * (d <= day < d + 5)
                           for day in range(10))
                best = min(best, peak)
    return best


def cmst_b03_043():  # fewest mesh sheets
    def count(span, size):
        n = 1
        while n * size - (n - 1) * 0.3 < span - 1e-9:
            n += 1
        return n
    return min(count(18, 6.0) * count(12, 2.4), count(12, 6.0) * count(18, 2.4))


def cmst_b03_045():  # outrigger pad side
    a = 3.0
    corners = [(a, a), (-a, a), (-a, -a), (a, -a)]
    mx = my = 60 * 8 / math.sqrt(2)
    worst = max(380 / 4 + mx * x / (4 * a * a) + my * y / (4 * a * a) for x, y in corners)
    return math.sqrt(worst / 120)


def cmst_b03_047():  # queue delay by time stepping
    step, queue, delay, t = 1 / 36000, 0.0, 0.0, 0
    while t == 0 or queue > 1e-9:
        capacity = 2200 if t < 18000 else 4000
        new = max(0.0, queue + (3400 - capacity) * step)
        delay += (queue + new) / 2 * step
        queue, t = new, t + 1
    return delay


def cmst_b03_048():  # dry sand shortfall
    return 0.48 * 1550 - 0.48 / 1.24 * 1550


def cmst_b03_050():  # capacitor rating
    q = lambda pf: 120 * math.sqrt(1 - pf ** 2) / pf
    return q(0.72) - q(0.95)


def cmst_b03_051():  # hip and ridge length
    half = 9 / 2
    hip = math.hypot(math.hypot(half, half), half / 2)
    return (14 - 9) + 4 * hip


def cmst_b03_053():  # fewest scaffold counterweights
    need = max(4 * 4.5, 1.5 * 13.5) * 0.45
    n = 0
    while n * 25 * 9.81 / 1000 * 3.0 + 0.60 * 1.2 < need:
        n += 1
    return n


def cmst_b03_054():  # moving observer speed
    flow = (96 + 5 - 2) / (2.4 + 3.0)
    travel = 3.0 - (5 - 2) / flow
    return 2.0 / travel * 60


def cmst_b03_057():  # earned schedule forecast
    pv, ev = [0, 2, 5, 9, 14, 20, 25], 11
    m = max(i for i, v in enumerate(pv) if v <= ev)
    es = m + (ev - pv[m]) / (pv[m + 1] - pv[m])
    return 6 / (es / 5)


def cmst_b03_058():  # inlet spacing
    flow = 0.376 * 0.025 ** (5 / 3) * 0.010 ** 0.5 * 2.0 ** (8 / 3) / 0.016
    per_metre = 0.85 * (150 / 1000 / 3600) * 11
    return flow / per_metre


def cmst_b03_060():  # joist spacing
    w, t, b = 7.2, 18, 1000
    bending = math.sqrt(10 * 10 * (b * t ** 2 / 6) / w)
    deflection = (145 * 7000 * (b * t ** 3 / 12) / (360 * w)) ** (1 / 3)
    return min(bending, deflection)


def cmst_b03_062():  # tidal window by sampling
    need = 10.2 + 0.4 + 0.10 * 10.2 - 9.6
    n = 1_000_000
    ok = sum(2.2 - 1.6 * math.cos(2 * math.pi * (i + 0.5) / n) >= need for i in range(n))
    return 12.4 * ok / n


def cmst_b03_063():  # floor bay concrete
    slab = 6.4 * 5.4 * 0.12
    columns = 4 * 0.4 ** 2 * (3.2 - 0.12)
    beams = 0.3 * (0.5 - 0.12) * 2 * ((6.0 - 0.4) + (5.0 - 0.4))
    return slab + columns + beams


def cmst_b03_065():  # earliest continuous start
    return max(5 * floor + 2 - 3 * (floor - 1) for floor in range(1, 9))


def cmst_b03_067():  # feeder demand current
    demand = 40 * 0.9 + 10 + (60 - 10) * 0.5 + 30 * 0.8
    return demand * 1000 / (math.sqrt(3) * 400 * 0.85)


def cmst_b03_068():  # severity rate
    return (12 + 30 + 45 + 1800) / (220 * 2200) * 1e6


def cmst_b03_070():  # alternate progression cycle
    return 2 * 525 / (54 / 3.6)


def cmst_b03_071():  # diluted emulsion volume
    residual = 0.15 * 2400 * 6.7
    return residual / (0.60 * 0.5)
