"""Answer checks for mema-a."""
from math import comb, log, log10, sqrt, floor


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


def _divide(coeffs, root):
    """Synthetic division: (quotient coefficients, remainder), highest power first."""
    row = [coeffs[0]]
    for c in coeffs[1:]:
        row.append(c + row[-1] * root)
    return row[:-1], row[-1]


def _times(p, q):
    """Product of two polynomials, lowest power first."""
    out = [0] * (len(p) + len(q) - 1)
    for i, a in enumerate(p):
        for j, b in enumerate(q):
            out[i + j] += a * b
    return out


def _power(p, n):
    out = [1]
    for _ in range(n):
        out = _times(out, p)
    return out


def mema_001():
    return 18 - 12 / 3 * 2 ** 2 + (5 - 8) ** 2


def mema_004():
    x = 13
    return (x ** 3 - 8) / (x ** 2 - 4)


def mema_007():
    x = _bisect(lambda t: t + 1 / t - 5, 1, 100)
    return x ** 3 + 1 / x ** 3


def mema_008():
    # one real triple is not needed: build the cubic's power sum by Newton's identity
    e1, e2 = 12, 44
    return e1 * e1 - 2 * e2


def mema_009():
    y = _bisect(lambda t: t * (t + 3) - 10, 0, 100)
    return (y + 3) ** 3 - y ** 3


def mema_010():
    return _bisect(lambda s: (s + 8) ** 2 - s ** 2 - 1344, 1, 1000)


def mema_011():
    return _divide([2, -3, 0, 5, -7], -2)[1]


def mema_012():
    # P(2) = 0 and P(-1) = -12, linear in a and b
    a, b = _solve([[2 ** 2, 2], [(-1) ** 2, -1]], [6 - 2 ** 3, -12 + 6 - (-1) ** 3])
    return a


def mema_013():
    m, k = _solve([[1, 1], [-2, 1]], [4, -5])
    return m * 5 + k


def mema_015():
    q, rem = _divide([1, -4, -11, 30], 2)
    assert rem == 0
    return _bisect(lambda x: x * x * q[0] + x * q[1] + q[2], 1, 100)


def mema_016():
    return _divide([3, 0, -5, 2, -9], 2)[0][-1]


def mema_017():
    q, _ = _divide([6, 7, -1, 4], -3 / 2)
    return sum(c / 2 for c in q)


def mema_018():
    coeffs, rems = [2, -9, 14, -3], []
    while len(coeffs) > 1:
        coeffs, r = _divide(coeffs, 2)
        rems.append(r)
    return rems[1]


def mema_019():
    return _power([-2, 3], 7)[4]


def mema_020():
    # (x^3 + 2)^9 / x^9: the constant term is the x^9 coefficient
    return _power([2, 0, 0, 1], 9)[9]


def mema_021():
    return sum(5 ** (6 - r) * (-2) ** r * comb(6, r) for r in range(7))


def mema_022():
    return sum(_power([1, 0.1], 6)[:3])


def mema_023():
    def gap(k):
        p = _power([1, k], 8)
        return p[2] - p[3]
    return _bisect(gap, 0.1, 5)


def mema_024():
    return _times(_power([1, 2], 5), _power([1, -1], 4))[2]


def mema_025():
    # match the identity at two other values of x
    a, b = _solve([[1 / (x - 1), 1 / (x + 2)] for x in (2, 3)], [(7 * x - 1) / ((x - 1) * (x + 2)) for x in (2, 3)])
    return a


def mema_026():
    xs = (2, 3, 4)
    a, b, c = _solve([[1 / x, 1 / (x - 1), 1 / (x - 1) ** 2] for x in xs],
                     [(3 * x * x + 2 * x + 5) / (x * (x - 1) ** 2) for x in xs])
    return b


def mema_027():
    xs = (0, 1, 2)
    a, b, c = _solve([[1 / (x + 1), x / (x * x + 4), 1 / (x * x + 4)] for x in xs],
                     [(5 * x * x - x + 4) / ((x + 1) * (x * x + 4)) for x in xs])
    return c


def mema_029():
    return sum(1 / (n * (n + 2)) for n in range(1, 21))


def mema_030():
    k = 0.28 * 2 ** 2 / 50
    return k * 120 / 3 ** 2


def mema_031():
    rate = 240 / (6 * 8 * 5)
    return 300 / (rate * 4 * 10)


def mema_032():
    a, b = _solve([[1, 600 ** 2], [1, 1000 ** 2]], [5400, 9000])
    return a + b * 1200 ** 2


def mema_033():
    tin = 40 / 8
    copper = 40 - tin
    return _bisect(lambda add: copper / (tin + add) - 4, 0, 100)


def mema_034():
    k = 24 * 3 / (100 * 200 ** 2)
    return k * 200 * 100 ** 2 / 4


def mema_035():
    ratio = _bisect(lambda r: sqrt(r) - 1.2, 1, 3)
    return (ratio - 1) * 100


def mema_036():
    return (sqrt(75) + sqrt(48) - sqrt(27)) / sqrt(3)


def mema_038():
    f = lambda x: sqrt(3 * x + 1) - sqrt(x - 1) - 2
    assert abs(f(1)) < 1e-12
    return 1 + _bisect(f, 3, 20)


def mema_039():
    return _bisect(lambda x: 9 ** (x + 1) - 27 ** (2 * x - 3), 0, 6)


def mema_040():
    f = lambda x: 9 ** x - 12 * 3 ** x + 27
    return _bisect(f, 0.5, 1.5) + _bisect(f, 1.5, 3)


def mema_041():
    f = lambda x: abs(x - 3) ** (2 / 3) - 16
    return _bisect(f, -200, 3) + _bisect(f, 3, 200)


def mema_042():
    ln_b = log(2) / 0.4307
    assert abs(log(3) / ln_b - 0.6826) < 1e-3
    return 3 * 0.4307 + 2 * 0.6826


def mema_043():
    return _bisect(lambda x: log10(x) + log10(x - 15) - 2, 15.001, 100)


def mema_044():
    return _bisect(lambda x: log(x, 2) + log(x, 4) + log(x, 8) - 11, 2, 1000)


def mema_045():
    return _bisect(lambda x: 5 ** x - 3 ** (x + 2), 0, 20)


def mema_046():
    return len(str(7 ** 35))


def mema_047():
    f = lambda x: log(x, 3) + log(3, x) - 2.5
    return _bisect(f, 1.2, 3) * _bisect(f, 3, 30)


def mema_049():
    rate = 9 ** (1 / 6)
    return _bisect(lambda t: 2000 * rate ** t - 100000, 0, 40)


def mema_050():
    excess = 180 - 30
    ratio = (130 - 30) / excess
    for _ in range(3):
        excess *= ratio
    return 30 + excess


def mema_051():
    decay = (400 / 800) ** (1 / 20)
    return _bisect(lambda t: 800 * decay ** t - 100, 0, 200)


def mema_052():
    left, n = 1.0, 0
    while left >= 0.02:
        left *= 1 - 0.35
        n += 1
    return n


def mema_053():
    return _bisect(lambda t: 500 * 1.08 ** t - 800 * 1.02 ** t, 0, 50)
