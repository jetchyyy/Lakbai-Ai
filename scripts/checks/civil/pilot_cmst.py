"""Recomputes each CMST pilot problem from its givens, in the unit of its options."""
from math import comb, cos, radians, sin


def cmst_001():  # area between y = 10x - x^2 and y = 4x, m^2
    a, b = 10 - 4, 1            # gap = a*x - b*x^2
    x2 = a / b
    return a * x2**2 / 2 - b * x2**3 / 3


def cmst_002():  # salt after 50 min, kg
    v0, q0, c_in, r_in, r_out, t = 1000, 50, 0.02, 30, 20, 50
    net = r_in - r_out
    n = r_out / net
    particular = lambda v: c_in * r_in * v / (net * (n + 1))
    constant = (q0 - particular(v0)) * v0**n
    v = v0 + net * t
    return particular(v) + constant / v**n


def cmst_003():  # P(at least 2 defective), %
    n, p = 8, 0.10
    return 100 * (1 - sum(comb(n, k) * p**k * (1 - p)**(n - k) for k in range(2)))


def cmst_004():  # equivalent uniform annual cost, pesos
    first, salvage, om, i, n = 1_200_000, 200_000, 90_000, 0.10, 8
    g = (1 + i)**n
    return first * i * g / (g - 1) - salvage * i / (g - 1) + om


def cmst_005():  # cable tension, kN
    m, theta, mu, acc, g = 500, radians(20), 0.25, 0.8, 9.81
    return m * (g * sin(theta) + mu * g * cos(theta) + acc) / 1000


def cmst_006():  # lot area, m^2 (double meridian distance method)
    lines = [(60, 40), (10, 90), (-80, -30)]           # (latitude, departure)
    lines.append((-sum(l for l, _ in lines), -sum(d for _, d in lines)))
    dmd = prev = double_area = 0
    for lat, dep in lines:
        dmd += prev + dep
        prev = dep
        double_area += dmd * lat
    return abs(double_area) / 2


def cmst_007():  # drop from PC to low point, m
    g1, g2, e = -0.03, 0.02, 1.25
    length = 8 * e / (g2 - g1)
    x = -g1 * length / (g2 - g1)
    return -(g1 * x + (g2 - g1) * x**2 / (2 * length))


def cmst_008():  # stopping sight distance, m
    v, t, a, grade, g = 80 / 3.6, 2.5, 3.4, -0.04, 9.81
    return v * t + v**2 / (2 * g * (a / g + grade))
