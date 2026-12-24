"""Answer checks for Civil mock board 3, structural slice a."""
from math import ceil, cos, exp, hypot, pi, radians, sin, sqrt, tan


def cstr_b03_001():
    d = {'D': 2.5, 'E': 6.0, 'F': 4.0}
    P = {'D': 40, 'E': 20, 'F': 30}
    return sum(P[k] * d[k] / 10 for k in d)


def cstr_b03_002():
    x = lambda t: 3 + 0.6 * t
    mid = lambda t: (x(t) / 2, sqrt(25 - x(t)**2) / 2)
    h = 1e-6
    (x1, y1), (x2, y2) = mid(-h), mid(h)
    return hypot(x2 - x1, y2 - y1) / (2 * h)


def cstr_b03_003():
    C = 24 * 1.5
    R = C / 8
    return max(R * 3, R * 5)


def cstr_b03_004():
    ys = [(0, 3), (8, 1), (20, 2)]
    xs = [(0, 2), (10, 2)]
    xr = sum(k * x for x, k in ys) / 6
    J = sum(k * (x - xr)**2 for x, k in ys) + sum(k * (y - 5)**2 for y, k in xs)
    theta = 300 * (10 - xr) / J
    delta = 300 / 6
    return 3 * (delta + theta * (0 - xr))


def cstr_b03_005():
    A, E, P, gam, n = 500e-6, 200e6, 40, 77, 2000
    dx = 600 / n
    return sum((P + gam * A * (i + 0.5) * dx) * dx / (A * E) for i in range(n)) * 1000


def cstr_b03_006():
    P, R, EI, n = 5.0, 2.0, 2000, 4000
    d = pi / 2 / n
    total = 0
    for i in range(n):
        phi = (i + 0.5) * d
        arm = R * cos(phi)
        total += P * arm * arm * R * d
    return total / EI * 1000


def cstr_b03_007():
    L, lo, hi = 12, 0.0, 6.0
    for _ in range(60):
        a = (lo + hi) / 2
        susp = (L - 2 * a)**2 / 8
        col = (L - 2 * a) / 2 * a + a**2 / 2
        lo, hi = (a, hi) if col < susp else (lo, a)
    return (lo + hi) / 2


def cstr_b03_008():
    L, h, EI = 6, 0.4, 30000
    k = 12e-6 * 30 / h
    n = 2000
    free = sum(k * (L - (i + 0.5) * L / n) * L / n for i in range(n))
    return free / (L**3 / (3 * EI))


def cstr_b03_009():
    EI = 10000
    return 50 / (12 * EI / 4**3 + 3 * EI / 3**3) * 1000


def cstr_b03_010():
    b, h, t, V = 100.0, 200.0, 1.0, 1.0
    I = t * h**3 / 12 + 2 * b * t * (h / 2)**2
    n = 1000
    # flange force from the shear flow q = V t x (h/2) / I, x measured from the tip
    F = sum(V * t * ((i + 0.5) * b / n) * (h / 2) / I * b / n for i in range(n))
    return F * h / V


def cstr_b03_011():
    g, s = 9.81, 0.06
    a = (60 - 20 * g * s) / 20
    return 12 * a + 12 * g * s


def cstr_b03_012():
    w, a, L, EI, n = 15, 2, 3, 8000, 4000
    d = a / n
    total = 0
    for i in range(n):
        x = (i + 0.5) * d
        total += w * (a - x)**2 / 2 * (L - x) * d
    return total / EI * 1000


def cstr_b03_013():
    A, E, L, gap = 10000, 10000, 1500, 0.60
    d = 8 * L / E
    return A * E / L * (2 * d + max(d - gap, 0)) / 1000


def cstr_b03_014():
    v, mu, L, af, h, g = 15.0, 0.70, 3.0, 1.2, 1.1, 9.81
    lo, hi = 0.0, mu * g
    for _ in range(60):
        a = (lo + hi) / 2
        rear = (g * af - a * h) / L
        lo, hi = (a, hi) if a < mu * rear else (lo, a)
    return v**2 / (2 * lo)


def cstr_b03_015():
    b, e, P = 150, 250, 10000
    # p(x) = c0 + c1*x, x from the inner end; force and moment balance
    a11, a12, a21, a22 = b * e, b * e**2 / 2, b * e**2 / 2, b * e**3 / 3
    r1, r2 = P, P * (e + 1000)
    det = a11 * a22 - a12 * a21
    c0, c1 = (r1 * a22 - a12 * r2) / det, (a11 * r2 - a21 * r1) / det
    return max(abs(c0), abs(c0 + c1 * e))


def cstr_b03_016():
    w, a, b, EI = 30, 4.0, 2.0, 1.0
    # corner rotation theta, mirrored at the other end of each side
    theta = (w * a**2 / 12 - w * b**2 / 12) / (2 * EI / a + 2 * EI / b)
    return w * a**2 / 12 - 2 * EI * theta / a


def cstr_b03_017():
    bw, hw, tf = 200, 300, 150
    return bw * hw * (hw / 2) / (tf * tf / 2)


def cstr_b03_018():
    def y(x):
        if 0 <= x <= 8:
            return x / 8
        return (20 - x) / 12 if 8 < x <= 20 else 0
    best = 0
    for i in range(-400, 2401):
        x = i / 100
        best = max(best, 120 * y(x) + 80 * y(x + 4), 120 * y(x) + 80 * y(x - 4))
    return best


def cstr_b03_019():
    g, r, k, mu, t = 9.81, 60, 0.9 / 1.6, 0.70, tan(radians(5))
    tip = sqrt(g * r * (k + t) / (1 - k * t))
    skid = sqrt(g * r * (mu + t) / (1 - mu * t))
    return min(tip, skid) * 3.6


def cstr_b03_020():
    w, L, R = 4, 4, 0.0
    for _ in range(100):
        R = w * L / 2 + R / 2
    wall = w * L + R - R
    best = 0
    for i in range(4001):
        x = i / 1000
        best = max(best, wall * x - w * x**2 / 2 - (R * (x - 2) if x > 2 else 0))
    return best


def cstr_b03_021():
    lever = 200 * 600 / 100
    tight = lever * exp(0.25 * radians(240))
    return (tight - lever) * 0.300


def cstr_b03_022():
    def M(x):
        return 15 * x**2 / 2 - sum(150 * (x - a) for a in (4, 16) if x > a)
    return max(abs(M(i / 100)) for i in range(2001))


def cstr_b03_024():
    def y(x):
        if not 0 <= x <= 30:
            return 0 * x
        M_crown = min(x, 30 - x) / 2
        return M_crown / 6
    best = 0
    for i in range(-300, 3301):
        x = i / 100
        best = max(best, 100 * y(x) + 60 * y(x + 3), 100 * y(x) + 60 * y(x - 3))
    return best


def cstr_b03_025():
    H = (1.2 * 1.8 + 0.5 * 3.6) / 1.2
    return hypot(H, 1.2 + 0.5)


def cstr_b03_027():
    n, total = 9000, 0.0
    for i in range(n):
        y = (i + 0.5) * 9 / n
        total += (1.0 if y < 6 else 1.6) * y * 9 / n
    return total


def cstr_b03_028():
    joints = {'A': (0, 4), 'B': (0, 0)}
    for i in (1, 2, 3):
        x = 3 * i
        joints.update({f'U{i}': (x, 4), f'K{i}': (x, 2), f'L{i}': (x, 0)})
    mem = []
    top, bot = 'A', 'B'
    for i in (1, 2, 3):
        mem += [(top, f'U{i}'), (bot, f'L{i}'), (f'U{i}', f'K{i}'), (f'K{i}', f'L{i}'),
                (f'K{i}', top), (f'K{i}', bot)]
        top, bot = f'U{i}', f'L{i}'
    free = [j for j in joints if j not in 'AB']
    n = len(mem)
    assert n == 2 * len(free)
    load = {'L2': 30, 'L3': 50}
    M = [[0.0] * (n + 1) for _ in range(n)]
    for r, j in enumerate(free):
        for c, (a, b) in enumerate(mem):
            if j in (a, b):
                o = b if j == a else a
                dx, dy = joints[o][0] - joints[j][0], joints[o][1] - joints[j][1]
                M[2 * r][c], M[2 * r + 1][c] = dx / hypot(dx, dy), dy / hypot(dx, dy)
        M[2 * r + 1][n] = load.get(j, 0)
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(n):
            if r != c:
                f = M[r][c] / M[c][c]
                M[r] = [a - f * b for a, b in zip(M[r], M[c])]
    k = mem.index(('A', 'U1'))
    return abs(M[k][n] / M[k][k])


def cstr_b03_030():
    dw = (130 - 60) / 10 * 2
    dc = dw / (175 / 350)
    return 760 - (dw / 1.00 + dc / 3.15) * 2.65


def cstr_b03_031():
    p, D, sa, Ab = 2.2, 500, 120, 245
    return ceil(p * pi * D**2 / 4 / (sa * Ab))


def cstr_b03_032():
    M, b, t = 3000 * 2000 / 4, 200, (40, 60)
    I = [b * x**3 / 12 for x in t]
    return max(M * Ii / sum(I) * x / 2 / Ii for x, Ii in zip(t, I))


def cstr_b03_034():
    e, E, v, d = 350e-6, 200000, 0.30, 80
    tau = e * E / (1 + v)   # pure shear: principal strain = tau(1+v)/E
    return tau * pi * d**3 / 16 / 1e6


def cstr_b03_035():
    a, c = radians(30), radians(30 + 180 - 70)
    bx, by = 6 * cos(a), 6 * sin(a)
    T = 90 * bx / 2 / (bx * sin(c) - by * cos(c))
    return hypot(-T * cos(c), 90 - T * sin(c))


def cstr_b03_036():
    D, d, g, p = 2.0, 1.4, 20, 1.2
    A = pi / 4 * (D**2 - d**2)
    S = pi / 32 * (D**4 - d**4) / D
    # g*H = M/S with M = p*D*H^2/2
    return g * S / (p * D / 2)


def cstr_b03_037():
    s, E, v = 90, 70000, 0.33
    sr = v * s / (1 - v)
    assert abs((sr - v * sr - v * s) / E) < 1e-12
    return (s - 2 * v * sr) / E * 200


def cstr_b03_038():
    m, R, r, k, P = 200, 0.6, 0.3, 0.4, 300
    # m a = P - f ;  m k^2 (a / R) = f R - P r
    return (P - P * r / R) / (m + m * k**2 / R**2)