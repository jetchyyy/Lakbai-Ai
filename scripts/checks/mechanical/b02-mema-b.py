"""Answer checks for mema board 2, items 051-100."""
from math import pi, sqrt, log, log10, atan, atan2, cos, sin, tan, asin, acos, degrees, radians


def mema_b02_051():
    e = 0.5
    p = abs(3 * 2 + 4 * 3 - 63) / sqrt(3**2 + 4**2)
    return p / (1 / e - e)


def mema_b02_052():
    return degrees(atan(5 / 2) + atan(4 / 3))


def mema_b02_053():
    gamma = 0.85 * 9.81
    v_head = (10.0 - 4.0) - (0.60 + 1.40)
    return 101.325 + gamma * ((10.0 - 14.5) - v_head - 0.60)


def mema_b02_055():
    x = 7
    return (x - 2) * (x - 5)


def mema_b02_056():
    vx, vy, vz = 7 - 1, 4 - 0, 5 - 2
    length = sqrt(vx**2 + vy**2 + vz**2)
    return degrees(asin(vy / length))


def mema_b02_058():
    L, A, E, rho, g, P = 400.0, 300e-6, 200e9, 7850.0, 9.81, 12000.0
    W = rho * g * A * L
    return (P * L / (A * E) + W * L / (2 * A * E)) * 1000.0


def mema_b02_059():
    x, y = 6.0, 4.0
    z_mid = (2.0 + 7.0) / 2.0
    return sqrt(x**2 + y**2 + z_mid**2)


def mema_b02_060():
    # Bisector 1 (+): 13(3x - 4y + 12) = 5(5x + 12y - 24) => 14x - 112y + 276 = 0
    m_plus = 14.0 / 112.0
    m_minus = -64.0 / 8.0
    m1 = 3.0 / 4.0
    # Acute bisector makes < 45 deg with L1
    ang_plus = abs(degrees(atan((m1 - m_plus) / (1 + m1 * m_plus))))
    return m_plus if ang_plus < 45.0 else m_minus


def mema_b02_061():
    T_H, T_0, T_L = 527 + 273.15, 27 + 273.15, -23 + 273.15
    eta = 1.0 - T_0 / T_H
    cop = T_L / (T_0 - T_L)
    return eta * cop


def mema_b02_063():
    b, h, P, e = 40.0, 80.0, 16000.0, 200.0
    A = b * h
    S = b * h**2 / 6.0
    return (P * e / S) - (P / A)


def mema_b02_064():
    s80, vc80, fc = 2400000.0, 1440000.0, 750000.0
    contrib_ratio = 1.0 - vc80 / s80
    s100 = s80 / 0.80
    be_sales = fc / contrib_ratio
    return 100.0 * be_sales / s100


def mema_b02_065():
    s, p = 7.3, 12.0
    return (s + sqrt(s**2 - 4 * p)) / 2.0


def mema_b02_067():
    q1 = (120000.0 - 60000.0) / (80.0 - 50.0)
    q2 = (60000.0 + 114000.0 - 120000.0) / (50.0 - 35.0)
    return q1 + q2


def mema_b02_068():
    n, V, T, a, b, R = 2.0, 0.50, 300.0, 3.59, 0.0427, 0.08206
    return (n * R * T) / (V - n * b) - (a * n**2) / (V**2)


def mema_b02_069():
    h, alpha, beta = 18.0, radians(14.0), radians(42.0)
    return h * sin(pi / 2 - beta) / sin(beta - alpha)


def mema_b02_070():
    L, w, H, y0, a, g = 2.4, 1.0, 1.2, 0.90, 3.924, 9.81
    slope = a / g
    y_front = H - L * slope
    y_avg = (H + y_front) / 2.0
    return (y0 - y_avg) * L * w * 1000.0


def mema_b02_072():
    p1 = 1**50 + 3 * (1**25) - 4 * (1**12) + 5
    pm1 = (-1)**50 + 3 * ((-1)**25) - 4 * ((-1)**12) + 5
    b = (p1 + pm1) / 2.0
    a = p1 - b
    return a * 4 + b


def mema_b02_074():
    f = 24.0 / 60.0
    return f * 15.0


def mema_b02_075():
    # (3h + 4)/2 * h = 170 => 3h^2 + 4h - 340 = 0
    return (-4.0 + sqrt(4.0**2 - 4 * 3 * (-340.0))) / (2 * 3.0)


def mema_b02_076():
    L, E, nu = 100.0, 200000.0, 0.30
    sx, sy, sz = 120.0, 80.0, -50.0
    ev = (1.0 - 2 * nu) / E * (sx + sy + sz)
    return ev * (L**3)


def mema_b02_077():
    mv0, bv0, s, dep, om, t, i, n = 500000.0, 300000.0, 100000.0, 50000.0, 80000.0, 0.30, 0.10, 4
    p_net = mv0 - t * (mv0 - bv0)
    ap = i * (1 + i)**n / ((1 + i)**n - 1)
    cr = (p_net - s) * ap + s * i
    return cr + om * (1 - t) - dep * t


def mema_b02_078():
    D, y = 2.50, 0.350
    return degrees(atan(y / D)) / 2.0


def mema_b02_080():
    s, s2 = 4.0, 10.0
    xy = (s**2 - s2) / 2.0
    return s2**2 - 2.0 * xy**2


def mema_b02_081():
    tot = (0.36 * 15.0) / (0.45 - 0.36)
    return tot * (0.75 - 0.45) / (0.75 - 0.25)


def mema_b02_083():
    T1, T2, T3, cp, cv = 300.0, 480.0, 1554.0, 1.005, 0.718
    qin = cp * (T3 - T2)
    qout = cv * (T3 - T1)
    return 100.0 * (1.0 - qout / qin)


def mema_b02_084():
    # (x - 2)^2 = 3x - 2 => x^2 - 7x + 6 = 0; reject x = 1 (base -1)
    roots = [(7.0 + sqrt(49 - 24)) / 2.0, (7.0 - sqrt(49 - 24)) / 2.0]
    return [x for x in roots if x - 2 > 0 and x - 2 != 1][0]


def mema_b02_087():
    m, M, mw, cw, Ccal, dT = 1.60, 128.17, 1.20, 4.184, 1.80, 33.4 - 24.0
    q = (mw * cw + Ccal) * dT
    return -q / (m / M)


def mema_b02_088():
    E, nu, e1, e2 = 200000.0, 0.30, 500e-6, -100e-6
    return E / (1.0 - nu**2) * (e1 + nu * e2)


def mema_b02_089():
    s, d = 5.0, 3.0
    log_val = 1.5 * d - 0.5 * s
    return 10.0 ** log_val


def mema_b02_090():
    a, b, c = 10.0, 14.0, 16.0
    s = (a + b + c) / 2.0
    return 2.0 / (a + b) * sqrt(a * b * s * (s - c))


def mema_b02_091():
    P, Ef, t, M, Na = 900e6, 200.0 * 1.602e-13, 86400.0, 235.04, 6.022e23
    N = P * t / Ef
    return (N / Na) * M / 1000.0


def mema_b02_092():
    a, b, x = 12.0 / 2.0, 4.50, 4.00 / 2.0
    return b * sqrt(1.0 - (x / a)**2)


def mema_b02_094():
    v, ret, c, dT, Lf = 340.0, 0.85, 128.0, 327.0 - 27.0, 24500.0
    q_avail = ret * 0.5 * v**2
    return 100.0 * (q_avail - c * dT) / Lf


def mema_b02_095():
    m_po, m_pb, m_he = 209.98287, 205.97447, 4.00260
    Q = (m_po - m_pb - m_he) * 931.5
    return Q * m_pb / (m_pb + m_he)


def mema_b02_096():
    return 100.0 * 9.0 / (6 * 24)


def mema_b02_097():
    x = sqrt(3.0)
    return 3.0 * x


def mema_b02_098():
    # 6/t + 9/(t+6) = 1 => t^2 - 9t - 36 = 0
    return (9.0 + sqrt(9.0**2 - 4 * 1 * (-36.0))) / 2.0


def mema_b02_099():
    f1, sg = 240.0, 7.50
    return f1 * sqrt(1.0 - 1.0 / sg)


def mema_b02_100():
    d, h1, h2 = 0.40, 0.90, 1.50
    return (pi * d**2 / 4.0) * (h1 + h2) / 2.0
