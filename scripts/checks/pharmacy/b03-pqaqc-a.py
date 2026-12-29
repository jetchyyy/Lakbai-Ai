"""Answer checks for mock board slice b03-pqaqc-a (Quality Assurance / Quality Control)."""
import math


def pqaqc_b03_006():
    means = [498, 503, 496, 511, 499, 502, 503, 501, 504, 502, 504, 503, 504, 502, 503]
    cl, sigma = 500, (515 - 500) / 3
    z = [(m - cl) / sigma for m in means]

    def _hit(i):
        for side in (1, -1):
            s = [side * v for v in z[:i + 1]]
            if (s[-1] > 3 or (len(s) >= 3 and sum(v > 2 for v in s[-3:]) >= 2)
                    or (len(s) >= 5 and sum(v > 1 for v in s[-5:]) >= 4)
                    or (len(s) >= 8 and all(v > 0 for v in s[-8:]))):
                return True
        return False

    return next(i + 1 for i in range(len(z)) if _hit(i))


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
    w, vs, vb, n = 5.000, 4.50, 0.20, 0.0100
    return (vs - vb) * n * 1000 / w


def pqaqc_b03_014():
    w, v, n, mw, electrons = 0.3500, 39.20, 0.1000, 176.12, 2
    return v * n * (mw / electrons) / 1000 / w * 100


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
