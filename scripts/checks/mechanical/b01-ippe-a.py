"""Answer checks for b01-ippe-a."""
from math import ceil, cos, log, pi, radians, sin, sqrt

from props import air, saturated, steam


def _near(printed, computed):
    assert abs(printed / computed - 1) < 0.005, (printed, computed)


def ippe_b01_001():
    total = 2400
    for count in range(2, 40, 2):                       # two equal rows
        for dia in (8, 10, 12):
            v = total / count / (pi * (dia / 12) ** 2 / 4)
            if v <= 600 and 0.0020 * v * dia <= 12:
                return v


def ippe_b01_002():
    test = 16 * 1.25
    return test * 9.81 / 2 / cos(radians(30))


def ippe_b01_003():
    water, electric = 14.1, 19.6
    return 100 * water / electric


def ippe_b01_004():
    flow = 265000 / 3600 / 1022
    d = (16.56 - 2 * 0.25) / 1000
    return ceil(flow / (1.8 * pi * d ** 2 / 4))


def ippe_b01_005():
    load, ratio, hf, hg = 180, 3, 154.1, 1450.3
    _near(hf, 154.1)
    return ratio * load / (hg - hf) * 3600


def ippe_b01_007():
    kva, x, pf, core, cu = 10, 0.5, 0.60, 0.120, 0.450
    out = kva * x * pf
    return 100 * out / (out + core + cu * x ** 2)


def ippe_b01_008():
    cfm, fresh, room, outside, loss = 2000, 400, 70, 40, 60000
    # the supply air must cover the building loss above room temperature (the mixture balance gives the same)
    mixed = (fresh * outside + (cfm - fresh) * room) / cfm
    heater = loss + 1.08 * fresh * (room - outside)
    return mixed + heater / (1.08 * cfm)


def ippe_b01_009():
    length, flow, cp, k, t1, ta = 2000, 12000, 0.48, 0.90, 250, 80
    t2 = t1
    for _ in range(100):
        t2 = t1 - k * length * ((t1 + t2) / 2 - ta) / (flow * cp)
    return t2


def ippe_b01_010():
    q = 350 * 6.5 * (120 - 45)
    return q / (2500 * 3600) * 60


def ippe_b01_011():
    w_in, w_out, eff = 3.0, 8.0, 0.80
    w_sat = w_in + (w_out - w_in) / eff
    table = {7.00: 8.8, 8.00: 10.7, 9.25: 12.8}
    for w, t in table.items():
        _near(w, air(T=t, rh=1.0).w * 1000)
    wb = table[round(w_sat, 2)]
    return wb + 2.47 * (w_sat - w_in)


def ippe_b01_012():
    _near(45.8, saturated(P=10)[0].T)
    carnot = 1 - (45.8 + 273.15) / (400 + 273.15)
    return 35.3 / carnot


def ippe_b01_016():
    it = 80 * 0.60 * 0.90
    return it / 0.92 * 3412 / 12000


def ippe_b01_017():
    flow = 2900e3 / (5.5 * (325 - 290))
    return ceil(flow / 4500)


def ippe_b01_019():
    w = 3.412
    run = 18
    total = 240000 + 400 * w * run + 200 * w * 4 + 2 * 1300 * 4 + 2000 * w * 3 / 2
    return total / run


def ippe_b01_020():
    bore, stroke, rod, rpm = 0.300, 0.250, 0.075, 300
    head = pi * bore ** 2 / 4
    crank = head - pi * rod ** 2 / 4
    return 100 * 16.4 / (2 * (head + crank) * stroke * rpm)


def ippe_b01_021():
    h, hf, hg, steam_flow = 1190, 670.5, 2756.1, 60
    _near(hf, saturated(P=600)[0].h)
    _near(hg, saturated(P=600)[1].h)
    well = steam_flow * (hg - hf) / (h - hf)
    evaporated = 0.75 * steam_flow
    return (well - evaporated) * 3600 / 1000          # everything from the well except what evaporates


def ippe_b01_023():
    used = 150000 - (74 - 62) * 850
    return used - 1_900_000 * 10200 / 141000


def ippe_b01_024():
    ideal = 0.0168 * (900 - 20) * 144 / 778
    return (ideal / 0.75 - ideal) / 1.0


def ippe_b01_025():
    width, head = 6, 1.2
    q = 3.33 * (width - 0.2 * head) * head ** 1.5
    kw = 62.4 * q * 85 / 737.6 * 0.80 * 0.90
    return kw / 0.40


def ippe_b01_026():
    p3, p4, t4, eta = 0.96 * 10 * 100, 105, 520 + 273.15, 0.86
    ratio = (p4 / p3) ** (0.4 / 1.4)
    return t4 / (1 - eta * (1 - ratio)) - 273.15


def ippe_b01_027():
    b, theta = 0.280, -10
    cycle = 4500 * b ** 2 / -theta + 1.2
    return 400 * 150 * 24 / cycle / 1000


def ippe_b01_029():
    pulldown = 12000 * 0.90 * (85 - 55)
    return pulldown + 60000 / 2000 * 6600 + 12000 / 2000 * 13200


def ippe_b01_030():
    dry = 2400 * 1000 * (320 - 40) / 1e6
    return dry / 0.22


def ippe_b01_031():
    torque = (1000 - 120) * 9.81 * 2.5
    power = torque * 2 * pi * 120 / 60 / 1000
    fuel = 14.0 * 0.90 * 60 / 12
    return fuel / power


def ippe_b01_032():
    gt, st = 150, 72
    fuel = (gt + st) / 0.52
    exhaust = fuel - gt - 0.03 * fuel
    return 100 * st / exhaust


def ippe_b01_033():
    feed, oil, water = 2000, 0.63, 0.06
    cake = feed * (1 - oil - water) / (1 - 0.09 - 0.10)
    return feed * oil - 0.09 * cake


def ippe_b01_035():
    fuel = 50000 * 2400 / (0.82 * 23000)
    return fuel * 24 / 6 / 1000


def ippe_b01_039():
    power = sqrt(3) * 460 * 58 * 0.84 / 1000
    return 100 * 0.92 * power / 45


def ippe_b01_040():
    q2 = (2 * 40 - 30) / (0.012 + 2 * 0.004)
    return 40 - 0.004 * q2


def ippe_b01_041():
    blocks = 80000
    price = 11_200_000 / blocks
    variable = (7_360_000 - 2_400_000) / blocks
    fixed = 2_400_000 + (18_000_000 - 1_800_000) / 10
    return fixed / (price - variable)


def ippe_b01_046():
    flow = (60 + 90) / (880 * 1.9 * 10) * 3600      # m3/h
    return 1.25 * flow / 8 * 1000


def ippe_b01_047():
    pwb, pdb = 3.169, 4.759
    _near(pwb, saturated(T=25)[0].P)
    _near(pdb, saturated(T=32)[0].P)
    pv = pwb - 0.000662 * 101.325 * (32 - 25)
    return 100 * pv / pdb


def ippe_b01_048():
    h1, h2s, hc = 3214.4, 2686.3, 604.7
    s1 = steam(P=4000, T=400)
    _near(h1, s1.h)
    _near(h2s, steam(P=400, s=s1.s).h)
    _near(hc, saturated(P=400)[0].h)
    h2 = h1 - 0.75 * (h1 - h2s)
    return 20000 / (h2 - hc) * (h1 - h2) * 0.95 * 0.96


def ippe_b01_049():
    return 100 * 1_260_000 / (30 * 24) / 2600


def ippe_b01_050():
    flux = 2.2 * (180 - 90)
    return flux * (9 / 12) / (1800 - 180)
