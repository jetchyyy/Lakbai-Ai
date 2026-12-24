"""Answer checks for Civil mock board 2, structural slice a."""
from math import cos, exp, pi, radians, sin, sqrt, tan

_G = 9.81


def cstr_b02_001():
    width, height, mu, v = 1.20, 2.50, 0.55, 72 / 3.6
    return v**2 / (2 * min(mu * _G, _G * width / height))


def cstr_b02_002():
    k = 0.60
    do = (1 / (1 - k**4))**(1 / 3)
    return (1 - do**2 * (1 - k**2)) * 100


def cstr_b02_003():
    rod = sqrt(4**2 + 1.5**2)
    return min(80 * 2 * 1.5 / rod, 60, 90 * 2 * 1.5 / 4)


def cstr_b02_004():
    w, a, b, ei = 10, 3, 4, 20000
    return (w * a**4 / 8 + w * b / 2 * a**3 / 3) / ei * 1000


def cstr_b02_005():
    return (45 + 30) * sqrt(6**2 + 4**2) / 6


def cstr_b02_006():
    def y(x):
        if not 0 <= x <= 8:
            return 0 * x
        return x if x <= 3 else 3 * (8 - x) / 5
    cases = []
    for i in range(-200, 1001):
        x = i / 100
        cases += [80 * y(x) + 50 * y(x + 2), 50 * y(x) + 80 * y(x + 2)]
    return max(cases)


def cstr_b02_007():
    rb = 5 * (2.4 * 3 / 4) / 6
    return rb * 3 / (4 - 1.5)


def cstr_b02_008():
    flex = 500 / (600 * 200000) + 500 / (900 * 70000)
    return (2 / 4) / flex / 600


def cstr_b02_009():
    c, s = cos(radians(30)), sin(radians(30))
    r = (12 * 6 * 3 + 40 * 4) / (6 * c + 4 * s)
    return r * c * 6 - 12 * 6 * 3


def cstr_b02_010():
    return 12 * 6**3 / (24 * 30000) * 2 * 1000


def cstr_b02_012():
    target = 28 + 1.34 * 3.5
    wc = 0.45 + (36 - target) * (0.55 - 0.45) / (36 - 29)
    return 185 / wc


def cstr_b02_013():
    return 150 / (2 * 0.25)


def cstr_b02_014():
    s, area = 100 * 250**2 / 6, 100 * 250
    return min(4 * 12 * s / 1200, 2 * 0.9 * area / 1.5) / 1000


def cstr_b02_015():
    lo, hi = 0.0, 5.0
    for _ in range(60):
        a = (lo + hi) / 2
        fixed = a**2 / 2 + (10 - a) / 2 * a
        lo, hi = (a, hi) if fixed < (10 - a)**2 / 8 else (lo, a)
    return (lo + hi) / 2


def cstr_b02_016():
    rod = 3 / (300e-6 * 200e6)
    beam = 6**3 / (48 * 10000)
    free = 5 * 20 * 6**4 / (384 * 10000)
    return free / (beam + rod)


def cstr_b02_017():
    area_ab = 6 / 2
    area_bc = -(4 / 6) * 4 / 2
    return -(4 * (area_ab + area_bc) + 25 * area_bc)


def cstr_b02_018():
    a = radians(30)
    t1 = 5 * (sin(a) - 0.20 * cos(a))
    return t1 * exp(-0.30 * radians(30 + 90))


def cstr_b02_019():
    p, t = 60000, 20
    return p / (60 * t) + p * (80 - 60) / 2 / (t * 60**2 / 6)


def cstr_b02_020():
    return sqrt((2 * 3)**2 + (3 * 6)**2)


def cstr_b02_021():
    free = 20 * 4**4 / (8 * 16000)
    return (free - 0.010) * 3 * 16000 / 4**3


def cstr_b02_022():
    return (3.10 - 2.70) / (3.10 - 2.20) * 100


def cstr_b02_023():
    rect, tri = (0.25 * 0.30, 0.125), (0.15 * 0.30 / 2, 0.25 + 0.05)
    moment = sum(a * (1.50 + x) for a, x in (rect, tri))
    return 2 * pi * moment


def cstr_b02_024():
    centre, half = (60 - 20) / 2, (60 + 20) / 2
    return sqrt((90 - centre)**2 - half**2)


def cstr_b02_025():
    return 20 * (6 - 3) / 3


def cstr_b02_026():
    ei, n = 12000, 20000
    dx = 4 / n
    total = 0
    for i in range(n):
        x = (i + 0.5) * dx
        total += 15 * x * x / (ei if x < 2 else 2 * ei) * dx
    return total * 1000


def cstr_b02_027():
    m, length, d = 300, 6, 2
    alpha = m * _G * d / (m * length**2 / 12 + m * d**2)
    return (m * _G - m * alpha * d) / 1000


def cstr_b02_028():
    d, t, e, strain, nu = 900, 8, 200000, 240e-6, 0.30
    per_p = (d / (2 * t) - nu * d / (4 * t)) / e
    return strain / per_p


def cstr_b02_029():
    h = 2.4 * sin(radians(60))
    half = 0.5 * 2.4 * h * 0.150 * 21 / 2
    return half * 1.2 - half * 1.2 / 3


def cstr_b02_030():
    slope = 24 * 6**2 / (16 * 18000)
    return slope * 4 * 1000


def cstr_b02_031():
    v2 = 2 * _G * 8 * (1 - cos(radians(40)))
    return 900 * (_G + v2 / 3) / 1000


def cstr_b02_032():
    js = pi * 50**4 / 32
    jb = pi * (70**4 - 50**4) / 32
    twist = 3e6 / (80000 * js + 40000 * jb)
    return 40000 * twist * 35


def cstr_b02_033():
    pu = 1.2 * 4.5 + 1.6 * 2.4
    point = 2 * pu * 3 * 6 / 2
    wu = 1.2 * 5
    reaction = point + wu * 9 / 2
    return reaction * 4.5 - point * 1.5 - wu * 4.5**2 / 2


def cstr_b02_034():
    def y(x):
        if not 0 <= x <= 10:
            return 0 * x
        return -x / 10 if x < 3 else 1 - x / 10
    return max(50 * y(i / 1000) + 110 * y(i / 1000 + 2.5) for i in range(-2500, 10001))


def cstr_b02_035():
    xbar = 3.20
    return (xbar * (400 + 600 + 500) - 600 * 6) / (6 - xbar)


def cstr_b02_036():
    w, area, length, h = 1500, pi * 20**2 / 4, 3000, 40
    static = w * length / (area * 200000)
    return w / area * (1 + sqrt(1 + 2 * h / static))


def cstr_b02_037():
    x, m = [0, 3, 6, 8], [0, 90, 60, 0]
    v = [(m[i + 1] - m[i]) / (x[i + 1] - x[i]) for i in range(3)]
    return max(v[i] - v[i + 1] for i in range(2))


def cstr_b02_038():
    return 2 * 8 / tan(radians(30))
