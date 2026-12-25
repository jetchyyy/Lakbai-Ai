from math import asin, atan, ceil, cos, degrees, hypot, pi, radians, sin, sqrt, tan


def _screw_torque(f_load, dm, lead, f, sec=1.0):
    return f_load * dm / 2 * (lead + pi * f * dm * sec) / (pi * dm - f * lead * sec)


def mdsp_145():
    load, dm, lead, f, fc, dc = 20000, 36, 8, 0.12, 0.08, 60
    return (_screw_torque(load, dm, lead, f) + fc * load * dc / 2) / 1000


def mdsp_146():
    pitch, starts, dm = 6, 2, 27
    return starts * pitch / (pi * dm)


def mdsp_147():
    dm, lead, f = 22, 5, 0.15
    torque_per_newton = _screw_torque(1, dm, lead, f, 1 / cos(radians(14.5)))
    return 100 * lead / (2 * pi * torque_per_newton)


def mdsp_148():
    preload, d, k = 60e3, 16e-3, 0.20
    return k * preload * d


def mdsp_149():
    torque, d, p = 300e3, 20, 2.5
    preload = torque / (0.20 * d)
    return preload / (pi / 4 * (d - 0.9382 * p) ** 2)


def mdsp_150():
    preload, c = 45, 0.25
    members_share = 1 - c
    return preload / members_share


def mdsp_151():
    p, t, d = 60, 10, 20
    weakest = min(80 * pi * d**2 / 4, 160 * d * t, 100 * (p - d) * t)
    return 100 * weakest / (100 * p * t)


def mdsp_152():
    p, t, d, n = 90, 16, 23, 2
    shear = n * 2 * 90 * pi * d**2 / 4
    bearing = n * 180 * d * t
    tear = 110 * (p - d) * t
    return min(shear, bearing, tear) / 1000


def mdsp_153():
    load, h, tau = 120e3, 8, 96
    per_mm_each = 0.707 * h * tau
    return load / (2 * per_mm_each)


def mdsp_154():
    load, leg, cg, h, tau = 250e3, 100, 36, 8, 110
    total = load / (0.707 * h * tau)
    # moments about the toe weld line
    return total * (leg - cg) / leg


def mdsp_155():
    length, h, load, e = 100, 160, 25000, 250
    n = 4000
    pts = [(-length / 2 + length * (i + 0.5) / n, y) for i in range(n) for y in (-h / 2, h / 2)]
    ds = length / n
    j = sum((x * x + y * y) * ds for x, y in pts)
    m = load * e
    direct = load / (2 * length)
    ends = [(x, y) for x in (-length / 2, length / 2) for y in (-h / 2, h / 2)]
    return max(hypot(m * y / j, -direct - m * x / j) for x, y in ends)


def mdsp_156():
    load, e, d = 18000, 300, 16
    bolts = [(x, y) for x in (-75, 75) for y in (-50, 50)]
    j = sum(x * x + y * y for x, y in bolts)
    m = load * e
    worst = max(hypot(m * y / j, -load / 4 - m * x / j) for x, y in bolts)
    return worst / (pi * d**2 / 4)


def mdsp_157():
    torque, d, h = 4e6, 80, 6
    force = torque / (d / 2)
    return force / (pi * d * 0.707 * h)


def mdsp_162():
    p, dia, d, n, allow = 250, 10, 0.75, 10, 8000
    area = pi / 4 * (d - 0.9743 / n) ** 2
    return ceil(p * pi * dia**2 / 4 / (allow * area))


def mdsp_163():
    d, n = 2.5, 300
    return d**3 * n / 80


def mdsp_164():
    hp, rpm = 30, 250
    need = (53.5 * hp / rpm) ** (1 / 3)
    return min(s for s in (1 + 11 / 16, 1 + 15 / 16, 2 + 3 / 16, 2 + 11 / 16) if s >= need)


def mdsp_165():
    allow = 0.75 * min(0.30 * 380, 0.18 * 600)
    combined = hypot(1.5 * 600e3, 1.0 * 900e3)
    return (16 * combined / (pi * allow)) ** (1 / 3)


def mdsp_166():
    return 0.75 * min(0.30 * 448, 0.18 * 621)


def mdsp_167():
    # net torque in each span of B-fed shaft: A | B | C | D
    pulleys = (-20, 75, -30, -25)
    worst = max(abs(sum(pulleys[: i + 1])) for i in range(3))
    torque = worst * 1000 / (2 * pi * 300 / 60)
    return torque * 0.030 / (pi * 0.060**4 / 32) / 1e6


def mdsp_168():
    k = 0.6
    outer = (1 / (1 - k**4)) ** (1 / 3)
    return 100 * (1 - outer**2 * (1 - k**2))


def mdsp_169():
    torque = 9550 * 60 / 250 * 1000
    d = 30.0
    while 16 * torque / (pi * d**3) > 55 or degrees(torque * 20 * d / (80e3 * pi * d**4 / 32)) > 1:
        d += 0.001
    return d


def mdsp_170():
    torque = 9550 * 45 / 300 * 1000
    force = torque / 30
    return max(force / (60 * 16), force / (130 * 11 / 2))


def mdsp_171():
    force = 600e3 / 25
    return force / (12 * 70)


def mdsp_172():
    radius, b, h, length = 22.5, 14, 9, 60
    return min(70 * b * length, 140 * h / 2 * length) * radius / 1e6


def mdsp_173():
    force = 2.5e6 / 80
    area = force / (6 * 45)
    return sqrt(4 * area / pi)


def mdsp_174():
    torque = 9550 * 75 / 240 * 1000
    per_bolt = pi * 12**2 / 4 * 40 * 90
    return ceil(torque / per_bolt)


def mdsp_175():
    delta = 0.08 / 1000
    omega = sqrt(9.81 / delta)
    return omega * 60 / (2 * pi)


def mdsp_176():
    beta, n1 = radians(25), 600
    speeds = [n1 * cos(beta) / (1 - (sin(beta) * cos(radians(t / 10))) ** 2) for t in range(3600)]
    return max(speeds) - min(speeds)


def mdsp_181():
    return 180 / ((24 + 66) / 2)


def mdsp_182():
    teeth, rpm = 30, 1750
    return teeth * (rpm / 60)


def mdsp_183():
    module = 25.4 / 8
    return pi * module


def mdsp_184():
    total = 2 * 250 / 5
    return total / (3 + 1)


def mdsp_185():
    return 4 * 72 / 2 - 4 * 18 / 2


def _tangential(power_kw, rpm, diameter_m):
    return 9550 * power_kw / rpm / (diameter_m / 2)


def mdsp_186():
    return _tangential(15, 1200, 4 * 24 / 1000) * sin(radians(20)) / cos(radians(20))


def mdsp_187():
    tangential = 450 / 0.15
    total = hypot(tangential, tangential * tan(radians(20)))
    return total * 200 / (300 + 200)


def mdsp_188():
    feet_per_second = 900 / 60 * pi * 8 / 12
    return 500 * feet_per_second / 550


def mdsp_189():
    return 1.25 * 3200 / (138 * 4 * 0.337)


def mdsp_190():
    v = 900 / 60 * pi * 5 * 20 / 1000
    static = 170 * 50 * 5 * 0.32
    return static * 6 / (6 + v) * v / 1000


def mdsp_191():
    return min(170 * 0.309, 100 * 0.410) * 40 * 4


def mdsp_192():
    ft, v, b, c = 1200, 1500, 2, 1600
    total = b * c + ft
    return ft + 1 / (1 / total + 1 / (0.05 * v * sqrt(total)))


def mdsp_193():
    q = 2 * 60 / (60 + 20)
    return 4 * 2 * q * 180


def mdsp_194():
    m, phi = 4, radians(20)
    r1, r2 = m * 20 / 2, m * 40 / 2
    path = sum(sqrt((r + m) ** 2 - (r * cos(phi)) ** 2) - r * sin(phi) for r in (r1, r2))
    return path / (2 * pi * r1 * cos(phi) / 20)


def mdsp_195():
    return ceil(2 * 1 / sin(radians(20)) ** 2)


def mdsp_196():
    sun_radius = 3 * 24 / 2 / 1000
    return 180 / sun_radius / 3


def mdsp_197():
    return _tangential(20, 1500, 0.120) * tan(radians(23))


def mdsp_198():
    psi, phi_n, ft = radians(30), radians(20), 2400
    transverse = atan(tan(phi_n) / cos(psi))
    return ft * tan(transverse)


def mdsp_199():
    return 24 / cos(radians(25)) ** 3


def mdsp_200():
    transverse = 3 / cos(radians(20))
    return transverse * 25 / 2 + transverse * 75 / 2


def mdsp_201():
    return degrees(atan(18 / 45))


def mdsp_202():
    return hypot(6 * 18 / 2, 6 * 48 / 2) / 3


def mdsp_203():
    gamma = atan(20 / 50)
    return 2000 * tan(radians(20)) * sin(gamma)


def mdsp_204():
    return 16 / cos(atan(16 / 48))


def mdsp_205():
    return degrees(atan(3 * 15.7 / (pi * 60)))


def mdsp_206():
    lam, phi_n, f = radians(15), radians(20), 0.10
    # work out / work in, per unit normal force on the thread
    out = (cos(phi_n) * cos(lam) - f * sin(lam)) * sin(lam)
    inp = (cos(phi_n) * sin(lam) + f * cos(lam)) * cos(lam)
    return 100 * out / inp


def mdsp_207():
    return cos(radians(14.5)) * 12.5 / (pi * 75)


def mdsp_208():
    motor = 9550 * 2 / 1450
    return motor * (40 / 2) * 0.72


def mdsp_209():
    return 80 / 2 + 6 * 50 / 2


def mdsp_215():
    torque = 40
    for driver, driven in ((20, 60), (18, 72)):
        torque *= driven / driver * 0.97
    return torque
