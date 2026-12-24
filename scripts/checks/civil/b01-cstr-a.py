"""Answer checks for Civil mock board 1, structural slice a."""
from math import atan, cos, hypot, pi, radians, sin, sqrt, tan

_G = 9.81


def _solve(rows):
    n = len(rows)
    a = [list(r) for r in rows]
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(a[r][c]))
        a[c], a[p] = a[p], a[c]
        for r in range(n):
            if r != c:
                k = a[r][c] / a[c][c]
                a[r] = [x - k * y for x, y in zip(a[r], a[c])]
    return [a[i][n] / a[i][i] for i in range(n)]


def cstr_b01_001():
    boom, crate = 80 * _G / 1000, 300 * _G / 1000
    sine, cosine = 3 / hypot(3, 4), 4 / hypot(3, 4)
    t = (boom * 4 / 2 + crate * 3) / (4 * sine)
    return hypot(t * cosine, boom + crate - t * sine)


def cstr_b01_029():
    a, b = radians(30), radians(45)
    return _solve([[sin(a), -sin(b), 0], [cos(a), cos(b), 6]])[0]


def cstr_b01_009():
    w, dm, pitch, mu = 30000, 0.050, 0.010, 0.15
    lead = pitch / (pi * dm)
    return w * dm / 2 * (lead + mu) / (1 - mu * lead)


def cstr_b01_017():
    pts = [(2, 0, 3), (-1, 1.5, 3), (-1, -2, 3)]
    unit = [[c / sqrt(sum(d * d for d in p)) for c in p] for p in pts]
    load = [0, 0, 12]
    return _solve([[unit[j][i] for j in range(3)] + [load[i]] for i in range(3)])[1]


def cstr_b01_021():
    s, incline = 4, radians(20)
    accel = _G * sin(incline) / (1 + 0.5)
    return sqrt(2 * accel * s)


def cstr_b01_005():
    upper, lower = 200, 500
    return 0.30 * upper + 0.20 * (upper + lower)


def cstr_b01_035():
    # unknowns a, T1, T2
    m1, m2, disk = 12, 6, 8
    return _solve([[m1, 1, 0, m1 * _G], [m2, 0, -1, -m2 * _G], [-disk / 2, 1, -1, 0]])[1]


def cstr_b01_025():
    r, step, w = 0.4, 0.1, 1.5
    return w * sqrt(r ** 2 - (r - step) ** 2) / r


def cstr_b01_002():
    d, shear, comp = 20, 350, 900
    force = comp * pi * d ** 2 / 4
    return force / (shear * pi * d)


def cstr_b01_011():
    ks = 200e3 * 300 / 2000
    ka = 70e3 * 600 / 1500
    theta = 60e3 * 3600 / (ks * 1200 ** 2 + ka * 3000 ** 2)
    return ka * 3000 * theta / 1000


def cstr_b01_006():
    return 6 * 60 * (pi * 16 ** 2 / 4) * (160 / 2) / 1e6


def cstr_b01_015():
    p, d, coil, n, g = 600, 8, 60, 12, 80000
    torque = p * coil / 2
    polar = pi * d ** 4 / 32
    energy = torque ** 2 * (pi * coil * n) / (2 * g * polar)
    return 2 * energy / p


def cstr_b01_026():
    stress, e, nu = (90, -40, 60), 200000, 0.3
    strain = [(stress[i] - nu * (sum(stress) - stress[i])) / e for i in range(3)]
    return sum(strain) * 200 * 100 * 50


def cstr_b01_031():
    return 200000 * (600 - 599.4) / 599.4


def cstr_b01_022():
    parts = [(150, 30, 165), (30, 150, 75)]
    area = sum(b * h for b, h, _ in parts)
    yb = sum(b * h * y for b, h, y in parts) / area
    inertia = sum(b * h ** 3 / 12 + b * h * (y - yb) ** 2 for b, h, y in parts)
    length = 2000
    return min(35 * inertia / (180 - yb), 100 * inertia / yb) * 2 / length ** 2


def cstr_b01_036():
    m, t = 1.8e6, 2.4e6
    return (16 * sqrt(m * m + t * t) / (pi * 60)) ** (1 / 3)


def cstr_b01_012():
    joints = {'L2': (8, 0), 'U1': (4, 3)}
    left = (60 * 12 + 30 * 8 + 30 * 4) / 16
    o = -8.0
    dx, dy = joints['L2'][0] - joints['U1'][0], joints['L2'][1] - joints['U1'][1]
    ux, uy = dx / hypot(dx, dy), dy / hypot(dx, dy)
    arm = (joints['U1'][0] - o) * uy - joints['U1'][1] * ux
    return -(left * (0 - o) - 60 * (4 - o)) / arm


def cstr_b01_003():
    w, p, reaction = 10, 30, 57
    left = 42
    m3 = left * 3 - w * 3 ** 2 / 2
    after = left - w * 3 - p
    assert after == -18 and after - w * 3 + reaction == 9
    return m3 + after * 3 - w * 3 ** 2 / 2


def cstr_b01_019():
    total = 2.0 * hypot(3, 4) + 4.8 * 4
    return total * 4 / 8


def cstr_b01_027():
    w = 12
    vb = w * 10 * 5 / 20
    va = w * 10 - vb
    h = vb * 10 / 4
    y = 4 - 4 * (5 - 10) ** 2 / 10 ** 2
    return va * 5 - w * 5 ** 2 / 2 - h * y


def cstr_b01_007():
    n, depth, spacing = 2000, 2.4, 1.5
    dz = depth / n
    return sum(9.81 * (i + 0.5) * dz * spacing * dz * (depth - (i + 0.5) * dz) for i in range(n))


def cstr_b01_032():
    length = 14
    lo, hi = 0.0, length / 2
    for _ in range(60):
        a = (lo + hi) / 2
        neg = a ** 2 / 2
        pos = (length - 2 * a) ** 2 / 8 - neg
        lo, hi = (a, hi) if neg < pos else (lo, a)
    return (lo + hi) / 2


def cstr_b01_037():
    peak, span, ramp = 8 * 4 / 2, 6, 2
    reaction = peak * (span - ramp) / 2
    mid = span / 2
    # ramp triangle plus the flat part up to midspan
    tri = peak * ramp / 2 * (mid - 2 * ramp / 3)
    flat = peak * (mid - ramp) ** 2 / 2
    return reaction * mid - tri - flat


def cstr_b01_016():
    floors = [(3000, 4.0), (3000, 7.5), (2200, 11.0)]
    return 900 * floors[-1][0] * floors[-1][1] / sum(w * h for w, h in floors)


def cstr_b01_023():
    f4, f6 = 4 ** 3 / 48, 6 ** 3 / 48
    return 70 * f6 / (f4 + f6)


def cstr_b01_004():
    ma, mb, span, ei = 40, 70, 6, 25000
    one = span ** 2 / (16 * ei)
    return (ma * one + mb * one) * 1000


def cstr_b01_014():
    k = {'BA': 4 / 4, 'BC': 3 / 6, 'BD': 4 / 3}
    return 90 * k['BA'] / sum(k.values()) / 2


def cstr_b01_034():
    # flexibility method by numerical integration of M*m along the members
    h, span, p, n = 4, 8, 80, 2000
    d0 = df = 0.0
    for i in range(n):
        y = (i + 0.5) * h / n
        df += 2 * y * y * h / n
        x = (i + 0.5) * span / n
        m0 = p / 2 * min(x, span - x)
        d0 += m0 * h * span / n
        df += h * h * span / n
    return d0 / df


def cstr_b01_038():
    nv_ac = -0.5 / (3 / 5)
    nv_ab = -nv_ac * 4 / 5
    return abs(nv_ab * 6 + 2 * nv_ac * 3)


def cstr_b01_008():
    def ordinate(x):
        return 1 - x / 12 if x > 4 else -x / 12

    def shear(start, n=400):
        dx = 4 / n
        return sum(15 * ordinate(start + (i + 0.5) * dx) * dx for i in range(n))

    return max(shear(i / 100) for i in range(0, 801))


def cstr_b01_020():
    def rb(x, load):
        # suspended span 10-16 passes part of the load to the hinge
        if x <= 10:
            return load * x / 8
        hinge = load * (16 - x) / 6
        return hinge * 10 / 8

    n = 1600
    dx = 16 / n
    area = sum(rb((i + 0.5) * dx, 1) * dx for i in range(n))
    return (6 + 10) * area + max(rb(i / 100, 50) for i in range(1601))


def cstr_b01_010():
    batch = [22, 11, 42, 65]
    return batch[0] * 2375 / sum(batch)


def cstr_b01_030():
    return sum((t + 10) * h for t, h in ((30, 24), (22, 48), (18, 96)))
