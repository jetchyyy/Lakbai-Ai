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
