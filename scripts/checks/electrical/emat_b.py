"""Answer checks for EMAT part B (emat-099 to emat-196)."""
from math import acos, asin, atan, cos, exp, factorial, gamma, log, log10, pi, radians, sin, sqrt


def _simpson(f, a, b, n=2000):
    """Composite Simpson's rule on [a, b] with even n."""
    h = (b - a) / n
    s = f(a) + f(b)
    for k in range(1, n):
        s += (4 if k % 2 else 2) * f(a + k * h)
    return s * h / 3.0


def emat_099():
    # Area between y = 10x - x^2 and y = 4x (intersections 0 and 6)
    return _simpson(lambda x: (10.0 * x - x**2) - 4.0 * x, 0.0, 6.0)


def emat_100():
    # Area between y = 9 - x^2 and y = x + 3 (intersections -3 and 2)
    return _simpson(lambda x: (9.0 - x**2) - (x + 3.0), -3.0, 2.0)


def emat_101():
    # Volume of y = sqrt(x) on [0, 4] revolved about x-axis
    return pi * _simpson(lambda x: x, 0.0, 4.0)


def emat_102():
    # Pappus's theorem: semicircular plate r = 3.0 cm revolved about crown tangent
    r = 3.0
    area = 0.5 * pi * r**2
    dist = r - 4.0 * r / (3.0 * pi)
    return 2.0 * pi * dist * area


def emat_103():
    # Volume of y = 4x - x^2 on [0, 4] revolved about y-axis (shells)
    return 2.0 * pi * _simpson(lambda x: x * (4.0 * x - x**2), 0.0, 4.0)


def emat_104():
    # Arc length of y = x^3/6 + 1/(2x) on [1, 3]
    return _simpson(lambda x: sqrt(1.0 + (0.5 * x**2 - 0.5 / (x**2)) ** 2), 1.0, 3.0)


def emat_105():
    # y-bar of centroid of region enclosed by y = 2x and y = x^2 on [0, 2]
    area = _simpson(lambda x: 2.0 * x - x**2, 0.0, 2.0)
    mx = 0.5 * _simpson(lambda x: (2.0 * x) ** 2 - (x**2) ** 2, 0.0, 2.0)
    return mx / area


def emat_106():
    # Q = int_0^2 6*t*exp(-t/2) dt
    return _simpson(lambda t: 6.0 * t * exp(-t / 2.0), 0.0, 2.0)


def emat_107():
    # W = int_0^3 60 / ((t + 1)(t + 3)) dt
    return _simpson(lambda t: 60.0 / ((t + 1.0) * (t + 3.0)), 0.0, 3.0)


def emat_108():
    # RMS of i(theta) = 12*sin(theta) on [pi/3, pi], 0 elsewhere on [0, 2*pi]
    return sqrt(_simpson(lambda th: (12.0 * sin(th)) ** 2, pi / 3.0, pi) / (2.0 * pi))


def emat_109():
    # Average of i(t) = 8t on [0, 2], 0 on (2, 4]
    return _simpson(lambda t: 8.0 * t, 0.0, 2.0) / 4.0


def emat_110():
    # int_0^3 27 / (x^2 + 9)^(3/2) dx
    return _simpson(lambda x: 27.0 / (x**2 + 9.0) ** 1.5, 0.0, 3.0)


def emat_111():
    # W = int_0^inf 2 * (6*t*exp(-t))^2 dt
    return _simpson(lambda t: 2.0 * (6.0 * t * exp(-t)) ** 2, 0.0, 30.0, n=4000)


def emat_112():
    # int_0^(pi/2) sin^3(x) cos^2(x) dx
    return _simpson(lambda x: (sin(x) ** 3) * (cos(x) ** 2), 0.0, pi / 2.0)


def emat_114():
    # RMS of 4 + 6*sin(th) + 2*sqrt(2)*cos(3*th) over [0, 2*pi]
    return sqrt(_simpson(lambda th: (4.0 + 6.0 * sin(th) + 2.0 * sqrt(2.0) * cos(3.0 * th)) ** 2, 0.0, 2.0 * pi) / (2.0 * pi))


def emat_115():
    # Volume of y = 2x and y = x^2 revolved about y = 5
    return pi * _simpson(lambda x: (5.0 - x**2) ** 2 - (5.0 - 2.0 * x) ** 2, 0.0, 2.0)


def emat_116():
    # Area of one petal of r = 4*cos(2*th)
    return 0.5 * _simpson(lambda th: (4.0 * cos(2.0 * th)) ** 2, -pi / 4.0, pi / 4.0)


def emat_117():
    # Surface area of y = x^3 on [0, 1] about x-axis
    return 2.0 * pi * _simpson(lambda x: (x**3) * sqrt(1.0 + 9.0 * x**4), 0.0, 1.0)


def emat_118():
    # I_x of region under y = 4 - x^2 above y = 0
    return (1.0 / 3.0) * _simpson(lambda x: (4.0 - x**2) ** 3, -2.0, 2.0)


def emat_119():
    # Stored energy in L = 0.5 H after v_L(t) = 12t(1 - t/2) on [0, 2]
    l_ind = 0.5
    i_final = _simpson(lambda t: 12.0 * t * (1.0 - t / 2.0), 0.0, 2.0) / l_ind
    return 0.5 * l_ind * i_final**2


def emat_120():
    # Capacitor voltage v(1) with C = 500 uF, v(0) = 10 V, i(t) = 4e^-2t mA
    c_cap, v0 = 500e-6, 10.0
    return v0 + _simpson(lambda t: 4e-3 * exp(-2.0 * t), 0.0, 1.0) / c_cap


def emat_121():
    # int_0^2 12 / (x^2 + 4) dx
    return _simpson(lambda x: 12.0 / (x**2 + 4.0), 0.0, 2.0)


def emat_122():
    # int_1^inf 8*ln(x)/x^3 dx; substitute u = ln(x) -> int_0^inf 8*u*exp(-2u) du
    return _simpson(lambda u: 8.0 * u * exp(-2.0 * u), 0.0, 25.0, n=4000)


def emat_125():
    # Area between y = exp(x) and y = exp(-x) on [0, 1]
    return _simpson(lambda x: exp(x) - exp(-x), 0.0, 1.0)


def emat_126():
    # Find a > 0 such that int_0^a (a*x - x^2) dx = 36
    # Binary search on numerical integral
    lo, hi = 0.1, 20.0
    for _ in range(60):
        mid = 0.5 * (lo + hi)
        area = _simpson(lambda x: mid * x - x**2, 0.0, mid, n=200)
        if area < 36.0:
            lo = mid
        else:
            hi = mid
    return 0.5 * (lo + hi)


def emat_128():
    # Double integral over [0, 2] x [1, 3] of (3x^2 + 2xy)
    return _simpson(lambda x: _simpson(lambda y: 3.0 * x**2 + 2.0 * x * y, 1.0, 3.0, n=200), 0.0, 2.0, n=200)


def emat_129():
    # int_0^1 int_{sqrt(y)}^1 exp(x^3) dx dy = int_0^1 x^2 * exp(x^3) dx
    return _simpson(lambda x: (x**2) * exp(x**3), 0.0, 1.0)


def emat_130():
    # Total charge on circular disk r <= 3 cm with sigma(r) = 2r nC/cm^2
    return 2.0 * pi * _simpson(lambda r: (2.0 * r) * r, 0.0, 3.0)


def emat_131():
    # Volume below z = 16 - r^2 inside r <= 2 m
    return 2.0 * pi * _simpson(lambda r: (16.0 - r**2) * r, 0.0, 2.0)


def emat_132():
    # Triple integral of 12 over tetrahedron x, y, z >= 0, x + y + z <= 1
    return _simpson(lambda x: _simpson(lambda y: 12.0 * (1.0 - x - y), 0.0, 1.0 - x, n=200), 0.0, 1.0, n=200)


def emat_133():
    # Line integral of F = (2x + y)i + (x + 3y^2)j from (0, 0) to (2, 1)
    return _simpson(lambda t: (4.0 * t + t) * 2.0 + (2.0 * t + 3.0 * t**2) * 1.0, 0.0, 1.0)


def emat_134():
    # int_0^(pi/4) (4*sec^2(x) + 2*sin(x)) dx
    return _simpson(lambda x: 4.0 / (cos(x) ** 2) + 2.0 * sin(x), 0.0, pi / 4.0)


def emat_135():
    # int_0^pi exp(x)*sin(x) dx
    return _simpson(lambda x: exp(x) * sin(x), 0.0, pi)


def emat_136():
    # y-bar of centroid of region under y = 4*sin(x) on [0, pi]
    area = _simpson(lambda x: 4.0 * sin(x), 0.0, pi)
    mx = 0.5 * _simpson(lambda x: (4.0 * sin(x)) ** 2, 0.0, pi)
    return mx / area


def emat_137():
    # int_0^inf 6*x^3*exp(-x^2) dx
    return _simpson(lambda x: 6.0 * (x**3) * exp(-(x**2)), 0.0, 10.0, n=4000)


def emat_138():
    # Average value of 3x^2 - 4x + 5 on [1, 4]
    return _simpson(lambda x: 3.0 * x**2 - 4.0 * x + 5.0, 1.0, 4.0) / (4.0 - 1.0)


def emat_141():
    xs = [0.40, 0.45, 0.50, 0.55, 0.60]
    ys = [42.0, 38.0, 35.0, 31.0, 27.0]
    mx = sum(xs) / len(xs)
    my = sum(ys) / len(ys)
    return sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)


def emat_142():
    # P(Xbar > 431) with mu=425, sigma=18, n=36 -> z = 2.000, Phi(2.000) = 0.9772
    phi_2 = 0.9772
    return (1.0 - phi_2) * 100.0


def emat_143():
    vals = [75.0, 85.0, 70.0, 95.0, 80.0, 90.0, 65.0]
    m = sum(vals) / len(vals)
    return sum((x - m) ** 2 for x in vals) / (len(vals) - 1)


def emat_144():
    n, sigma, z = 25.0, 40.0, 1.96
    return z * sigma / sqrt(n)


def emat_147():
    lots = [(15, 26.0), (15, 32.0), (10, 44.0)]
    return sum(n * m for n, m in lots) / sum(n for n, _ in lots)


def emat_148():
    xbar, ybar, b, x_pred = 8.0, 2.60, 0.15, 12.0
    return ybar + b * (x_pred - xbar)


def emat_149():
    n, xbar, mu0, sigma = 64.0, 4.65, 4.50, 0.80
    return (xbar - mu0) / (sigma / sqrt(n))


def emat_151():
    vals = [12.0, 14.0, 10.0, 16.0, 13.0]
    m = sum(vals) / len(vals)
    s = sqrt(sum((x - m) ** 2 for x in vals) / (len(vals) - 1))
    return (s / m) * 100.0


def emat_152():
    n1, s1, n2, s2 = 5.0, 3.0, 11.0, 7.0
    return sqrt(((n1 - 1.0) * s1**2 + (n2 - 1.0) * s2**2) / (n1 + n2 - 2.0))


def emat_153():
    vals = sorted([12, 15, 16, 18, 19, 21, 22, 24, 26, 29, 45])
    q1 = vals[2]  # median of lower 5
    q3 = vals[8]  # median of upper 5
    return q3 + 1.5 * (q3 - q1)


def emat_154():
    mu, sigma, p = 230.0, 6.0, 0.84
    k = 1.0 / sqrt(1.0 - p)
    return mu + k * sigma


def emat_155():
    classes = [(5.0, 15.0, 2), (15.0, 25.0, 6), (25.0, 35.0, 14), (35.0, 45.0, 8)]
    return sum(0.5 * (lo + hi) * f for lo, hi, f in classes) / sum(f for _, _, f in classes)


def emat_156():
    eta, beta, r_target = 10000.0, 2.0, 0.80
    return eta * (-log(r_target)) ** (1.0 / beta)


def emat_157():
    # Binomial(100, 0.20), P(X >= 25) with continuity correction; Phi(1.125) = 0.8697
    phi_z = 0.8697
    return (1.0 - phi_z) * 100.0


def emat_158():
    mu_y, sigma_y = 3.0, 0.4
    return exp(mu_y + 0.5 * sigma_y**2)


def emat_159():
    # P(Xbar_A - Xbar_B > 3500) -> z = 2.00, Phi(2.00) = 0.9772
    phi_2 = 0.9772
    return (1.0 - phi_2) * 100.0


def emat_160():
    # P(phat > 0.23) for p=0.20, n=400 -> z = 1.50, Phi(1.50) = 0.9332
    phi_15 = 0.9332
    return (1.0 - phi_15) * 100.0


def emat_161():
    cap_n, n, sigma = 121.0, 25.0, 15.0
    return (sigma / sqrt(n)) * sqrt((cap_n - n) / (cap_n - 1.0))


def emat_162():
    n, sigma, s = 15.0, 5.0, 6.5
    return (n - 1.0) * (s**2) / (sigma**2)


def emat_163():
    from math import comb
    cap_n, cap_k, n, k = 20, 4, 3, 1
    return comb(cap_k, k) * comb(cap_n - cap_k, n - k) / comb(cap_n, n)


def emat_164():
    n, s = 16.0, 12.0
    return s / sqrt(n)


def emat_165():
    lam, t = 0.5, 4.0
    mu = lam * t
    return exp(-mu) * (1.0 + mu + (mu**2) / 2.0) * 100.0


def emat_166():
    # V1 + V2 > 240 -> z = 2.00, Phi(2.00) = 0.9772
    phi_2 = 0.9772
    return (1.0 - phi_2) * 100.0


def emat_169():
    s1, s2 = 6.0, 4.0
    return (s1**2) / (s2**2)


def emat_171():
    xbar, s, n, t_crit = 42.0, 9.0, 9.0, 2.306
    return xbar + t_crit * s / sqrt(n)


def emat_172():
    from math import ceil
    z, p_hat, e_margin = 1.96, 0.20, 0.04
    return ceil((z**2) * p_hat * (1.0 - p_hat) / (e_margin**2))


def emat_173():
    from math import ceil
    z, sigma, e_margin = 2.576, 6.0, 2.0
    return ceil((z * sigma / e_margin) ** 2)


def emat_174():
    n, s, chi2_low = 20.0, 3.0, 8.91
    return (n - 1.0) * (s**2) / chi2_low


def emat_175():
    mu0, xbar, s, n = 50000.0, 48200.0, 1500.0, 9.0
    return abs(xbar - mu0) / (s / sqrt(n))


def emat_176():
    diffs = [4.0, 6.0, 5.0, 7.0, 3.0]
    n = len(diffs)
    dbar = sum(diffs) / n
    sd = sqrt(sum((d - dbar) ** 2 for d in diffs) / (n - 1))
    return dbar / (sd / sqrt(n))


def emat_177():
    n, x, p0 = 200.0, 36.0, 0.12
    p_hat = x / n
    return (p_hat - p0) / sqrt(p0 * (1.0 - p0) / n)


def emat_178():
    obs = [48.0, 52.0, 20.0]
    ratios = [2.0, 3.0, 1.0]
    total = sum(obs)
    exp_counts = [total * r / sum(ratios) for r in ratios]
    return sum(((o - e) ** 2) / e for o, e in zip(obs, exp_counts))


def emat_179():
    obs = [[12.0, 88.0], [28.0, 72.0]]
    row_tot = [sum(r) for r in obs]
    col_tot = [obs[0][j] + obs[1][j] for j in range(2)]
    total = sum(row_tot)
    chi2 = 0.0
    for i in range(2):
        for j in range(2):
            e_ij = row_tot[i] * col_tot[j] / total
            chi2 += ((obs[i][j] - e_ij) ** 2) / e_ij
    return chi2


def emat_180():
    phi_z = 0.9842
    return 2.0 * (1.0 - phi_z)


def emat_181():
    beta = 0.1963
    return (1.0 - beta) * 100.0


def emat_185():
    sxx, syy, sxy = 100.0, 400.0, -160.0
    return sxy / sqrt(sxx * syy)


def emat_186():
    n, sst, ssr = 12.0, 250.0, 210.0
    sse = sst - ssr
    return sqrt(sse / (n - 2.0))


def emat_187():
    b, se_b, t_crit = 1.45, 0.25, 2.120
    return b - t_crit * se_b


def emat_188():
    k, cap_n, ssb, ssw = 3.0, 12.0, 90.0, 135.0
    msb = ssb / (k - 1.0)
    msw = ssw / (cap_n - k)
    return msb / msw


def emat_189():
    t_treat, b_block, sst, ss_treat, ss_block = 4.0, 5.0, 200.0, 84.0, 56.0
    sse = sst - ss_treat - ss_block
    return sse / ((t_treat - 1.0) * (b_block - 1.0))


def emat_190():
    y_1, y_a, y_b, y_ab = 40.0, 52.0, 46.0, 66.0
    return 0.5 * ((y_ab - y_b) - (y_a - y_1))


def emat_191():
    xbar_bar, rbar, a2 = 230.0, 8.0, 0.729
    return xbar_bar + a2 * rbar


def emat_192():
    rbar, d4 = 6.0, 2.114
    return d4 * rbar


def emat_193():
    n, k, r2 = 25.0, 4.0, 0.700
    return 1.0 - (1.0 - r2) * (n - 1.0) / (n - k - 1.0)
