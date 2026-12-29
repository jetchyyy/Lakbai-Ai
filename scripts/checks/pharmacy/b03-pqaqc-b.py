"""Answer checks for mock board slice b03-pqaqc-b (Quality Assurance / Quality Control)."""

import math


def pqaqc_b03_054():
    c0, first = 0.50, 50
    k = 1 / (first * c0)
    return (1 / 0.0625 - 1 / c0) / k


def pqaqc_b03_055():
    runs = [1.40, 0.75, 0.70]
    return sum(runs) / len(runs)


def pqaqc_b03_058():
    ref = [85, 95, 98, 99, 100]
    test = [25, 40, 60, 82, 95]
    return sum(abs(r - t) for r, t in zip(ref, test)) / sum(ref) * 100


def pqaqc_b03_059():
    def _line(p, q):
        slope = (q[1] - p[1]) / (q[0] - p[0])
        return slope, p[1] - slope * p[0]
    m1, b1 = _line((1, -0.5), (2, -1.5))
    m2, b2 = _line((7, -1.5), (9, 0.5))
    return (b2 - b1) / (m1 - m2)


def pqaqc_b03_060():
    emitted, fine = 240, 84
    return fine / emitted * 100


def pqaqc_b03_065():
    spores, half_logs, half, full = 1e6, 6, 90, 180
    return spores * 10 ** (-half_logs * full / half)


def pqaqc_b03_066():
    growth = [0.1, 0.01]
    return 1 / min(growth)


def pqaqc_b03_070():
    pts = [(0, 0), (4, 0.10), (8, 1.0), (20, 1.0), (24, 0.10), (28, 0)]
    return sum((t2 - t1) * (a + b) / 2 for (t1, a), (t2, b) in zip(pts, pts[1:]))


def pqaqc_b03_071():
    positive, filled = 2, 5000
    return positive / filled * 100


def pqaqc_b03_072():
    mg, ml, kg, k, lam = 2000, 20, 70, 5, 0.06
    limit = k / (mg / kg)
    return limit * (mg / ml) / lam


def pqaqc_b03_073():
    std = [14.1, 16.0, 18.1]
    unk = [13.3, 15.4, 17.3]
    f = sum(unk) / 3 - sum(std) / 3
    e = ((std[2] - std[0]) + (unk[2] - unk[0])) / 4
    return 100 * 10 ** (f / e * math.log10(2))


def pqaqc_b03_083():
    rna_day = 10
    (d0, s0), (d1, s1), cutoff = (22, 0.6), (26, 1.4), 1.0
    ab_day = d0 + (cutoff - s0) * (d1 - d0) / (s1 - s0)
    return ab_day - rna_day


def pqaqc_b03_084():
    start, tube, antigen = 10, 5, 2
    return start * 2 ** (tube - 1) * antigen


def pqaqc_b03_085():
    titer, cutoff, half_life = 256, 16, 21
    return math.log2(titer / cutoff) * half_life


def pqaqc_b03_086():
    count, volume = 180, 40
    return count / volume


def pqaqc_b03_090():
    cdr, population, tb_deaths = 8.0, 50000, 80
    return tb_deaths / (cdr * population / 1000) * 100


def pqaqc_b03_091():
    do0, do5, seed, dilution = 8.4, 2.4, 0.2, 25
    return (do0 - do5 - seed) * dilution


def pqaqc_b03_095():
    points = [(1 / p, 0.20 + 0.90 / p) for p in [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]]
    xs = [1 / se for se, _ in points]
    ys = [y / se for se, y in points]
    mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
    slope = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
    return my - slope * mx


def pqaqc_b03_096():
    observed, expected = 45, 30
    return observed / expected * 100


def pqaqc_b03_097():
    before, after, true_gain = 20, 45, 0
    return after - before - true_gain


def pqaqc_b03_098():
    case_only, control_only = 30, 12
    return case_only / control_only
