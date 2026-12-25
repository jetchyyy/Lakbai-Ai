"""Answer checks for mock board 1, MEMA slots 001-050."""
from math import acos, asin, atan, atan2, cos, sin, tan, sqrt, log, log10, pi, radians, degrees


def _bisect(f, lo, hi):
    flo = f(lo)
    for _ in range(200):
        mid = (lo + hi) / 2
        fm = f(mid)
        if (fm > 0) == (flo > 0):
            lo, flo = mid, fm
        else:
            hi = mid
    return (lo + hi) / 2


def mema_b01_001():
    # remainder of 2x^3 + a x^2 + b x - 15 on division by x^2 - x + 3
    q1 = 2
    q0 = -15 / 3
    a = q0 - q1
    b = -q0 + 3 * q1
    for x in (0.7, -2.3):
        assert abs(2 * x**3 + a * x**2 + b * x - 15 - (x * x - x + 3) * (q1 * x + q0)) < 1e-9
    return a * b


def mema_b01_002():
    dm = 2.014102 + 3.016049 - 4.002603 - 1.008665
    return dm * 931.5e6 * 1.602e-19 / 1e-12


def mema_b01_003():
    cx, cy = 10 - 1, 3 - 1
    half = asin(7 / sqrt(cx * cx + cy * cy))
    full = degrees(2 * half)
    return min(full, 180 - full)


def mema_b01_004():
    k1, k2 = 80**4 / 600, 50**4 / 400
    return 6 * k1 / (k1 + k2)


def mema_b01_005():
    def gap(t):
        d = abs((120 + 0.5 * t) - 6 * t) % 360
        return min(d, 360 - d) - 90
    return _bisect(gap, 0, 20)


def mema_b01_007():
    return ((sqrt(11) + sqrt(13)) * (sqrt(11) - sqrt(13))) ** 5


def mema_b01_008():
    f, r, n, c = 1200, 0.75, 900, 343
    v = r * n * pi / 30
    heard = [f * c / (c - v * cos(radians(a))) for a in range(360)]
    return max(heard) - min(heard)


def mema_b01_009():
    # (x, y, eaves height); only buildings within 50 m of the stack count
    buildings = [(24, 32, 9.0), (-45, 28, 16.0), (30, -36, 11.5)]
    return max(h for x, y, h in buildings if sqrt(x * x + y * y) <= 50) + 5.0


def mema_b01_012():
    f = lambda d: 3 * sin(radians(2 * d)) + 2 * cos(radians(d))
    roots, x = [], 0.05
    while x < 360:
        if f(x) * f(x + 0.5) < 0:
            roots.append(_bisect(f, x, x + 0.5))
        x += 0.5
    assert len(roots) == 4
    return sum(roots)


def mema_b01_013():
    s, sq = 38, 532
    # a + c = s - b and a*c = b^2; find b with a^2 + b^2 + c^2 = sq
    return _bisect(lambda b: (s - b) ** 2 - 2 * b * b + b * b - sq, 0.1, s / 3 + 1)


def mema_b01_014():
    length, m0, at = 6, 24, 4
    rb = m0 / length
    ra = -rb
    moment = lambda x: ra * x + (m0 if x > at else 0)
    return max(abs(moment(x)) for x in (at - 1e-9, at + 1e-9, 0, length))


def mema_b01_015():
    s, z = 25, 6
    x = _bisect(lambda t: 1 / t + 1 / (s - t) - 1 / z, 0.1, s / 2)
    return x * x + (s - x) ** 2


def mema_b01_016():
    m1 = (10 - 1) / (4 - (-2))
    c1 = 1 - m1 * -2
    m2 = -3 / 4
    c2 = 1 - m2 * 8
    x = (c2 - c1) / (m1 - m2)
    pts = [(x, m1 * x + c1), (-c1 / m1, 0), (-c2 / m2, 0)]
    (ax, ay), (bx, by), (cx, cy) = pts
    return abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay)) / 2


def mema_b01_017():
    return _bisect(lambda t: -(sqrt((50 + 70 * cos(radians(t))) ** 2 + (70 * sin(radians(t))) ** 2) - 100), 1, 179)


def mema_b01_018():
    a, b = (2, 6), (8, 7)
    total = lambda t: sqrt((2 * t - a[0]) ** 2 + (t - a[1]) ** 2) + sqrt((2 * t - b[0]) ** 2 + (t - b[1]) ** 2)
    lo, hi = -20.0, 20.0
    for _ in range(300):
        p, q = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        lo, hi = (lo, q) if total(p) < total(q) else (p, hi)
    return total(lo)


def mema_b01_019():
    p1, p2, t1, n, k, cv = 100, 700, 300.15, 1.3, 1.4, 0.718
    t1 = 27 + 273
    t2 = t1 * (p2 / p1) ** ((n - 1) / n)
    r = cv * (k - 1)
    work = r * (t2 - t1) / (1 - n)
    return -(cv * (t2 - t1) + work)


def mema_b01_020():
    mid, amp, n = (2.6 + 0.6) / 2, (2.6 - 0.6) / 2, 100000
    return sum(mid + amp * sin(2 * pi * (i + 0.5) / n) > 2.2 for i in range(n)) / n


def mema_b01_022():
    per, area = 300, 3600
    for lo, hi in ((10, 75), (75, 149)):
        r = _bisect(lambda r: 2 * r + 2 * area / r - per, lo, hi)
        theta = 2 * area / r**2
        if theta < 2 * pi:
            return theta


def mema_b01_023():
    b = (48, 0)
    c = (36 * cos(radians(65)), 36 * sin(radians(65)))
    return sqrt((b[0] + c[0]) ** 2 + (b[1] + c[1]) ** 2) / 2


def mema_b01_024():
    def left(w):
        bal = 0.0
        for year in range(1, 16):
            bal *= 1.08
            if year <= 6:
                bal += 200000
            if year >= 11:
                bal -= w
        return bal
    return _bisect(left, 0, 2000000)


def mema_b01_026():
    p, b, h, ex, ey = 400e3, 200, 300, 40, 60
    area, ix, iy = b * h, b * h**3 / 12, h * b**3 / 12
    return max(p / area + p * ex * sx * b / 2 / iy + p * ey * sy * h / 2 / ix for sx in (-1, 1) for sy in (-1, 1))


def mema_b01_028():
    # mesh currents, both clockwise
    a11, a12, b1 = 4 + 6, -6, 24
    a21, a22, b2 = -6, 3 + 6, 30
    det = a11 * a22 - a12 * a21
    i1 = (b1 * a22 - a12 * b2) / det
    i2 = (a11 * b2 - b1 * a21) / det
    return i1 - i2


def mema_b01_029():
    read = [813, 683, 749, 1100]
    found = []
    for k, value in enumerate(read):
        digits = str(value)
        for i in range(len(digits)):
            for j in range(i + 1, len(digits)):
                d = list(digits)
                d[i], d[j] = d[j], d[i]
                if d[0] == '0' or d == list(digits):
                    continue
                ab, bc, ca, t = read[:k] + [int(''.join(d))] + read[k + 1:]
                if ab + bc + ca == 2 * t:
                    found.append(max(t - bc, t - ca, t - ab))
    assert len(set(found)) == 1
    return found[0]


def mema_b01_030():
    r, hc, vol = 1.2, 1.8, 5.0

    def held(y):
        if y <= hc:
            return pi * (r * y / hc) ** 2 * y / 3
        return pi * r * r * hc / 3 + pi * r * r * (y - hc)
    return _bisect(lambda y: held(y) - vol, 0, hc + 2)


def mema_b01_032():
    def balance(a):
        bal = 1200000.0
        for _ in range(20):
            bal = bal * sqrt(1 + 0.18 / 2) - a
        return bal
    return _bisect(balance, 0, 600000)


def mema_b01_033():
    return _bisect(lambda x: x * 1.0 + (1 - x) * 0.82 - 0.90, 0, 1)


def mema_b01_034():
    g = 9.81
    za, zl, zr, zb, so, sb = 0.0, 1.5, 0.9, 0.3, 0.75, 1.2
    p_a = 100.0
    p_left = p_a - g * (zl - za)
    p_right = p_left + so * g * (zl - zr)
    p_b = p_right + sb * g * (zr - zb)
    return p_a - p_b


def mema_b01_035():
    c, n = 150 / 0.02, 1000
    dv = (0.05 - 0.02) / n
    return sum(c * (0.02 + (i + 0.5) * dv) * dv for i in range(n))


def mema_b01_036():
    sx, sy, t = 90, 30, 50
    normal = lambda a: sx * cos(radians(a)) ** 2 + sy * sin(radians(a)) ** 2 + 2 * t * sin(radians(a)) * cos(radians(a))
    return max((i / 1000 for i in range(-90000, 90000)), key=normal)


def mema_b01_038():
    x = 0
    y, z = x - 7, x - 11
    return (x - y) ** 3 + (y - z) ** 3 + (z - x) ** 3


def mema_b01_039():
    th, tl = 45 + 273.15, 10 + 273.15
    return 10.5 / (1 / (1 - tl / th))


def mema_b01_040():
    r, t, v = 8314, 300, 1.0  # any T and V give the same split
    p_n2, p_he = 5.6 / 28 * r * t / v, 1.2 / 4 * r * t / v
    return 12 * p_he / (p_n2 + p_he)


def mema_b01_041():
    pw = sum(1.1 ** -k for k in range(1, 9))
    alts = sorted([(200, 50), (300, 45), (450, 105)])
    cost, save, last = 0, 0, None
    for c, s in alts:
        if s <= save:
            continue
        ratio = (s - save) * pw / (c - cost)
        if ratio >= 1:
            cost, save, last = c, s, ratio
    return last


def mema_b01_042():
    return _bisect(lambda x: 10 * log10((3 * x + 20) / (x - 4)) - 7, 4.001, 1000)


def mema_b01_044():
    x = sqrt(10 + 2 * sqrt(21))
    value = x + 8 / x
    hits = [(m, n) for m in range(-12, 13) for n in range(-12, 13) if abs(m * sqrt(7) + n * sqrt(3) - value) < 1e-9]
    assert len(hits) == 1
    return hits[0][0] * hits[0][1]


def mema_b01_046():
    def book(s):
        bv = 500000.0
        for year in range(1, 4):
            bv -= (8 - year + 1) / sum(range(1, 9)) * (500000 - s)
        return bv
    return _bisect(lambda s: book(s) - 290000, 0, 500000)


def mema_b01_048():
    found = [x for x in range(49) for d in range(1, 101)
             if 5 * x + d * (48 - x) == 330 and d * x + 5 * (48 - x) == 390]
    assert len(found) == 1
    return found[0]


def mema_b01_049():
    i = radians(50)
    r = asin(sin(i) / 1.52)
    # intersect the exit point with the undeviated line
    ex, ey = 60 * tan(r), 60
    return abs(ex * cos(i) - ey * sin(i))


def mema_b01_050():
    pts = [(120, 60), (420, 90), (210, 360)]
    # median from the first vertex, two thirds of the way
    mx, my = (pts[1][0] + pts[2][0]) / 2, (pts[1][1] + pts[2][1]) / 2
    gx, gy = pts[0][0] + 2 / 3 * (mx - pts[0][0]), pts[0][1] + 2 / 3 * (my - pts[0][1])
    return sqrt(gx * gx + gy * gy)
