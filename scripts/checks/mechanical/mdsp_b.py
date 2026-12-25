"""Answer checks for mdsp-b: materials and drawing; bearings; belts, chains, springs."""
import math
from math import pi, sqrt, exp, radians


def _solve(f, lo, hi):
    """Root of an increasing or decreasing f by bisection."""
    sign = f(lo) < 0
    for _ in range(200):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if (f(mid) < 0) == sign else (lo, mid)
    return (lo + hi) / 2


def mdsp_073():
    grade = 1045
    return 250 * (grade % 100) / 100 / 100


def mdsp_075():
    design = 3.45 * 235 / 5
    return _solve(lambda d: 70e3 / (pi / 4 * d * d) - design, 1, 500)


def mdsp_076():
    P, D, d = 3000, 10.0, 4.0
    depth = D / 2 - sqrt((D / 2) ** 2 - (d / 2) ** 2)
    return 500 * P / (pi * D * depth) / 1000


def mdsp_081():
    n = 1000
    de = 0.0018 / n
    return sum(360 / 0.0018 * (k + 0.5) * de * de for k in range(n))


def mdsp_084():
    A0, Af = pi / 4 * 0.505 ** 2, pi / 4 * 0.340 ** 2
    return (A0 - Af) / A0 * 100


def mdsp_088():
    hole = (60.000, 60.000 + 0.030)
    shaft_max = hole[0] - 0.040
    return hole[1] - (shaft_max - 0.019)


def mdsp_089():
    hole = (3.0000, 3.0012)
    shaft = (3.0024, 3.0032)
    return min(s - h for s in shaft for h in hole)


def mdsp_091():
    # Lame: shaft compression plus hub expansion must close the radial interference.
    E, a, b, nu, delta = 200e3, 35.0, 70.0, 0.3, 0.049
    per_p = a / E * ((b * b + a * a) / (b * b - a * a) + nu) + a / E * (1 - nu)
    return delta / 2 / per_p


def mdsp_092():
    return _solve(lambda T: 180 * 11.7e-6 * (T - 28) - (0.135 + 0.075), 28, 600)


def mdsp_093():
    d, L, p, f = 0.080, 0.100, 36e6, 0.11
    n = 3600
    dA = pi * d * L / n
    return sum(f * p * dA * d / 2 for _ in range(n)) / 1000


def mdsp_098():
    return 2 * math.hypot(0.06, 0.08)


def mdsp_102():
    return (6214 % 100) * 5


def mdsp_103():
    revs = 1e6 * (7900 / 1100) ** 3
    return revs / 1450 / 60


def mdsp_104():
    revs = 20000 * 60 * 900
    return _solve(lambda C: (C / 8) ** (10 / 3) * 1e6 - revs, 1, 1000)


def mdsp_105():
    return 12000 * (1 / 1.25) ** 3


def mdsp_106():
    P = 0.56 * 1 * 4.0 + 1.6 * 2.5
    return (52 / P) ** 3 * 1e6 / (1200 * 60)


def mdsp_107():
    RA = (6 * (500 - 150) + 9 * (500 - 350)) / 500
    RB = 6 + 9 - RA
    revs = 15000 * 60 * 600 / 1e6
    return max(RA, RB) * revs ** (1 / 3)


def mdsp_108():
    RA = -5 * 120 / 300  # moments about B
    RB = 5 - RA
    return (40 / RB) ** 3


def mdsp_109():
    damage = 0.4 * 3 ** 3 + 0.6 * 6 ** 3
    return _solve(lambda P: P ** 3 - damage, 0, 20)


def mdsp_110():
    revs = 90e6 * (2000 / 1200) ** (10 / 3)
    return revs / (1100 * 60)


def mdsp_111():
    survive = 1.0
    for _ in range(4):
        survive *= 0.90
    return survive * 100


def mdsp_112():
    W, D, p = 5400, 4, 225
    return (W / p / D) / D


def mdsp_113():
    mu, r, L, c, n = 0.025, 0.050, 0.080, 0.05e-3, 1800 / 60
    U = 2 * pi * r * n
    shear = mu * U / c
    force = shear * 2 * pi * r * L
    return force * U


def mdsp_114():
    p = 6400 / (0.080 * 0.080)
    return (0.040 / 0.000040) ** 2 * 0.030 * (1500 / 60) / p


def mdsp_115():
    torque = 0.006 * 40000 * 0.150 / 2
    return torque * 600 * 2 * pi / 60


def mdsp_116():
    litre_per_s = 1.2 / (0.860 * 1.9 * 12)
    return litre_per_s * 60


def mdsp_117():
    t = 200
    cst = 0.22 * t - 180 / t
    density = 890
    return cst * 1e-6 * density * 1000


def mdsp_118():
    Z, N, D, L, W, cd = 20, 1200, 3, 4.5, 2700, 0.003
    p = W / (D * L)
    f = 473e-10 * (Z * N / p) * (D / cd) + 0.002
    torque_inlb = f * W * D / 2
    return torque_inlb * N / 63025


def mdsp_119():
    S1, ratio = 0.60, 2
    return S1 * (1 / ratio) ** 2


def mdsp_121():
    v = 2 * pi * (720 / 60) * 0.075 / 2
    return _solve(lambda L: 3.5 - 15000 / (L * 75) * v, 1, 2000)


def mdsp_126():
    torque = 0.05 * 60000 * (0.100 + 0.060) / 2
    return torque * 2 * pi * 300 / 60 / 1000


def mdsp_127():
    power = lambda v: (2400 - 0.8 * v * v) * v  # the wrap factor does not move the peak
    return max((i / 1000 for i in range(1, 55000)), key=power)


def mdsp_128():
    F2 = 2400 * exp(-0.30 * radians(165))
    return (2400 - F2) * 18 / 1000


def mdsp_129():
    Fc = 0.9 * 25 ** 2
    F2 = Fc + (1800 - Fc) * exp(-0.35 * radians(160))
    return (1800 - F2) * 25 / 1000


def mdsp_130():
    F2 = 900 / exp(0.20 * radians(150) / math.sin(radians(38 / 2)))
    return 4 * (900 - F2) * 20 / 1000 / 1.3


def mdsp_131():
    D, d, C = 20, 6, 48
    return 2 * C + pi / 2 * (D + d) + (D - d) ** 2 / (4 * C)


def mdsp_132():
    belt_speed = 1750 * pi * (8 + 0.25)
    return belt_speed * (1 - 0.03) / (pi * (20 + 0.25))


def mdsp_133():
    wrap = 2 * math.acos(-(200 + 100) / 800)
    return exp(0.25 * wrap)


def mdsp_134():
    feet_per_min = 19 * 0.625 / 12 * 900
    return 8 * 33000 / feet_per_min


def mdsp_135():
    exact = 2 * 30 + (17 + 51) / 2 + ((51 - 17) / (2 * pi)) ** 2 / 30
    return 2 * math.ceil(exact / 2)


def mdsp_137():
    F, D, d, n, G = 120, 2.0, 0.25, 10, 11.5e6
    torque, J = F * D / 2, pi * d ** 4 / 32
    wire = pi * D * n
    twist = torque * wire / (J * G)
    return twist * D / 2


def mdsp_138():
    d, D, F = 8, 56, 800
    C = D / d
    K = (4 * C - 1) / (4 * C - 4) + 0.615 / C
    return K * (F * D / 2) * (d / 2) / (pi * d ** 4 / 32)


def mdsp_139():
    d, D, k, G = 8, 60, 20, 80000
    active = _solve(lambda n: k - G * d ** 4 / (8 * D ** 3 * n), 0.1, 200)
    return active + 2


def mdsp_140():
    return 600 / (12 + 18) + 600 / 20


def mdsp_141():
    W, h, k = 40 * 9.81, 150, 25
    return _solve(lambda x: 0.5 * k * x * x - W * (h + x), 10, 500)


def mdsp_142():
    F, L, n, b, t = 3000, 40, 8, 3, 0.375
    M = F / 2 * L / 2
    Z = n * b * t * t / 6
    return M / Z


def mdsp_144():
    solid = (12 + 2) * 5
    travel = 400 / 10
    return solid + travel * 1.15
