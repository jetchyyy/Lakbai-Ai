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
