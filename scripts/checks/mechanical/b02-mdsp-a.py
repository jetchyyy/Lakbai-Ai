"""Answer checks for mock board 2, MDSP items 001-050."""
from math import acos, asin, atan, atan2, ceil, cos, degrees, exp, hypot, log, pi, radians, sin, sqrt, tan


def mdsp_b02_001():
    D, d = 1.5, 0.25
    C = D / d
    Fm, Fa = (220 + 80) / 2, (220 - 80) / 2
    Kw = (4 * C - 1) / (4 * C - 4) + 0.615 / C
    Ks = 1 + 0.5 / C
    tau_m = Ks * 8 * Fm * D / (pi * d**3)
    tau_a = Kw * 8 * Fa * D / (pi * d**3)
    return 1 / (tau_m / 150000 + tau_a / 45000)


def mdsp_b02_002():
    I1, I2, N1, T = 12, 6, 900, 180
    w1 = N1 * 2 * pi / 60
    wc = I1 * w1 / (I1 + I2)
    return I2 * wc / T


def mdsp_b02_003():
    d, T, Kts, qs, Se = 0.050, 1200, 1.8, 0.75, 210e6
    Kfs = 1 + qs * (Kts - 1)
    tau_a = Kfs * 16 * T / (pi * d**3)
    return Se / (sqrt(3) * tau_a)


def mdsp_b02_004():
    Ns, Np1, Np2, Nr, wA = 24, 36, 20, 80, 120
    e = -(Ns / Np1) * (Np2 / Nr)
    return wA + (0 - wA) / e


def mdsp_b02_007():
    W, ro, ri, f, N = 12000, 5, 2, 0.05, 600
    rp = (2 / 3) * (ro**3 - ri**3) / (ro**2 - ri**2)
    rw = (ro + ri) / 2
    return f * W * (rp - rw) * N / 63025


def mdsp_b02_008():
    m = 3.22 / 32.2
    rg = 5 / 12
    w = 1200 * 2 * pi / 60
    Fc = m * rg * w**2
    Fn = Fc - 120
    A = 2 * 6 * radians(60)
    return Fn / A


def mdsp_b02_010():
    A, k, c, L, P, e, E = 3.338, 1.505, 2.25, 144, 30000, 0.50, 30e6
    arg = (L / (2 * k)) * sqrt(P / (A * E))
    return (P / A) * (1 + (e * c / k**2) / cos(arg))


def mdsp_b02_011():
    Ro, Ri, mu, ps, h = 0.150, 0.075, 0.04, 2.4e6, 0.05e-3
    Q = pi * ps * h**3 / (6 * mu * log(Ro / Ri))
    return Q * 1e6


def mdsp_b02_013():
    y1, y2, P, e, At = 50, 250, 24000, 180, 157
    Ft2 = P * e * y2 / (2 * (y1**2 + y2**2))
    sig = Ft2 / At
    tau = P / (4 * At)
    return sig / 2 + hypot(sig / 2, tau)


def mdsp_b02_016():
    d0, L0, L, P = 12.5, 50.0, 62.5, 58900
    A0 = pi * d0**2 / 4
    S = P / A0
    e = (L - L0) / L0
    return S * (1 + e)


def mdsp_b02_017():
    dm, p, h, F, pb = 29, 6, 3, 4500, 5.0
    A1 = 0.5 * pi * dm * h
    n = ceil(F / (pb * A1))
    return n * p


def mdsp_b02_019():
    Do, Di, P1, P2, e = 6, 4, 18000, 6000, 10
    A = pi * (Do**2 - Di**2) / 4
    I = pi * (Do**4 - Di**4) / 64
    M = P2 * e
    return -(P1 + P2) / A + M * (Do / 2) / I


def mdsp_b02_021():
    P, L, t, w1, w2, E = 36000, 600, 8, 30, 60, 200000
    return (P * L / (E * t * (w2 - w1))) * log(w2 / w1)


def mdsp_b02_022():
    L, Do, dT, alpha, E, sig = 40000, 168.3, 180, 12e-6, 200000, 100
    delta = alpha * L * dT
    return sqrt(3 * E * Do * delta / (2 * sig)) / 1000


def mdsp_b02_024():
    beta = 100
    return beta / 4


def mdsp_b02_025():
    ri, rc, ro, pc, pi_svc = 2, 3, 4, 4000, 15000
    sig_c = -2 * pc * rc**2 / (rc**2 - ri**2)
    sig_i = pi_svc * (ro**2 + ri**2) / (ro**2 - ri**2)
    return sig_c + sig_i


def mdsp_b02_026():
    m, z1, phi = 4, 14, radians(20)
    zmin = 2 / sin(phi) ** 2
    x = 1 - z1 / zmin
    return m * (z1 + 2 + 2 * x)


def mdsp_b02_027():
    L, w, Nw = 300, 40, 120
    f = 0.25 * w
    passes = (0.30 / 2) / 0.025 + 2
    return passes * L / (f * Nw)


def mdsp_b02_028():
    D, P, S, E = 72, 200, 15000, 0.85
    te = P * D / (2 * S * E - 0.2 * P)
    tt = 0.885 * P * D / (S * E - 0.1 * P)
    return tt - te


def mdsp_b02_032():
    t, p, C = 0.50, 8.0, 112000
    return C * (t / p) ** 2


def mdsp_b02_033():
    P, v = 18000, 6.0
    Ft = P / v
    return 2 * Ft / 1000


def mdsp_b02_035():
    D, Lbay = 2.5, 60
    L = 6.0 * D ** (2 / 3)
    return ceil(Lbay / L) + 1


def mdsp_b02_036():
    r, a, b, c, F, mu = 0.200, 400, 1000, 250, 800, 0.30
    N1 = F * b / (a - mu * c)
    N2 = F * b / (a + mu * c)
    return mu * (N1 + N2) * r


def mdsp_b02_037():
    Rb, rr, N, th = 0.045, 0.015, 600, radians(20)
    w = N * 2 * pi / 60
    return w * (Rb + rr) * tan(th) / cos(th)


def mdsp_b02_038():
    d, L, rho, g, F, T = 0.100, 4.0, 7850, 9.81, 120e3, 5.0e3
    w = rho * (pi * d**2 / 4) * g
    M = w * L**2 / 8
    sig = -4 * F / (pi * d**2) - 32 * M / (pi * d**3)
    tau = 16 * T / (pi * d**3)
    return hypot(sig, sqrt(3) * tau) / 1e6


def mdsp_b02_040():
    Pd, Tp, Tg, b, s = 5, 20, 40, 1.25, 20000
    gam = atan2(Tp, Tg)
    Tv = Tp / cos(gam)
    Y = 0.320 + (Tv - 20) / (25 - 20) * (0.340 - 0.320)
    Dp, Dg = Tp / Pd, Tg / Pd
    L = 0.5 * hypot(Dp, Dg)
    return (s * b * Y / Pd) * ((L - b) / L)


def mdsp_b02_043():
    A, E, L, dlt, W = 0.20, 12e6, 200, 0.040, 12000
    k = A * E / L
    dc = (W + 2 * k * dlt) / (3 * k)
    return (k * dc) / A


def mdsp_b02_044():
    r, mu, N, th0 = 0.250, 0.35, 4000, radians(60)
    mu_p = mu * 4 * sin(th0) / (2 * th0 + sin(2 * th0))
    return (mu_p - mu) * N * r


def mdsp_b02_047():
    d, D, C, mu, th2 = 12, 36, 60, 0.30, radians(225)
    th1 = pi - 2 * asin((D - d) / (2 * C))
    f1_eff = 1 - exp(-mu * th1)
    f2_eff = 1 - exp(-mu * th2)
    return 100 * (f2_eff - f1_eff) / f1_eff


def mdsp_b02_048():
    r, L, w2, th = 0.100, 0.300, 10.0, radians(60)
    dt = 1e-6
    def mid(a):
        ax, ay = r * cos(a), r * sin(a)
        bx = ax + sqrt(L**2 - ay**2)
        return 0.5 * (ax + bx), 0.5 * ay
    x1, y1 = mid(th - w2 * dt)
    x2, y2 = mid(th + w2 * dt)
    return hypot(x2 - x1, y2 - y1) / (2 * dt)


def mdsp_b02_050():
    d, Do, E = 2.0000, 4.000, 30e6
    dlt = 2.0036 - 2.0000
    return (E * dlt / (2 * d)) * (1 - (d / Do) ** 2)
