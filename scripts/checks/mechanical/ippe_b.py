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


def ippe_096():
    return 100 * (6 * 18 + 6 * 42 + 6 * 56 + 6 * 36) / (24 * 56)

def ippe_097():
    return 0.62 * 45 * 8760 / 1000

def ippe_098():
    return 100 * 131400 / 5840 / 30

def ippe_099():
    return (2400 + 3100 + 1800 + 1200) / 1.35

def ippe_100():
    demand = 0.64 * 850
    return 9.50 * demand * 0.48 * 720

def ippe_101():
    def load(t):
        pts = [(0, 80), (2000, 60), (6000, 40), (8760, 20)]
        for (a, pa), (b, pb) in zip(pts, pts[1:]):
            if a <= t <= b:
                return pa + (pb - pa) * (t - a) / (b - a)
    return 100 * sum(load(h + 0.5) for h in range(8760)) / (80 * 8760)

def ippe_104():
    energy = 0.55 * 18000 * 8760
    return (0.14 * 65000 * 20000 + 4.20 * energy) / energy

def ippe_105():
    energy = (27.0e6 - 18.0e6) / (5.10 - 4.30)
    return 100 * energy / 8760 / 5000

def ippe_106():
    fuel_year = 620 * 6000 * 3600 / 0.82 / 42000
    return 36e6 / (fuel_year * 38 - 1.8e6)

def ippe_107():
    peak, years = 82.0, 0.0
    while peak < 150 - 40:
        peak *= 1.055 ** 0.001
        years += 0.001
    return years

def ippe_108():
    lo, hi = 0.0, 80.0
    for _ in range(60):
        p = (lo + hi) / 2
        if 200 + 4 * p < 260 + 5 * (80 - p):
            lo = p
        else:
            hi = p
    return p

def ippe_109():
    fund = sum(1.08 ** k for k in range(20))
    return ((250e6 - 25e6) / fund + 0.08 * 250e6) / 1e6

def ippe_111():
    return 15000 / (1 - 0.45 / 0.60)

def ippe_112():
    saving = 85e6 - 85e6 * 31.0 / 32.5
    return 100 * (saving - 5e5 - 12e6 / 10) / 12e6


def ippe_113():
    q = (900 - 70) / (0.230 / 1.2 + 0.115 / 0.15)
    return 70 + q * 0.115 / 0.15

def ippe_114():
    r1 = 0.1682 / 2
    r2 = r1 + 0.060
    return 2 * pi * (220 - 30) / (log(r2 / r1) / 0.065 + 1 / (12 * r2))

def ippe_115():
    total_r = (400 - 60) / 250
    return 1000 * 0.09 * (total_r - 0.010 / 45)

def ippe_116():
    return 0.17 / 8.5 * 1000 - 6 / 2

def ippe_117():
    ts, ta = 423.0, 300.0
    return 2.5 * (9 * (ts - ta) + 0.80 * 5.67e-8 * (ts ** 4 - ta ** 4))

def ippe_118():
    lo, hi = 400.0, 800.0
    f = lambda a, b, ea, eb: 5.67e-8 * (a ** 4 - b ** 4) / (1 / ea + 1 / eb - 1)
    for _ in range(100):
        m = (lo + hi) / 2
        if f(800, m, 0.8, 0.1) > f(m, 400, 0.1, 0.8):
            lo = m
        else:
            hi = m
    return f(800, m, 0.8, 0.1) / 1000

def ippe_119():
    area = pi * (4.5 / 12) * 60
    return 0.79 * 0.1714 * area * ((760 / 100) ** 4 - (540 / 100) ** 4)

def ippe_120():
    return 1 / sum([1 / 4500, 0.00018, 0.00009, 1 / 9000])

def ippe_121():
    q = 2.5 * 2100 * (120 - 60)
    lm = (65 - 35) / log(65 / 35)
    return q / (320 * lm)

def ippe_122():
    counter = 10 / log(70 / 60)
    parallel = 110 / log(12)
    return counter / parallel

def ippe_123():
    lm = ((45 - 28) - (45 - 36)) / log((45 - 28) / (45 - 36))
    area = 18.6e6 / 2900 / lm
    return area / (3200 * pi * 0.0254)

def ippe_124():
    # solve the counterflow rate equation for the hot outlet
    lo, hi = 21.0, 199.0
    for _ in range(100):
        th = (lo + hi) / 2
        q = 4.0 * (200 - th)
        tc = 20 + q / 8.0
        a, b = 200 - tc, th - 20
        lm = (a - b) / log(a / b) if abs(a - b) > 1e-9 else a
        if q > 6.0 * lm:
            lo = th
        else:
            hi = th
    return th

def ippe_125():
    return 3.2 * 4.187 * (38 - 27) / 1.95 / (78 - 46)

def ippe_126():
    lm = (185 - 130) / log(185 / 130)
    return 0.88 * 55 * 42 * lm / 1000

def ippe_127():
    return (28 - 8) / log(28 / 8)

def ippe_128():
    ts = 158.8
    assert abs(ts / saturated(P=600)[0].T - 1) < 0.005
    lm = 40 / log((ts - 110) / (ts - 150))
    return 25 * 4.3 * 40 / 2.8 / lm

def ippe_133():
    return 1200 * (95 - 75) / (0.68 + 0.80 + 11.0 + 0.45 + 0.17)


def ippe_134():
    vs, vd = 0.075 / (pi * 0.1 ** 2), 0.075 / (pi * 0.075 ** 2)
    head = (345 + 28) / 9.81 + 0.6 + (vd ** 2 - vs ** 2) / (2 * 9.81)
    return 9.81 * 0.075 * head / (0.74 * 0.91)

def ippe_135():
    head = (47 + 150 / 9.81 + 6.5) - 12
    return 9.81 * 0.040 * head / 0.72

def ippe_136():
    water_hp = 850 * 140 / 3960
    return water_hp / 0.76

def ippe_137():
    return 25 * (1450 / 1750) ** 3

def ippe_138():
    return (12 ** 2 * 130 / 160) ** 0.5

def ippe_139():
    g = 971.8 * 9.81 / 1000
    return 101.325 / g - 47.4 / g + 3.5 - 1.2

def ippe_140():
    g = 995.7 * 9.81 / 1000
    return (89.9 - 4.25) / g - 0.9 - (4.2 + 0.6)

def ippe_141():
    return 1750 * 2400 ** 0.5 / (180 / 3) ** 0.75

def ippe_142():
    lo, hi = 0.0, 150.0
    for _ in range(80):
        q = (lo + hi) / 2
        if 50 - 0.008 * (q / 2) ** 2 > 15 + 0.004 * q * q:
            lo = q
        else:
            hi = q
    return q

def ippe_143():
    lo, hi = 0.0, 900.0
    for _ in range(80):
        q = (lo + hi) / 2
        if 110 - 0.00012 * q * q > 25 + 50 * (q / 500) ** 2:
            lo = q
        else:
            hi = q
    return q

def ippe_144():
    water = 9.81 * 0.060
    before = water * 38 / 0.68 / 0.92
    after = water * 24 / 0.76 / 0.92 / 0.96
    return 5000 * 11 * (before - after)

def ippe_148():
    air_hp = 18000 * 3.5 / 6356
    return 100 * air_hp / 14.2

def ippe_149():
    return (85 / 1000) * 1000 / 1.15

def ippe_150():
    density_ratio = (20 + 273.15) / (180 + 273.15)
    return 42 * density_ratio

def ippe_151():
    speed = 900 * 15000 / 12000
    return 2.0 * (speed / 900) ** 2

def ippe_152():
    total = 900 + 0.5 * 1.2 * 16 ** 2
    return 7.5 * total / 0.68 / 1000

def ippe_153():
    n, steps = 1.30, 20000
    w, p_prev = 0.0, 100.0
    for k in range(1, steps + 1):
        p = 100 * 8 ** (k / steps)
        mid = (p + p_prev) / 2
        w += 0.12 * (100 / mid) ** (1 / n) * (p - p_prev)
        p_prev = p
    return w

def ippe_154():
    swept_per_unit = 1.0
    intake = swept_per_unit * (1 + 0.05) - 0.05 * 7 ** (1 / 1.32)
    displacement = 0.10 / intake
    return 1000 * (displacement * 4 / pi / 10) ** (1 / 3)

def ippe_155():
    n = 1.3
    work = lambda a, b, v: n / (n - 1) * a * v * ((b / a) ** ((n - 1) / n) - 1)
    best = min(work(100, px, 0.15) + work(px, 900, 0.15 * 100 / px) for px in (200 + 0.1 * k for k in range(2000)))
    return work(100, 900, 0.15) - best

def ippe_156():
    steps = 20000
    w, prev = 0.0, 98.0
    for k in range(1, steps + 1):
        p = 98 + (690 - 98) * k / steps
        w += 98 * (8.5 / 60) / ((p + prev) / 2) * (p - prev)
        prev = p
    return 100 * w / 38

def ippe_157():
    mass_like = (800 + 100) * 1.60 / (40 + 273.15)
    return mass_like * (25 + 273.15) / 100

def ippe_158():
    return 540 * ((110 + 14.7) / 14.7) ** (0.35 / 1.35) - 460

def ippe_161():
    return 6.0 * 144 * 1200 / 0.68 / 33000
