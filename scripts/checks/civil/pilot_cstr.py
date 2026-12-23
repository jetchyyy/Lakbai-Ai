"""Answer checks for scripts/civil-pilot/cstr.json: cstr_NNN() returns the answer in the options' unit."""
from math import pi, sqrt


def cstr_001():  # reaction at B, kN
    span, w, loaded, p, a = 8, 12, 5, 30, 6
    return (w * loaded * loaded / 2 + p * a) / span


def cstr_002():  # force in U1U2, kN
    panel, height, p1, p2, p3 = 3, 4, 40, 60, 20
    span = 4 * panel
    r0 = (p1 * 3 * panel + p2 * 2 * panel + p3 * panel) / span
    return (r0 * 2 * panel - p1 * panel) / height


def cstr_003():  # horizontal reaction at E, kN
    span, height, w, h = 8, 5, 24, 20
    ey = (w * span * span / 2 + h * height) / span
    half = span / 2
    return (ey * half - w * half * half / 2) / height


def cstr_004():  # elongation, mm
    d, length, p, e = 25, 3000, 80_000, 200_000
    return p * length / (pi * d**2 / 4 * e)


def cstr_005():  # midspan deflection, mm
    length, w, p, e, i = 6000, 15, 25_000, 200_000, 120e6
    return 5 * w * length**4 / (384 * e * i) + p * length**3 / (48 * e * i)


def cstr_006():  # phi Mn, kN-m
    b, d, n, dia, fc, fy, phi = 300, 440, 3, 25, 28, 415, 0.90
    area = n * pi * dia**2 / 4
    a = area * fy / (0.85 * fc * b)
    return phi * area * fy * (d - a / 2) / 1e6


def cstr_007():  # stirrup spacing, mm
    vu, bw, d, fc, fyt, dia, legs, phi = 220_000, 300, 450, 28, 275, 10, 2, 0.75
    vc = 0.17 * sqrt(fc) * bw * d
    vs = vu / phi - vc
    return legs * pi * dia**2 / 4 * fyt * d / vs


def cstr_008():  # design tensile strength, kN
    width, t, fy, fu, g, s, hole, u = 220, 12, 248, 400, 75, 40, 24, 1.0
    net = min(width - 2 * hole, width - 3 * hole + 2 * s**2 / (4 * g))
    return min(0.90 * fy * width * t, 0.75 * fu * u * net * t) / 1000


def cstr_009():  # largest bolt force, kN
    p, e = 80, 200
    bolts = [(x, y) for x in (-50, 50) for y in (-75, 75)]
    j = sum(x**2 + y**2 for x, y in bolts)
    torque = p * e  # clockwise: force on bolt (x, y) is (y, -x) * torque / j
    return max(sqrt((torque * y / j) ** 2 + (-p / len(bolts) - torque * x / j) ** 2) for x, y in bolts)
