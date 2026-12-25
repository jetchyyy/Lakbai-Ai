"""Answer checks for mock board 1, IPPE part b (ippe-b01-051 to 100)."""
from math import pi, sqrt, ceil, floor, log, log10

def ippe_b01_054():
    V = 8 * 6 * 3
    return V / 0.877 * 64.2

def ippe_b01_055():
    q = 500 * 12000 * 1.055 / 3600          # kW
    elec = q / 5.0 * 5000 * 10
    steam_t = q / 0.70 * 5000 * 3600 / 2200 / 1000
    return elec - (steam_t * 300 + 40 * 5000 * 10)

def ippe_b01_056():
    T1, T3, r = 80 + 460, 2000 + 460, 10
    x = r ** (0.4 / 1.4)
    wc = 0.24 * (T1 * x - T1) / 0.84
    wt = 0.24 * (T3 - T3 / x) * 0.88
    return 5000 * 2544 / 3600 / (wt - wc)

def ippe_b01_057():
    return 480 * 28.01 / 22.414 - 500

def ippe_b01_058():
    return 2100 - (150 + 1750 + 120)

def ippe_b01_059():
    ns = 120 * 60 / 6
    s = 3.0 / 60
    slip_rps = (ns - ns * (1 - s)) / 60
    return 750 * 2 * pi * slip_rps * 60 / 33000

def ippe_b01_060():
    return ceil(46 / (6.8 * 0.88)) - ceil(46 / (13.5 * 0.92))

def ippe_b01_061():
    sg = 141.5 / (131.5 + 14) * (1 - 0.00039 * (140 - 60))
    return 150 / (sg * 8.33 * (17685 + 60 * 14)) * 1e6

def ippe_b01_064():
    green = 20000 / 12 * 58
    dry = green / 1.75
    return dry * (0.75 - 0.12)

def ippe_b01_065():
    data = [(1.0, 195, 300), (0.75, 135, 1200), (0.5, 90, 1800), (0.25, 57, 700)]
    return sum(k * h for _, k, h in data) / sum(300 * f * h for f, _, h in data)

def ippe_b01_066():
    q = 3.0 * 2.4 * 30 / 60
    return q * (250 + 150) / (0.60 * 0.90) / 1000

def ippe_b01_067():
    hr = 4 * 0.9 * 5.67e-8 * 320**3
    lo, hi = 0.0, 200.0
    for _ in range(60):
        t = (lo + hi) / 2
        if 0.7 * 850 > 12 * (t - 32) + hr * (t - 7): lo = t
        else: hi = t
    return t

def ippe_b01_068():
    return (1500000 - 90 * 3412) / 12000

def ippe_b01_069():
    rho = 14.7 * 144 / (53.34 * (90 + 460))
    return 8000 * 13 / 60 / rho * 1.15

def ippe_b01_071():
    seg = [(5, 2000), (3, 4000), (9, 6000), (7, 3500)]
    avg = sum(t * p for t, p in seg) / 24
    return avg / (max(p for _, p in seg) + 2000)

def ippe_b01_072():
    from props import steam, saturated
    h1, h2s = 2768.3, 2109.5
    v = saturated(P=800)[1]
    assert abs(h1 / v.h - 1) < 0.005 and abs(h2s / steam(P=10, s=v.s).h - 1) < 0.005
    flow = 30000 * 3600 / ((h1 - h2s) * 0.75 * 0.96)
    return ceil(flow / 44000) + 1

def ippe_b01_073():
    brake = 1000 / 0.94 * 3412 / 10e6 * 100
    return 100 - brake - 26 - 5 - 28

def ippe_b01_074():
    return ceil(7.0e-6 * 600 * 12 * (370 - 70) / 4)

def ippe_b01_075():
    bhp = (6000 / 30) * (95 + 25) / 3960 / 0.65
    return min(s for s in (3, 5, 7.5, 10, 15) if s >= bhp)

def ippe_b01_077():
    mg = 2000 * (18 + 1) / 3600
    rho = 101.325 / (0.287 * (200 + 273.15))
    return 1.5 * 10 - mg / rho / (pi * 1.2**2 / 4)

def ippe_b01_078():
    Q = (5 + 3) * 35 / 1000
    return sqrt(4 * Q / (pi * 5)) * 1000

def ippe_b01_079():
    return (5.250 - 4.830) / 4.830 * 100

def ippe_b01_081():
    return 412.0 - 243.1

def ippe_b01_084():
    area = (60 + 12) * (36 + 12) / 144
    return 3 * 3000 / 150 / area * 12

def ippe_b01_085():
    return 6.0e6 / (500 * (104 - (80 + 8)))

def ippe_b01_086():
    k = 0.5
    C, H, O, S = 0.48 * k, 0.06 * k, 0.42 * k, 0.001 * k
    return 33820 * C + 144212 * (H - O / 8) + 9304 * S

def ippe_b01_087():
    ch4 = 1200 * 4 * 0.06 * 0.60
    return ch4 * 0.9 * 35.8e3 * 0.28 / 86400

def ippe_b01_088():
    ta, tg, v, D, e = 30, 45, 0.8, 0.15, 0.95
    tr = ((tg + 273)**4 + 1.1e8 * v**0.6 * (tg - ta) / (e * D**0.4))**0.25 - 273
    return 0.7 * ta + 0.3 * tr

def ippe_b01_089():
    from props import steam
    ha, hb, h2, hf, wp = 3491.9, 3336.3, 2275.0, 191.8, 11.1
    a, b = steam(P=11000, T=550), steam(P=9000, T=480)
    assert abs(ha / a.h - 1) < 0.005 and abs(hb / b.h - 1) < 0.005
    assert abs(h2 / (b.h - 0.85 * (b.h - steam(P=10, s=b.s).h)) - 1) < 0.005
    return 100 * (hb - h2 - wp) / (ha - hf - wp)

def ippe_b01_093():
    return (1000 + 150) * 1e6 / ((100 + 55 - 4) * 1000)

def ippe_b01_094():
    return 150000 / (8000 * 140) / 0.18

def ippe_b01_096():
    r = (450 + 60) / 60
    return 0.30 / (1 - r ** -0.4) * 100

def ippe_b01_098():
    return 900 * 9.81 * (4 + 1.5) / 1000

def ippe_b01_099():
    ideal = 6e6 * 40e-6 / (2 * pi)
    return ideal / 45 * 100

def ippe_b01_100():
    save = 55 * (1 / 0.93 - 1 / 0.954) * 6000 * 9
    return (320000 - 90000) / save
