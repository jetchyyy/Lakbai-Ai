"""Answer checks for mock board 2, IPPE items 001-050."""
from math import acos, atan, cos, exp, log, pi, sqrt, tan

from props import saturated, steam


def _near(printed, computed):
    assert abs(printed / computed - 1) < 0.005, (printed, computed)


def ippe_b02_001():
    f, rho = 1.1, 1.2
    at_j = f * 36 + 0.60 * rho * 5**2 / 2 + 45
    run_b = f * 14 + 0.90 * rho * 6**2 / 2 + 30
    return at_j - run_b


def ippe_b02_002():
    caught = 15 * 6.0 - 18 * 0.90
    return 100 * caught / (15 * 6.0)


def ippe_b02_006():
    n, v1, p1, px, p2 = 1.30, 500, 14.7, 44.1, 132.3
    t1, t3 = 70 + 459.67, 100 + 459.67
    v3 = v1 * (p1 / px) * (t3 / t1)
    def stage(p, v, ratio):
        return n / (n - 1) * p * 144 * v * (ratio ** ((n - 1) / n) - 1) / 33000
    return stage(p1, v1, px / p1) + stage(px, v3, p2 / px)


def ippe_b02_007():
    perimeter = 2.4 + 1.2 + 1.2
    q = 1.4 * perimeter * 0.90 * 0.30
    return 1.2 * q * (1 - 0.60) * (90 - 52)


def ippe_b02_013():
    total = 0
    for charge, compressors in ((6, 1), (9, 1), (12, 1), (45, 2)):
        if charge > 9:
            total += 2 * compressors + 1 + 1 + 1
    return total


def ippe_b02_015():
    motor_kw = 110 / 0.92
    p = 400 + motor_kw
    q = 400 * tan(acos(0.75)) - motor_kw * tan(acos(0.80))
    return p / sqrt(p * p + q * q)


def ippe_b02_016():
    c, l, w, f, rise = 800, 60, 94, 1.4, 8
    along = c * l * w * f / 1e6
    lift = c * w / 60 * rise / 33000
    return (along + lift) / 0.85


def ippe_b02_017():
    low, h2, h3, h5, h7 = 0.50, 1595, 1467.0, 341.6, 223.2
    flash = low * ((h2 - h3) + (h5 - h7)) / (h3 - h5)
    return low + flash


def ippe_b02_018():
    npshr, margin, friction = 4.0, 0.5, 1.2
    _near(115.2, saturated(P=170)[0].T)
    surface = 0.0  # vessel pressure minus vapor pressure, saturated water
    return npshr + margin + friction - surface


def ippe_b02_019():
    wf, wm, we, water = 0.015, 0.042, 0.060, 900
    through = water / (we - wm)
    fresh = water / (we - wf)
    return through - fresh


def ippe_b02_020():
    tons = 30 * 60 * (623.5 - 146.9) / 12000
    kw = 76 / 0.90 / 0.92 * 0.746
    return kw / tons


def ippe_b02_022():
    q_min = max(200, 240)
    return (1.23 * q_min * (24 - 13) - 1500) / 1000


def ippe_b02_023():
    m, r, t, n = 0.04 * 50, 0.1889, 40 + 273, 1.30
    w = n * r * t / (n - 1) * ((101.325 / 12) ** (1 - 1 / n) - 1)
    return m * w / 0.75


def ippe_b02_024():
    demand = 800 * 0.746 / 0.90
    energy = 2 * 0.25 * demand * 730
    return abs(7 * energy - (500 * demand + 5 * energy))


def ippe_b02_025():
    mg_cp, t_in, t_sat = 60 * 1.10, 540, 250.4
    h_sh, h_eco, h_fw = 3307.9, 1048.8, 443.1
    _near(h_sh, steam(P=4000, T=440).h)
    _near(h_eco, steam(P=4000, T=t_sat - 8).h)
    _near(h_fw, steam(P=4000, T=105).h)
    t_pinch = t_sat + 10
    ms = mg_cp * (t_in - t_pinch) / (h_sh - h_eco)
    total = ms * (h_sh - h_fw)
    return t_in - total / mg_cp


def ippe_b02_026():
    length = 6 * 3.0 + 10 * 1.2
    fired = length * (1800 - 150) * 8000 / 0.80
    return fired / 1e6 * 600


def ippe_b02_027():
    dm, hm, nm, pm, dp, hp = 0.40, 5.0, 600, 8.0, 3.2, 20
    n = nm * dm / dp * sqrt(hp / hm)
    p = pm * (dp / dm) ** 2 * (hp / hm) ** 1.5
    return p / (2 * pi * n / 60)


def ippe_b02_028():
    needed, n = 100 * 30 * 16 / (6000 * 0.55 * 0.70), 0
    while n < needed:
        n += 1
    return n


def ippe_b02_029():
    pts = [(0, 100), (1000, 80), (5000, 55), (8760, 30)]
    total = 0
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        a, b = max(y0 - 55, 0), max(y1 - 55, 0)
        total += (a + b) / 2 * (x1 - x0)
    return total


def ippe_b02_032():
    ha, hb, h3, h2 = 401.5, 386.6, 256.4, 450
    ma, mb = 20 / (ha - h3), 10 / (hb - h3)
    h1 = (ma * ha + mb * hb) / (ma + mb)
    return (ma + mb) * (h2 - h1)


def ippe_b02_033():
    h1, h2s, flow = 1380, 955, 100000
    h2 = h1 - 13400 * 2545 / flow
    return 100 * (h1 - h2) / (h1 - h2s)


def ippe_b02_034():
    area = 1.0 * 0.012 + 2 * 2.1 * 0.003 + 1.0 * 0.003
    return 250 + 1000 * 0.65 * area * sqrt(2 * 8 / 1.2)


def ippe_b02_035():
    def pump_q(head, shut, k):
        return sqrt(max(shut - head, 0) / k)

    def excess(q):
        # Pumps' combined delivery at the system head for q, minus q.
        head = 30 + 0.006 * q * q
        return pump_q(head, 60, 0.004) + pump_q(head, 45, 0.010) - q

    q, step = 0, 100
    for _ in range(60):
        if excess(q + step) > 0:
            q += step
        step /= 2
    return q


def ippe_b02_036():
    for d in (50, 65, 80, 100, 125, 150):
        if 1.6e8 * 0.40 ** 1.85 * 250 / (d ** 5 * 8) <= 0.15:
            return d


def ippe_b02_038():
    air = 200 * 1.25 * 6000 * 10
    water = (200 * 0.62 + 11 + 9) * 6000 * 10 + 600 * 6000 / 1000 * 190
    return abs(air - water)


def ippe_b02_039():
    h, hf, hfg = 1173.6, 330.7, 863.8
    low = saturated(P=150 * 6.894757)
    _near(hf, low[0].h / 2.326)
    _near(hfg, (low[1].h - low[0].h) / 2.326)
    _near(h, steam(P=14.7 * 6.894757, T=(260 - 32) / 1.8).h / 2.326)
    return (h - hf) / hfg


def ippe_b02_042():
    hs, hi, ho = 2350, 125.7, 188.4
    _near(hi, saturated(T=30)[0].h)
    _near(ho, saturated(T=45)[0].h)
    total = 20 * (hs - hi) / (ho - hi)     # water plus condensate leaving
    return total - 20


def ippe_b02_043():
    c, co2, n2 = 0.86, 0.115, 0.834
    gas = c / 12 / co2
    return gas * n2 / 0.79 * 28.97


def ippe_b02_044():
    q = 20000 * 1.0 * (180 - 150)
    u = 1 / (1 / 1000 + 1 / 800)
    dt = 180 - 120
    return q / (u * pi * 2.0 / 12 * dt)


def ippe_b02_045():
    f, zf, xd, xb = 1000, 0.12, 0.92, 0.02
    bottoms = f * (xd - zf) / (xd - xb)
    return 100 * (f * zf - bottoms * xb) / (f * zf)


def ippe_b02_046():
    r, qmax, x = 50, 120, 0.60
    equal = qmax * exp((x - 1) * log(r))
    linear = qmax / r + (qmax - qmax / r) * x
    return linear - equal


def ippe_b02_047():
    full = 40.0
    indicated = sum(full - b for b in (28.0, 27.5, 28.5, 28.0))
    return 100 * full / indicated


def ippe_b02_048():
    friction = 0.010 * 4000
    speed = pi * 4.0 / 12 * 900          # ft/min
    heat = friction * speed / 778
    return 0.60 * heat / (0.47 * 30)


def ippe_b02_049():
    flow = 15 / (2500 * (0.0093 - 0.0078))
    supply = 24 - 35 / (1.02 * flow)
    return 1.02 * flow * (supply - 11)


def ippe_b02_050():
    hb1, hd, hin, hout, hb2, hc, ho = 3000, 908.6, 612.5, 890.0, 2720, 192.2, 604.7
    _near(hd, saturated(P=2000)[0].h)
    _near(ho, saturated(P=400)[0].h)
    x = (hout - hin) / (hb1 - hd + hout - hin)
    out = 1 - x
    return out * (ho - hc) / (hb2 - hc)
