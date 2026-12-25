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


def ippe_078():
    h = 1085.7
    assert abs(h / saturated(T=250)[0].h - 1) < 0.005
    f, g = saturated(P=800)
    assert abs(721.0 / f.h - 1) < 0.005 and abs(2768.3 / g.h - 1) < 0.005
    return 420 * (h - 721.0) / (2768.3 - 721.0)

def ippe_079():
    h1, hf, hg, h2s = 1085.7, 697.1, 2762.7, 2125.0
    f, g = saturated(P=700)
    assert abs(hg / g.h - 1) < 0.005 and abs(h2s / steam(P=10, s=g.s).h - 1) < 0.005
    steam_flow = 500 * (h1 - hf) / (hg - hf)
    return steam_flow * 0.78 * (hg - h2s) * 0.96 / 1000

def ippe_080():
    h, hf1, hg1, hf2, hg2 = 1085.7, 762.7, 2777.1, 467.1, 2693.1
    liquid = 300 * (hg1 - h) / (hg1 - hf1)
    return liquid * (hf1 - hf2) / (hg2 - hf2)

def ippe_082():
    return 0.11 * 180 * 4.31 * (160 - 85) / 1000

def ippe_083():
    return ceil((60 * 1000 * 7.6 / 3600) / (72 * 0.22))

def ippe_084():
    heat = 1000e6 / 0.33 * 0.90 * 8760 * 3600
    return heat / (200 * 1.602e-13) / 6.022e23 * 0.235

def ippe_085():
    return -5.27 * log(12 / 80) / log(2)

def ippe_088():
    return 0.5 * 1.18 * pi * 41 ** 2 * 11 ** 3 * 0.43 * 0.92 / 1000

def ippe_089():
    rho = lambda p, t: p / (0.287 * (t + 273.15))
    return 850 * rho(89.0, 18) / rho(101.3, 30) * (12 / 9) ** 3

def ippe_090():
    per_m2 = 1.0 * 4.8 * 0.19 * 0.80
    return 240 / per_m2

def ippe_091():
    loss = 5.0 * (45 - 30)
    return 100 * 0.90 * (0.82 * 850 - loss) / 850

def ippe_092():
    fuel_kw = 12e3 / 0.22
    return fuel_kw / 9600 * 3600 / 1000

def ippe_093():
    mass = 1025 * 6.0e6 * 5.0
    return mass * 9.81 * 2.5 / 3.6e9

def ippe_094():
    return 100 * (1 - (5 + 273.15) / (28 + 273.15))
