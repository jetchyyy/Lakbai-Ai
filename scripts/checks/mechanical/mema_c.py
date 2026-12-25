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
    working = 12.5
    return working * 6 / 5


def mema_200():
    test = 20 + 20 / 2
    return test + test * 6 / 100


def mema_207():
    return 8 + 8 / 4
