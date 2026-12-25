"""Answer checks for IPPE mock board 2, items 051-100. Givens are the numbers printed in the stems."""
from math import log, log10, sqrt, exp, pi

from props import steam, saturated, sat_p


def ippe_b02_051():
    ps_in, ps_out = 4.759, 5.627
    pv = 0.75 * ps_in
    ma = (101.325 - pv) * 900 / (0.287 * 305.15)
    w1 = 0.622 * pv / (101.325 - pv)
    w2 = 0.622 * ps_out / (300 - ps_out)
    assert abs(ps_in / sat_p(32) - 1) < 0.005 and abs(ps_out / sat_p(35) - 1) < 0.005
    return ma * (w1 - w2)


def ippe_b02_052():
    gas = 2400 * (14.5 + 1 - 0.12) / 3600
    rho = 101.325 / (0.287 * (180 + 273.15))
    return sqrt(4 * gas / rho / 9.0 / pi)


def ippe_b02_053():
    out, dt, t = 40.0, 0.001, 0.0
    integral = 0.0
    while t < 12 - 1e-9:
        integral += 6 * dt
        t += dt
    return out + 2.5 * (6 + integral / 8)


def ippe_b02_058():
    ms, c, c0, cw = 60000, 4.2, 0.8, 1850
    # solids balance: ms*c0 + L*cw = (ms + L)*c
    return ms * (c - c0) / (cw - c)


def ippe_b02_059():
    a, b, c = (44, 30, 20), (18, 36, 48), (30, 40, 34)
    block = max(sum(h) for h in zip(a, b, c))
    return (block + 14) * 1.05


def ippe_b02_060():
    area, t_stud, pitch, depth = 12, 1.6, 400, 0.090
    f = t_stud / pitch
    cavity = 1 / (f * 50 / depth + (1 - f) * 0.040 / depth)
    r = 1 / 8 + 0.016 / 0.16 + cavity + 0.012 / 0.12 + 1 / 20
    return area * 12 / r


def ippe_b02_061():
    hf, hg = 697.1, 2762.7
    s = saturated(P=700)
    a = saturated(P=101.325)
    assert abs(hf / s[0].h - 1) < 0.005 and abs(hg / s[1].h - 1) < 0.005
    assert abs(419.0 / a[0].h - 1) < 0.005
    weir = 0.085 * 958
    flash = (hf - 419.0) / 2256.5
    brine = weir / (1 - flash)
    steam_flow = 22.0
    return (steam_flow * hg + brine * hf) / (steam_flow + brine)


def ippe_b02_063():
    groups = [(300, 0.6, 1.5), (500, 0.75, 1.25), (200, 0.5, 2.0)]
    return sum(cl * df / dv for cl, df, dv in groups) / 1.2 / 0.85


def ippe_b02_066():
    area, v = 300, 0.15
    pw, pa = 3.782, 0.60 * 4.008
    assert abs(pw / sat_p(28) - 1) < 0.005 and abs(4.008 / sat_p(29) - 1) < 0.005
    xs = 0.622 * pw / (101.325 - pw)
    x = 0.622 * pa / (101.325 - pa)
    evap = (25 + 19 * v) * area * (xs - x)
    dry = evap / (x - 0.0100)
    return dry * 0.287 * 302.15 / (101.325 - pa)


def ippe_b02_067():
    k, r, rp, rc, p1, T1 = 1.4, 14, 1.5, 1.3, 100, 300
    R = 0.287
    cv, cp = R / (k - 1), k * R / (k - 1)
    T2 = T1 * r ** (k - 1)
    T3 = T2 * rp
    T4 = T3 * rc
    v1 = R * T1 / p1
    v2 = v1 / r
    T5 = T4 * (rc * v2 / v1) ** (k - 1)
    w = cv * (T3 - T2) + cp * (T4 - T3) - cv * (T5 - T1)
    return w / (v1 - v2)


def ippe_b02_071():
    A, Ch = 18, 4.0 * 2.0

    def U(th_out, tc_out):
        q = Ch * (90 - th_out)
        a, b = 90 - tc_out, th_out - 30
        return q * 1000 / (A * (a - b) / log(a / b))

    return 1 / U(60, 41.5) - 1 / U(55, 43.4)


def ippe_b02_072():
    v_design, v_actual = 0.2060, 0.2608
    assert abs(v_design / steam(P=1000, T=200).v - 1) < 0.005 and abs(v_actual / steam(P=800, T=200).v - 1) < 0.005
    return 12000 * sqrt(v_design / v_actual)


def ippe_b02_074():
    return 1800 * 2 / 0.90 / 0.60 / 24


def ippe_b02_075():
    area = 6000 / 1500
    b = sqrt(area / 2)
    return 2 * (2 * b + b) * 120 * 1.156


def ippe_b02_076():
    def cost(price, dry_hv, m, eff):
        return price / (dry_hv * (1 - m) * eff)
    a = cost(4200, 25000, 0.22, 0.78)
    b = cost(6600, 29000, 0.08, 0.83)
    assert a < b
    return 6600 * a / b


def ippe_b02_077():
    lift, chain, load, pickup = 80, 12, 20, 8
    tight = (chain + load) * lift + load * pickup
    slack = chain * lift
    return (tight - slack) * 250 / 33000 / 0.90


def ippe_b02_078():
    ratio, static, q_old = 240 / 200, 18, 40
    h_old = 42 - 0.0075 * q_old**2
    k_sys = (h_old - static) / q_old**2
    return sqrt((42 * ratio**2 - static) / (0.0075 + k_sys))


def ippe_b02_080():
    h1, h2s, h3 = 401.5, 423.7, 256.4
    h2 = h1 + (h2s - h1) / 0.80
    return ((h2 - h3) + (h1 - h3)) / (h2 - h1)


def ippe_b02_081():
    t_out = 95 - 0.75 * min(3000, 2400) * (95 - 75) / 3000
    return 1.08 * 3000 * (95 - t_out)


def ippe_b02_082():
    v = 1.85 / (pi * 1.40**2 / 4)
    return 24 + 2.5 * (v - 0.2)


def ippe_b02_083():
    hours = {5: 1690, 10: 2600, 15: 2200, 20: 1300, 25: 600, 30: 250, 60: 120}
    power = {5: 0, 10: 10, 15: 45, 20: 110, 25: 180, 30: 200, 60: 0}
    assert sum(hours.values()) == 8760
    return 100 * sum(hours[v] * power[v] for v in hours) / (200 * 8760)


def ippe_b02_084():
    weight = 4.0 * 2.5 * 1.8 * 24
    down = weight + 150 + 40
    moment = (150 + 40) * 0.30 + 30 * (1.2 + 1.8)
    area, z = 4.0 * 2.5, 2.5 * 4.0**2 / 6
    return down / area - moment / z


def ippe_b02_085():
    ratio_q = 0.075 / 0.060
    return 16 * (0.060 / 0.075) * ratio_q**3


def ippe_b02_086():
    Ch, Cw, UA = 5.0, 4.187, 6.0
    cmin, cmax = min(Ch, Cw), max(Ch, Cw)
    ntu, cr = UA / cmin, cmin / cmax
    k = exp(-ntu * (1 - cr))
    return (1 - k) / (1 - cr * k) * cmin * (110 - 30)


def ippe_b02_087():
    dry, area, rc = 600, 200, 0.30
    x1, xc, xe, x2 = 0.40, 0.20, 0.04, 0.08
    constant = dry * (x1 - xc) / (area * rc)
    falling = dry * (xc - xe) / (area * rc) * log((xc - xe) / (x2 - xe))
    return constant + falling


def ippe_b02_088():
    ka, kb = 0.03 * 60 / 1200, 0.04 * 60 / 800
    f = (61.8 / ka + 62.1 / kb - 1500) / (1 / ka + 1 / kb)
    return (61.8 - f) / ka


def ippe_b02_090():
    pressure = 1533.6 - 1130 * 9.81 * 18 / 1000 - 40
    t = 30 + 5 * (pressure - 1191.9) / (1354.8 - 1191.9)
    return 40 - t


def ippe_b02_091():
    volume = 45 * 10_000 * 2.5
    q_turbine = 5000 / (9.81 * 60 * 0.85)
    return volume / (q_turbine - 3.2) / 3600


def ippe_b02_093():
    invest, salvage, years = 60_000_000, 6_000_000, 10
    elec = 400 * 6000 * 9.00
    saving = elec + 6_000_000 - 14_000_000 - 1_600_000 - (invest - salvage) / years
    return 100 * saving / invest


def ippe_b02_094():
    makeup, cycles = 60, 1200 / 300
    evap = makeup * (cycles - 1) / cycles
    return evap * 8.33 * 60 * 1000 / 1e6


def ippe_b02_095():
    big = lambda p: 40 + 0.200 * p
    small = lambda p: 18 + 0.205 * p
    one = 10 * big(900) + 14 * big(300)
    two = 10 * 2 * small(450) + 14 * small(300)
    return (one - two) * 365 * 62


def ippe_b02_097():
    tc, tw = 900 + 460, 600 + 460
    return 900 + 0.8 * 0.1714e-8 * (tc**4 - tw**4) / 20


def ippe_b02_098():
    q = sqrt(2 * 120 / 1.2) * 0.50
    total_in, total_out = -500 + 120, 750 + 200
    static_rise = (total_out - total_in) - 200
    assert abs(sqrt(2 * 200 / 1.2) * 0.387 / q - 1) < 0.005
    return 100 * q * static_rise / 1000 / 12.5


def ippe_b02_099():
    wa, ha, wb, hb = 0.04889, 166.1, 0.00377, 9.44
    w, h = (wa + wb) / 2, (ha + hb) / 2
    lo = (26, 0.02136, 80.6)
    hi = (28, 0.02412, 89.7)
    fog = lambda t, ws, hs: hs + (w - ws) * 4.187 * t
    f = (h - fog(*lo)) / (fog(*hi) - fog(*lo))
    ws = lo[1] + f * (hi[1] - lo[1])
    assert abs(lo[1] / (0.622 * sat_p(26) / (101.325 - sat_p(26))) - 1) < 0.005
    return 1000 * (w - ws)


def ippe_b02_100():
    k, t1, t3 = 1.4, 300, 1400
    ratio = 3 ** ((k - 1) / k)
    t2, t4 = t1 * ratio, t3 / ratio
    w_net = 2 * (t3 - t4) - 2 * (t2 - t1)
    q_in = (t3 - t4) + (t3 - t4)   # both combustors start from the hp/lp exhaust level
    return 100 * w_net / q_in
