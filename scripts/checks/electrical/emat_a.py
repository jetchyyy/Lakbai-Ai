"""Answer checks for EMAT part A (emat-001 to emat-098)."""
from math import cos, log10, pi, radians, sin, sqrt


def emat_001():
    v, r, x = 230.0, 12.0, 16.0
    return v / sqrt(r**2 + x**2)


def emat_002():
    z1 = complex(6.0, 8.0)
    z2 = complex(10.0, -5.0)
    return (z1 * z2 / (z1 + z2)).real


def emat_003():
    z = complex(-1.0, sqrt(3.0)) ** 4
    return z.real


def emat_004():
    p_out, p_in = 32.0, 40e-3
    return 10.0 * log10(p_out / p_in)


def emat_005():
    t_a, t_b, t_together = 6.0, 9.0, 2.0
    remaining = 1.0 - t_together * (1.0 / t_a + 1.0 / t_b)
    return remaining * t_b


def emat_006():
    a11, a12, b1 = 12.0, -4.0, 28.0
    a21, a22, b2 = -4.0, 10.0, 8.0
    det = a11 * a22 - a12 * a21
    det2 = a11 * b2 - b1 * a21
    return det2 / det


def emat_007():
    # (2s^2 + 5s + 9) / ((s + 1)(s + 2)^2) = A/(s + 1) + B/(s + 2) + C/(s + 2)^2
    # Evaluate at s = -1 for A:
    a = (2 * (-1) ** 2 + 5 * (-1) + 9) / ((-1 + 2) ** 2)
    # Leading s^2 coefficient: A + B = 2
    return 2.0 - a


def emat_008():
    v2, v5 = 18.0, 16.0 / 3.0
    r = (v5 / v2) ** (1.0 / 3.0)
    return v2 / (r**2)


def emat_009():
    # 2x^2 - kx + 16 = 0, roots r and 2r, k > 0
    # 2r^2 = 16 / 2 => r = sqrt(16 / (2 * 2))
    r = sqrt(16.0 / 4.0)
    return 2.0 * (3.0 * r)


def emat_010():
    from math import comb
    # Constant term in (2x - x^-2)^9: 9 - r - 2r = 0 => r = 3
    n = 9
    r = n // 3
    return comb(n, r) * (2 ** (n - r)) * ((-1) ** r)


def emat_011():
    perim, area = 140.0, 1200.0
    s = perim / 2.0
    return (s - sqrt(s**2 - 4.0 * area)) / 2.0


def emat_015():
    ab, ac, angle_deg = 45.0, 62.0, 72.0
    return sqrt(ab**2 + ac**2 - 2.0 * ab * ac * cos(radians(angle_deg)))


def emat_016():
    a_deg, b_deg, dist = 34.0, 52.0, 40.0
    cot_a = 1.0 / (sin(radians(a_deg)) / cos(radians(a_deg)))
    cot_b = 1.0 / (sin(radians(b_deg)) / cos(radians(b_deg)))
    return dist / (cot_a - cot_b)


def emat_017():
    hour, minute = 5, 12
    a_hour = 30.0 * hour + 0.5 * minute
    a_min = 6.0 * minute
    diff = abs(a_hour - a_min)
    return min(diff, 360.0 - diff)


def emat_018():
    from math import acos, tan
    p = 24.0 * 0.80
    return p * (tan(acos(0.80)) - tan(acos(0.95)))


def emat_019():
    i1, i2, delta_deg = 10.0, 6.0, 60.0
    return sqrt(i1**2 + i2**2 + 2.0 * i1 * i2 * cos(radians(delta_deg)))


def emat_020():
    from math import asin, degrees
    # 2 sin^2(theta) - 3 sin(theta) + 1 = 0, theta < 90 => sin(theta) = 0.5
    return degrees(asin(0.5))


def emat_021():
    sin_t = 5.0 / 13.0
    cos_t = -sqrt(1.0 - sin_t**2)
    return 2.0 * sin_t * cos_t


def emat_022():
    from math import asin
    alpha = asin(200.0 / 325.0)
    return (pi - 2.0 * alpha) / pi * 1000.0 / 60.0


def emat_023():
    pole, ground, lean_deg = 25.0, 18.0, 8.0
    angle_deg = 90.0 - lean_deg
    return sqrt(pole**2 + ground**2 - 2.0 * pole * ground * cos(radians(angle_deg)))


def emat_024():
    r, xl = 15.0, 20.0
    z = sqrt(r**2 + xl**2)
    return 2.0 * (xl / z) * (r / z)


def emat_025():
    # 120*pi*t - pi/6 = pi/2
    t_sec = (0.5 + 1.0 / 6.0) / 120.0
    return t_sec * 1000.0


def emat_029():
    a, b, c, x1, y1 = 3.0, -4.0, 12.0, 6.0, -2.0
    return abs(a * x1 + b * y1 + c) / sqrt(a**2 + b**2)


def emat_030():
    width, depth, x = 24.0, 6.0, 4.0
    half_w = width / 2.0
    return depth * (1.0 - (x / half_w) ** 2)


def emat_032():
    chord, rise = 12.0, 4.0
    half_c = chord / 2.0
    return (half_c**2 + rise**2) / (2.0 * rise)


def emat_033():
    x1, y1, x2, y2 = 2.0, -3.0, 6.0, 5.0
    px, py = 4.0, 1.0
    m1 = (y2 - y1) / (x2 - x1)
    m2 = -1.0 / m1
    return py - m2 * px


def emat_034():
    y_a, y_b, dx = 3.0, 7.0, 12.0
    return sqrt(dx**2 + (y_a + y_b) ** 2)


def emat_035():
    # x^2 + y^2 - 8x + 6y - 11 = 0
    d, e, f = -8.0, 6.0, -11.0
    return sqrt((d / 2.0) ** 2 + (e / 2.0) ** 2 - f)


def emat_036():
    a, b = 10.0, 6.0
    return sqrt(a**2 - b**2) / a


def emat_037():
    span, dh, k = 200.0, 2.0, 2000.0
    diff = dh * k / span
    return (span - diff) / 2.0


def emat_038():
    from math import atan, degrees
    m1, m2 = 2.0, 0.50
    return degrees(atan(abs((m1 - m2) / (1.0 + m1 * m2))))


def emat_039():
    cx, cy, r, px, py = 2.0, -1.0, 5.0, 10.0, 5.0
    d2 = (px - cx) ** 2 + (py - cy) ** 2
    return sqrt(d2 - r**2)


def emat_040():
    x1, y1, z1 = 1.0, -2.0, 3.0
    x2, y2, z2 = 5.0, 4.0, -1.0
    return sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2)


def emat_043():
    from math import comb
    n, p = 8, 0.10
    p0 = comb(n, 0) * (1 - p) ** n
    p1 = comb(n, 1) * p * (1 - p) ** (n - 1)
    return 100.0 * (1.0 - p0 - p1)


def emat_044():
    vals = [28.0, 30.0, 31.0, 29.0, 32.0]
    mean = sum(vals) / len(vals)
    return sqrt(sum((v - mean) ** 2 for v in vals) / (len(vals) - 1))


def emat_045():
    from math import exp
    lam = 2.4
    return 100.0 * exp(-lam) * (1.0 + lam)


def emat_046():
    phi_125 = 0.8944
    return 100.0 * (1.0 - phi_125)


def emat_047():
    pa, pra, pb, prb = 0.60, 0.03, 0.40, 0.07
    return 100.0 * (pb * prb) / (pa * pra + pb * prb)


def emat_048():
    from math import comb
    return 100.0 * comb(4, 1) * comb(16, 2) / comb(20, 3) * 3.0 / 17.0


def emat_049():
    from math import comb
    return comb(5, 2) * comb(4, 1) + comb(5, 3) * comb(4, 0)


def emat_050():
    from math import exp
    mean_t, t = 120.0, 150.0
    return 100.0 * exp(-t / mean_t)


def emat_051():
    return 100.0 * (1.0 - ((30.0 - 10.0) / 30.0) ** 2)


def emat_052():
    p, k = 0.30, 4
    return 100.0 * ((1.0 - p) ** (k - 1)) * p


def emat_053():
    ra, rb, rc = 0.90, 0.85, 0.95
    r_par = 1.0 - (1.0 - ra) * (1.0 - rb)
    return 100.0 * r_par * rc


def emat_054():
    groups = [(10, 30.0, 2.0), (15, 36.0, 3.0)]
    n = sum(g[0] for g in groups)
    mean = sum(k * m for k, m, _ in groups) / n
    return sqrt(sum(k * (s**2 + (m - mean) ** 2) for k, m, s in groups) / n)


def emat_057():
    vol = 32.0
    return (2.0 * vol) ** (1.0 / 3.0)


def emat_058():
    r, q_in, q_out = 2.5, 0.40, 0.15
    dh_m_per_min = (q_in - q_out) / (pi * r**2)
    return dh_m_per_min * 1000.0


def emat_059():
    k, x = 0.005, 60.0
    yp = 2.0 * k * x
    ypp = 2.0 * k
    return (1.0 + yp**2) ** 1.5 / abs(ypp)


def emat_060():
    dia = 300.0
    return dia * sqrt(2.0 / 3.0)


def emat_061():
    h = 1e-4
    return (1.0 - cos(3.0 * h)) / (h**2)


def emat_063():
    dv_dt, ratio, h = 0.60, 1.5, 2.0
    dh_dt_m = dv_dt / (pi * (ratio**2) * (h**2))
    return dh_dt_m * 1000.0


def emat_065():
    vs, rs = 24.0, 6.0
    return (vs**2) / (4.0 * rs)


def emat_066():
    l_ind, i0, omega = 0.25, 4.0, 10.0
    return l_ind * i0 * omega


def emat_067():
    x, y = 3.0, 3.0
    return (6.0 * y - 3.0 * x**2) / (3.0 * y**2 - 6.0 * x)


def emat_068():
    from math import log
    v0, tau, target_dv = 120.0, 0.04, -1500.0
    t_sec = -tau * log((target_dv * (-tau)) / v0)
    return t_sec * 1000.0


def emat_069():
    i, r, di = 5.0, 12.0, 0.10
    return 2.0 * i * r * di


def emat_070():
    from math import exp
    return exp(3.0 * 2.0)


def emat_072():
    from math import exp
    q = lambda t: 10.0 * (1.0 - (1.0 + 2.0 * t) * exp(-2.0 * t))
    h = 1e-5
    return max((q(k / 1000.0 + h) - q(k / 1000.0 - h)) / (2 * h) for k in range(1, 5001))


def emat_073():
    c, vm, omega = 50.0e-6, 120.0, 120.0 * pi
    return c * omega * vm


def emat_074():
    x0, y0 = 2.0, 6.0
    m = 3.0 * x0**2 - 3.0
    return x0 - y0 / m


def emat_075():
    r1, dr1, r2, dr2 = 60.0, 2.00, 40.0, 1.00
    r = (r1 * r2) / (r1 + r2)
    return (r**2) * (dr1 / (r1**2) + dr2 / (r2**2))


def emat_076():
    w, c1, c2 = 120.0, 3000.0, 1800.0
    return w * c2 / sqrt(c1**2 - c2**2)


def emat_077():
    # y = 2x^3 - 15x^2 + 36x - 10 => y'' = 12x - 30 = 0
    return 30.0 / 12.0


def emat_078():
    v, r = 120.0, 24.0
    return -(v**2) / (r**2)


def emat_079():
    x, y = 2.0, 3.0
    return -2.0 * x * y


def emat_080():
    total = 120.0
    # 2L + 3W = 120 => max A at 3W = 60 => W = 20, L = 30
    w = total / 6.0
    l = (total - 3.0 * w) / 2.0
    return l * w


def emat_081():
    x, a = 3.0, 4.0
    return (1.0 / a) / (1.0 + (x / a) ** 2)


def emat_082():
    from math import exp
    lo, hi = 0.1, 2.0
    for _ in range(60):
        a = (lo + hi) / 2.0
        # tangent at a passes below the origin once a is past the root
        lo, hi = (a, hi) if exp(2 * a) - 2 * exp(2 * a) * a > 0 else (lo, a)
    return 2.0 * exp(2.0 * a)


def emat_083():
    from math import factorial
    return (2.0**3) / factorial(3)


def emat_086():
    d, omega, theta_deg = 150.0, 0.40, 30.0
    return d * omega / (cos(radians(theta_deg)) ** 2)


def emat_087():
    t = 2.0
    dydt = 3.0 * t**2 - 3.0
    dxdt = 4.0 * t
    return dydt / dxdt


def emat_088():
    dc_pct, dl_pct = 6.0, -2.0
    return -0.5 * dl_pct - 0.5 * dc_pct


def emat_089():
    from math import exp
    return -exp(-1.0)


def emat_090():
    vol = 54.0 * pi
    return (vol / (2.0 * pi)) ** (1.0 / 3.0)


def emat_091():
    from math import factorial
    # x e^(2x) = sum 2^k x^(k+1) / k!, so take the x^5 coefficient times 5!
    return 2.0**4 / factorial(4) * factorial(5)


def emat_092():
    r, xl = 30.0, 40.0
    return xl / sqrt(r**2 + xl**2)


def emat_093():
    r = 2.00
    return r / sqrt(2.0)


def emat_094():
    l_ind, im, w = 0.20, 5.0, 100.0
    return max(l_ind * im * sin(w * t) * im * w * cos(w * t) for t in (k * 1e-6 for k in range(32000)))


def emat_095():
    x = 2.0
    return x - (x**3 - 2 * x - 5) / (3 * x**2 - 2)


def emat_096():
    f = lambda x: x**3 - 6.0 * x**2 + 9.0 * x + 2.0
    return max(f(0.0), f(1.0), f(3.0), f(3.5))






