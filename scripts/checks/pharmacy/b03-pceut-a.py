"""Answer checks for PhLE mock board b03-pceut-a (Pharmaceutics)."""

import math


def pceut_b03_002():
    return 10 ** (4.50 - 4.20)


def pceut_b03_003():
    return -1.86 * (0.20 * 1 + 0.10 * 1.85)


def pceut_b03_006():
    k, pka, ph = 12.0, 4.8, 3.8
    d = k / (1 + 10 ** (ph - pka))
    return 100 * d / (1 + d)


def pceut_b03_007():
    s0, pka, ph = 0.50, 7.8, 6.8
    return s0 * (1 + 10 ** (pka - ph))


def pceut_b03_012():
    v0, vf = 100.0, 78.0
    return (v0 - vf) / v0 * 100
