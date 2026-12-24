"""Answer checks for EMAT part C (emat-197 to emat-280)."""
from math import atan, cos, exp, log, pi, sin, sqrt, tan


def _rk4(f, x0, y0, x1, n=4000):
    """y(x1) for y' = f(x, y); y may be a number or a list."""
    h = (x1 - x0) / n
    x, y = x0, y0
    vec = isinstance(y0, list)
    add = (lambda a, k, c: [p + c * q for p, q in zip(a, k)]) if vec else (lambda a, k, c: a + c * k)
    for _ in range(n):
        k1 = f(x, y)
        k2 = f(x + h / 2, add(y, k1, h / 2))
        k3 = f(x + h / 2, add(y, k2, h / 2))
        k4 = f(x + h, add(y, k3, h))
        for k, w in ((k1, 1), (k2, 2), (k3, 2), (k4, 1)):
            y = add(y, k, w * h / 6)
        x += h
    return y


def _root(f, a, b):
    """Root of f bracketed by a and b, by bisection."""
    fa = f(a)
    for _ in range(100):
        m = (a + b) / 2
        if (f(m) > 0) == (fa > 0):
            a = m
        else:
            b = m
    return (a + b) / 2


def emat_198():
    return _rk4(lambda x, y: 2 * x * y * y, 0.0, 0.25, 1.0)


def emat_199():
    return _rk4(lambda x, y: (1 + y * y) / (1 + x * x), 0.0, 1.0, 0.5)


def emat_200():
    # compare dM/dy and dN/dx numerically at a test point and solve for k
    x, y, h = 1.3, 0.7, 1e-5
    def gap(k):
        dm = ((k * x * (y + h) ** 3 + cos(x)) - (k * x * (y - h) ** 3 + cos(x))) / (2 * h)
        dn = (6 * (x + h) ** 2 * y * y - 6 * (x - h) ** 2 * y * y) / (2 * h)
        return dm - dn
    return _root(gap, 0.0, 20.0)


def emat_201():
    return _rk4(lambda x, y: -(3 * x * x + 4 * x * y) / (2 * x * x + 2 * y), 1.0, 2.0, 2.0)


def emat_203():
    return _rk4(lambda x, y: (x * x + y * y) / (x * y), 1.0, 2.0, exp(1))


def emat_204():
    return _rk4(lambda x, y: 6 * x ** 3 - 2 * y / x, 1.0, 3.0, 2.0)


def emat_205():
    return _rk4(lambda x, y: 1 / cos(x) - y * tan(x), 0.0, 2.0, pi / 3)


def emat_206():
    return _rk4(lambda x, y: x * y * y - y / x, 1.0, 0.5, 2.5)


def emat_207():
    # orthogonal slope is the negative reciprocal of 3y/x; integrate from (2, 2) back to x = 1
    return _rk4(lambda x, y: -x / (3 * y), 2.0, 2.0, 1.0)


def emat_208():
    k = -log(0.80) / 6
    return _root(lambda t: exp(-k * t) - 0.5, 0.0, 100.0)


def emat_209():
    k = _root(lambda k: 30 + 65 * exp(-k * 20) - 75, 1e-4, 1.0)
    return _root(lambda t: 30 + 65 * exp(-k * t) - 50, 0.0, 500.0)


def emat_210():
    return _rk4(lambda t, q: 5 * 0.1 - 5 * q / 500, 0.0, 20.0, 60.0)


def emat_211():
    return _rk4(lambda t, q: 4 * 0.3 - 2 * q / (200 + 2 * t), 0.0, 0.0, 50.0)


def emat_212():
    return _root(lambda t: _rk4(lambda s, i: (40 - 8 * i) / 2, 0.0, 0.0, t, 800) - 4.0, 0.01, 2.0)


def emat_213():
    return _rk4(lambda t, v: (10 * t - v) / 0.5, 0.0, 0.0, 1.0)


def _integral(f, a, b, n=4000):
    h = (b - a) / n
    return (f(a) + f(b) + sum((4 if k % 2 else 2) * f(a + k * h) for k in range(1, n))) * h / 3


def _second(a1, a0, g, x0, y0, d0, x1):
    """y'' + a1(x) y' + a0(x) y = g(x), integrated from x0; returns y(x1)."""
    return _rk4(lambda x, s: [s[1], g(x) - a1(x) * s[1] - a0(x) * s[0]], x0, [y0, d0], x1)[0]


def emat_214():
    return _second(lambda t: 5, lambda t: 6, lambda t: 0, 0, 2, -1, 1.0)


def emat_215():
    return _second(lambda t: 6, lambda t: 9, lambda t: 0, 0, 1, 2, 0.5)


def emat_216():
    slope = lambda t: _rk4(lambda x, s: [s[1], -4 * s[1] - 13 * s[0]], 0.0, [0.0, 6.0], t, 800)[1]
    return _root(slope, 0.05, 0.6)


def emat_218():
    # steady state: integrate past the transient and take the peak over one period
    s, t, h, peak = [0.0, 0.0], 0.0, 2 * pi / 600, 0.0
    for k in range(600 * 8):
        s = _rk4(lambda x, v: [v[1], 10 * sin(x) - 3 * v[1] - 2 * v[0]], t, s, t + h, 1)
        t += h
        if k > 600 * 7:
            peak = max(peak, abs(s[0]))
    return peak


def emat_219():
    # quadratic y_p = A x^2 + B x + C from the residual at three points
    def residual(c, x):
        a, b, d = c
        return 2 * a - (2 * a * x + b) - 2 * (a * x * x + b * x + d) - 4 * x * x
    base = [residual([0, 0, 0], x) for x in (0, 1, 2)]
    m = [[residual([int(i == j) for j in range(3)], x) - base[r] for i in range(3)] + [-base[r]]
         for r, x in enumerate((0, 1, 2))]
    for c in range(3):
        for r in range(3):
            if r != c:
                k = m[r][c] / m[c][c]
                m[r] = [p - k * q for p, q in zip(m[r], m[c])]
    return sum(m[r][3] / m[r][r] for r in range(3))


def emat_220():
    return _second(lambda x: 0, lambda x: -4, lambda x: 8 * exp(2 * x), 0, 0, 6, 1.0)


def emat_221():
    return _second(lambda x: 0, lambda x: -2 / x ** 2, lambda x: 0, 1.0, 3.0, 0.0, 2.0)


def emat_223():
    return _integral(lambda t: t * sin(2 * t) * exp(-t), 0.0, 50.0, 20000)


def emat_224():
    return _integral(lambda t: 3 * exp(-0.5 * t), 2.0, 5.0)


def emat_225():
    # inverse of (5s+1)/((s-1)(s+2)): y'' + y' - 2y = 0 with y(0) = 5, y'(0) = 1 - 5
    return _second(lambda t: 1, lambda t: -2, lambda t: 0, 0, 5, -4, 1.0)


def emat_226():
    # s^2 Y + 4 s Y + 13 Y = s + 5  ->  y(0) = 1, y'(0) = 5 - 4
    return _second(lambda t: 4, lambda t: 13, lambda t: 0, 0, 1, 1, 0.5)


def emat_227():
    return _second(lambda t: 0, lambda t: 4, lambda t: 8, 0, 1, 4, pi / 3)


def emat_228():
    # y''' + 2y'' + 6y' = 0 after t = 0; initial values from the expansion of Y(s) = (4s+12)/(s^3+2s^2+6s)
    y0 = 0.0
    y1 = 4.0
    y2 = 12.0 - 2 * y1
    return _rk4(lambda t, s: [s[1], s[2], -2 * s[2] - 6 * s[1]], 0.0, [y0, y1, y2], 30.0)[0]


def emat_230():
    # y'' + y' = 1 with zero initial conditions has Y = 1/(s^2 (s+1))
    return _second(lambda t: 1, lambda t: 0, lambda t: 1, 0, 0, 0, 2.0)


def emat_231():
    w = _root(lambda w: 0.02 * ((4 / 0.04) ** 2 - w * w) + 4 * (-(4 / 0.04)) + 800, 1.0, 1000.0)
    return w / (2 * pi)


def emat_232():
    # series RLC discharge: L i' + R i + q/C = 0 with q the capacitor charge
    best, s, t = 0.0, [0.5, 0.0], 0.0          # [charge, current out of the capacitor]
    f = lambda x, v: [-v[1], (v[0] / 0.01 - 20 * v[1]) / 1.0]
    for _ in range(3000):
        s = _rk4(f, t, s, t + 0.0001, 1)
        t += 0.0001
        best = max(best, s[1])
    return best


def emat_234():
    return _integral(lambda x: abs(x) * cos(3 * x), -pi, pi, 20000) / pi


def emat_235():
    return _rk4(lambda t, v: [-3 * v[0] + v[1], v[0] - 3 * v[1]], 0.0, [3.0, 1.0], 0.5)[0]


def emat_237():
    return _rk4(lambda t, i: 4 * t - 2 * t * i, 0.0, 0.0, 1.0)


def emat_238():
    # two solutions of y'' + (2/x) y' + y = 0 with Wronskian 8 at x = 1
    f = lambda x, s: [s[1], -2 / x * s[1] - s[0]]
    a = _rk4(f, 1.0, [1.0, 0.0], 2.0)
    b = _rk4(f, 1.0, [0.0, 8.0], 2.0)
    return a[0] * b[1] - b[0] * a[1]


def emat_239():
    worst = max(abs(v / i - 230 / 5.0) for v in (228.5, 231.5) for i in (4.9, 5.1))
    small = max(abs(v / i - 230 / 5.0) for v in (230 - 0.0015, 230 + 0.0015) for i in (5.0 - 0.0001, 5.0 + 0.0001))
    assert 40 * small < worst * 1000
    return small * 1000 / 46 * 100    # first-order maximum error


def emat_241():
    return exp(0.5) - (1 + 0.5 + 0.5 ** 2 / 2 + 0.5 ** 3 / 6)


def emat_242():
    width, n = 2.0, 0
    while width >= 0.001:
        width /= 2
        n += 1
    return n


def emat_243():
    a, b = 1.0, 2.0
    for _ in range(4):
        m = (a + b) / 2
        if (m ** 3 - m - 1) * (a ** 3 - a - 1) > 0:
            a = m
        else:
            b = m
    return m


def emat_244():
    f = lambda x: x ** 3 - 7
    a, b = 1.0, 3.0
    for _ in range(2):
        x = (a * f(b) - b * f(a)) / (f(b) - f(a))
        if f(x) * f(a) > 0:
            a = x
        else:
            b = x
    return x


def _newton(f, x, n, h=1e-6):
    for _ in range(n):
        x -= f(x) * 2 * h / (f(x + h) - f(x - h))
    return x


def _det(m):
    if len(m) == 1:
        return m[0][0]
    return sum((-1) ** j * m[0][j] * _det([r[:j] + r[j + 1:] for r in m[1:]]) for j in range(len(m)))


def _sweep(a, b, x, k, in_place):
    for _ in range(k):
        old = x if in_place else x[:]
        if not in_place:
            x = x[:]
        for i in range(len(b)):
            x[i] = (b[i] - sum(a[i][j] * old[j] for j in range(len(b)) if j != i)) / a[i][i]
    return x


def _lagrange(pts, x):
    total = 0.0
    for i, (xi, yi) in enumerate(pts):
        for j, (xj, _) in enumerate(pts):
            if i != j:
                yi *= (x - xj) / (xi - xj)
        total += yi
    return total


def emat_245():
    return _newton(lambda x: x - cos(x), 1.0, 2)


def emat_246():
    f = lambda x: exp(-x) - x
    a, b = 0.0, 1.0
    for _ in range(2):
        a, b = b, b - f(b) * (b - a) / (f(b) - f(a))
    return b


def emat_249():
    a = [[4, 2, 1], [2, 5, 2], [1, 2, 6]]
    return _det(a) / _det([r[:2] for r in a[:2]])     # last pivot = ratio of leading minors


def emat_251():
    r = lambda v: float(f'{v:.3g}')
    m = r(1 / 0.0001)
    y = r(r(2 - r(m * 1)) / r(1 - r(m * 1)))
    return r(r(1 - y) / 0.0001)


def emat_252():
    return _sweep([[5, -1, 1], [2, 8, -1], [-1, 1, 4]], [10, 11, 3], [0.0] * 3, 1, True)[2]


def emat_253():
    return _sweep([[10, 1, 1], [1, 10, 1], [1, 1, 10]], [12, 12, 12], [0.0] * 3, 2, True)[0]


def emat_255():
    return _det([[2, 1, 3], [1, 4, 0], [5, 2, 1]])


def emat_256():
    a = [[4, 7], [2, 6]]
    # second column of the inverse solves A v = (0, 1)
    return _det([[0, a[0][1]], [1, a[1][1]]]) / _det(a)


def emat_257():
    a, v, lam = [[4, 1], [2, 3]], [1.0, 0.0], 0.0
    for _ in range(3):
        w = [sum(a[i][j] * v[j] for j in range(2)) for i in range(2)]
        lam = max(w, key=abs)
        v = [c / lam for c in w]
    return lam


def emat_258():
    a, b = [[1, 1], [1, 1.001]], [2, 2.003]
    return _det([[b[0], a[0][1]], [b[1], a[1][1]]]) / _det(a)


def emat_259():
    return _lagrange([(100, 0.60), (200, 0.95), (400, 1.25)], 300)


def emat_260():
    # leading coefficient of the parabola through the three points
    pts = [(1, 4), (3, 14), (6, 59)]
    p = lambda x: _lagrange(pts, x)
    return (p(2) - 2 * p(1) + p(0)) / 2


def emat_261():
    return _lagrange([(0, 1), (1, 2), (2, 9), (3, 28)], 1.5)


def emat_262():
    pts = [(0.1, 1.2), (0.2, 2.0), (0.3, 3.1)]
    h = 1e-5
    return 0.5 * (_lagrange(pts, 0.2 + h) - _lagrange(pts, 0.2 - h)) / (2 * h)


def _newton_cotes(ys, h, weights, factor):
    return factor * h * sum(w * y for w, y in zip(weights, ys))


def emat_263():
    p = [40, 55, 90, 70, 45]
    return sum((a + b) / 2 * 2 for a, b in zip(p, p[1:]))


def emat_264():
    ys = [exp(-(k / 4) ** 2) for k in range(5)]
    # parabola through each pair of strips
    return sum(_integral(lambda x, i=i: _lagrange([(j / 4, ys[j]) for j in (i, i + 1, i + 2)], x), i / 4, (i + 2) / 4, 2)
               for i in (0, 2))


def emat_265():
    pts = [(x, sqrt(1 + x ** 3)) for x in range(4)]
    return _integral(lambda x: _lagrange(pts, x), 0.0, 3.0, 100)


def emat_266():
    i = [0, 4, 7, 9, 8, 5, 2]
    return sum(_integral(lambda t, k=k: _lagrange([(j, i[j]) for j in (k, k + 1, k + 2)], t), k, k + 2, 2)
               for k in (0, 2, 4))


def emat_268():
    # fit T(h) = I + C h^2 to the two results and take h = 0
    return _lagrange([(1.0 ** 2, 0.7600), (0.5 ** 2, 0.7925)], 0.0)


def emat_269():
    x = _root(lambda t: 3 * t * t - 1, 0.0, 1.0)     # zero of the Legendre polynomial P2
    f = lambda u: u * exp(u)
    return f(1 - x) + f(1 + x)


def emat_271():
    x, y = 0.0, 1.0
    for _ in range(2):
        y, x = y + 0.2 * (x + y), x + 0.2
    return y


def emat_272():
    f = lambda v: (10 - v) / 0.5
    return 0.2 * (f(0) + f(0 + 0.2 * f(0))) / 2


def emat_273():
    f = lambda x, y: y - x * x
    return 1 + 0.4 * f(0.2, 1 + 0.2 * f(0, 1))


def emat_274():
    return _rk4(lambda x, y: -y * y, 0.0, 1.0, 0.5, 1)


def emat_275():
    return _root(lambda h: abs(1 - 50 * h) - 1, 0.001, 1.0)


def emat_276():
    pts = [(0.9, 2.70), (1.0, 3.00), (1.1, 3.36)]
    h = 0.01
    return (_lagrange(pts, 1 + h) - 2 * _lagrange(pts, 1.0) + _lagrange(pts, 1 - h)) / h ** 2


def emat_277():
    n = 1
    while (2 - 1) * (1 / n) ** 2 * 2 / 12 > 1e-4:
        n += 1
    return n


def emat_278():
    f = [2 ** 2 + 0.5 ** 2 - 4, 2 * 0.5 - 1]
    j = [[2 * 2, 2 * 0.5], [0.5, 2]]
    dy = _det([[j[0][0], -f[0]], [j[1][0], -f[1]]]) / _det(j)
    return 0.5 + dy
