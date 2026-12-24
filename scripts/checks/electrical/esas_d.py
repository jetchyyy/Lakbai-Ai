"""Answer checks for ESAS part D (engineering economy, technopreneurship and project management)."""
from math import ceil, erf, exp, log, sqrt


def _bisect(f, a, b):
    fa = f(a)
    for _ in range(200):
        m = (a + b) / 2
        if (f(m) > 0) == (fa > 0):
            a, fa = m, f(m)
        else:
            b = m
    return (a + b) / 2


def _pv(rate, flows):
    """Present worth of flows[t] at time t (periods)."""
    return sum(f / (1 + rate) ** t for t, f in enumerate(flows))


def _crf(i, n):
    return i / (1 - (1 + i) ** -n)


def esas_241():
    return min((1 + 0.1190 / 12) ** 12, (1 + 0.1240 / 2) ** 2, exp(0.1125)) * 100 - 100


def esas_242():
    return 250_000 * 0.09 * 125 * (1 / 360 - 1 / 365)


def esas_243():
    return _bisect(lambda t: 400_000 * 1.02 ** (4 * t) - 1_000_000, 1, 40)


def esas_244():
    return _bisect(lambda r: exp(r) - 1.105, 0, 1) * 100


def esas_245():
    face, rate = 300_000, 0.12
    received = face - face * rate
    return (face / received - 1) * 100


def esas_246():
    return _pv(0.10, [0, 0, 80_000, 0, 0, 120_000]) * 1.10 ** 3


def esas_247():
    return 1_200_000 / _pv(0.01, [0] + [1] * 60)


def esas_248():
    pay = 900_000 / _pv(0.015, [0] + [1] * 48)
    bal = 900_000
    for _ in range(18):
        bal = bal * 1.015 - pay
    return bal


def esas_249():
    return _pv(0.03, [75_000] * 12)


def esas_250():
    return _pv(0.08, [0] * 5 + [60_000] * 6)


def esas_251():
    return sum(500_000 / 1.09 ** (8 * k) for k in range(1, 100))


def esas_252():
    fund = 0
    for year in range(6):
        fund = fund * 1.10 + 20_000 + 5_000 * year
    return fund


def esas_253():
    return _pv(0.10, [0] + [180_000 * 1.04 ** k for k in range(10)])


def esas_254():
    return 850_000 - (850_000 - 70_000) * 7 / 12


def esas_255():
    book = 640_000
    ratio = (90_000 / 640_000) ** (1 / 8)
    for _ in range(3):
        book *= ratio
    return book


def esas_256():
    book = 500_000
    for left in (8, 7, 6):
        book -= 450_000 * left / sum(range(1, 9))
    return book
