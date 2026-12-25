"""Answer checks for IPPE mock board 3, part a."""
from math import exp, log, log10, pi, sqrt


def ippe_b03_002():
    ma = 30 / (0.038 - 0.018)
    pre = 30 + 0.60 * (40 - 30)
    return ma * 1.04 * (92 - pre) / 3600


def ippe_b03_003():
    xs, xw, xv = 0.38, 0.30, 0.995
    return (xv - xw) / (xs - xw)


def ippe_b03_005():
    captured = 4500 * 0.030 * 0.92 * 24
    return captured / 32.06 * 100.09 / 0.90 / 1000


def ippe_b03_006():
    peaks = [620, 640, 660, 700, 1000, 720, 690, 660, 650, 640, 630, 610]

    def bill(p):
        return sum(max(x, 0.8 * max(p)) * 400 for x in p)

    after = list(peaks)
    after[4] -= 150
    return bill(peaks) - bill(after)


def ippe_b03_007():
    ramp = (580 - 500) / (140 - 100)
    tau = (540 - 516) / ramp
    # integrate tau dT/dt = gas - T from equilibrium under the new ramp (midpoint rule)
    T, dt = 0.0, 0.001
    for i in range(24000):
        mid = T + (5 * i * dt - T) / tau * dt / 2
        T += (5 * (i + 0.5) * dt - mid) / tau * dt
    return 5 * 24 - T


def ippe_b03_008():
    qp, qs = 100, 130
    return (qp * 6 + (qs - qp) * 13) / qs


def ippe_b03_010():
    main = 20 * 0.90
    branches = [30 * 0.70 + 25, 16 * 0.60 + 45]
    return 110 + main + max(branches)


def ippe_b03_011():
    dried = 50 / (1 - 0.20) / (1 - 0.10)
    solids = dried * (1 - 0.14)
    return solids / (1 - 0.24)


def ippe_b03_013():
    turbine_steam = 800e3 * 0.2375 * (1 - 0.08)
    net = turbine_steam / 6.8 - 900 - 650
    return net * 0.85 * 365 * 24 / 1e6


def ippe_b03_015():
    co, h2, ch4, o2 = 0.27, 0.14, 0.03, 0.01
    return (co * 0.5 + h2 * 0.5 + ch4 * 2 - o2) / 0.21


def ippe_b03_016():
    volume = pi / 4 * 6.0**2 * 7.0
    area = 18 * 14 - 2 * pi / 4 * 4.5**2
    return volume / area


def ippe_b03_017():
    op = (23 + 19) / 2
    new_air = 2 * op - 24
    load = lambda t: 1.2 * 0.25 * 1.005 * (t - 5)
    return load(23) - load(new_air)


def ippe_b03_018():
    block = 5000 * 250 / sqrt(400)
    return (block + 18000) / (1600 / 2 * 6)


def ippe_b03_019():
    steam = 0.32 * 130 * 1.1 * (540 - 140)
    fuel = 40000 * 11500
    return 100 * (1 - (fuel / (40000 + steam)) / 11500)


def ippe_b03_021():
    s2 = 5.263
    x = (s2 - 0.8295) / (5.755 - 0.8295)
    h1 = 154.1 + x * (1450.3 - 154.1)
    return (h1 - 341.6) / (1486.2 - h1)


def ippe_b03_022():
    from props import air
    ws = 0.622 * 0.2474 / (12.23 - 0.2474)
    w = ((1093 - 0.556 * 59) * ws - 0.240 * (68 - 59)) / (1093 + 0.444 * 68 - 59)
    # cross-check with the SI property routine at the same state
    assert abs(air(T=20, wb=15, P=12.23 * 6.894757).w / w - 1) < 0.01
    return w * 7000


def ippe_b03_023():
    options = {25: (96000, 120000), 50: (60000, 180000), 75: (46000, 260000), 100: (40000, 350000)}
    return min(options, key=lambda t: options[t][0] + 0.20 * options[t][1])


def ippe_b03_024():
    q = 12
    return q * 1300 / 0.62 / 1000 - q * 360 / 0.52 / 1000


def ippe_b03_026():
    p1 = 101.325
    p2 = p1 + 1000 * 9.81 * 4.5 / 1000 + 8.0
    return 1.4 / 0.4 * p1 * 0.60 * ((p2 / p1) ** (0.4 / 1.4) - 1)


def ippe_b03_028():
    t1, t2, t3 = 60 + 460, 640 + 460, 1900 + 460
    wt = 14000 * 0.7068 / 100 + 0.24 * (t2 - t1)
    return 100 * wt / (0.24 * (t3 - t3 / 10 ** (0.4 / 1.4)))


def ippe_b03_030():
    idx = lambda v: log10(log10(v + 0.8))
    return 100 * (idx(68) - idx(32)) / (idx(220) - idx(32))


def ippe_b03_033():
    wm = 300 * 2000 / 60 / 400
    te = 0.03 * 200 * (50 + wm) + wm * 40
    return te / (exp(0.30 * 210 * pi / 180) - 1)


def ippe_b03_034():
    p3, p4 = 800 - 20 - 24, 100 + 6
    return 1.148 * 0.87 * (1300 - 1300 * (p4 / p3) ** 0.25)


def ippe_b03_037():
    cycle = [(60, 20), (150, 10), (40, 30), (0, 20)]
    rms = sqrt(sum(p * p * t for p, t in cycle) / sum(t for _, t in cycle))
    peak = max(p for p, _ in cycle)
    return min(r for r in (60, 75, 100, 125, 150) if r >= rms and peak <= 0.8 * 2.0 * r)


def ippe_b03_038():
    r = log(30 / 10) / (2 * pi * 0.12) + 1 / (12 * pi * 0.030)
    return (105 - 35) / r


def ippe_b03_040():
    def fixed(c, n):
        return (c - 0.1 * c) / n + 0.10 * c

    def fuel(eff):
        return 20 / eff * 600

    return (fixed(30e6, 15) - fixed(12e6, 10)) / (fuel(0.78) - fuel(0.84))


def ippe_b03_041():
    options = [(0.55, 450000), (0.70, 150000), (0.25, 1400000)]
    return min(cost / ((0.95 - sc) * 450 * 300 / 1000 * 1600 / 4.0 * 11) for sc, cost in options)


def ippe_b03_043():
    sg = 0.96 * (1 - 0.0004 * (86 - 60))
    cp = (0.388 + 0.00045 * (86 + 212) / 2) / sqrt(0.96)
    return 600 * 8.33 * sg * cp * (212 - 86) / 880


def ippe_b03_044():
    return 30 + (3.0 + 6.0 / 3600 * 2450) / (0.80 * 1.02)


def ippe_b03_046():
    d1, d2 = 228 - 60, 228 - 180
    return 1000 * 960 / (20 * (d1 - d2) / log(d1 / d2))


def ippe_b03_047():
    def balance(f):
        gas = (500 + 1.6 * f) / (0.060 - 0.018)
        need = (gas * (1.01 + 0.018 * 1.86) * 60 + 500 * (2501 + 1.86 * 90 - 125.7)
                + 1.6 * f * 1.86 * 60 + 150000)
        return 46000 * f - need

    return -balance(0) / (balance(1) - balance(0))  # the balance is linear in the fuel rate


def ippe_b03_048():
    q = 4000 * 550 / (0.85 * 62.4 * 900)
    v = 0.97 * sqrt(2 * 32.2 * 900)
    n = 1
    while sqrt(4 * q / v / n / pi) * 12 > 4.0:
        n += 1
    return sqrt(4 * q / v / n / pi) * 12


def ippe_b03_050():
    return (101.325 - 32 - 4.76) * 1000 / (995 * 9.81) + 2.0**2 / (2 * 9.81) - 7.5
