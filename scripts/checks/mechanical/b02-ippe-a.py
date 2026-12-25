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
