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


def mdsp_b01_064():
    lx, rx, ry = 20, 3.47, 2.02
    slender = lx * 12 / rx
    return slender * ry / 12


def mdsp_b01_065():
    hole_min, shaft_max = 40.000, 40.011
    return shaft_max - hole_min


def mdsp_b01_066():
    m, h, beta, f0, k = 2.0, 0.020, rad(60), 80, 5000

    def min_contact(rpm):
        w = rpm * 2 * pi / 60
        forces = []
        for i in range(1001):
            th = beta * i / 1000
            y = h / 2 * (1 - cos(pi * th / beta))
            d = 1e-4
            acc = w**2 * (h / 2) * ((1 - cos(pi * (th + d) / beta)) - 2 * (1 - cos(pi * th / beta))
                                    + (1 - cos(pi * (th - d) / beta))) / d**2
            forces.append(f0 + k * y + m * acc)
        return min(forces)
    lo, hi = 1.0, 2000.0
    for _ in range(50):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if min_contact(mid) > 0 else (lo, mid)
    return (lo + hi) / 2


def mdsp_b01_067():
    t, th = 0.25, rad(4)
    base = t / tan(th)
    return 50000 * _integral(lambda x: x * tan(th), 0, base)


def mdsp_b01_068():
    d, t = 15 / 16, 0.5
    shear = 2 * (pi * d**2 / 4) * 8800
    return d + shear / (t * 11000)


def mdsp_b01_069():
    p, a, t, E, v = 6.0, 60, 15, 200e3, 0.30
    flexural = E * t**3 / (12 * (1 - v**2))
    w = p * a**4 / (64 * flexural)
    return 100 * w / 0.025


def mdsp_b01_070():
    fr, fa = 800, 1000
    x, y = (0.41, 0.87) if fa / (1.0 * fr) > 0.68 else (1, 0)
    p = x * fr + y * fa
    return p * (900 * 60 * 20000 / 1e6) ** (1 / 3)


def mdsp_b01_073():
    F, D = 15000, 80
    r = D / 2
    n = 3600
    ring = [2 * pi * i / n for i in range(n)]
    ds = pi * D / n
    Ix = sum((r * sin(a)) ** 2 * ds for a in ring)
    Jp = sum(r**2 * ds for _ in ring)
    fb = F * 150 * r / Ix
    ft = F * 200 * r / Jp
    return sqrt(fb**2 + ft**2) / 96 / 0.707


def mdsp_b01_076():
    ro = 125.0

    def torque(ri):
        force = 2 * pi * ri * (ro - ri)        # pmax = 1
        return force * (ro + ri) / 2
    ri = max((i / 1000 for i in range(1, 125000)), key=torque)
    return 2 * ri


def mdsp_b01_077():
    ts, tr, ns = 24, 84, 210
    nr = ns * (-ts / tr)
    return pi * 0.250 * nr


def mdsp_b01_079():
    weaker = min(20000 * 0.320, 12000 * 0.421)
    fs = weaker * 3.0 / 4
    v = pi * (20 / 4) * 600 / 12
    return fs * 600 / (600 + v) * v / 33000


def mdsp_b01_081():
    eta = (5.25 - 3.25) / 5.25
    hoop_per_psi = 60 / (2 * 1.0)
    return 13800 * eta / hoop_per_psi


def mdsp_b01_082():
    de = _integral(lambda th: 250 * sin(2 * th), 0, pi / 2)
    w = 600 * 2 * pi / 60
    return de / (0.020 * w**2)


def mdsp_b01_083():
    return deg(acos((3.0 * 23 / 2 + 3.0 * 67 / 2) / 140))


def mdsp_b01_085():
    torque = 30000 / (2 * pi * 1450 / 60)
    j = torque / (80e9 * rad(0.25))
    d = (32 * j / pi) ** 0.25
    assert 16 * torque / (pi * d**3) < 40e6
    return d * 1000


def mdsp_b01_086():
    def pos(th):
        return 60 * cos(th) + sqrt(200**2 - (60 * sin(th)) ** 2)
    return pos(0) - pos(pi / 2)


def mdsp_b01_088():
    force = 1500 / (200 / 2 / 1000)
    return ceil(force / (1.0 * 40 * 50))


def mdsp_b01_089():
    lam = atan(2 * 1.00 / (pi * 3.00))
    phi, f = rad(14.5), 0.050
    eta = (cos(phi) - f * tan(lam)) / (cos(phi) + f / tan(lam))
    out = 4000 * 6
    return out / (40 / 2) / eta


def mdsp_b01_090():
    def k(D, d, n):
        return 80000 * d**4 / (8 * D**3 * n)
    ko, ki = k(40, 5.0, 6), k(26, 3.2, 10.5)
    x = 600 / (ko + ki)                      # common deflection
    fi = ki * x
    c = 26 / 3.2
    wahl = (4 * c - 1) / (4 * c - 4) + 0.615 / c
    return wahl * fi * (26 / 2) / (pi * 3.2**3 / 16)


def mdsp_b01_091():
    E, b, t, L = 207000, 20, 1.0, 80
    I = b * t**3 / 12

    def stress(defl):
        P = 3 * E * I * defl / L**3
        return P * L * (t / 2) / I
    lo, hi = stress(3.0), stress(8.0)
    return 1 / ((lo + hi) / 2 / 1300 + (hi - lo) / 2 / 400)


def mdsp_b01_093():
    sizes = [1 + 15 / 16, 2 + 3 / 16, 2 + 7 / 16, 2 + 11 / 16, 2 + 15 / 16]
    need = min(i for i, d in enumerate(sizes) if d**3 * 90 / 38 >= 30)
    return 30 - sizes[need - 1] ** 3 * 90 / 38


def mdsp_b01_094():
    mu, r, L, c, n = 0.020, 0.050, 0.120, 0.060e-3, 1500 / 60
    surface = 2 * pi * r * n
    shear = mu * surface / c                 # concentric Newtonian film
    heat = shear * (2 * pi * r * L) * surface
    return heat / (22 * 0.70)


def mdsp_b01_099():
    n = log(180 / 120) / log(60 / 12)
    C = 120 * 60**n
    return C / (0.25 * 2 * 60) ** n
