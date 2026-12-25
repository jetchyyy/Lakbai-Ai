"""Answer checks for mock board 1 MDSP, items 051-100: from the printed givens."""
from math import pi, sin, cos, tan, asin, acos, atan, sqrt, radians as rad, degrees as deg, log, exp, ceil


def _integral(f, a, b, n=20000):
    h = (b - a) / n
    return h * sum(f(a + (i + 0.5) * h) for i in range(n))


def mdsp_b01_051():
    def v(th):
        return 600 * max(0.0, min(th / 30, 1.0, (130 - th) / 50))
    w = 300 * 360 / 60
    return _integral(v, 0, 130) / w


def mdsp_b01_052():
    f, d = 2500, 13.55
    fa, v = f * cos(rad(30)), f * sin(rad(30))
    area, inertia = pi * d**2 / 4, pi * d**4 / 64
    return fa / area + v * 30 * (d / 2) / inertia


def mdsp_b01_053():
    ring = 1845 / 4.10
    w_turn = ring / 8.0                    # speed per metre of turning radius
    return w_turn * (8.0 + 1.6 / 2)


def mdsp_b01_054():
    loss = 5500 - 0.80 * 5500
    return 32 + loss / (18 * 1.1)


def mdsp_b01_056():
    p, d, t = 2.0, 500, 5
    hoop = p * d / (2 * t)
    axial = (p * pi * d**2 / 4) / (pi * d * t) + 500e3 / (pi * 505 * t)
    return max(hoop, axial)


def mdsp_b01_058():
    q = 1 / (1 + 0.28 / sqrt(2.0))
    kf = 1 + q * (2.20 - 1)
    stress = 260 / 2.0 / kf
    return stress * (pi * 40**4 / 64) / 20 / 1000


def mdsp_b01_059():
    v = pi * 2.5 * 300 / 12
    return min(150, 20000 / v) * 2.5 * 5.0


def mdsp_b01_060():
    As, Es, a_s = 201, 200e3, 11.7e-6
    Ab, Eb, a_b = 600, 100e3, 19.0e-6
    ks, kb, dT = As * Es / 100, Ab * Eb / 100, 80
    final = (ks * a_s * dT * 100 + kb * a_b * dT * 100) / (ks + kb)   # common elongation
    return ks * (final - a_s * dT * 100) / As


def mdsp_b01_061():
    pipes = [(5.563, 5.047, .258), (5.563, 4.813, .375), (6.625, 6.065, .280), (6.625, 5.761, .432), (8.625, 7.625, .500)]
    q = 500 / 448.8
    ok = [(od, i) for od, i, t in pipes if q / (pi * (i / 12) ** 2 / 4) <= 7.0 and t >= 900 * od / (2 * 9000)]
    return min(ok)[1]


def mdsp_b01_062():
    c = (150.18 - 150.00) / 2 * 1000
    return 0.32 * c - 3 * (2.0 + 4.0)
