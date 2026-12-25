"""Answer checks for IPPE mock board 3, items 051-100."""
from math import log, sqrt, pi, exp
from props import steam, saturated, air


def ippe_b03_051():
    m, X, T = 500, [1.20, 0.90, 0.35, 0.10], [25, 60, 65, 85]
    vent = [(14000, 65), (5000, 75), (4000, 95)]
    duties = []
    for z in range(3):
        dT = T[z + 1] - T[z]
        q = m * (X[z] - X[z + 1]) * 2400 + m * 1.40 * dT + m * X[z + 1] * 4.19 * dT
        q += vent[z][0] * 1.01 * (vent[z][1] - 30)
        duties.append(q / 3600 + 10)
    return max(duties)


def ippe_b03_052():
    sens, lat, oa = 62, 14, 36
    per = 0.075 + 0.055 + 8 * 0.045
    fan = (1.23 * 6000 * 11 / 1000 - sens) / 0.075
    coil = (140 - sens - lat - oa) / per
    chiller = (40 * 3.516 - 5 - sens - lat - oa) / per
    return int(min(fan, coil, chiller))


def ippe_b03_053():
    annual = 12 * (265000 + 9000 * 10.6)
    assert annual > 4_000_000
    return (annual - 4_000_000) / annual * 100


def ippe_b03_054():
    product = 8000 * (3.2 * (10 + 2.2) + 250 + 1.7 * (18 - 2.2)) / (12 * 3600)
    load = product + 360000 / 86400
    unit = min(c for c in (68, 80) if load / c <= 0.85)
    return load / unit * 100


def ippe_b03_055():
    c = 120 * 10 / (10 + 0.70 * 14)
    return 0.70 * c * 14


def ippe_b03_056():
    best = 0
    for hf, hg, h2 in ((762.5, 2777.1, 2086), (640.1, 2748.1, 2160), (504.7, 2706.2, 2257)):
        ms = 80 * (1100 - hf) / (hg - hf)
        best = max(best, ms * 0.80 * (hg - h2) / 1000)
    for P, hf, hg, h2 in ((1000, 762.5, 2777.1, 2086), (500, 640.1, 2748.1, 2160), (200, 504.7, 2706.2, 2257)):
        f, g = saturated(P=P)
        assert abs(f.h / hf - 1) < 0.005 and abs(g.h / hg - 1) < 0.005
        assert abs(steam(P=10, s=g.s).h / h2 - 1) < 0.005
    return best


def ippe_b03_057():
    demand = 40000 * 1050
    recovered = 170000 * 0.26 * (950 - 350) * (1 - 0.03)
    return (demand - recovered) / 0.92 / 1e6


def ippe_b03_058():
    pd = 92.0 - 0.70 * 5.03
    return 150 * (99.0 / pd) * sqrt((33 + 273) / 298)


def ippe_b03_060():
    def q(hr):
        return (180 - 30) / (0.85 + 1 / ((6.0 + hr) * pi * 0.25))
    return q(5.5) - q(0.60)


def ippe_b03_062():
    pts = [(0, 1.0), (30, 0.95), (60, 0.90), (90, 0.84), (120, 0.78)]
    factor = dict(pts)[90]
    return 0.75 * 70 - 56 * factor


def ippe_b03_064():
    V, ra, Ia = 240, 0.20, 80
    E2 = (V - Ia * ra) * 600 / 900
    R_add = (V - E2) / Ia - ra
    return Ia ** 2 * R_add / 1000


def ippe_b03_066():
    pump = {40: (50, 0.76), 50: (45, 0.80)}
    system = {40: 50, 50: 66.9}
    Q = next(q for q in pump if pump[q][0] == system[q])
    H, eta = pump[Q]
    return 9.81 * Q / 1000 * H / eta


def ippe_b03_068():
    return 10 * (81 / 100) ** 1.5 * 85 / 89


def ippe_b03_069():
    q_low = 399.2 + 22 - 205.9
    q_high = 392.7 - 256.4
    return q_low / q_high


def ippe_b03_070():
    h1, h2s, h3, h4s, h5 = 1487.7, 1309.3, 1523.8, 1024.5, 94.0
    B, psi = 2.326, 6.894757
    a = steam(P=1600 * psi, T=(1000 - 32) / 1.8)
    c = steam(P=400 * psi, T=(1000 - 32) / 1.8)
    for got, want in ((h1, a.h), (h2s, steam(P=400 * psi, s=a.s).h), (h3, c.h),
                      (h4s, steam(P=2 * psi, s=c.s).h), (h5, saturated(P=2 * psi)[0].h)):
        assert abs(got / (want / B) - 1) < 0.005
    h2 = h1 - 0.85 * (h1 - h2s)
    h4 = h3 - 0.88 * (h3 - h4s)
    work = (h1 - h2) + (h3 - h4)
    heat = (h1 - h5) + (h3 - h2)
    return 3412 * heat / work


def ippe_b03_071():
    nd = sqrt(144 / 100)
    d_ratio = sqrt((3000 / 1000) / nd)
    assert 1750 * nd / d_ratio <= 1750
    return 12 * d_ratio


def ippe_b03_072():
    allowed = 0.05 * 222
    return next(n for n in range(1, 223) if n > allowed)


def ippe_b03_074():
    def cap(p2, h_liq):
        ev = 1 + 0.05 - 0.05 * (p2 / 354.8) ** (1 / 1.10)
        return ev * 0.050 / 0.0653 * (401.2 - h_liq)
    a, b = cap(1354.8, 243.1), cap(1533.6, 249.7)
    return (a - b) / a * 100


def ippe_b03_075():
    need = 49 * 1.15 / 0.95
    rated = need / ((79.5 / 101.325) * sqrt(298 / (35 + 273)))
    return min(c for c in (63, 75, 90, 110) if c >= rated)


def ippe_b03_076():
    P, eta, me, h1, he, h2 = 6000, 0.95, 5.0, 3230, 2800, 2300
    return (P / eta + me * (he - h2)) / ((h1 - he) + (he - h2))


def ippe_b03_077():
    return 24 * 1.3 ** 2 - 32


def ippe_b03_080():
    P = 101.325
    pv1 = 0.60 * 4.246
    w1 = 0.622 * pv1 / (P - pv1)
    ma = 2.00 / (0.287 * 303.15 / (P - pv1))
    w2 = w1 - 52 / 3600 / ma
    pv2 = P * w2 / (0.622 + w2)
    return pv2 / 1.706 * 100


def ippe_b03_083():
    gain = 150 * (130 - 55) / 6.0
    design = 1.08 * 1000 * (75 - 55)
    flow = (design + gain) / (1.08 * (75 - 55))
    return flow - 1000


def ippe_b03_084():
    mc, UA = 30000 * 0.48, 1.8 * 260
    return mc / UA * log((180 - 80) / (130 - 80))


def ippe_b03_085():
    turns = 60 * 12 / (pi * (18 + 0.75))
    return next(n for n in range(1, 100) if n >= turns + 2)


def ippe_b03_086():
    vapor = 20 * 4.187 * (12 - 7) / 2484
    return 2.5 * vapor * 3600


def ippe_b03_087():
    total = 0
    for t, hs, ha in ((31, 105.09, 85.63), (34, 122.67, 100.70), (36, 135.82, 110.75), (39, 158.02, 125.83)):
        assert abs(hs / air(T=t, rh=1).h - 1) < 0.005
        total += 1 / (hs - ha)
    return 4.186 * (40 - 30) / 4 * total


def ippe_b03_088():
    lo, hi = 40, 100
    for _ in range(60):
        L = (lo + hi) / 2
        hours = 8760 * (100 - L) / 60
        lo, hi = (L, hi) if 0.5 * (100 - L) * hours > 43800 else (lo, L)
    return L


def ippe_b03_090():
    frac = (9.76 - 4) / 16
    return 200 * sqrt(frac) - 200 * frac


def ippe_b03_093():
    G = 900 + 140 * 2.2046
    return 100 * sqrt(G)


def ippe_b03_094():
    inner = pi * 0.022
    outer_eff = 0.070 + 0.85 * 0.80
    R = 1 / (1800 * inner) + 1 / (45 * outer_eff)
    return 1 / (R * pi * 0.025)


def ippe_b03_095():
    Vs = 2.00e-3
    Vc = 0.06 * Vs
    V4 = Vc * (600 / 95) ** (1 / 1.3)
    return 95 * (Vs + Vc - V4) / (0.287 * 320) * 1000


def ippe_b03_096():
    pinch = 110 + 8
    mf = 100 * 4.2 * (160 - pinch) / (720 - 420)
    return pinch - mf * (420 - 250) / (100 * 4.2)


def ippe_b03_097():
    def line(p0, p1, L):
        return p0 + (p1 - p0) * L / 10
    return line(6000, 46000, 6) - line(3000, 46000, 6)


def ippe_b03_098():
    gas = 2000 * 0.21 * (32 + 1) / 3600
    q = gas * 1.08 * (400 - 180) * 0.95
    assert abs(saturated(P=800)[1].h / 2768 - 1) < 0.005 and abs(saturated(T=90)[0].h / 377 - 1) < 0.005
    return q / (2768 - 377) * 3600


def ippe_b03_099():
    A = 600 / 0.3 ** 5
    B = 400 / 0.2 ** 5
    par = 1 / (1 / sqrt(B) + 1 / sqrt(B)) ** 2
    return 80 * sqrt((A + B) / (A + par))


def ippe_b03_100():
    t1 = 38 - 0.70 * (38 - 22)
    out = air(T=38, wb=22)
    assert abs(air(T=t1, w=out.w).wb / 18.6 - 1) < 0.005
    return t1 - 0.90 * (t1 - 18.6)
