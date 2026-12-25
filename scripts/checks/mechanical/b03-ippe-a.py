"""Answer checks for IPPE mock board 3, part a."""
from math import exp, log, log10, pi, sqrt


def ippe_b03_002():
    ma = 30 / (0.038 - 0.018)
    pre = 30 + 0.60 * (40 - 30)
    return ma * 1.04 * (92 - pre) / 3600


def ippe_b03_003():
    xs, xw, xv = 0.38, 0.30, 0.995
    return (xv - xw) / (xs - xw)


def ippe_b03_005():
    captured = 4500 * 0.030 * 0.92 * 24
    return captured / 32.06 * 100.09 / 0.90 / 1000


def ippe_b03_006():
    peaks = [620, 640, 660, 700, 1000, 720, 690, 660, 650, 640, 630, 610]

    def bill(p):
        return sum(max(x, 0.8 * max(p)) * 400 for x in p)

    after = list(peaks)
    after[4] -= 150
    return bill(peaks) - bill(after)


def ippe_b03_007():
    ramp = (580 - 500) / (140 - 100)
    tau = (540 - 516) / ramp
    # integrate tau dT/dt = gas - T from equilibrium under the new ramp (midpoint rule)
    T, dt = 0.0, 0.001
    for i in range(24000):
        mid = T + (5 * i * dt - T) / tau * dt / 2
        T += (5 * (i + 0.5) * dt - mid) / tau * dt
    return 5 * 24 - T


def ippe_b03_008():
    qp, qs = 100, 130
    return (qp * 6 + (qs - qp) * 13) / qs


def ippe_b03_010():
    main = 20 * 0.90
    branches = [30 * 0.70 + 25, 16 * 0.60 + 45]
    return 110 + main + max(branches)


def ippe_b03_011():
    dried = 50 / (1 - 0.20) / (1 - 0.10)
    solids = dried * (1 - 0.14)
    return solids / (1 - 0.24)
