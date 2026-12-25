"""Answer checks for mdsp-a: mechanisms from positions and numeric derivatives, stresses from first principles."""
import cmath
from math import pi, sin, cos, tan, asin, atan, atan2, sqrt, radians as rad, degrees as deg, log, log10, exp


def _d(f, t, h=1e-5):
    return (f(t + h) - f(t - h)) / (2 * h)


def _d2(f, t, h=1e-4):
    return (f(t + h) - 2 * f(t) + f(t - h)) / (h * h)


def _max(f, a, b, n=20000):
    return max(f(a + (b - a) * i / n) for i in range(n + 1))


def _slider(r, L, th, e=0.0):
    """Position of the slider of a crank-rod pair, path at height e."""
    return r * cos(th) + sqrt(L * L - (e - r * sin(th)) ** 2)


def _circles(p, rp, q, rq, side):
    """Intersection of two circles (complex centers)."""
    d = abs(q - p)
    a = (rp * rp - rq * rq + d * d) / (2 * d)
    u = (q - p) / d
    return p + a * u + side * sqrt(rp * rp - a * a) * u * 1j


def mdsp_001():
    w = 360 * 2 * pi / 60
    return abs(_d(lambda t: _slider(0.12, 0.45, w * t), rad(45) / w, 1e-7))


def mdsp_002():
    w = 1800 * 2 * pi / 60
    return abs(_d2(lambda t: _slider(0.075, 0.3, w * t), 0.0, 1e-5))


def mdsp_003():
    xs = []
    for i in range(360000):
        xs.append(_slider(100, 280, rad(i / 1000), 80))
    return max(xs) - min(xs)


def mdsp_005():
    b0, c0, d = 100j, 240 + 170j, 300 + 0j
    bc, cd = abs(c0 - b0), abs(c0 - d)

    def angle(t):
        b = 100 * cmath.exp(1j * (pi / 2 + 20 * t))
        pts = [_circles(b, bc, d, cd, s) for s in (1, -1)]
        c = min(pts, key=lambda z: abs(z - c0))
        return cmath.phase(c - d)
    return abs(_d(angle, 0.0, 1e-6))


def mdsp_006():
    pairs = [(i, j) for i in range(6) for j in range(i + 1, 6)]
    return len(pairs) - 7


def mdsp_008():
    freedom = 3 * 6
    for lost in [2] * 8 + [1]:
        freedom -= lost
    return freedom


def mdsp_009():
    # lever angle as the crank turns: fraction of the turn spent swinging each way
    ang = [atan2(240 + 90 * sin(rad(i / 100)), 90 * cos(rad(i / 100))) for i in range(36001)]
    forward = sum(1 for a, b in zip(ang, ang[1:]) if b > a) / 36000
    return max(forward, 1 - forward) / min(forward, 1 - forward)


def mdsp_010():
    cycle = 60 / 40
    cutting = cycle * 1.6 / 2.6
    return 0.3 / cutting * 60


def mdsp_011():
    w = 450 * 2 * pi / 60
    return abs(_d2(lambda t: 0.06 * cos(w * t), rad(35) / w, 1e-5))


def mdsp_012():
    r, v = 1.0, 18.0
    w = v / r
    pos = lambda t: v * t + r * cmath.exp(1j * (pi - w * t))
    return abs(_d(pos, 0.0))


def mdsp_013():
    z = lambda t: 0.4 * cmath.exp(1j * 0.5 * 6 * t * t)
    return abs(_d2(z, 0.5))


def mdsp_014():
    n0, t = 1450 / 60, 35
    steps = 10000
    return sum(n0 * (1 - (i + 0.5) / steps) * t / steps for i in range(steps))


def mdsp_015():
    beta, w = rad(120), 300 * 2 * pi / 60
    s = lambda t: 0.03 / 2 * (1 - cos(pi * w * t / beta))
    return _max(lambda t: _d(s, t), 0, beta / w)


def mdsp_016():
    beta, w = rad(90), 420 * 2 * pi / 60
    s = lambda t: 0.024 * (w * t / beta - sin(2 * pi * w * t / beta) / (2 * pi))
    return _max(lambda t: _d2(s, t), 0, beta / w, 4000)


def mdsp_017():
    # integrate constant acceleration to mid-rise, then constant deceleration
    h, beta = 40, 100
    a = 4 * h / beta ** 2
    y = v = 0.0
    step = 0.001
    for i in range(70000):
        acc = a if (i + 0.5) * step < beta / 2 else -a
        y += v * step + acc * step * step / 2
        v += acc * step
    return y


def _train(*pairs):
    w = 1.0
    for driver, driven in pairs:
        w *= -driver / driven
    return w


def _planet(S, R, ns=None, nr=None, na=None):
    """Willis: solve ns*S + nr*R = na*(S+R) for the missing speed."""
    if na is None:
        return (ns * S + nr * R) / (S + R)
    if nr is None:
        return (na * (S + R) - ns * S) / R
    return (na * (S + R) - nr * R) / S


def mdsp_021():
    total = 0.0
    for beta in (rad(90), rad(120)):
        s = lambda t: 10 * (1 - cos(pi * t / beta))
        total += _max(lambda t: _d(s, t), 0, beta)
    return total


def mdsp_022():
    return abs(1750 * _train((18, 54), (20, 60)))


def mdsp_024():
    for td in range(1, 500):
        if abs(1 / _train((16, 64), (18, td)) - 18) < 1e-9:
            return td


def mdsp_025():
    turns_out = 1 / (3 * 4)               # drum turns per handle turn
    work_out = 6000 * 2 * pi * 0.125 * turns_out
    return work_out / 0.75 / (2 * pi * 0.35)


def mdsp_026():
    return _planet(24, 60, ns=1200, nr=0)


def mdsp_027():
    return _planet(32, 80, ns=0, nr=700)


def mdsp_028():
    return abs(_planet(30, 72, ns=900, na=-200))


def mdsp_029():
    w_in = 1450 * 2 * pi / 60
    w_out = _planet(40, 100, ns=1450, nr=0) * 2 * pi / 60
    assert w_out < w_in
    return 0.97 * 15000 / w_out


def mdsp_030():
    planet = (84 - 36) / 2
    arm = _planet(36, 84, ns=1000, nr=0)
    # ring is fixed: planet rolls inside it
    return abs(arm + (84 / planet) * (0 - arm))


def mdsp_031():
    for td in range(1, 400):
        if 3 * (24 + 72) == 4 * (16 + td):
            return abs(1 / _train((24, 72), (16, td)))


def mdsp_033():
    n = 6
    centre = 1 / sin(pi / n)                # crank radius 1
    engaged = 2 * atan(centre * cos(pi / n))
    return (1 - engaged / (2 * pi)) * 60 / 40


def mdsp_034():
    link, F = 1.0, 500
    half_span = lambda h: sqrt(link * link - h * h)
    h = sin(rad(6))
    # virtual work: F dh = P d(AC), AC = 2 half_span
    return F / abs(_d(lambda x: 2 * half_span(x), h, 1e-7))


def mdsp_035():
    return pi * 2.5 * 20 * 45 / 60


def mdsp_036():
    z = lambda t: (0.25 + 1.5 * t) * cmath.exp(1j * 8 * t)
    return abs(_d2(z, 0.0))


def _principal(sx, sy, t):
    """Largest and smallest normal stress found by sweeping the plane angle."""
    vals = [sx * cos(a) ** 2 + sy * sin(a) ** 2 + 2 * t * sin(a) * cos(a) for a in (pi * i / 200000 for i in range(200000))]
    return max(vals), min(vals)


def _solve(f, lo, hi):
    flo = f(lo)
    for _ in range(200):
        mid = (lo + hi) / 2
        if (f(mid) > 0) == (flo > 0):
            lo, flo = mid, f(mid)
        else:
            hi = mid
    return (lo + hi) / 2


def mdsp_037():
    area, inertia = 80 * 16, 16 * 80 ** 3 / 12
    return 60000 / area + 60000 * 25 * 40 / inertia


def mdsp_038():
    inertia = 12 * 40 ** 3 / 12
    inner = 9000 / (12 * 40) + 9000 * 110 * 20 / inertia
    outer = 9000 / (12 * 40) - 9000 * 110 * 20 / inertia
    return -min(inner, outer)


def mdsp_039():
    d = 45
    I, J = pi * d ** 4 / 64, pi * d ** 4 / 32
    hi, lo = _principal(600e3 * d / 2 / I, 0, 900e3 * d / 2 / J)
    return (hi - lo) / 2


def mdsp_040():
    d = 50
    s1, s2 = _principal(1.1e6 * (d / 2) / (pi * d ** 4 / 64), 0, 1.4e6 * (d / 2) / (pi * d ** 4 / 32))
    return 420 / sqrt(((s1 - s2) ** 2 + s2 ** 2 + s1 ** 2) / 2)


def mdsp_041():
    return _principal(90, 30, 40)[0]


def mdsp_042():
    twist = lambda T, L, d: T * L / (pi * d ** 4 / 32)
    return _solve(lambda TA: twist(TA, 400, 60) - twist(3 - TA, 600, 40), 0, 3)


def mdsp_043():
    do = 1.0
    di = 0.6
    solid = sqrt(do * do - di * di)
    T = lambda o, i: pi * (o ** 4 - i ** 4) / 32 / (o / 2)
    return T(do, di) / T(solid, 0)


def mdsp_044():
    G = 80000
    total = 0
    for torque, L, d in [(500e3 + 300e3, 500, 50), (300e3, 700, 35)]:
        total += torque * L / (G * pi * d ** 4 / 32)
    return deg(total)


def mdsp_045():
    area = pi * 20 ** 2 / 4
    return min(2 * area * 70, 20 * 20 * 130, 2 * 20 * 8 * 130) / 1000


def mdsp_046():
    free = 1500 * 12e-6 * 60
    return _solve(lambda s: free - s * 1500 / 200e3 - 0.4, 0, 1000)


def mdsp_047():
    F = _solve(lambda F: F * 300 / (250 * 200e3) + F * 300 / (600 * 100e3) - 1.5 * 0.25, 0, 1e6)
    return F / 250


def mdsp_048():
    stress = lambda N: 7200 * (N * 2 * pi / 60 * 0.9) ** 2
    return _solve(lambda N: stress(N) - 14e6, 1, 5000)


def mdsp_049():
    k = 600 * 200e3 / 1200
    x = _solve(lambda x: k * x * x / 2 - 400 * (50 + x), 0.01, 10)
    return k * x / 600


def mdsp_050():
    return 2.45 * 30000 / (90 * 10 - 18 * 10)


def mdsp_051():
    d = 50
    area, inertia = pi * d * d / 4, pi * d ** 4 / 64
    r = sqrt(inertia / area)
    sl = 900 / r
    euler = pi ** 2 * 200e3 / sl ** 2
    johnson = 350 - (350 * sl / (2 * pi)) ** 2 / 200e3
    return (johnson if euler > 175 else euler) * area / 1000


def mdsp_052():
    cap = lambda d: pi ** 2 * 200e3 * (pi * d ** 4 / 64) / (2 * 800) ** 2
    return _solve(lambda d: cap(d) - 3 * 15000, 1, 200)


def mdsp_053():
    loads = [pi ** 2 * 200e3 * (b * h ** 3 / 12) / (K * 1500) ** 2 for b, h, K in [(30, 70, 1.0), (70, 30, 0.5)]]
    return min(loads) / 1000


def mdsp_054():
    return 80 * (1.0 * 1500) ** 2 / (0.5 * 1500) ** 2


def mdsp_055():
    return _solve(lambda s: pi ** 2 * 200e3 / s ** 2 - 290 / 2, 10, 1000)


def mdsp_056():
    hi, lo = 90000 / 600, 30000 / 600
    # factor by which the working stresses can all be scaled up before reaching the line
    return _solve(lambda n: n * (hi + lo) / 2 / 380 + n * 1.6 * (hi - lo) / 2 / 220 - 1, 0.01, 100)


def mdsp_057():
    return _solve(lambda a: 150 / 620 + a / 250 - 1 / 1.8, -500, 500)


def mdsp_058():
    def excess(d):
        area = pi * d * d / 4
        hi, lo = 120000 / area, -40000 / area
        return (hi + lo) / 2 / 420 + 1.4 * (hi - lo) / 2 / 180 - 1 / 2
    return _solve(excess, 1, 500)


def mdsp_059():
    d = 40
    bend = 500e3 * (d / 2) / (pi * d ** 4 / 64)
    shear = 700e3 * (d / 2) / (pi * d ** 4 / 32)
    mean = sqrt(3 * shear ** 2)
    alt = 1.8 * bend
    return _solve(lambda n: n * mean / 500 + n * alt / 240 - 1, 0.01, 100)


def mdsp_060():
    return 2.2 * 0.8 + (1 - 0.8)


def mdsp_061():
    value = 650 / 2
    for factor in (0.8, 0.85, 0.78):
        value *= factor
    return value


def mdsp_062():
    x1, y1, x2, y2 = 3, log10(520), 6, log10(250)
    x = _solve(lambda n: y1 + (y2 - y1) * (n - x1) / (x2 - x1) - log10(340), 3, 6)
    return 10 ** x


def mdsp_063():
    used = 20000 / 1e5 + 150000 / 5e5
    return _solve(lambda n: used + n / 2e6 - 1, 0, 2e6)
