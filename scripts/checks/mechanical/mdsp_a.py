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
