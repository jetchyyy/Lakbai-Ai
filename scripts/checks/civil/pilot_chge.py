"""Answer checks for scripts/civil-pilot/chge.json. Each returns the value in the options' unit."""
from math import log10, pi, radians, sin, sqrt

GW = 9.81  # kN/m3
G = 9.81  # m/s2


def chge_001():
    b, length, theta, top = 2, 3, radians(60), 1.5
    y_top = top / sin(theta)
    y_bar = y_top + length / 2
    force = GW * y_bar * sin(theta) * b * length
    y_cp = y_bar + length**2 / (12 * y_bar)
    return force * (y_cp - y_top) / length


def chge_002():
    top, base, height, depth, gc = 2, 6, 8, 7, 23.5
    rect = gc * top * height * (base - top / 2)
    tri = gc * 0.5 * (base - top) * height * (2 / 3 * (base - top))
    overturning = 0.5 * GW * depth**2 * depth / 3
    return (rect + tri) / overturning


def chge_003():
    length, width, height, weight, freeboard = 6, 3, 1.5, 150, 0.3
    return GW * length * width * (height - freeboard) - weight


def chge_004():
    q, d, length, f = 50 / 1000, 200 / 1000, 500, 0.020
    v = q / (pi * d**2 / 4)
    return f * length / d * v**2 / (2 * G)


def chge_005():
    b, y, z, s, n = 3, 1.2, 1.5, 0.001, 0.015
    area = (b + z * y) * y
    r = area / (b + 2 * y * sqrt(1 + z**2))
    return area * r ** (2 / 3) * sqrt(s) / n


def chge_006():
    v, m, ms, gs, rho = 0.0012, 2.29, 2.00, 2.70, 1000
    voids = v - ms / (gs * rho)
    return (m - ms) / rho / voids * 100


def chge_007():
    wt, sand, depth = 2, 5, 7
    total = 17.0 * wt + 19.5 * (sand - wt) + 18.5 * (depth - sand)
    return total - GW * (depth - wt)


def chge_008():
    sand, h, e0, cc, cs, pc, ds = 3, 4, 0.90, 0.35, 0.06, 120, 100
    s0 = 17 * sand + (19 - GW) * h / 2
    settlement = h / (1 + e0) * (cs * log10(pc / s0) + cc * log10((s0 + ds) / pc))
    return settlement * 1000


def chge_009():
    h, gamma, phi, q = 5, 18, radians(30), 12
    ka = (1 - sin(phi)) / (1 + sin(phi))
    return 0.5 * ka * gamma * h**2 + ka * q * h
