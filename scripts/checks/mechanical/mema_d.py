"""Answer checks for mema-d."""
from math import pi, sqrt, sin, cos, tan, asin, atan, log, log10, exp, radians as rad, degrees as deg


def mema_250():
    lam = 1.50 / (6 - 1)
    return 40 * lam


def mema_251():
    mu = 3.6e-3 / 1.2
    return sqrt(270 / mu) / (2 * 1.2)


def mema_252():
    lam = 2.0 / (4 / 2)
    return 5.0e-3 * (100 * lam) ** 2


def mema_253():
    return 450 * 2 * (0.560 - 0.180)


def mema_254():
    for f in (256 - 4, 256 + 4):
        if abs(f + 0.1 - 256) > abs(f - 256):
            return f


def mema_256():
    return 10 * log10(2.0e-5 / 1e-12)


def mema_257():
    intensity = 10 ** (92 / 10) * (2.0 / 10) ** 2
    return 10 * log10(intensity)


def mema_258():
    return 10 * log10(6 * 10 ** (82 / 10))


def mema_259():
    wavelength = (343 - 60) / 500
    return 343 / wavelength


def mema_260():
    f, c, u = 40000, 343, 10
    at_plate = f * (c + u) / c
    back = at_plate * c / (c - u)
    return back - f


def mema_261():
    return (331 + 0.6 * 30) * 0.80 / 2


def mema_262():
    return 25 + (200.00 + 0.05 - 199.80) / (199.80 * 12e-6)


def mema_264():
    cs, co = 2.0 * 0.46, 10 * 2.0
    return (cs * 600 + co * 30) / (cs + co)


def mema_265():
    q = 0.50 * 2.1 * (0 - 10) + 3.0 * 4.187 * 40 - 0.50 * 334
    return q / (3.5 * 4.187)


def mema_266():
    return 50 * 4.187 * (80 - 25) / (2257 + 4.187 * (100 - 80))


def mema_267():
    return 30 * 4.187 * (75 - 20) / (2.0 * 0.85) / 60


def mema_268():
    return deg(asin(1.00 * sin(rad(50)) / 1.52))


def mema_269():
    return deg(asin(1.33 / 1.50))


def mema_270():
    f = 40 / 2
    return f * 30 / (30 - f)


def mema_271():
    do = 80 / (1 + 3)
    di = 3 * do
    return do * di / (do + di)


def mema_272():
    r = sqrt(3.0 ** 2 + 4.0 ** 2)
    return 1200 / r ** 2 * (3.0 / r)


def mema_274():
    rp = 1 / (1 / 6 + 1 / 12)
    total = 24 / (4 + rp)
    return total * rp / 12


def mema_275():
    r = (12.6 - 9.6) / 150
    return 12.6 - 60 * r


def mema_276():
    r = 230 ** 2 / 1000
    return 230 ** 2 / (2 * r)


def mema_277():
    q = (4.0e-6 + -6.0e-6) / 2
    return 8.99e9 * q * q / 0.30 ** 2


def mema_278():
    q = 90 / (1 / 6 + 1 / 3)
    return q / 3


def mema_279():
    return 0.80 * 25 * 0.40 * sin(rad(30))


def mema_280():
    return 200 * (0.60 - 0.10) * 50e-4 / 20e-3


def mema_281():
    return 230 / abs(complex(20, 2 * pi * 60 * 0.10))


def mema_285():
    return 45e3 * 2.5 / (pi / 4 * 0.020 ** 2 * 200e9) * 1000


def mema_286():
    applied = [(40e3 - 10e3, 600, 500), (40e3, 400, 250)]
    return sum(p * length / (a * 200e3) for p, length, a in applied)


def mema_287():
    strain = 200e3 / (pi / 4 * 0.050 ** 2) / 200e9
    return 0.30 * strain * 50


def mema_288():
    blocked = 17e-6 * 80 * 1.0 - 0.50e-3
    return 110e3 * blocked / 1.0


def mema_289():
    ks, ka = 500 * 200e3, 1000 * 70e3
    return 120e3 * ks / (ks + ka) / 500


def mema_290():
    k_moment = 1 * 1.0 ** 2 + 1 * 2.0 ** 2
    theta = 30 * 3.0 / k_moment
    return theta * 2.0


def mema_291():
    return 30e3 / 2 / (pi / 4 * 16 ** 2)


def mema_292():
    return 320 * (pi * 25) * 8 / 1000


def mema_293():
    j = pi * 50 ** 4 / 32
    return 1.2e6 * 25 / j


def mema_294():
    torque = 30e3 / (300 * 2 * pi / 60)
    j = pi * 0.060 ** 4 / 32
    return deg(torque * 2.0 / (j * 80e9))


def mema_295():
    j = pi * (80 ** 4 - 60 ** 4) / 32
    return 60 * j / 40 / 1e6


def _moment(x, reactions, points, udls):
    m = sum(r * (x - a) for a, r in reactions if a <= x)
    m -= sum(p * (x - a) for a, p in points if a <= x)
    for a, b, w in udls:
        if x > a:
            end = min(x, b)
            m -= w * (end - a) * (x - (a + end) / 2)
    return m


def mema_296():
    rb = (4 * 6 * 3 + 12 * 4.5) / 6
    ra = 4 * 6 + 12 - rb
    return max(_moment(i / 1000, [(0, ra)], [(4.5, 12)], [(0, 6, 4)]) for i in range(6001))


def mema_297():
    return 5 * 2 + (3 * 2) * 1


def mema_298():
    rb = (10 * 6 + 6 * 4 * 2) / 4
    ra = 10 + 24 - rb
    return max(abs(_moment(i / 1000, [(0, ra), (4, rb)], [(6, 10)], [(0, 4, 6)])) for i in range(6001))


def mema_299():
    i = 100 * 200 ** 3 / 12
    return 24e6 * 100 / i


def mema_300():
    r = 8 * 5 / 2
    m = r * 2.5 - 8 * 2.5 ** 2 / 2
    return m * 1e6 / 120


def mema_301():
    i = 0.050 * 0.010 ** 3 / 12
    return 100 * 0.5 ** 3 / (3 * 200e9 * i) * 1000


def mema_302():
    b, h, v = 50, 150, 36e3
    q = b * (h / 2) * (h / 4)
    return v * q / (b * h ** 3 / 12 * b)


def mema_303():
    parts = [(120, 20, 130), (20, 120, 60)]
    ybar = sum(b * h * y for b, h, y in parts) / sum(b * h for b, h, y in parts)
    i = sum(b * h ** 3 / 12 + b * h * (y - ybar) ** 2 for b, h, y in parts)
    q = 20 * ybar * ybar / 2
    return 20e3 * q / (i * 20)


def mema_304():
    return 1.5 * (1200 / 2) / (100 * 0.85)


def mema_306():
    a = 100 * 150
    i = 100 * 150 ** 3 / 12
    return 90e3 / a + 90e3 * 30 * 75 / i


def mema_307():
    return max((80 + 20 + s * sqrt((80 - 20) ** 2 + 4 * 40 ** 2)) / 2 for s in (1, -1))


def mema_308():
    root = sqrt((60 + 20) ** 2 + 4 * 30 ** 2)
    return root / 2


def mema_309():
    z = pi * 40 ** 3 / 32
    sigma, tau = 600e3 / z, 800e3 / (2 * z)
    return sqrt((sigma / 2) ** 2 + tau ** 2)


def mema_313():
    s = 100 * 200 ** 2 / 6
    return 10 * s * 4 / 3000 / 1000


def mema_314():
    stretch = 2.5 * (30 / 360)
    return 200e3 * stretch / 200


def mema_315():
    net = 60e3 / (250 / 2.5)
    return net / 10 + 20
