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
    period = 100.4 / 50
    return 1.000 * (2 * pi / period) ** 2


def mema_258():
    swing = sqrt(2 * 9.81 * 0.10)
    return (0.012 + 3.0) * swing / 0.012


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
    rise = 55 - 10
    drum = 200 * (1 + 3 * 24e-6 * rise)
    return 200 - drum / (1 + 950e-6 * rise)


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
    w, L = 6.0, 4.0
    prop = (w * L ** 4 / 8) / (L ** 3 / 3)
    return w * L * L / 2 - prop * L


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
    gamma = 3000 / (100 * 150) / 0.90
    return gamma * 30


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
    area = pi / 4 * 25 ** 2
    force = 350 * area
    stretch = force * 1500 / (area * 200e3)
    return 0.5 * force * stretch / 1000


def mema_306():
    neutral = (500 + 1.0) / 2
    strain = ((neutral + 0.5) - neutral) / neutral
    return 200e3 * strain


def mema_307():
    area = 1.0
    along = 60 * area * sin(rad(30))
    return along / (area / cos(rad(30)))


def mema_308():
    root = sqrt((60 + 20) ** 2 + 4 * 30 ** 2)
    return root / 2


def mema_309():
    parts = [(150, 50, 175), (50, 150, 75)]
    ybar = sum(b * h * y for b, h, y in parts) / sum(b * h for b, h, y in parts)
    i = sum(b * h ** 3 / 12 + b * h * (y - ybar) ** 2 for b, h, y in parts)
    q = 4000 * 150 * 50 * (175 - ybar) / i
    return 900 / q


def mema_313():
    s = 100 * 200 ** 2 / 6
    return 10 * s * 4 / 3000 / 1000


def mema_314():
    stretch = 2.5 * (30 / 360)
    return 200e3 * stretch / 200


def mema_315():
    net = 60e3 / (250 / 2.5)
    return net / 10 + 20


def mema_316():
    r = 8.314 / 30.0
    cv = r / (1.30 - 1)
    return cv + r


def mema_317():
    return (200 + 101.325) / (20 + 273.15) * (80 + 273.15) - 101.325


def mema_318():
    q = 2 * 1.005 * (127 - 27)
    w = 2 * (1.005 - 0.718) * (127 - 27)
    return q - w


def mema_319():
    c = 100 * 0.200 ** 1.25
    v2 = (c / 600) ** (1 / 1.25)
    n = 20000
    dv = (0.200 - v2) / n
    return sum(c / (v2 + (i + 0.5) * dv) ** 1.25 for i in range(n)) * dv


def mema_320():
    t1 = 27 + 273.15
    v_ratio = (100 / 800) ** (1 / 1.4)
    return t1 * v_ratio ** -0.4 - 273.15


def _shoelace(points):
    n = len(points)
    return abs(sum(points[i][0] * points[(i + 1) % n][1] - points[(i + 1) % n][0] * points[i][1] for i in range(n))) / 2


def mema_321():
    return _shoelace([(0.1, 100), (0.1, 500), (0.3, 500), (0.3, 100)])


def mema_322():
    return _shoelace([(0.1, 100), (0.1, 400), (0.4, 100)])


def mema_323():
    heat_out, work_in = 50, 120
    return work_in - heat_out


def mema_324():
    inlet = 3230e3 + 40 ** 2 / 2
    outlet = 2410e3 + 180 ** 2 / 2
    return (3.0 * (inlet - outlet) - 150e3) / 1000


def mema_325():
    total = 3000e3 + 200 ** 2 / 2
    return sqrt(2 * (total - 2800e3))


def mema_326():
    hot, cold = 600 + 273.15, 40 + 273.15
    return 500 - 500 / hot * cold


def mema_327():
    cop = 255.15 / (305.15 - 255.15)
    return 10 / cop


def mema_328():
    from props import saturated
    f, g = saturated(P=200)
    assert abs(504.7 / f.h - 1) < 0.005 and abs(2706.2 / g.h - 1) < 0.005
    return 100 * (2000 - 504.7) / (2706.2 - 504.7)


def mema_329():
    n, t1, t2 = 20000, 293.15, 363.15
    dt = (t2 - t1) / n
    return sum(2 * 4.187 * dt / (t1 + (i + 0.5) * dt) for i in range(n))


def mema_330():
    return sum(q / t for q, t in [(-600, 800), (600, 300)])


def mema_336():
    return (log(500) - log(100)) / (log(0.50) - log(0.15))


def mema_337():
    rho_w, g = 1000, 9.81
    p_level = 13.6 * rho_w * g * 0.200
    return (p_level - rho_w * g * 0.400) / 1000


def _gate(top, length, angle, width, n=20000):
    ds = length / n
    force = moment = 0.0
    for i in range(n):
        depth = top + (i + 0.5) * ds * sin(rad(angle))
        dF = 9.81 * depth * width * ds
        force += dF
        moment += dF * depth
    return force, moment


def mema_338():
    f, m = _gate(1.5, 2.0, 90, 3.0)
    return m / f


def mema_339():
    return _gate(1.0, 3.0, 60, 2.0)[0]


def mema_340():
    f, m = _gate(0.0, 2.0, 90, 1.5)
    return m / 2.0


def mema_341():
    volume = (600 - 400) / 9810
    return 600 / (9810 * volume)


def mema_342():
    return (30 + 8) * 1000 / 1025 / (4.0 * 10)


def mema_343():
    v1, v2 = 0.040 / (pi / 4 * 0.150 ** 2), 0.040 / (pi / 4 * 0.075 ** 2)
    head = 200e3 / 9810 + v1 ** 2 / 19.62 - v2 ** 2 / 19.62
    return head * 9810 / 1000


def mema_344():
    return 0.62 * (pi * 0.025 ** 2) * sqrt(2 * 9.81 * 4.0) * 1000


def mema_345():
    head = (13.6 - 1) * 0.050
    return sqrt(2 * 9.81 * head)


def mema_346():
    return 4 * 0.0080 / (pi * 0.100 * 4.0e-5)


def mema_347():
    tank, hole = pi * 2.0 ** 2 / 4, pi * 0.050 ** 2 / 4
    n = 20000
    dh = 2.0 / n
    return sum(tank * dh / (0.61 * hole * sqrt(2 * 9.81 * (1.0 + (k + 0.5) * dh))) for k in range(n))


def mema_348():
    weight_per_m = 1000 * 9.81 * pi / 4 * 0.001 ** 2
    return 0.072 * pi * 0.001 / weight_per_m * 1000
