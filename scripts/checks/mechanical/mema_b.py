"""Answer checks for mema-b."""
from math import pi, sqrt, sin, cos, tan, atan, atan2, asin, acos, hypot, radians as rad, degrees as deg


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


def _solve(a, b):
    """Gaussian elimination for a small linear system."""
    n = len(b)
    m = [row[:] + [v] for row, v in zip(a, b)]
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(m[r][c]))
        m[c], m[p] = m[p], m[c]
        for r in range(n):
            if r != c:
                k = m[r][c] / m[c][c]
                m[r] = [x - k * y for x, y in zip(m[r], m[c])]
    return [m[i][n] / m[i][i] for i in range(n)]


def _roots(a, b, c):
    d = sqrt(b * b - 4 * a * c)
    return sorted([(-b - d) / (2 * a), (-b + d) / (2 * a)])


def mema_054():
    b = -(2 + 8)
    c = (-9) * (-1)
    return _roots(1, b, c)[1]


def mema_055():
    r, s = _roots(3, -12, 5)
    return r ** 2 + s ** 2


def mema_056():
    return _bisect(lambda k: k * k - 4 * 2 * 18, 0, 100)


def mema_057():
    r, s = _roots(1, -7, 3)
    return (r + 2) * (s + 2)


def mema_058():
    return _bisect(lambda t: 1 / t + 1 / (t + 5) - 1 / 6, 1, 100)


def mema_059():
    a, b, c = _solve([[1, 1, 0], [0, 1, 1], [1, 0, 1]], [1 / 4, 1 / 6, 1 / 4.8])
    return 1 / c


def mema_060():
    level, t = 2 / 5, 2
    return t + (1 - level) / (1 / 5 - 1 / 8)


def mema_061():
    return _bisect(lambda x: 0.4 * (20 - x) + x - 0.55 * 20, 0, 20)


def mema_062():
    return _solve([[1, 1, 1], [0.15, 0.40, 0.10], [0.05, 0, 0.20]], [100, 26, 7])[2]


def mema_063():
    return _bisect(lambda v: 36 / (v - 3) + 36 / (v + 3) - 9, 3.001, 100)


def mema_064():
    return _bisect(lambda v: 300 / v - 300 / (v + 10) - 1, 1, 500)


def mema_065():
    chiller, pump = _solve([[1, -3], [1, -2]], [0, 6])
    return chiller


def mema_066():
    return _bisect(lambda x: hypot(x, 70 / 2 - x) - 25, 0, 17.5)


def mema_067():
    return _bisect(lambda d: d ** 2 + (420 - d) ** 2 - 300 ** 2, 210, 300)


def mema_068():
    return _bisect(lambda t: 20 * t - 9.81 * t * t / 2 - 15, 20 / 9.81, 10)


def mema_069():
    return _bisect(lambda s: (s - 2 * 50) ** 2 * 50 - 8 * 1e6, 100, 2000)


def mema_070():
    return _bisect(lambda w: (600 - 2 * w) * (400 - 2 * w) - 600 * 400 / 2, 0, 200)


def mema_072():
    found = [x for x in _roots(1, -10, 9) if abs(sqrt(2 * x + 7) - (x - 4)) < 1e-9]
    return sum(found)


def mema_073():
    return sum(u ** 2 for u in _roots(1, -5, 6))


def mema_074():
    return _solve([[3, 2], [5, 4]], [188, 340])[1]


def mema_075():
    return _solve([[2, 1, 1], [1, 3, 2], [3, 2, 4]], [230, 400, 600])[2]


def mema_076():
    return _bisect(lambda v: hypot(2 * v, 2 * (v + 5)) - 50, 0, 50)


def mema_077():
    return max(-0.5 * (k / 100) ** 2 + 30 * (k / 100) - 100 for k in range(0, 10001))


def _dir(bearing_from_north, length):
    """(east, north) of a leg; the bearing is clockwise from north."""
    return length * sin(rad(bearing_from_north)), length * cos(rad(bearing_from_north))


def mema_078():
    return 135 / 360 * 6400


def mema_079():
    return 165 / 360 * pi * 400


def mema_080():
    return 1450 / 60 * (2 * pi) * (0.350 / 2)


def mema_081():
    f = lambda d: 2 * cos(rad(d)) ** 2 + 3 * sin(rad(d)) - 3
    return sum(1 for d in range(360) if abs(f(d)) < 1e-9)


def mema_082():
    far = _bisect(lambda x: x * tan(rad(28)) - (x - 30) * tan(rad(42)), 31, 1000)
    return far * tan(rad(28)) + 1.5


def mema_083():
    x = _bisect(lambda x: x * tan(rad(35)) - (80 - x) * tan(rad(50)), 0, 80)
    return x * tan(rad(35))


def mema_084():
    return 18 * tan(rad(90 - 25)) - 18 * tan(rad(90 - 40))


def mema_085():
    x, y = 1.8 * cos(rad(112)), 1.8 * sin(rad(112))
    return hypot(2.5 - x, y)


def mema_086():
    # Place the 90 side on the x axis and take the angle between the two shorter sides.
    x = (50 ** 2 - 70 ** 2 + 90 ** 2) / 180
    y = sqrt(50 ** 2 - x * x)
    return 180 - deg(atan2(y, x) + atan2(y, 90 - x))


def mema_087():
    # c from a^2 = b^2 + c^2 - 2bc cos A
    return _roots(1, -2 * 12 * cos(rad(35)), 144 - 64)[0]


def mema_089():
    x, y = 4.8 * cos(rad(68)), 4.8 * sin(rad(68))
    return abs(6.2 * y - 0 * x) / 2


def mema_090():
    B = 30  # any third angle gives the same circle
    b = 240 * sin(rad(B)) / sin(rad(52))
    C = 180 - 52 - B
    ax, ay = b * cos(rad(C)), b * sin(rad(C))
    ux = 120                                      # centre on the bisector of side a, from (0,0) to (240,0)
    uy = _bisect(lambda v: hypot(ax - ux, ay - v) - hypot(ux, v), -1000, 1000)
    return hypot(ux, uy)


def mema_091():
    e1, n1 = _dir(35, 120)
    e2, n2 = _dir(180 - 70, 90)
    return hypot(e1 + e2, n1 + n2)


def mema_092():
    e1, n1 = _dir(40, 200)
    e2, n2 = _dir(-50, 150)
    return deg(atan2(e1 + e2, n1 + n2))


def mema_093():
    a = pi - asin(3 / 5)
    b = 2 * pi - acos(5 / 13)
    return sin(a + b)


def mema_094():
    theta = 2 * pi - acos(0.28)
    return tan(theta / 2)


def mema_095():
    low, top = atan2(5, 12), atan2(5 + 3, 12)
    return deg(top - low)


def mema_097():
    zero_to_zero = 0.08
    return 2 * pi / zero_to_zero


def mema_098():
    return 1000 * _bisect(lambda t: sin(40 * pi * t + pi / 6), 0.001, 0.035)


def mema_099():
    return max((k / 1000 for k in range(90001)), key=lambda d: 8 * sin(rad(d)) + 15 * cos(rad(d)))


def mema_101():
    return 200 * sin(rad(14 + 30 / 60))


def mema_102():
    return deg(asin(38.6 / 100))


def mema_103():
    def slider(t):
        px, py = 80 * cos(t), 80 * sin(t)
        return px + sqrt(300 ** 2 - py ** 2)
    return slider(0) - slider(rad(60))


def mema_104():
    return 2 * deg(atan2((60 - 30) / 2, 80))


def mema_105():
    step = 2 * pi / 8
    return 125 * hypot(cos(step) - 1, sin(step))


def mema_106():
    ax, ay = 20 * cos(rad(-12)), 20 * sin(rad(-12))
    return hypot(ax, 15 - ay)


def mema_107():
    x = _bisect(lambda x: x * tan(rad(62)) - (100 - x) * tan(rad(71)), 0, 100)
    return hypot(x, x * tan(rad(62)))


def mema_108():
    fx, fy = 60 * cos(rad(15)), 60 * sin(rad(15))
    return fx * tan(rad(40)) - fy


def mema_109():
    return _bisect(lambda t: hypot(6 * sin(rad(t)), 6 * cos(rad(t)) - 4) - 5, 1, 179)


def mema_110():
    # Tangent touch points: the radius makes angle a with the line of centres, cos a = (R - r) / C.
    a = acos((250 - 100) / 900)
    return deg(2 * a)


def mema_111():
    return _bisect(lambda x: tan(rad(x)) + 1 / tan(rad(x)) - 4, 1, 45)


def mema_112():
    return 48 * tan(rad(35)) + 48 * tan(rad(20))


def _shoelace(p):
    return abs(sum(p[i - 1][0] * p[i][1] - p[i][0] * p[i - 1][1] for i in range(len(p)))) / 2


def _foot(a, b, c, x, y):
    """Distance from (x, y) to the foot of its perpendicular on ax + by = c."""
    k = (c - a * x - b * y) / (a * a + b * b)
    return hypot(k * a, k * b)


def _slices(area, lo, hi, n=4000):
    """Simpson's rule for a volume from its cross sections."""
    h = (hi - lo) / n
    return h / 3 * sum((1 if i in (0, n) else 4 if i % 2 else 2) * area(lo + i * h) for i in range(n + 1))


def mema_113():
    return abs(complex(14, 8) - complex(2, 3))


def mema_114():
    return (3 * -3 + 2 * 12) / 5


def mema_115():
    return _shoelace([(0, 0), (8, 0), (10, 5), (4, 9), (-1, 4)])


def mema_116():
    # A perpendicular of 2x - 5y = 10 has the form 5x + 2y = k.
    k = 5 * 6 + 2 * 1
    return k / 2


def mema_117():
    return _foot(3, 4, 150, 90, 70)


def mema_118():
    return _foot(6, 8, 45, 10 / 3, 0)


def mema_119():
    d = deg(abs(atan(3) - atan(-0.5)))
    return min(d, 180 - d)


def mema_120():
    f = lambda x, y: 2 * x * x + 2 * y * y - 12 * x + 20 * y + 18
    return _bisect(lambda r: f(3 + r, -5), 0.1, 50)


def mema_121():
    cx, cy = 2, 3
    r = sqrt(12 + cx ** 2 + cy ** 2)
    return _foot(4, 3, 67, cx, cy) - r


def mema_122():
    cx, cy = _solve([[2 * (7 - 1), 0], [2 * (4 - 1), 2 * (8 - 1)]], [49 - 1, 16 + 64 - 2])
    return hypot(cx - 1, cy - 1)


def mema_123():
    a = 0.25 / 0.8 ** 2
    return 1 / (4 * a)


def mema_124():
    a, b, c = _solve([[100, 10, 1], [100, -10, 1], [0, 0, 1]], [0, 0, 6])
    return a * 36 + b * 6 + c


def mema_125():
    # A point of the parabola is as far from the focus (fx, 3) as from the directrix x = 2*2 - fx.
    x = lambda y: (y * y - 6 * y + 25) / 8
    return _bisect(lambda fx: hypot(x(10) - fx, 7) - (x(10) - (4 - fx)), 2.01, 20)


def mema_126():
    a, b = 500 / 2, 400 / 2
    return sqrt(1 - (b / a) ** 2)


def mema_127():
    # String length 2a: from a pin at distance c, the end of the minor axis gives hypot(c, b) = a.
    return 2 * _bisect(lambda c: hypot(c, 400) - 600, 0, 600)


def mema_128():
    return _bisect(lambda x: x ** 2 / 900 - 80 ** 2 / 3600 - 1, 30, 500)


def mema_129():
    x = 1e6
    return sqrt((9 * x * x - 144) / 16) / x


def mema_132():
    return deg(atan2(5 * sqrt(3), -5))


def mema_133():
    n, p = (2, -1, 2), (3, -2, 4)
    k = (1 - sum(a * b for a, b in zip(n, p))) / sum(a * a for a in n)
    return sqrt(sum((k * a) ** 2 for a in n))


def mema_134():
    return _bisect(lambda y: hypot(2, y - 3) - hypot(8, y - 11), -50, 50)


def mema_135():
    return _slices(lambda z: pi * (0.3 + 0.9 * z / 1.8) ** 2, 0, 1.8)


def mema_136():
    return _slices(lambda z: (0.5 + 0.7 * z / 0.9) ** 2, 0, 0.9)


def mema_137():
    slant = hypot(0.48, 0.20)
    return slant * 2 * pi * (0.50 + 0.30) / 2


def mema_138():
    return _slices(lambda z: pi * (2 ** 2 - (z - 2) ** 2), 0, 1.2)


def mema_139():
    # Surface of revolution of a circle: every slice dz of a sphere carries 2*pi*r*dz.
    return _slices(lambda z: 2 * pi * sqrt(1.5 ** 2 - z * z) * (1.5 / sqrt(1.5 ** 2 - z * z)), -0.4, 0.4)


def mema_140():
    return 5 * _slices(lambda z: 2 * sqrt(max(0.0, 1 - (z - 1) ** 2)), 0, 0.5, 200000)


def mema_141():
    R, r = 150, 20
    washer = lambda z: pi * ((R + sqrt(max(0, r * r - z * z))) ** 2 - (R - sqrt(max(0, r * r - z * z))) ** 2)
    return _slices(washer, -r, r, 100000) / 1e6


def mema_142():
    n = 100000
    return sum(90 * sin(pi * (i + 0.5) / n) for i in range(n)) / n


def mema_143():
    a, b, c = _solve([[0, 0, 1], [2.25, 1.5, 1], [9, 3, 1]], [12, 8, 6])
    return _slices(lambda z: a * z * z + b * z + c, 0, 3)


def mema_144():
    R = (46 / 2) / cos(pi / 6)
    return _shoelace([(R * cos(i * pi / 3), R * sin(i * pi / 3)) for i in range(6)])


def mema_145():
    R = 0.25 / sin(pi / 8)
    return _shoelace([(R * cos(i * pi / 4), R * sin(i * pi / 4)) for i in range(8)])


def mema_146():
    return _slices(lambda t: 0.3 * sin(t) * 0.175 * sin(t) * 2, 0, pi)


def mema_147():
    ball = 4 / 3 * pi * 30 ** 3
    return ball / (pi * 1.5 ** 2) / 1000


def mema_148():
    k = _bisect(lambda k: k ** 3 - 2, 1, 2)
    return k * k


def mema_149():
    wall = pi * 3 * 4
    return 2 * (wall + wall + pi * 1.5 ** 2) / 10


def mema_150():
    slant = hypot(300, 400)
    return deg(2 * pi * 300 / slant)


def mema_151():
    return 7850 * 6 * pi * (0.084 ** 2 - 0.077 ** 2)


def mema_152():
    h = sqrt(5 ** 2 - 3 ** 2)
    return _slices(lambda z: (6 * (1 - z / h)) ** 2, 0, h)


def mema_153():
    return pi * 0.6 ** 2 * 3 + 4 / 3 * pi * 0.6 ** 3
