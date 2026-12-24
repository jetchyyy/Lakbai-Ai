"""Answer checks for CMST part A (cmst-011 to cmst-132)."""
from math import atan, cos, exp, log, pi, radians, sin, sqrt


def _simpson(f, a, b, n=200):
    """Numerical integration via composite Simpson's 1/3 rule."""
    h = (b - a) / n
    s = f(a) + f(b)
    for k in range(1, n):
        s += (4 if k % 2 else 2) * f(a + k * h)
    return s * h / 3


def cmst_011():
    return _simpson(lambda x: (9 - x**2) - (x + 3), -3.0, 2.0)


def cmst_012():
    vol = 32.0
    return (2 * vol) ** (1 / 3)


def cmst_013():
    r, q_in, q_out = 2.5, 0.40, 0.15
    dh_m_per_min = (q_in - q_out) / (pi * r**2)
    return dh_m_per_min * 1000.0


def cmst_014():
    return pi * _simpson(lambda x: x, 0.0, 4.0)


def cmst_015():
    a, b, c, x1, y1 = 3.0, -4.0, 12.0, 6.0, -2.0
    return abs(a * x1 + b * y1 + c) / sqrt(a**2 + b**2)


def cmst_016():
    span, height, x = 24.0, 6.0, 4.0
    half_span = span / 2.0
    return height * (1.0 - (x / half_span) ** 2)


def cmst_017():
    r = 3.0
    area = 0.5 * pi * r**2
    y_bar = 4.0 * r / (3.0 * pi)
    dist = r - y_bar
    return 2.0 * pi * dist * area


def cmst_018():
    ab, ac, angle_deg = 45.0, 62.0, 72.0
    return sqrt(ab**2 + ac**2 - 2.0 * ab * ac * cos(radians(angle_deg)))


def cmst_019():
    t_a, t_b, t_together = 6.0, 9.0, 2.0
    remaining = 1.0 - t_together * (1.0 / t_a + 1.0 / t_b)
    return remaining * t_b


def cmst_020():
    k, x = 0.005, 60.0
    yp = 2.0 * k * x
    ypp = 2.0 * k
    return (1.0 + yp**2) ** 1.5 / abs(ypp)


def cmst_021():
    dia = 300.0
    return dia * sqrt(2.0 / 3.0)


def cmst_023():
    return 2.0 * pi * _simpson(lambda x: x * (4.0 * x - x**2), 0.0, 4.0)


def cmst_024():
    h = 1e-4
    return (1.0 - cos(3.0 * h)) / (h**2)


def _rk4(f, x0, y0, x1, steps=2000):
    """Fourth-order Runge-Kutta for scalar or vector y."""
    h = (x1 - x0) / steps
    x, y = x0, y0
    is_vec = isinstance(y0, (list, tuple))
    for _ in range(steps):
        if not is_vec:
            k1 = f(x, y)
            k2 = f(x + 0.5 * h, y + 0.5 * h * k1)
            k3 = f(x + 0.5 * h, y + 0.5 * h * k2)
            k4 = f(x + h, y + h * k3)
            y += (h / 6.0) * (k1 + 2.0 * k2 + 2.0 * k3 + k4)
        else:
            k1 = f(x, y)
            k2 = f(x + 0.5 * h, [y[i] + 0.5 * h * k1[i] for i in range(len(y))])
            k3 = f(x + 0.5 * h, [y[i] + 0.5 * h * k2[i] for i in range(len(y))])
            k4 = f(x + h, [y[i] + h * k3[i] for i in range(len(y))])
            y = [y[i] + (h / 6.0) * (k1[i] + 2.0 * k2[i] + 2.0 * k3[i] + k4[i]) for i in range(len(y))]
        x += h
    return y


def cmst_026():
    dv_dt, ratio, h = 0.60, 1.5, 2.0
    # V = (1/3)*pi*(ratio*h)^2*h = (1/3)*pi*ratio^2*h^3 => dV/dh = pi*ratio^2*h^2
    dh_dt_m = dv_dt / (pi * (ratio**2) * (h**2))
    return dh_dt_m * 1000.0


def cmst_027():
    chord, rise = 12.0, 4.0
    half_c = chord / 2.0
    return (half_c**2 + rise**2) / (2.0 * rise)


def cmst_028():
    return _simpson(lambda x: sqrt(1.0 + (0.5 * x**2 - 0.5 / (x**2)) ** 2), 1.0, 3.0)


def cmst_029():
    a_deg, b_deg, dist = 34.0, 52.0, 40.0
    cot_a = 1.0 / (sin(radians(a_deg)) / cos(radians(a_deg)))
    cot_b = 1.0 / (sin(radians(b_deg)) / cos(radians(b_deg)))
    return dist / (cot_a - cot_b)


def cmst_030():
    area = _simpson(lambda x: 2.0 * x - x**2, 0.0, 2.0)
    mx = 0.5 * _simpson(lambda x: (2.0 * x) ** 2 - (x**2) ** 2, 0.0, 2.0)
    return mx / area


def cmst_031():
    x1, y1, x2, y2 = 2.0, -3.0, 6.0, 5.0
    px, py = 4.0, 1.0
    m1 = (y2 - y1) / (x2 - x1)
    m2 = -1.0 / m1
    return py - m2 * px


def cmst_032():
    hour, minute = 5, 12
    a_hour = 30.0 * hour + 0.5 * minute
    a_min = 6.0 * minute
    diff = abs(a_hour - a_min)
    return min(diff, 360.0 - diff)


def cmst_033():
    y_a, y_b, dx = 3.0, 7.0, 12.0
    return sqrt(dx**2 + (y_a + y_b) ** 2)


def cmst_034():
    perim, area = 140.0, 1200.0
    s = perim / 2.0
    return (s - sqrt(s**2 - 4.0 * area)) / 2.0


def cmst_036():
    q0, half_life, t = 80.0, 6.0, 15.0
    return q0 * (0.5 ** (t / half_life))


def cmst_037():
    tm, t0, t10, t = 25.0, 180.0, 115.0, 25.0
    k = -log((t10 - tm) / (t0 - tm)) / 10.0
    return tm + (t0 - tm) * exp(-k * t)


def cmst_038():
    return _rk4(lambda x, y: 4.0 * x - (2.0 / x) * y, 1.0, 3.0, 2.0)


def cmst_039():
    d_tank, h0, d_orif, cd, g = 2.0, 4.0, 0.050, 0.62, 9.81
    area_ratio = (d_tank / d_orif) ** 2
    t_sec = (2.0 * area_ratio * sqrt(h0)) / (cd * sqrt(2.0 * g))
    return t_sec / 60.0


def cmst_040():
    # y'' - 5y' + 6y = 0 => [y, y']' = [y', 5y' - 6y]
    res = _rk4(lambda x, st: [st[1], 5.0 * st[1] - 6.0 * st[0]], 0.0, [2.0, 7.0], 1.0)
    return res[0]


def cmst_042():
    vol, c_in, rate, c_target = 500.0, 0.08, 10.0, 0.05
    q_target = c_target * vol
    # Integrate dQ/dt = c_in*rate - (rate/vol)*Q via bisection on RK4
    lo, hi = 0.0, 200.0
    for _ in range(40):
        mid = 0.5 * (lo + hi)
        q_mid = _rk4(lambda t, q: c_in * rate - (rate / vol) * q, 0.0, 0.0, mid, steps=400)
        if q_mid < q_target:
            lo = mid
        else:
            hi = mid
    return 0.5 * (lo + hi)


def cmst_043():
    return _rk4(lambda x, y: 2.0 * x / y, 0.0, 3.0, 4.0)


def cmst_044():
    res = _rk4(lambda x, st: [st[1], 6.0 * st[1] - 9.0 * st[0]], 0.0, [2.0, 1.0], 0.5)
    return res[0]


def cmst_045():
    q2020, q2025 = 12.0, 15.0
    dt1, dt2 = 5.0, 15.0
    return q2020 * (q2025 / q2020) ** (dt2 / dt1)


def cmst_046():
    res = _rk4(lambda t, st: [st[1], -4.0 * st[0]], 0.0, [0.08, 0.12], 1.0)
    return res[0] * 1000.0


def cmst_047():
    return _rk4(lambda x, y: -(2.0 * x * y + 3.0) / (x**2 + 4.0 * y), 1.0, 2.0, 2.0)


def cmst_048():
    length, ei, load = 4.0, 20000.0, 15.0
    res = _rk4(lambda x, st: [st[1], -load * (length - x) / ei], 0.0, [0.0, 0.0], length)
    return abs(res[0]) * 1000.0


def cmst_050():
    v0, q0, r_in, r_out, t_end = 400.0, 12.0, 6.0, 10.0, 25.0
    return _rk4(lambda t, q: -r_out * q / (v0 + (r_in - r_out) * t), 0.0, q0, t_end)


def cmst_051():
    res = _rk4(lambda x, st: [st[1], st[0] + 2.0 * exp(2.0 * x)], 0.0, [0.0, 0.0], 1.0)
    return res[0]


def cmst_052():
    return _rk4(lambda x, y: 0.5 * x * y, 0.0, 4.0, 2.0)


def cmst_054():
    return _rk4(lambda x, y: -x / (2.0 * y), 2.0, 1.0, 0.0)


def cmst_055():
    limit, t1, val1, t2 = 42.0, 18.0, 21.0, 36.0
    k = -log(1.0 - val1 / limit) / t1
    return limit * (1.0 - exp(-k * t2))


def cmst_056():
    return _rk4(lambda x, y: x * (y**2) - y, 0.0, 0.5, 1.0)


def cmst_057():
    # dM/dy = 3x^2 + 2ky, dN/dx = 3x^2 + 6y => 2k = 6
    return 6.0 / 2.0


def cmst_060():
    vals = [28.0, 30.0, 31.0, 29.0, 32.0]
    mean = sum(vals) / len(vals)
    return sqrt(sum((v - mean) ** 2 for v in vals) / (len(vals) - 1))


def cmst_061():
    lam = 2.4
    return 100.0 * exp(-lam) * (1.0 + lam)


def cmst_062():
    # P(X < 28.0) for N(32.0, 3.2^2) via z = -1.25 and given Phi(1.25) = 0.8944
    phi_125 = 0.8944
    return 100.0 * (1.0 - phi_125)


def cmst_063():
    pa, pra, pb, prb = 0.60, 0.03, 0.40, 0.07
    return 100.0 * (pb * prb) / (pa * pra + pb * prb)


def cmst_064():
    xs = [0.40, 0.45, 0.50, 0.55, 0.60]
    ys = [42.0, 38.0, 35.0, 31.0, 27.0]
    mx = sum(xs) / len(xs)
    my = sum(ys) / len(ys)
    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    den = sum((x - mx) ** 2 for x in xs)
    return num / den


def cmst_065():
    p, n = 0.85, 4
    return 100.0 * (p**n)


def cmst_066():
    # z = (431 - 425) / (18 / sqrt(36)) = 2.0; Phi(2.0) = 0.9772
    phi_200 = 0.9772
    return 100.0 * (1.0 - phi_200)


def cmst_067():
    from math import comb
    return comb(5, 2) * comb(4, 1) + comb(5, 3) * comb(4, 0)


def cmst_068():
    return 0.35 * 1_200_000 + 0.45 * 400_000 - 0.20 * 300_000


def cmst_069():
    mean_t, t = 120.0, 150.0
    return 100.0 * exp(-t / mean_t)


def cmst_070():
    vals = [75.0, 85.0, 70.0, 95.0, 80.0, 90.0, 65.0]
    mean = sum(vals) / len(vals)
    return sum((v - mean) ** 2 for v in vals) / (len(vals) - 1)


def cmst_071():
    z, sigma, n = 1.96, 40.0, 25
    return z * sigma / sqrt(n)


def cmst_072():
    return 100.0 * (22.0 - 10.0) / (30.0 - 0.0)


def cmst_074():
    p, k = 0.30, 4
    return 100.0 * ((1.0 - p) ** (k - 1)) * p


def cmst_076():
    int_corr, ext_corr = 15, 25
    return 100.0 * ext_corr / (int_corr + ext_corr)


def cmst_077():
    batches = [(15, 26.0), (15, 32.0), (10, 44.0)]
    return sum(n * x for n, x in batches) / sum(n for n, _ in batches)


def cmst_078():
    x_bar, y_bar, b, x = 8.0, 2.60, 0.15, 12.0
    a = y_bar - b * x_bar
    return a + b * x


def cmst_079():
    from math import factorial
    return factorial(6) // (factorial(3) * factorial(2) * factorial(1))


def cmst_080():
    ra, rb, rc = 0.90, 0.85, 0.95
    r_par = 1.0 - (1.0 - ra) * (1.0 - rb)
    return 100.0 * r_par * rc


def cmst_081():
    vals = sorted([18.0, 24.0, 15.0, 29.0, 21.0, 33.0, 20.0, 26.0, 22.0])
    return vals[len(vals) // 2]


def cmst_082():
    n, x_bar, mu0, sigma = 64, 4.65, 4.50, 0.80
    return (x_bar - mu0) / (sigma / sqrt(n))


def cmst_084():
    a, b, n = 0.0, 4.0, 4
    h = (b - a) / n
    ys = [(a + k * h) ** 3 for k in range(n + 1)]
    return 0.5 * h * (ys[0] + 2.0 * sum(ys[1:-1]) + ys[-1])


def cmst_085():
    h = 2.0
    ys = [0.0, 1.8, 2.6, 1.4, 0.0]
    return (h / 3.0) * (ys[0] + 4.0 * ys[1] + 2.0 * ys[2] + 4.0 * ys[3] + ys[4])


def cmst_086():
    x = 2.0
    for _ in range(2):
        x = x - (x**2 - 7.0) / (2.0 * x)
    return x


def cmst_087():
    from math import ceil, log2
    a, b, tol = 1.0, 5.0, 0.01
    return ceil(log2((b - a) / tol))


def cmst_088():
    f_prev, f_next, h = 3.12, 4.64, 0.2
    return (f_next - f_prev) / (2.0 * h)


def cmst_089():
    pts = [(1.0, 3.0), (2.0, 7.0), (4.0, 21.0)]
    x = 3.0
    total = 0.0
    for i, (xi, yi) in enumerate(pts):
        li = 1.0
        for j, (xj, _) in enumerate(pts):
            if i != j:
                li *= (x - xj) / (xi - xj)
        total += yi * li
    return total


def cmst_090():
    x, y, h, n = 0.0, 1.0, 0.25, 2
    for _ in range(n):
        y += h * (x + y)
        x += h
    return y


def cmst_092():
    x0, x1 = 1.0, 2.0
    f = lambda x: x**3 - 4.0
    return x1 - f(x1) * (x1 - x0) / (f(x1) - f(x0))


def cmst_093():
    x1 = (9.0 - 0.0) / 4.0
    x2 = (7.0 - x1) / 5.0
    return x2


def cmst_094():
    h = 1.0
    ys = [x**3 + 1.0 for x in (0.0, 1.0, 2.0, 3.0)]
    return (3.0 * h / 8.0) * (ys[0] + 3.0 * ys[1] + 3.0 * ys[2] + ys[3])


def cmst_095():
    x0, y0, h = 0.0, 1.0, 0.5
    f = lambda x, y: x**2 + y
    k1 = f(x0, y0)
    k2 = f(x0 + h, y0 + h * k1)
    return y0 + 0.5 * h * (k1 + k2)


def cmst_096():
    a, b = 2.0, 3.0
    f = lambda x: x**2 - 5.0
    return (a * f(b) - b * f(a)) / (f(b) - f(a))


def cmst_097():
    h0, c0, h1, c1, h = 0.40, 1.800, 0.60, 2.200, 0.46
    return c0 + ((h - h0) / (h1 - h0)) * (c1 - c0)


def cmst_098():
    x = 0.5
    for _ in range(2):
        x = (x**2 + 1.0) / 3.0
    return x


def cmst_099():
    x0, y0, x1, y1, x2, y2 = 0.0, 2.0, 1.0, 5.0, 3.0, 17.0
    f01 = (y1 - y0) / (x1 - x0)
    f12 = (y2 - y1) / (x2 - x1)
    return (f12 - f01) / (x2 - x0)


def cmst_100():
    h = 1.0
    ps = [24.0 / (1.0 + z) for z in (0.0, 1.0, 2.0, 3.0, 4.0)]
    return (h / 3.0) * (ps[0] + 4.0 * ps[1] + 2.0 * ps[2] + 4.0 * ps[3] + ps[4])


def cmst_101():
    f_prev, f_mid, f_next, h = 2.00, 3.25, 5.00, 0.5
    return (f_next - 2.0 * f_mid + f_prev) / (h**2)


def cmst_103():
    a = [[2, 1, -1], [1, 3, 2], [-1, 2, 4]]
    return (
        a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])
        - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])
        + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0])
    )


def cmst_104():
    measured, true_val = 124.6, 125.0
    return 100.0 * abs(true_val - measured) / true_val


def cmst_105():
    x0, y0, h = 0.0, 1.0, 0.4
    f = lambda x, y: 2.0 * x + y
    k1 = f(x0, y0)
    k2 = f(x0 + 0.5 * h, y0 + 0.5 * h * k1)
    return y0 + h * k2


def cmst_108():
    v0, a = 20.0, 4.0
    return (v0**2) / (2.0 * a)


def cmst_109():
    v0, theta_deg, g = 22.0, 35.0, 9.81
    return (v0**2) * sin(radians(2.0 * theta_deg)) / g


def cmst_110():
    theta_deg, mu, g = 25.0, 0.30, 9.81
    return g * (sin(radians(theta_deg)) - mu * cos(radians(theta_deg)))


def cmst_111():
    k, x1, x2 = 12000.0, 0.050, 0.150
    return 0.5 * k * (x2**2 - x1**2)


def cmst_112():
    m1, v1, m2, e = 4.0, 6.0, 12.0, 0.50
    return m1 * v1 * (1.0 + e) / (m1 + m2)


def cmst_113():
    m, v, g, eff = 1500.0, 0.80, 9.81, 0.80
    return (m * g * v / eff) / 1000.0


def cmst_114():
    m, k = 20.0, 5000.0
    return 2.0 * pi * sqrt(m / k)


def cmst_115():
    from math import degrees
    v, r, g = 20.0, 120.0, 9.81
    return degrees(atan((v**2) / (g * r)))


def cmst_116():
    w, vol, gamma = 420.0, 55.0, 10.05
    return gamma * vol - w


def cmst_117():
    m, c, t1, t2 = 250.0, 4.186, 18.0, 42.0
    return m * c * (t2 - t1) / 1000.0


def cmst_118():
    # Area under piecewise linear F(x): (0,0)-(0.02,180)-(0.04,240)
    return 0.5 * 0.020 * 180.0 + 0.5 * 0.020 * (180.0 + 240.0)


def cmst_119():
    m, r, torque, t = 120.0, 0.40, 48.0, 5.0
    inertia = 0.5 * m * (r**2)
    alpha = torque / inertia
    return alpha * t


def cmst_120():
    length, alpha, dt = 60.0, 11.7e-6, 45.0 - 15.0
    return alpha * length * dt * 1000.0


def cmst_122():
    m1, m2, g = 18.0, 12.0, 9.81
    return (2.0 * m1 * m2 / (m1 + m2)) * g


def cmst_123():
    m, vi, vf, dt = 0.45, -8.0, 4.0, 0.0060
    return abs(m * (vf - vi) / dt)


def cmst_124():
    length, g = 2.50, 9.81
    return 2.0 * pi * sqrt(length / g)


def cmst_125():
    m, v, d = 1200.0, 15.0, 1.80
    return (0.5 * m * (v**2) / d) / 1000.0


def cmst_126():
    m1, v1, m2, g = 2.0, 12.0, 10.0, 9.81
    v_post = m1 * v1 / (m1 + m2)
    return ((v_post**2) / (2.0 * g)) * 1000.0


def cmst_127():
    v, f = 4800.0, 24.0
    return v / f


def cmst_128():
    amps, volts, hours = 12.5, 220.0, 8.0
    return (amps * volts / 1000.0) * hours


def cmst_129():
    m, v = 80.0, 4.0
    return 0.75 * m * (v**2)


def cmst_130():
    m, r, v, g = 25.0, 1.80, 6.0, 9.81
    return m * g + m * (v**2) / r


def cmst_131():
    d, k, area, t1, t2 = 0.20, 1.40, 12.0, 22.0, 37.0
    return k * area * (t2 - t1) / d


def cmst_132():
    vb, vr, width = 5.0, 3.0, 240.0
    v_perp = sqrt(vb**2 - vr**2)
    return width / v_perp
