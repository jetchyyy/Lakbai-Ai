"""Answer checks for ESAS part D (engineering economy, technopreneurship and project management)."""
from math import ceil, erf, exp, log, sqrt


def _bisect(f, a, b):
    fa = f(a)
    for _ in range(200):
        m = (a + b) / 2
        if (f(m) > 0) == (fa > 0):
            a, fa = m, f(m)
        else:
            b = m
    return (a + b) / 2


def _pv(rate, flows):
    """Present worth of flows[t] at time t (periods)."""
    return sum(f / (1 + rate) ** t for t, f in enumerate(flows))


def _crf(i, n):
    return i / (1 - (1 + i) ** -n)


def esas_241():
    return min((1 + 0.1190 / 12) ** 12, (1 + 0.1240 / 2) ** 2, exp(0.1125)) * 100 - 100


def esas_242():
    return 250_000 * 0.09 * 125 * (1 / 360 - 1 / 365)


def esas_243():
    return _bisect(lambda t: 400_000 * 1.02 ** (4 * t) - 1_000_000, 1, 40)


def esas_244():
    return _bisect(lambda r: exp(r) - 1.105, 0, 1) * 100


def esas_245():
    face, rate = 300_000, 0.12
    received = face - face * rate
    return (face / received - 1) * 100


def esas_246():
    return _pv(0.10, [0, 0, 80_000, 0, 0, 120_000]) * 1.10 ** 3


def esas_247():
    return 1_200_000 / _pv(0.01, [0] + [1] * 60)


def esas_248():
    pay = 900_000 / _pv(0.015, [0] + [1] * 48)
    bal = 900_000
    for _ in range(18):
        bal = bal * 1.015 - pay
    return bal


def esas_249():
    return _pv(0.03, [75_000] * 12)


def esas_250():
    return _pv(0.08, [0] * 5 + [60_000] * 6)


def esas_251():
    return sum(500_000 / 1.09 ** (8 * k) for k in range(1, 100))


def esas_252():
    fund = 0
    for year in range(6):
        fund = fund * 1.10 + 20_000 + 5_000 * year
    return fund


def esas_253():
    return _pv(0.10, [0] + [180_000 * 1.04 ** k for k in range(10)])


def esas_254():
    return 850_000 - (850_000 - 70_000) * 7 / 12


def esas_255():
    book = 640_000
    ratio = (90_000 / 640_000) ** (1 / 8)
    for _ in range(3):
        book *= ratio
    return book


def esas_256():
    book = 500_000
    for left in (8, 7, 6):
        book -= 450_000 * left / sum(range(1, 9))
    return book


def esas_257():
    deposit = (1_500_000 - 150_000) / sum(1.07 ** k for k in range(10))
    fund = 0
    for _ in range(6):
        fund = fund * 1.07 + deposit
    return 1_500_000 - fund


def esas_258():
    return (900_000 - 60_000) / 12_000 * 2_100


def esas_259():
    return _pv(0.09, [-650_000] + [120_000] * 7 + [200_000])


def esas_260():
    def yearly(price, eff):
        return price * _crf(0.10, 10) + 22 * 0.746 / eff * 4_000 * 10.00
    return yearly(45_000, 0.88) - yearly(62_000, 0.93)


def esas_261():
    def yearly(h, price, eff):
        return price * _crf(0.12, 8) + 15 * 0.746 / eff * h * 11.00
    return _bisect(lambda h: yearly(h, 38_000, 0.915) - yearly(h, 26_000, 0.855), 1, 8760)


def esas_262():
    left = 480_000
    for year, saving in enumerate([90_000, 120_000, 150_000, 180_000, 180_000]):
        if saving >= left:
            return year + left / saving
        left -= saving


def esas_263():
    left = 650_000
    for year in range(1, 20):
        now = 200_000 / 1.10 ** year
        if now >= left:
            return year - 1 + left / now
        left -= now


def esas_264():
    benefits = _pv(0.10, [0] + [1_100_000] * 15)
    costs = 5_200_000 + _pv(0.10, [0] + [240_000] * 15)
    return benefits / costs


def esas_265():
    return _bisect(lambda r: _pv(r, [-500_000] + [130_000] * 6), 0.01, 0.6) * 100


def esas_266():
    return _pv(0.04, [0] + [2_500] * 11 + [52_500])


def esas_267():
    return 2_400_000 + 90_000 / 0.08 + sum(600_000 / 1.08 ** (10 * k) for k in range(1, 100))


def esas_268():
    return (1.08 * 1.05 - 1) * 100


def esas_269():
    return 2_000_000 / 1.06 ** 8


def esas_273():
    worth = 320_000 - 50_000 / 1.11 ** 7
    return worth * _crf(0.11, 7) + 28_000


def esas_274():
    return _bisect(lambda p: 900 * p - (1_800_000 + 240 * 900) - 360_000, 0, 10_000)


def esas_275():
    saving, dep = 400_000, (1_000_000 - 100_000) / 10
    tax = (saving - dep) * 0.25
    return saving - tax


def esas_276():
    def yearly(price, life, watts):
        return price * _crf(0.10, life) + watts * 3_000 / 1_000 * 12
    return yearly(350, 2, 72) - yearly(1_400, 5, 40)


def esas_277():
    return _bisect(lambda r: (1 + r / 12) ** 12 - (1 + 0.12 / 4) ** 4, 0, 1) * 100


def esas_278():
    return (180 * 420 + 50_400 * 7.80) / 50_400


def esas_279():
    def yearly(n):
        sal = [150_000, 115_000, 90_000, 70_000][n - 1]
        flows = [200_000] + [30_000, 38_000, 50_000, 70_000][:n]
        flows[-1] -= sal
        return _pv(0.10, flows) * _crf(0.10, n)
    return min(range(1, 5), key=yearly)


def esas_280():
    price = 800_000
    for _ in range(6):
        price *= 1.05
    return price / sum(1.09 ** k for k in range(6))


def esas_281():
    return _bisect(lambda i: 120_000 * (1 + i) ** 9 - 250_000, 0, 1) * 100


def esas_282():
    extra_cost, extra_save = 550_000 - 400_000, 144_000 - 110_000
    return _bisect(lambda r: _pv(r, [-extra_cost] + [extra_save] * 8), 0.001, 0.6) * 100


def esas_288():
    earned = 3_000_000 * 0.07
    return earned - earned / 5


def _cpm(net):
    """Early finish of each activity; net maps name to (duration, predecessors), listed in order."""
    finish = {}
    for name, (dur, before) in net.items():
        finish[name] = dur + max((finish[b] for b in before), default=0)
    return finish


def esas_289():
    net = {'A': (4, ''), 'B': (6, 'A'), 'C': (5, 'A'), 'D': (3, 'C'), 'E': (7, 'B'), 'F': (2, 'DE')}
    return max(_cpm(net).values())


def esas_290():
    base = {'K': (3, ''), 'L': (8, 'K'), 'M': (4, 'K'), 'N': (6, 'M'), 'P': (5, 'LN')}
    end = max(_cpm(base).values())
    slack = 0
    while max(_cpm({**base, 'M': (4 + slack + 1, 'K')}).values()) <= end:
        slack += 1
    return slack


def esas_291():
    ef = _cpm({'A': (5, ''), 'B': (9, ''), 'C': (4, 'A'), 'D': (3, 'A'), 'E': (6, 'BC'), 'F': (2, 'DE')})
    return max(ef['D'], ef['E']) - ef['D']


def esas_292():
    return sum(w * t for w, t in zip((1, 4, 1), (6, 9, 18))) / 6


def esas_293():
    return sqrt(sum(((b - a) / 6) ** 2 for a, b in ((8, 14), (8, 20), (5, 11))))


def esas_294():
    z = (57 - 52) / 4
    return (1 + erf(z / sqrt(2))) / 2 * 100


def esas_295():
    best = None
    for a in range(2):
        for b in range(3):
            for c in range(3):
                if max(15 - a - b - c, 10) <= 12:
                    cost = 9000 * a + 5000 * b + 7000 * c
                    best = cost if best is None else min(best, cost)
    return best


def esas_296():
    best = None
    for x in range(3):
        for y in range(3):
            for w in range(3):
                for z in range(3):
                    if max(14 - x - y, 14 - w - z) <= 12:
                        cost = 6000 * x + 4000 * y + 5000 * w + 8000 * z
                        best = cost if best is None else min(best, cost)
    return best


def esas_297():
    return 2_100_000 / 2_600_000


def esas_298():
    spent_per_peso = 3_600_000 / 3_000_000
    return 8_000_000 * spent_per_peso


def esas_301():
    per_man_day = 60 / 4
    return 540 / (per_man_day * 6)


def esas_305():
    reachable = 200_000 * 45 // 100
    return reachable * 8 // 100 * 2_500


def esas_306():
    return (630_000 + 210_000) / (1_200 - 780)


def esas_307():
    months = 1 / 0.05
    return 400 * months / 2_000


def esas_308():
    weights = (0.5, 0.3, 0.2)
    return max(sum(w * s for w, s in zip(weights, idea)) for idea in ((8, 6, 9), (7, 9, 6)))


def esas_317():
    tasks = [(3, 4), (2, 6), (3, 2)]
    for total in range(1, 20):
        starts = [range(total - days + 1) for _, days in tasks]
        for a in starts[0]:
            for b in starts[1]:
                for c in starts[2]:
                    plan = (a, b, c)
                    if all(sum(men for (men, days), s in zip(tasks, plan) if s <= t < s + days) <= 5
                           for t in range(total)):
                        return total


def esas_318():
    return (5_000_000 - 2_000_000) / (5_000_000 - 2_600_000)


def esas_319():
    return sum(p * cost for p, cost in ((0.30, 400_000), (0.50, 100_000), (0.20, 0)))
