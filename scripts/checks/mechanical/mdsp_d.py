"""Answer checks for Mechanical practice bank part mdsp-d."""
from math import ceil, cos, exp, log, pi, radians, sin, sqrt, tan, atan, asin, degrees, floor


def mdsp_217():
    T, r, f, a, b, e = 120, 0.150, 0.30, 0.250, 0.450, 0.050
    N = T / (f * r)
    return N * (a + f * e) / (a + b)


def mdsp_218():
    F, a, b, e, r, f = 400, 300, 600, 80, 0.200, 0.35
    N = F * (a + b) / (a - f * e)
    return f * N * r


def mdsp_219():
    a, e = 90, 250
    return a / e


def mdsp_220():
    D, n, N, f = 0.400, 600, 1800, 0.30
    return f * N * pi * D * n / 60 / 1000


def mdsp_221():
    A, N, D, n = 80 * 150, 6000, 0.300, 400
    return N / A * pi * D * n / 60


def mdsp_222():
    F1, f, th, r = 4000, 0.25, radians(240), 0.250
    return (F1 - F1 / exp(f * th)) * r


def mdsp_223():
    m, v, h, md, c = 2000, 3.0, 2.0, 12, 460
    return (0.5 * m * v * v + m * 9.81 * h) / (md * c)


def mdsp_224():
    F2, a, F1, b, L = 1000, 150, 3000, 40, 500
    return (F2 * a - F1 * b) / L


def mdsp_225():
    ro, ri, F, f, n = 0.150, 0.075, 5000, 0.30, 2
    return n * f * F * (ro + ri) / 2


def mdsp_226():
    T, F, f, ro, ri = 200, 3000, 0.12, 0.100, 0.060
    return ceil(T / (f * F * (ro + ri) / 2))


def mdsp_227():
    P, n, rm, a, f = 15000, 1450, 0.150, radians(12.5), 0.30
    T = P / (2 * pi * n / 60)
    return T * sin(a) / (f * rm)


def mdsp_228():
    m, r, R, f, z = 1.2, 0.120, 0.150, 0.25, 4
    w, w1 = 1200 * pi / 30, 750 * pi / 30
    return z * f * m * r * (w * w - w1 * w1) * R


def mdsp_231():
    dE, N, Cf, r = 3500, 300, 0.04, 0.600
    w = 2 * pi * N / 60
    return dE / (w * w * Cf) / r ** 2


def mdsp_232():
    I, w1, w2 = 12, 240 * pi / 30, 210 * pi / 30
    return I * (w1 * w1 - w2 * w2) / 2


def mdsp_233():
    I, w = 8.0, 600 * pi / 30
    return (I * w * w - 0.5 * I * w * w) / 1000


def mdsp_234():
    total, seen = 0, [0]
    for area in (400, -550, 320, -480, 610, -300):
        total += area
        seen.append(total)
    return max(seen) - min(seen)


def mdsp_235():
    ro, ri, p = 125, 75, 0.25
    n = 2000
    dr = (ro - ri) / n
    return sum(p * ri / r * 2 * pi * r * dr for r in (ri + (k + 0.5) * dr for k in range(n))) / 1000


def mdsp_236():
    I, w, T = 25, 600 * pi / 30, 150
    t = I * w / T
    return w / 2 * t / (2 * pi)


def mdsp_238():
    d, t, s = 25, 10, 310
    return pi * d * t * s / 1000


def mdsp_239():
    d, t, s, spm, eta = 80, 3.0, 350, 40, 0.75
    F = pi * d * t * s
    return F * t / 1000 / 2 * spm / 60 / eta


def mdsp_240():
    t, ss, sc = 14, 320, 1100
    return 4 * t * ss / sc


def mdsp_241():
    F, t, k, s = 360, 10, 0.40, 5.0
    return F * k * t / (k * t + s)


def mdsp_242():
    w, h, d, n, t, s = 200, 120, 18, 4, 8.0, 320
    return (2 * (w + h) + n * pi * d) * t * s / 1000


def mdsp_243():
    W, tp, tc, r = 4200, 0.25, 2.0, 0.500
    w1, w2 = 200 * pi / 30, 170 * pi / 30
    dE = W * (1 - tp / tc)
    return 2 * dE / (r * r * (w1 * w1 - w2 * w2))


def mdsp_244():
    p, R, S, E, c = 1.4, 600, 120, 0.85, 1.5
    return p * R / (S * E - 0.6 * p) + c


def mdsp_245():
    D, t, s = 900, 8, 120
    return 2 * t * s / D


def mdsp_246():
    p, D, t = 1.50, 2400, 10
    return p * D / (4 * t)


def mdsp_247():
    D, h, A, S = 1200, 30.0, 300, 140
    p = 9.81 * h / 1000
    return 2 * A * S / (p * D)


def mdsp_249():
    p, D, S, EL, EG = 2.0, 1000, 100, 0.85, 0.40
    return max(p * D / (2 * S * EL), p * D / (4 * S * EG))


def mdsp_250():
    p, D, S, E = 250, 48, 15000, 0.80
    return p * D / (2 * S * E)


def mdsp_251():
    p, R, S, E = 2.0, 750, 110, 0.85
    return p * R / (2 * S * E - 0.2 * p)


def mdsp_252():
    p, ri, ro = 40, 50, 100
    return p * (ro ** 2 + ri ** 2) / (ro ** 2 - ri ** 2)


def mdsp_253():
    di, p, s = 120, 30, 90
    return di * sqrt((s + p) / (s - p))


def mdsp_254():
    p, ri, ro = 50, 40, 60
    st = p * (ro ** 2 + ri ** 2) / (ro ** 2 - ri ** 2)
    return (st - (-p)) / 2


def mdsp_255():
    Do, t, S = 60.3, 3.9, 103
    return 2 * S * t / Do


def mdsp_256():
    p, S = 6.2, 95
    need = 1000 * p / S
    return min(x for x in (40, 60, 80, 160) if x >= need)


def mdsp_257():
    Do, p, S, c = 168.3, 5.0, 100, 2.5
    return p * Do / (2 * S) + c


def mdsp_258():
    tmin, tol = 6.71, 0.125
    return tmin / (1 - tol)


def mdsp_259():
    L, t1, t2, a = 40000, 30, 210, 11.7e-6
    return a * L * (t2 - t1)


def mdsp_260():
    D, t, Sy = 500, 6.0, 250
    s1, s2 = D / (2 * t), D / (4 * t)  # per unit pressure
    return Sy / sqrt(s1 * s1 - s1 * s2 + s2 * s2)


def mdsp_261():
    D, p, S, K = 500, 1.2, 100, 0.75
    return D / 2 * sqrt(K * p / S)


def mdsp_262():
    a, t, p, K = 400, 12, 0.25, 0.31
    return K * p * a ** 2 / t ** 2


def mdsp_264():
    D, p, A, S = 300, 2.0, 245, 60
    return ceil(p * pi * D ** 2 / 4 / (S * A))


def mdsp_265():
    a, p, S = 150, 1.0, 60
    return sqrt(4 * p * a * a / (S * pi))


def mdsp_266():
    E, nu, t, D = 200000, 0.30, 1.0, 50
    return 2 * E / (1 - nu ** 2) * (t / D) ** 3


def mdsp_274():
    p = 1.2
    return 1.5 * p


def mdsp_276():
    Su, fs = 380, 5 * 1.10
    return Su / fs


def mdsp_277():
    R, t, S, E = 750, 10 - 2.0, 110, 0.85
    return S * E * t / (R + 0.6 * t)


def mdsp_278():
    Do, Di, rs, rw = 0.2191, 0.2027, 7850, 1000
    return rs * pi * (Do ** 2 - Di ** 2) / 4 + rw * pi * Di ** 2 / 4


def mdsp_279():
    p, D, t, E, nu = 2.0, 800, 8.0, 200000, 0.30
    sh, sl = p * D / (2 * t), p * D / (4 * t)
    return D * (sh - nu * sl) / E


def mdsp_285():
    V, D = 30, 0.075
    return V / (pi * D)


def mdsp_286():
    D, L, V, f, n = 0.060, 450, 90, 0.30, 2
    return n * L / (f * V / (pi * D))


def mdsp_287():
    D, t, N, f = 20, 50, 400, 0.20
    return (t + 0.3 * D) / (f * N)


def mdsp_288():
    d, f, V, u, eta = 3.0, 0.25, 120, 0.045, 0.80
    Q = V * 1000 * f * d / 1000
    return u * Q / eta


def mdsp_289():
    z, N, ft, L, extra = 8, 180, 0.10, 300, 40
    return (L + extra) / (ft * z * N)


def mdsp_290():
    V1, T1, V2, n = 50, 90, 60, 0.20
    return T1 * (V1 / V2) ** (1 / n)


def mdsp_291():
    head, div, circle = 40, 28, 21
    turns = head / div
    return (turns - floor(turns)) * circle


def mdsp_292():
    w, L, rho, eta = 0.008, 6.0, 7850, 0.60
    return rho * (0.5 * w * w) * L / eta


def mdsp_293():
    L, l, D, d = 400, 150, 50, 44
    return L * (D - d) / (2 * l)


def mdsp_294():
    T, Pd = 40, 8
    return (T + 2) / Pd


def mdsp_295():
    D, p = 12, 1.75
    return D - p


def mdsp_299():
    p, P, A, B, C = 2.5, 6, 30, 60, 50
    return A * C * P / (B * p)
