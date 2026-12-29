"""Answer checks for mock board slice b03-pqaqc-a (Quality Assurance / Quality Control)."""
import math


def _signals(z):
    for side in (1, -1):
        s = [side * v for v in z]
        if (s[-1] > 3 or (len(s) >= 3 and sum(v > 2 for v in s[-3:]) >= 2)
                or (len(s) >= 5 and sum(v > 1 for v in s[-5:]) >= 4)
                or (len(s) >= 8 and all(v > 0 for v in s[-8:]))):
            return True
    return False


def pqaqc_b03_006():
    means = [498, 503, 496, 511, 499, 502, 503, 501, 504, 502, 504, 503, 504, 502, 503]
    cl, sigma = 500, (515 - 500) / 3
    z = [(m - cl) / sigma for m in means]
    return next(i + 1 for i in range(len(z)) if _signals(z[:i + 1]))


def pqaqc_b03_007():
    n1, r1, n2, r2 = 4, 0.85, 10, 1.75
    return math.sqrt(((n1 - 1) * r1**2 + (n2 - 1) * r2**2) / (n1 + n2 - 2))


def pqaqc_b03_008():
    allowed, elapsed = 24, 4
    return allowed - elapsed


def pqaqc_b03_012():
    w, v, n, mw = 0.4000, 15.60, 0.1000, 250.28
    return v * n * mw / 1000 / w * 100


def pqaqc_b03_013():
    w, limit, vb, n = 5.000, 10.0, 0.20, 0.0100
    return limit * w / (n * 1000) + vb

def pqaqc_b03_014():
    tablets, total_g, label_mg, sample_mg, v, n, mw = 20, 12.400, 500, 400.0, 35.90, 0.1000, 176.12
    found_mg = v * n * mw / 2
    return found_mg * (total_g * 1000 / tablets) / sample_mg / label_mg * 100

def pqaqc_b03_018():
    va, n, v2 = 20.00, 0.100, 25.0
    return v2 * n / 2 / va


def pqaqc_b03_019():
    w_mg, v_edta, v_pb, m, aw = 320.0, 30.00, 12.50, 0.0500, 208.98
    return (v_edta - v_pb) * m * aw / w_mg * 100


def pqaqc_b03_020():
    w, ppt, mgo, pyro = 0.6500, 0.4450, 40.30, 222.55
    return ppt * (2 * mgo / pyro) / w * 100


def pqaqc_b03_021():
    w_mg, v_br, v_thio, n, mw = 120.0, 50.00, 14.50, 0.1000, 94.11
    return (v_br - v_thio) * n * (mw / 6) / w_mg * 100


def pqaqc_b03_022():
    mass, water, v = 25.00, 0.1566, 0.85
    return mass * water / v


def pqaqc_b03_026():
    mass, vol, obs, length, base, salt = 1.00, 20, -1.42, 1.00, 183.20, 333.29
    return obs / (length * (mass / vol) * base / salt)


def pqaqc_b03_027():
    x, y, dilution = [0, 10, 20, 30], [24, 40, 56, 72], 5
    slope = (y[-1] - y[0]) / (x[-1] - x[0])
    return y[0] / slope * dilution


def pqaqc_b03_028():
    h, d, o = 1, 2, 16
    mu_h, mu_d = h * o / (h + o), d * o / (d + o)
    return 3400 * math.sqrt(mu_h / mu_d)


def pqaqc_b03_032():
    iso, x285, y285, a262, a285 = 400, 600, 100, 0.480, 0.540
    fraction_x = (a285 / a262 - y285 / iso) / (x285 / iso - y285 / iso)
    return fraction_x * a262 / iso * 10000

def pqaqc_b03_033():
    t1, t2 = 0.050, 0.368
    return (t2 * math.log(t2)) / (t1 * math.log(t1))


def pqaqc_b03_034():
    positive, dept90 = 6, 4
    return positive - dept90


def pqaqc_b03_035():
    total, quartet_h, all_h = 65, 2, 13
    return total * quartet_h / all_h


def pqaqc_b03_040():
    t8, tx, t9 = 4.20, 5.76, 6.80
    return 100 * (8 + (tx - t8) / (t9 - t8))


def pqaqc_b03_041():
    f, limit = 0.14, 2.0
    return 2 * f * limit - f

def pqaqc_b03_042():
    x1, y1, x2, y2, ratio = 5, 0.35, 40, 2.10, 1.45
    slope = (y2 - y1) / (x2 - x1)
    return (ratio - (y1 - slope * x1)) / slope


def pqaqc_b03_046():
    gradient, width = 20, 0.40
    return 1 + gradient / width


def pqaqc_b03_047():
    rs1, rs2, length, dp1, dp2 = 1.40, 2.0, 150, 5, 3
    return length * (rs2 / rs1) ** 2 * dp2 / dp1


def pqaqc_b03_048():
    measured = 285.1256
    calc = 16 * 12.000000 + 17 * 1.007825 + 2 * 14.003074 + 3 * 15.994915 - 0.000549
    return (measured - calc) / calc * 1e6


def pqaqc_b03_049():
    molecular_ion, methoxy = 141, 12 + 3 * 1 + 16
    return molecular_ion - methoxy
