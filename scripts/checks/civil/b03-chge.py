"""Answer checks for Civil mock board 3, CHGE."""
from math import *


def _root(f, lo, hi):
    """Bisection; f(lo) and f(hi) differ in sign."""
    for _ in range(200):
        m = (lo + hi) / 2
        if (f(m) > 0) == (f(lo) > 0):
            lo = m
        else:
            hi = m
    return m


def _simpson(f, a, b, n=2000):
    h = (b - a) / n
    return h / 3 * (f(a) + f(b) + sum((4 if i % 2 else 2) * f(a + i * h) for i in range(1, n)))


def chge_b03_001():
    gc, gw, H, top, B, hw, xa = 23.5, 9.81, 10, 1.5, 5.5, 9.5, 0.5
    # moments about mid-base, positive restoring
    rect, tri = gc * top * H, gc * (B - top) * H / 2
    U = gw * hw * B / 2
    M0 = rect * (B / 2 - top / 2) + tri * (B / 2 - (top + (B - top) / 3)) - gw * hw ** 3 / 6 - U * (B / 2 - B / 3)
    V0 = rect + tri - U
    arm = B / 2 - xa
    # reaction eccentricity toward the toe = -(net restoring moment)/V = B/6
    return _root(lambda T: -(M0 + T * arm) / (V0 + T) - B / 6, 0, 2000)


def chge_b03_002():
    H, L, D, f, g = 180, 2400, 0.5, 0.02, 9.81
    A = pi * D * D / 4
    P = lambda Q: g * Q * (H - f * L / D * (Q / A) ** 2 / (2 * g))
    lo, hi = 0.0, 1.2
    for _ in range(200):
        a, b = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        lo, hi = (a, hi) if P(a) < P(b) else (lo, b)
    return P(lo)


def chge_b03_003():
    cv, H, Sf, tc, t = 2.4, 5.0, 240, 1.0, 2.0
    Tv = cv * (t - tc / 2) / (H / 2) ** 2
    U = 100 - 10 ** ((1.781 - Tv) / 0.933)
    return Sf * U / 100


def chge_b03_004():
    ng, ns = 0.40, 0.36
    gravel, sand = 1 - ng, ng * (1 - ns)
    return 100 * sand / (sand + gravel)


def chge_b03_005():
    s, ua, uw, chi = 150, 0, -40, 0.6
    return s - ua + chi * (ua - uw)


def chge_b03_006():
    L, V, dp, rho = 900, 2.4, 500e3, 1000
    T = 2 * rho * L * V / dp
    assert T > 2 * L / 1200
    return T


def chge_b03_007():
    Lo, Wo, tw, hw_, gc, gw, FS, wt = 8, 5, 0.25, 3.0, 24, 9.81, 1.2, 1.0
    walls = (Lo * Wo - (Lo - 2 * tw) * (Wo - 2 * tw)) * hw_ * gc
    return _root(lambda t: walls + gc * Lo * Wo * t - FS * gw * Lo * Wo * (hw_ + t - wt), 0, 10)


def chge_b03_008():
    b, n, Q, r, rw = 10, 0.28, 0.015, 60, 0.15
    return _simpson(lambda x: 2 * pi * x * b * n / Q, rw, r) / 86400


def chge_b03_009():
    R, h, rpm, T = 0.15, 0.0008, 600, 4.0
    w = rpm * 2 * pi / 60
    per_mu = 2 * _simpson(lambda r: r * (w * r / h) * 2 * pi * r, 0, R)
    return T / per_mu


def chge_b03_011():
    W, a, h1, h2, g = 10, radians(20), 6.0, 2.5, 9.81
    l = (W / 2) / cos(a)
    P = g * l * (h1 ** 2 - h2 ** 2) / 2
    # hinge moments: water at mid-leaf, contact thrust square to the lock axis
    return P * (l / 2) / (l * sin(a))


def chge_b03_013():
    s, u0, d1, d3, B, A, c, phi = 150, 40, 80, 36, 0.9, 0.5, 10, radians(28)
    u = u0 + B * (d3 + A * (d1 - d3))
    return c + (s + d1 - u) * tan(phi)


def chge_b03_014():
    S = lambda H, p: 0.28 * H * 1000 / 1.9 * log10((p + 60) / p)
    return (S(5, 120) - S(3, 110)) / 8000


def chge_b03_015():
    N0, Q = 1450, 0.065
    need = 20 + 1500 * Q * Q
    # similar point on the full-speed curve: (Q/r, need/r^2)
    r = _root(lambda r: (50 - 2500 * (Q / r) ** 2) - need / r ** 2, 0.5, 1.2)
    return N0 * r


def chge_b03_016():
    D, h1, h2, g = 1.6, 4.0, 2.5, 9.81
    R = D / 2
    net = lambda y: g * ((h1 + y) - (h2 + y)) * 2 * sqrt(max(R * R - y * y, 0))
    # y measured down from the centre; moments about the hinge at y = -R
    return _simpson(lambda y: net(y) * (y + R), -R, R, 20000) / D


def chge_b03_017():
    g, phi, H, a, s = 18, radians(30), 5.0, 1.0, 3.0
    Ka = tan(pi / 4 - phi / 2) ** 2
    Kp = 1 / Ka
    def M(d):
        Pa = Ka * g * (H + d) ** 2 / 2
        Pp = Kp * g * d * d / 2
        return Pa * (2 * (H + d) / 3 - a) - Pp * (H + 2 * d / 3 - a)
    d = _root(M, 0.5, 8)
    return (Ka * g * (H + d) ** 2 / 2 - Kp * g * d * d / 2) * s


def chge_b03_018():
    q, cu, g, FS = 110, 22, 17, 3
    return _root(lambda D: 6.0 * cu / (q - g * D) - FS, 0, 6)


def chge_b03_019():
    b, n, S0, Q, g = 4.0, 0.015, 0.001, 10.0, 9.81
    def state(y):
        V = Q / (b * y)
        R = b * y / (b + 2 * y)
        return y + V * V / (2 * g), n * n * V * V / R ** (4 / 3)
    E1, S1 = state(1.8)
    E2, S2 = state(2.0)
    return (E2 - E1) / (S0 - (S1 + S2) / 2)


def chge_b03_021():
    w, r = 0.62, 0.035
    Ms = 100.0
    # oven-dry mass = Ms + r*Mw ; loss on drying = Mw
    Mw = _root(lambda m: m / (Ms + r * m) - w, 0, 200)
    return (Mw + r * Mw) / Ms * 100


def chge_b03_022():
    R, rpm, rho = 0.6, 150, 1000
    w = rpm * pi / 30
    return _simpson(lambda r: rho * w * w * r * r / 2 * 2 * pi * r, 0, R) / 1000


def chge_b03_023():
    gc, gw, H, top, B, hw, mu, FS, gs, phi = 23.5, 9.81, 12, 2.5, 9, 11, 0.75, 1.25, 9.0, radians(30)
    Ka = (1 - sin(phi)) / (1 + sin(phi))
    resist = mu * (gc * (top + B) / 2 * H - gw * hw * B / 2)
    return _root(lambda h: resist / (gw * hw ** 2 / 2 + Ka * gs * h * h / 2) - FS, 0, 11)


def chge_b03_024():
    lab, Pc, G, gw, field = 18.2, 0.28, 2.65, 9.81, 19.4
    volume = Pc / (G * gw) + (1 - Pc) / lab  # volume per unit dry weight
    return field * volume * 100


def chge_b03_025():
    h1, h2, L, w, k = 8, 6, 400, 1.0e-8, 2.0e-5
    h2x = lambda x: h1 ** 2 + (h2 ** 2 - h1 ** 2) * x / L + w / k * x * (L - x)
    return _root(lambda x: h2x(x + 0.01) - h2x(x - 0.01), 1, L - 1)


def chge_b03_026():
    g, c, phi, H = 18, 12, radians(24), 5.0
    Ka = tan(pi / 4 - phi / 2) ** 2
    q = 2 * c / sqrt(Ka)
    return _simpson(lambda z: Ka * (g * z + q) - 2 * c * sqrt(Ka), 0, H)


def chge_b03_027():
    D, v, rho = 0.06, 30, 1000
    A = pi * D * D / 4
    P = lambda u: rho * A * (v - u) ** 2 * u
    return max(P(i * v / 30000) for i in range(30001)) / 1000


def chge_b03_028():
    q, y1, g = 3.0, 2.0, 9.81
    E = lambda y: y + (q / y) ** 2 / (2 * g)
    yc = (q * q / g) ** (1 / 3)
    return _root(lambda y: E(y) - E(y1), 0.1, yc)


def chge_b03_029():
    a, b, c = 150, 210, 252
    beta1 = (c - b) / (b - a)
    beta0 = b - beta1 * a
    return beta0 / (1 - beta1)


def chge_b03_030():
    r, g = 1.8, 9.81
    # moment about the surface diameter from horizontal strips
    M = _simpson(lambda y: g * y * 2 * sqrt(max(r * r - y * y, 0)) * y, 0, r, 200000)
    return M / r


def chge_b03_031():
    cu, R, th, W, d, x, FS = 34, 12, radians(85), 1600, 4.5, 7.0, 1.4
    resist = cu * (R * th) * R
    return _root(lambda B: resist / (W * d - B * x) - FS, 0, 700)


def chge_b03_032():
    Q, demand, residual, strength = 12000, 2.4, 0.6, 0.65
    return Q * 1000 * (demand + residual) / 1e6 / strength


def chge_b03_033():
    W, GM, L, B, SG, g = 4200, 1.10, 10, 8.0, 0.85, 9.81
    i = 2 * L * (B / 2) ** 3 / 12
    return GM - SG * g * i / W


def chge_b03_035():
    H, gs, gw, head, FS = 9.0, 18.5, 9.81, 6.0, 1.25
    return _root(lambda D: gs * (H - D) / (gw * head) - FS, 0, H)


def chge_b03_036():
    H, g = 3.6, 9.81
    moment = lambda pv: _simpson(lambda z: (g * z - pv) * (H - z), 0, H)  # z down from the top
    return _root(moment, 0, g * H)


def chge_b03_037():
    N1, w1, N2, w2 = 12, 52.0, 45, 41.0
    slope = (w2 - w1) / (log10(N2) - log10(N1))
    return w1 + slope * (log10(25) - log10(N1))


def chge_b03_039():
    L, D, f, Q, g, h0, rise = 600, 0.25, 0.02, 0.09, 9.81, 32, 4.0
    A = pi * D * D / 4
    hf = _simpson(lambda x: f / D * (Q * (1 - x / L) / A) ** 2 / (2 * g), 0, L)
    return h0 - rise - hf


def chge_b03_040():
    k1, e1, e2 = 4.0e-2, 0.75, 0.55
    F = lambda e: e ** 3 / (1 + e)
    return k1 / F(e1) * F(e2)


def chge_b03_041():
    g, h, k = 9.81, 8.1, 0.9
    xm = sqrt(h / k)
    FV = g * _simpson(lambda x: h - k * x * x, 0, xm)
    return hypot(g * h * h / 2, FV)


def chge_b03_042():
    gs, H, th, phi, Q = 18, 6.0, radians(55), radians(32), 80
    V = gs * H * (H / tan(th)) / 2 + Q
    # reaction on the plane acts at phi to its normal; resolve vertical then horizontal
    R = V / cos(th - phi)
    return R * sin(th - phi)


def chge_b03_043():
    b, y1, y2, g, rho = 3.0, 2.5, 0.5, 9.81, 1000
    Q = b * sqrt(2 * g * (y1 - y2) / (y2 ** -2 - y1 ** -2))
    F = rho * g * b * (y1 ** 2 - y2 ** 2) / 2 - rho * Q * (Q / (b * y2) - Q / (b * y1))
    return F / 1000


def chge_b03_044():
    L, b, d, KG, w, x, g = 24, 8, 1.5, 2.4, 150, 3.0, 9.81
    V = L * b * d
    GM = d / 2 + (L * b ** 3 / 12) / V - KG
    return degrees(atan(w * x / (g * V * GM)))


def chge_b03_045():
    u0, H, cv, t, z = 90, 6.0, 1.5, 2.0, 1.5
    Hd = H / 2
    return 4 * u0 / pi * sin(pi * z / (2 * Hd)) * exp(-pi ** 2 * (cv * t / Hd ** 2) / 4)


def chge_b03_046():
    H, n, S1, S2 = 1.5, 0.42, 0.35, 0.80
    return (n * H * S2 - n * H * S1) * 1000


def chge_b03_048():
    r, g = 1.2, 9.81
    n = 20000
    Fx = Fy = 0.0
    # integrate pressure round the surface; angle t measured from the crown, positive upstream
    for side, a, b, surface in ((-1, 0, pi, r), (1, pi / 2, pi, 0.0)):
        h = (b - a) / n
        for i in range(n):
            t = a + (i + 0.5) * h
            y = r * cos(t)  # height above the axis
            p = g * (surface - y)
            x_out = side * sin(t)  # outward normal
            Fx += -p * x_out * r * h
            Fy += -p * cos(t) * r * h
    return hypot(Fx, Fy)


def chge_b03_049():
    L, B, Q, vs = 24, 8.0, 6000, 0.25e-3
    detention = L * B * 3.0 / (Q / 86400)
    return min(1, vs * detention / 3.0) * 100


def chge_b03_050():
    b, n, S, tau, gw = 6.0, 0.022, 0.002, 20, 9810
    R = tau / (gw * S)
    y = _root(lambda y: b * y / (b + 2 * y) - R, 0.1, 10)
    return b * y * R ** (2 / 3) * sqrt(S) / n
