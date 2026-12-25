"""Answer checks for practice bank part ippe-a (fuels and diesel; steam, gas turbine and combined cycle plants)."""
from math import exp, log, pi, sqrt

from props import saturated, steam


def _near(printed, computed):
    assert abs(printed / computed - 1) < 0.005, (printed, computed)


def ippe_001():
    api = 141.5 / 0.910 - 131.5
    return 41130 + 139.6 * api


def ippe_002():
    rho = 1000 * 0.920 * (1 - 0.0007 * (55 - 15.6))
    return rho * 45


def ippe_003():
    gallon_of_fuel = 8.33 * 0.87                 # lb
    return 0.40 * 1000 * 18 / gallon_of_fuel


def ippe_004():
    c, h, o, s = 0.720, 0.048, 0.096, 0.012
    free_h = h - o / 8
    return 33820 * c + 144212 * free_h + 9304 * s


def ippe_005():
    water = 0.050 * 9 + 0.220
    return 21000 - water * 2442


def ippe_006():
    return sum((11.5 * 0.66, 34.5 * (0.045 - 0.080 / 8), 4.3 * 0.030))


def ippe_007():
    carbon, hydrogen = 12, 26
    theoretical = 137.3 * (carbon + hydrogen / 4) / (12 * carbon + hydrogen)
    return 180 * theoretical * (1 + 0.60)


def ippe_008():
    air = 5000 * 1.30 * (11.5 * 0.70 + 34.5 * (0.045 - 0.070 / 8) + 4.3 * 0.015)
    burnt_fuel = 5000 - 5000 * 0.105
    return air + burnt_fuel


def ippe_009():
    spare = 5.5 - 0.4 / 2
    supplied = 81.1 * 0.264
    return 100 * spare / (supplied - spare)


def ippe_010():
    return 24600 * 100 / (100 - 12 - 14)


def ippe_011():
    dry = 100 - 9.0
    return 100 * (dry - 31.0 - 11.0) / dry


def ippe_012():
    work_per_cycle = 3000 * 12 * 4 * pi          # lb.in over two revolutions
    swept = 6 * pi * 3.375 ** 2 * 8.5
    return work_per_cycle / swept


def ippe_013():
    per_cylinder = 900 / 8
    swept = per_cylinder / 1100 / (720 / 60 / 2)
    return 1000 * (swept * 4 / (pi * 1.3)) ** (1 / 3)


def ippe_014():
    swept_in3 = 6 * pi * 2.5 ** 2 * 6.0
    return 100 * 330 * 1728 / (swept_in3 * 1800 / 2)


def ippe_015():
    mep = 45 * 1850 / 75                     # kPa
    ip = 4 * mep * (pi * 0.125 ** 2) * 0.300 * 450 / 2 / 60
    return ip - 215


def ippe_016():
    energy_in = 12.5 * 42700
    work_out = 320 * 9 * 60
    return 100 * work_out / energy_in


def ippe_017():
    return 5400 * 0.860 * 45000 / 21600


def ippe_018():
    fuel = 600 * 100 / 36
    return fuel * 28 / 100


def ippe_019():
    lb_per_h = 1600000 / (1.0 * (175 - 155))
    return lb_per_h / 8.33 / 60


def ippe_020():
    p = 101.325 - 83.312 * 2000 / 1000 * 0.133322
    return 1000 * p / 101.325 / sqrt((42 + 273.15) / (25 + 273.15))


def ippe_021():
    displacement, clearance = 1.0, 0.075
    ratio = (displacement + clearance) / clearance
    return 100 * (1 - ratio ** (1 - 1.4))


def ippe_022():
    r, rc, k = 18, 2.2, 1.4
    t2 = r ** (k - 1)
    t3 = t2 * rc
    t4 = t3 * (rc / r) ** (k - 1)
    cv = 1.0
    return 100 * (1 - cv * (t4 - 1) / (k * cv * (t3 - t2)))


def ippe_023():
    t2 = 310 * exp(0.4 * log(17))
    return 1 + 1100 / (1.005 * t2)


def ippe_028():
    useful = 2545
    fuel = 0.38 * 19400
    return 100 * useful / fuel


def ippe_029():
    h1, h2, h3, v = 3422.9, 2179.9, 191.8, 0.001010
    inlet = steam(P=6000, T=500)
    _near(h1, inlet.h)
    _near(h2, steam(P=10, s=inlet.s).h)
    _near(h3, saturated(P=10)[0].h)
    h4 = h3 + v * (6000 - 10)
    return 100 * (1 - (h2 - h3) / (h1 - h4))


def ippe_030():
    h1, h2, h2s = 3214.4, 2480.0, 2353.9
    inlet = steam(P=4000, T=400)
    _near(h1, inlet.h)
    _near(h2s, steam(P=50, s=inlet.s).h)
    return (h1 - h2) / (h1 - h2s) * 100


def ippe_031():
    _near(3214.4, steam(P=4000, T=400).h)
    shaft_kw = 12000 / 0.96
    internal_kw = shaft_kw / 0.98
    return internal_kw * 3600 / (3214.4 - 2330.0) / 1000


def ippe_032():
    h1, h2s, h3, v = 3349.5, 2083.4, 173.9, 0.001008
    inlet = steam(P=8000, T=480)
    _near(h1, inlet.h)
    _near(h2s, steam(P=8, s=inlet.s).h)
    pump = v * (8000 - 8) / 0.75
    h2 = h1 - 0.85 * (h1 - h2s)
    q_in = h1 - (h3 + pump)
    q_out = h2 - h3
    return 3600 * q_in / (q_in - q_out)


def ippe_033():
    h1, h2, h3, h4, h5 = 3375.1, 2866.8, 3473.6, 2399.7, 191.8
    a = steam(P=10000, T=500)
    b = steam(P=1500, T=500)
    _near(h1, a.h)
    _near(h2, steam(P=1500, s=a.s).h)
    _near(h3, b.h)
    _near(h4, steam(P=10, s=b.s).h)
    q_in = (h1 - h5) + (h3 - h2)
    q_out = h4 - h5
    return 100 * (q_in - q_out) / q_in


def ippe_034():
    f, g = saturated(P=10)
    _near(0.6492, f.s)
    _near(8.1489, g.s)
    return 100 * (8.1489 - 7.5716) / (8.1489 - 0.6492)


def ippe_035():
    h_bleed, h_cond, h_out = 2748.2, 191.8, 640.2
    _near(h_out, saturated(P=500)[0].h)
    gain = h_out - h_cond
    give = h_bleed - h_out
    return gain / (gain + give)


def ippe_036():
    h1, h2, h3, h4, h6 = 3317.0, 2748.2, 2160.3, 191.8, 640.2
    a = steam(P=5000, T=450)
    _near(h1, a.h)
    _near(h2, steam(P=500, s=a.s).h)
    _near(h3, steam(P=10, s=a.s).h)
    m = (h6 - h4) / (h2 - h4)
    q_in = h1 - h6
    q_out = (1 - m) * (h3 - h4)
    return 100 * (q_in - q_out) / q_in


def ippe_037():
    a = steam(P=4000, T=400)
    _near(2818.0, steam(P=800, s=a.s).h)
    _near(721.0, saturated(P=800)[0].h)
    # heater: y*h_bleed + h_in = y*h_drain + h_out
    return (697.0 - 191.8) / (2818.0 - 721.0)


def ippe_038():
    heat = 60000 * (2320.0 - 191.8)
    per_m3 = 1000 * 4.187 * (37 - 28)
    return heat / per_m3


def ippe_039():
    p = 101.3 - 93.3
    _near(41.5, saturated(P=p)[0].T)
    hot, cold = 41.5 - 29, 41.5 - 38
    return (hot - cold) / log(hot / cold)


def ippe_040():
    heat = 26000 * (1300 - 180)
    return heat / 970.3


def ippe_041():
    output = 9000 * (3024.3 - 377.0)
    rated_output = 465 / 0.91 * 35322
    return 100 * output / rated_output


def ippe_042():
    _near(3116.1, steam(P=3000, T=350).h)
    useful = 25 * 1000 * (3116.1 - 442.3)
    return useful / (26000 * 82 / 100)


def ippe_043():
    useful = 40000 * (1240 - 188)
    fired = 4500 * 11500
    return 100 * useful / fired


def ippe_044():
    feed_ratio = 2500 / 150          # feed / blowdown
    return 20000 / (feed_ratio - 1)


def ippe_045():
    h_in, h_out, h_w = 3344.7, 3116.1, 442.3
    _near(h_in, steam(P=3000, T=450).h)
    _near(h_out, steam(P=3000, T=350).h)
    total_out = 10000 * (h_in - h_w) / (h_out - h_w)
    return total_out - 10000


def ippe_051():
    t_ratio = exp((0.4 / 1.4) * log(8))
    return 100 * (t_ratio - 1) / t_ratio


def ippe_052():
    ideal_rise = 300 * (10 ** (2 / 7) - 1)
    return 300 + ideal_rise / 0.84


def ippe_053():
    ratio = 12 ** (2 / 7)
    compressor = 300 * (ratio - 1) / 0.83
    turbine = 1400 * (1 - 1 / ratio) * 0.88
    return 100 * compressor / turbine


def ippe_054():
    air = 40
    gas = air + 40 * 0.018
    return gas * 1.005 * (1350 - 780) - air * 1.005 * (640 - 303)


def ippe_055():
    # numeric search for the pressure ratio with the largest net work
    def net(r):
        x = r ** (0.4 / 1.4)
        return 1300 * (1 - 1 / x) - 300 * (x - 1)
    lo, hi = 1.0, 100.0
    for _ in range(200):
        a, b = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        lo, hi = (a, hi) if net(a) < net(b) else (lo, b)
    return (lo + hi) / 2


def ippe_056():
    old = 1300 - 590
    new = 1300 - (590 + 0.75 * (780 - 590))
    return 100 * (old - new) / old


def ippe_058():
    fuel = 100.0
    gt = 0.34 * fuel
    st = 0.30 * (fuel - gt)
    return 100 * (gt + st) / fuel


def ippe_059():
    h_s, h_w = 3137.6, 441.6
    _near(h_s, steam(P=2000, T=350).h)
    _near(h_w, steam(P=2000, T=105).h)
    heat = 90 * 1.1 * (540 - 160) * (100 - 3) / 100
    return heat / (h_s - h_w) * 3600 / 1000


def ippe_060():
    electric = 8000 * 3413
    return 100 * (electric + 48e6) / 100e6


def ippe_061():
    _near(250.4, saturated(P=4000)[0].T)
    _near(1087.5, saturated(P=4000)[0].h)
    _near(3331.2, steam(P=4000, T=450).h)
    heat = 100 * 1.1 * (560 - (250.4 + 15))
    return heat * 3.6 / (3331.2 - 1087.5)


def ippe_062():
    slope = (44 - 4) / (10 - 0)
    flow = 4 + slope * 6          # t/h
    return flow * 1000 / 6000


def ippe_063():
    electric = (1390 - 940) * 0.78 * 0.95   # Btu of electricity per lb
    return 1 / (electric / 3413)
