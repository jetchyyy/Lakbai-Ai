"""Answer checks for mock board slice b03-pqaqc-b (Quality Assurance / Quality Control)."""

import math


def pqaqc_b03_054():
    k2, c0 = 0.040, 0.50
    start = c0 / 2
    return (1 / (start / 2) - 1 / start) / k2


def pqaqc_b03_055():
    before, after = 6.520, 6.462
    return (before - after) / before * 100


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
