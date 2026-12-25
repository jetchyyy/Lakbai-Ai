"""Answer checks for the Mechanical practice bank part ippe-b."""
from math import pi, log, sqrt, exp, ceil

from props import steam, saturated


def ippe_064():
    return 9.81 * 14 * (92 - 4) * 0.89 * 0.96 / 1000

def ippe_065():
    return 18e3 / 0.95 / 0.87 / (9.81 * 64)

def ippe_066():
    head = 410 / 9.81 + 3.2 + 6.0 ** 2 / 19.62 - 2.0 ** 2 / 19.62
    return 0.90 * 9.81 * 9.0 * head

def ippe_067():
    area = pi * 0.45 ** 2
    return 9.81 * area * 3.5 * (3600 / 9.81 + 3.5 ** 2 / 19.62) * 0.86 / 1000

def ippe_068():
    rpm = 45 * 110 ** (5 / 4) / 16000 ** 0.5
    return min(range(2, 100, 2), key=lambda p: abs(p - 120 * 60 / rpm))

def ippe_069():
    hp, feet = 2400 / 0.746, 250 / 0.3048
    return 600 * hp ** 0.5 / feet ** 1.25

def ippe_070():
    jet = sqrt(2 * 9.81 * 420)
    return 0.46 * jet / (450 / 60) / pi

def ippe_071():
    v = 4 * 8.0 / (pi * 1.6 ** 2)
    loss = 0.016 * (600 / 1.6) * v * v / (2 * 9.81)
    return 100 * 9800 / (9.81 * 8.0 * (150 - loss))

def ippe_072():
    pumped = (180 + 6) / 0.86
    made = (180 - 6) * 0.88
    return 100 * made / pumped

def ippe_073():
    pts = [(0, 34), (30, 24), (70, 12), (100, 8)]
    def flow(p):
        for (a, qa), (b, qb) in zip(pts, pts[1:]):
            if a <= p <= b:
                return qa + (qb - qa) * (p - a) / (b - a)
    n = 100000
    mean = sum(min(flow(100 * (k + 0.5) / n), 20) for k in range(n)) / n
    return 9.81 * mean * 30 * 0.85 * 8760 / 1000

def ippe_077():
    return 100 * 7100 * 550 / (62.4 * 420 * 175)
