"""Answer checks for mema board 3, items 051-100."""
from math import pi, sqrt, log, log10, atan, cos, sin, degrees, comb


def mema_b03_051():
    p1, p3, t1, cp, k = 100, 900, 300, 1.005, 1.4
    p_int = sqrt(p1 * p3)
    t2 = t1 * (p_int / p1) ** ((k - 1) / k)
    return cp * (t2 - t1)


def mema_b03_052():
    D, d = 120, 30
    return (D ** 2 - d ** 2) / (4 * D)


def mema_b03_054():
    x0, y0 = 9, 5
    return sqrt(x0 ** 2 + y0 ** 2 - 8 * x0 + 6 * y0 - 11)


def mema_b03_055():
    n, k, i, s, bv = 10, 6, 0.08, 150000, 620000
    fk = ((1 + i) ** k - 1) / ((1 + i) ** n - 1)
    return (bv - s * fk) / (1 - fk)


def mema_b03_056():
    # det = k(k - 1) - 12 = 0 -> k = 4 or -3; k = -3 gives inconsistent system
    for k in (-3, 4):
        # compare ratios a1/a2 vs c1/c2
        if abs(k / 2 - 12 / (k + 2)) > 1e-9:
            return k


def mema_b03_057():
    R, t, rs = 300, 40, 25
    r = R - t
    return int((R ** 3 - r ** 3) // (rs ** 3))


def mema_b03_058():
    a, b, c = 10, 17, 21
    s = (a + b + c) / 2
    area = sqrt(s * (s - a) * (s - b) * (s - c))
    return area / s


def mema_b03_059():
    n = 280.4 / 56.08
    dh = -986.1 - (-635.1 - 285.8)
    q = -n * dh
    m_rem = 5.00 - n * 0.01802
    return q / (m_rem * 4.184)


def mema_b03_060():
    # 80*u^2 - 20*u = 30 where u = exp(-0.04*t)
    u = (20 + sqrt(20 ** 2 - 4 * 80 * (-30))) / (2 * 80)
    return -log(u) / 0.04


def mema_b03_061():
    v = (570000 - 420000) / (6500 - 4000)
    f = 420000 - v * 4000
    return f / (110 - v)


def mema_b03_062():
    d, t, p, P = 600, 10, 2.4, 900000
    sh = p * d / (2 * t)
    sL = p * d / (4 * t) + P / (pi * d * t)
    return max(sh, sL) / 2


def mema_b03_064():
    # log2(x^2 - 7x + 10) < 3 -> x^2 - 7x + 10 > 0 and x^2 - 7x + 2 < 0
    return sum(x for x in range(-10, 20) if 0 < x ** 2 - 7 * x + 10 < 8)


def mema_b03_066():
    ab, ao, alpha, beta = 100, 40, 46 * pi / 180, 38 * pi / 180
    at = ab * sin(beta) / sin(pi - alpha - beta)
    h = at * sin(alpha)
    dx = at * cos(alpha) - ao
    return degrees(atan(dx / h))


def mema_b03_067():
    b = (324 / 12) ** (1 / 3)
    a = 12 / (b ** 2)
    return a * (b ** 6)


def mema_b03_069():
    ab, ac = (2, 3, 1), (-1, 2, 3)
    nx = ab[1] * ac[2] - ab[2] * ac[1]
    ny = ab[2] * ac[0] - ab[0] * ac[2]
    nz = ab[0] * ac[1] - ab[1] * ac[0]
    d = -(nx * 2 + ny * 0 + nz * 1)
    return abs(nx * 5 + ny * 4 + nz * 9 + d) / sqrt(nx ** 2 + ny ** 2 + nz ** 2)


def mema_b03_070():
    rb = (36 * 5 + 20 * 3 + 10 * 7) / 10
    ra = 36 + 20 + 10 - rb
    # zero shear in (3, 7): ra - 6*(x - 2) - 20 = 0
    x0 = 2 + (ra - 20) / 6
    return ra * x0 - 20 * (x0 - 3) - 0.5 * 6 * (x0 - 2) ** 2


def mema_b03_072():
    from math import exp
    dchi = 3.04 - 2.20
    return 100 * (1 - exp(-0.25 * dchi ** 2))


def mema_b03_073():
    s1, s2, th = 90, -30, 30 * pi / 180
    sn = (s1 + s2) / 2 + (s1 - s2) / 2 * cos(2 * th)
    tau = (s1 - s2) / 2 * sin(2 * th)
    return sqrt(sn ** 2 + tau ** 2)


def mema_b03_074():
    n = (1.50e-3 / 59.93) * 6.022e23
    t_half = 5.271 * 365.25 * 86400
    lam = log(2) / t_half
    return lam * n / 1e9


def mema_b03_075():
    p, s, n, i, om = 850000, 100000, 8, 0.12, 65000
    ap = i / (1 - (1 + i) ** -n)
    return (p - s) * ap + s * i + om


def mema_b03_076():
    # (1 + 3x - 2x^2)^4 -> coefficient of x^3
    total = 0
    for a in range(5):
        for b in range(5 - a):
            c = 4 - a - b
            if b + 2 * c == 3:
                from math import factorial
                coeff = factorial(4) // (factorial(a) * factorial(b) * factorial(c))
                total += coeff * (1 ** a) * (3 ** b) * ((-2) ** c)
    return total


def mema_b03_077():
    as_, ab, diff = 12e-6, 19e-6, 0.35
    return diff * ab / (ab - as_)


def mema_b03_078():
    v = 0.200 / 2.50
    vf, vg = 0.001091, 0.3925
    return 100 * (v - vf) / (vg - vf)


def mema_b03_079():
    # sqrt(n + 4) - 2 = 7
    return (7 + 2) ** 2 - 4


def mema_b03_080():
    # A(0,0), B(12,0), C(3,6) -> altitude from C is x=3, slope AC = 2, alt from B has slope -1/2
    return -0.5 * (3 - 12)


def mema_b03_081():
    e1, e2, e3 = 7, 12, 2
    return (e2 ** 2 - 2 * e1 * e3) / (e3 ** 2)


def mema_b03_082():
    rg, ig, i_tot = 45, 0.010, 0.100
    return ig * rg / (i_tot - ig)


def mema_b03_083():
    d, t, aw, ec, es, sw0, p = 500, 12, pi, 100, 200, 80, 3.0
    sc0 = -(aw / t) * sw0
    dsc = (p * d / 2) / (t + aw * (es / ec))
    return sc0 + dsc


def mema_b03_084():
    # x(60 - x)/2 = 400 -> x^2 - 60x + 800 = 0; x <= 30
    disc = sqrt(60 ** 2 - 4 * 800)
    roots = [(60 - disc) / 2, (60 + disc) / 2]
    return min(r for r in roots if r <= 30)


def mema_b03_086():
    w, L, i0 = 0.050, 75, 1e-12
    intensity = i0 * (10 ** (L / 10))
    return sqrt(w / (2 * pi * intensity))


def mema_b03_087():
    d, L, T, th_deg, E = 0.025, 0.250, 320, 1.50, 206e9
    J = pi * (d ** 4) / 32
    th = th_deg * pi / 180
    G = T * L / (J * th)
    return E / (2 * G) - 1


def mema_b03_088():
    return 54 * 60 / 360


def mema_b03_089():
    cc1 = 120000 + 90000 / (1.10 ** 4 - 1)
    factor = 1 + 1 / (1.10 ** 16 - 1)
    return cc1 / factor


def mema_b03_090():
    t_n2 = 27 + 273.15
    return t_n2 * (32.0 / 28.0) - 273.15


def mema_b03_092():
    d, rhos, rhof, v, g = 0.0040, 7850, 880, 0.035, 9.81
    return (d ** 2) * (rhos - rhof) * g / (18 * v)


def mema_b03_093():
    # t + u = 11, u - t = 3
    u = (11 + 3) // 2
    t = 11 - u
    return 10 * t + u


def mema_b03_094():
    from math import asin
    ab, bc, cd = 50, 70, 60
    B, C = 105 * pi / 180, 115 * pi / 180
    ac = sqrt(ab ** 2 + bc ** 2 - 2 * ab * bc * cos(B))
    bca = asin(ab * sin(B) / ac)
    acd = C - bca
    return sqrt(ac ** 2 + cd ** 2 - 2 * ac * cd * cos(acd))


def mema_b03_095():
    ws = (900 - 100) / 1000
    wloss = 4.184 * 0.060
    return 100 * ws / (ws + wloss)


def mema_b03_096():
    # (r^2 - 7r + k) - (r^2 - 5r + k - 4) = 0 -> -2r + 4 = 0 -> r = 2
    r = 4 / 2
    return (7 - r) * (5 - r)


def mema_b03_098():
    heq = 2.0 + 0.80 * 1.5
    return 0.98 * sqrt(2 * 9.81 * heq)


def mema_b03_099():
    m, M, L, th, g = 0.0120, 2.40, 1.50, 28.0 * pi / 180, 9.81
    h = L * (1 - cos(th))
    V = sqrt(2 * g * h)
    return (m + M) / m * V


def mema_b03_100():
    # x^2 + y^2 - 4x + 2y - 95 = 0 -> (x - 2)^2 + (y + 1)^2 = 100
    r2 = 2 ** 2 + (-1) ** 2 + 95
    d = abs(3 * 2 + 4 * (-1) - 32) / sqrt(3 ** 2 + 4 ** 2)
    return 2 * sqrt(r2 - d ** 2)



