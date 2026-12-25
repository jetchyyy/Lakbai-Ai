"""Answer checks for mema-c."""
from math import log, exp, sqrt, log10

R_U = 8.314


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


def mema_155():
    return ((1 + 0.24 / 4) ** 4 - 1) * 100


def mema_156():
    return _bisect(lambda t: exp(0.08 * t) - 3, 1, 100)


def mema_157():
    return 12 * _bisect(lambda i: (1 + i) ** 12 - 1.30, 0, 0.1) * 100


def mema_158():
    got = 250000 * (1 - 0.12)
    return (250000 - got) / got * 100


def mema_159():
    bal = lambda a: __import__("functools").reduce(lambda b, _: b * 1.01 - a, range(60), 3e6)
    return _bisect(bal, 1000, 500000)


def mema_160():
    a = 1.8e6 * 0.01 / (1 - 1.01 ** -36)
    b = 1.8e6
    for _ in range(15):
        b = b * 1.01 - a
    return b


def mema_161():
    a = 600000 * 0.015 / (1 - 1.015 ** -24)
    b = 600000
    for _ in range(9):
        part = a - 0.015 * b
        b -= part
    return part


def mema_162():
    return sum(45000 / 1.025 ** k for k in range(24))


def mema_163():
    return sum(200000 / 1.1 ** y for y in range(4, 11))


def mema_164():
    return sum(120000 / 1.08 ** y for y in range(1, 1500)) + sum(500000 / 1.08 ** y for y in range(5, 1500, 5))


def mema_165():
    pw = 400000 + sum(350000 / 1.1 ** y for y in range(8, 2000, 8))
    return pw + sum(30000 / 1.1 ** y for y in range(1, 2000))


def mema_166():
    return sum((60000 + 15000 * (y - 1)) / 1.12 ** y for y in range(1, 7))


def mema_167():
    return sum(500000 * 1.06 ** (y - 1) / 1.1 ** y for y in range(1, 9))


def mema_168():
    return 900000 / sum(1.07 ** k for k in range(6))


def mema_169():
    f, n = 0.0, 0
    while f < 400000:
        f = f * 1.006 + 8000
        n += 1
    return n


def mema_170():
    return (100000 / 1.1 ** 2 + 150000 / 1.1 ** 5) * 1.1 ** 3


def mema_171():
    bv = 1200000
    for _ in range(6):
        bv -= (1200000 - 200000) / 10
    return bv


def mema_172():
    d = 720000 / sum(1.08 ** k for k in range(8))
    fund = 0
    for _ in range(4):
        fund = fund * 1.08 + d
    return 800000 - fund


def mema_173():
    digits = list(range(8, 0, -1))
    return (650000 - 50000) * digits[2] / sum(digits)


def mema_174():
    ratio = _bisect(lambda x: x ** 10 - 0.1, 0.1, 1.0)
    bv = 1e6
    for _ in range(4):
        bv *= ratio
    return bv


def mema_175():
    bv = 500000
    for _ in range(3):
        bv -= bv * 2 / 8
    return bv


def mema_176():
    rate = (900000 - 60000) / 420000
    return 900000 - rate * 70000 - rate * 90000


def mema_177():
    sl = 420000 - 2 * (378000 / 6)
    syd = 420000 - 378000 * sum((6, 5)) / sum(range(1, 7))
    return sl - syd


def mema_178():
    def ac(fc, om, sv, n):
        pw = fc + sum(om / 1.12 ** y for y in range(1, n + 1)) - sv / 1.12 ** n
        return pw / sum(1 / 1.12 ** y for y in range(1, n + 1))
    return ac(350000, 90000, 30000, 6) - ac(600000, 55000, 60000, 12)


def mema_179():
    flows = {y: 120000 for y in range(1, 9)}
    flows[4] += 100000
    flows[8] -= 90000
    return 750000 + sum(v / 1.1 ** y for y, v in flows.items())


def mema_180():
    d = 1800000 / sum(1.08 ** k for k in range(10))
    return (720000 - 310000 - d) / 2000000 * 100


def mema_181():
    left, t = 500000, 0
    for s in (120000, 150000, 180000, 200000):
        if s >= left:
            return t + left / s
        left -= s
        t += 1


def mema_182():
    pwf = sum(1.08 ** -y for y in range(1, 21))
    return (1100000 - 100000) * pwf / (5000000 + 200000 * pwf)


def mema_183():
    pw = 60000 + sum(70000 / 1.1 ** y for y in range(1, 5)) - 10000 / 1.1 ** 4
    return pw / sum(1.1 ** -y for y in range(1, 5))


def mema_184():
    q = 0
    while 420 * q < 1200000 + 180 * q:
        q += 1
    return q


def mema_185():
    q = 0
    while (450 * q - 900000) * 0.75 < 450000:
        q += 1
    return q


def mema_186():
    return _bisect(lambda q: (3000 + 45 * q) - (15000 + 15 * q), 0, 5000)


def mema_187():
    om, res = (60000, 80000, 150000), (280000, 200000, 140000)
    best = []
    for n in (1, 2, 3):
        pw = 400000 + sum(om[k] / 1.1 ** (k + 1) for k in range(n)) - res[n - 1] / 1.1 ** n
        best.append(pw / sum(1.1 ** -y for y in range(1, n + 1)))
    return min(best)


def mema_188():
    price = 500000
    for _ in range(6):
        price *= 1.08
    for _ in range(6):
        price /= 1.14
    return price


def mema_189():
    quick = 200000 + 300000
    return quick / 400000


def mema_192():
    return sum(100000 / 1.12 ** y for y in range(1, 9)) + 1000000 / 1.12 ** 8


def mema_193():
    d = 1500000 / 5
    bt = 500000 - 100000
    return bt - 0.25 * (bt - d)


def mema_194():
    movers = {"engine 1": 150, "standby engine": 150, "motors": 60}
    return sum(movers.values())


def mema_196():
    shifts = 3
    return 1 + (shifts - 1)


def mema_199():
    hp = {19: 0.95, 46: 0.46}     # heating surface: m2 per boiler hp
    return sum(area / per for area, per in hp.items())


def mema_200():
    hours = 330 * 24
    return _bisect(lambda kw: kw * hours - 4_000_000, 0, 10000)


def mema_207():
    return 8 + 8 / 4


def mema_208():
    z, a, charge = 26, 56, 3
    return (a - z) + (z - charge)


def mema_209():
    return _bisect(lambda x: 62.93 * x + 64.93 * (1 - x) - 63.55, 0, 1) * 100


def mema_212():
    moles = 11.0 / (12.0 + 2 * 16.0)
    return moles * 6.022e23 / 1e23


def mema_213():
    c, h, o = 40.0 / 12.0, 6.7 / 1.01, 53.3 / 16.0
    emp = 12.0 + round(h / c) * 1.01 + round(o / c) * 16.0
    return round(h / c) * round(180 / emp)


def mema_214():
    c = 8.80 / 44.0 * 1
    h = 4.50 / 18.0 * 2
    return h / c


def mema_215():
    oxide = 0.70 * 500
    return oxide * (2 * 55.85) / (2 * 55.85 + 3 * 16.00)


def mema_216():
    p = 1200 + 101.325
    R = 8.314 / 28.0
    return p * 0.500 / (R * (27 + 273.15))


def mema_217():
    T = 27 + 273.15
    vm = 8.314 * T / 101.325
    return 1.96 * vm


def mema_218():
    n_over = 100 * 2.0 / 300.15
    return n_over * 400.15 / 0.50


def mema_219():
    p_h2 = 101.3 - 3.6
    n = p_h2 * 1000 * 0.000500 / (8.314 * 300.15)
    return n * 2.016 * 1000


def mema_220():
    return _bisect(lambda m: sqrt(16 / m) - 0.5, 1, 500)


def mema_221():
    atoms = 8 * 2 + 18 / 2 * 1
    return atoms / 2


def mema_222():
    kmol = 100 / 170.3
    return kmol * 12 * 44.0


def mema_223():
    nh3, o2 = 68 / 17.0, 128 / 32.0
    extent = min(nh3 / 4, o2 / 5)
    return 4 * extent * 30.0


def mema_224():
    theory = 50 / 100.1 * 56.1
    return 24 / theory * 100


def mema_225():
    mol = 250 / 100.1
    return mol * 22.414


def mema_226():
    products = 3 * -393.5 + 4 * -285.8
    reactants = -103.8
    return products - reactants


def mema_227():
    full, co_burn = -393.5, -283.0
    return full - co_burn


def mema_228():
    kmol = 8.00 / 16.04
    return kmol * 890


def mema_231():
    moles = 29.22 / 58.44
    return moles / (250 / 1000)


def mema_232():
    return _bisect(lambda v: 12 * v - 1.5 * 5.0, 0, 5)


def mema_233():
    mmol_oh = 30.0 * 0.200
    return mmol_oh / 2 / 25.0


def mema_234():
    h = 1e-14 / 0.004
    return -log10(h)


def mema_235():
    excess = 0.100 * 0.10 - 0.080 * 0.10
    return -log10(excess / (0.100 + 0.080))


def mema_236():
    mmol = 80 / 40.08 + 24.3 / 24.31
    return mmol * 100.09


def mema_237():
    kmol = 324 * 500 / 1e6 / 162.1 * 1000
    return kmol * 74.09


def mema_238():
    capacity = 200 * 1.5                  # equivalents
    grams = capacity * 100.09 / 2
    return grams / 250                    # 250 mg/L = 250 g/m3


def mema_239():
    electrons = 15 * 40 * 60 / 96485
    return electrons / 2 * 63.55


def mema_240():
    grams = 8900 * 0.20 * 0.050e-3 * 1000
    coulombs = grams / 58.69 * 2 * 96485
    return coulombs / (0.95 * 40) / 60


def mema_242():
    charge = 0.15 * 10 * 8760 * 3600
    grams = charge / 96485 / 2 * 24.31
    return grams / 0.50 / 1000


def mema_243():
    cathode, anode = 0.34, -0.76
    return cathode - anode


def mema_244():
    molality = 12 / 1.86
    return molality * 8.0 * 62.07 / 1000


def mema_245():
    lam = log(2) / 73.8
    return 50 * exp(-lam * 200)


def mema_246():
    moles_per_year = 25e-6 * 8760 * 3600 / (2 * 96485)     # per cm2
    cm_per_year = moles_per_year * 55.85 / 7.87
    return 0.30 / cm_per_year


def mema_247():
    z = 92
    for step in ("a", "a", "a", "b", "b"):
        z += -2 if step == "a" else 1
    return z


def mema_248():
    dm = 2 * (1.007825 + 1.008665) - 4.002602
    return dm * 931.5 / 4
