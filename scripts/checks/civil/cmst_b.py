"""Recomputes each CMST-B problem from its givens, in the unit of its options."""
from math import exp, sqrt


def cmst_133():  # effective annual rate (%), nominal 16% compounded monthly
    r, m = 0.16, 12
    return ((1 + r / m) ** m - 1) * 100


def cmst_134():  # future worth (pesos), 250k at 12% compounded quarterly for 6 yr
    p, r, m, t = 250_000, 0.12, 4, 6
    return p * (1 + r / m) ** (m * t)


def cmst_135():  # present worth of ordinary annuity (pesos)
    a, i, n = 85_000, 0.07, 10
    return a * (1 - (1 + i) ** (-n)) / i


def cmst_136():  # present worth of deferred annuity (pesos)
    a, i, n, d = 120_000, 0.09, 7, 3
    return a * (1 - (1 + i) ** (-n)) / i * (1 + i) ** (-d)


def cmst_137():  # present worth of quarterly annuity due (pesos)
    a, r, m, y = 150_000, 0.16, 4, 3
    iq, nq = r / m, m * y
    return a * (1 + iq) * (1 - (1 + iq) ** (-nq)) / iq


def cmst_138():  # sinking fund annual deposit (pesos)
    f, n, i = 3_500_000, 12, 0.06
    return f * i / ((1 + i) ** n - 1)


def cmst_139():  # arithmetic gradient present worth (pesos)
    a1, g, n, i = 40_000, 8_000, 8, 0.10
    pa = (1 - (1 + i) ** (-n)) / i
    pg = (pa - n * (1 + i) ** (-n)) / i
    return a1 * pa + g * pg


def cmst_140():  # geometric gradient present worth (pesos)
    a1, g, i, n = 500_000, 0.05, 0.10, 6
    return a1 * (1 - ((1 + g) / (1 + i)) ** n) / (i - g)


def cmst_141():  # capitalized cost with periodic rehab (pesos)
    p, a, r, k, i = 18_000_000, 450_000, 4_000_000, 15, 0.08
    return p + a / i + r / ((1 + i) ** k - 1)


def cmst_142():  # EUAC with mid-life overhaul (pesos)
    p, s, n, om, r, yr, i = 950_000, 100_000, 10, 65_000, 150_000, 5, 0.10
    ap = i * (1 + i) ** n / ((1 + i) ** n - 1)
    af = i / ((1 + i) ** n - 1)
    return p * ap - s * af + om + r * (1 + i) ** (-yr) * ap


def cmst_143():  # continuous compounding future worth (pesos)
    p, r, t = 400_000, 0.12, 5
    return p * exp(r * t)


def cmst_144():  # incremental conventional B/C ratio
    pa, ba, oma = 12_000_000, 2_200_000, 350_000
    pb, bb, omb = 16_000_000, 2_900_000, 400_000
    n, i = 20, 0.08
    ap = i * (1 + i) ** n / ((1 + i) ** n - 1)
    return (bb - ba) / ((pb - pa) * ap + (omb - oma))


def cmst_145():  # break-even volume (m^3)
    fc, v, p = 1_800_000, 420, 650
    return fc / (p - v)


def cmst_146():  # break-even operating hours per year
    px, py, cx, cy, n, i = 480_000, 760_000, 90, 55, 6, 0.10
    ap = i * (1 + i) ** n / ((1 + i) ** n - 1)
    return (py - px) * ap / (cx - cy)


def cmst_147():  # straight-line book value at end of year 5 (pesos)
    c, s, n, k = 1_500_000, 180_000, 8, 5
    return c - k * (c - s) / n


def cmst_148():  # SYD depreciation in year 2 (pesos)
    c, s, n, k = 840_000, 90_000, 5, 2
    syd = n * (n + 1) / 2
    return (n - k + 1) / syd * (c - s)


def cmst_149():  # DDB book value at end of year 3 (pesos)
    c, s, n, k = 1_000_000, 120_000, 5, 3
    bv = c * (1 - 2 / n) ** k
    return max(bv, s)


def cmst_150():  # sinking fund accumulated depreciation at end of year 4 (pesos)
    c, s, n, i, k = 2_400_000, 300_000, 10, 0.06, 4
    d = (c - s) * i / ((1 + i) ** n - 1)
    return d * ((1 + i) ** k - 1) / i


def cmst_151():  # simple payback period (years)
    p = 2_800_000
    cfs = [700_000, 900_000, 1_000_000, 800_000]
    cum = 0
    for idx, cf in enumerate(cfs):
        if cum + cf >= p:
            return idx + (p - cum) / cf
        cum += cf
    return len(cfs)


def cmst_152():  # IRR (%) for 2-year cash flow
    cf0, cf1, cf2 = 1_000_000, 220_000, 1_050_000
    x = (-cf1 + sqrt(cf1 ** 2 + 4 * cf2 * cf0)) / (2 * cf2)
    return (1 / x - 1) * 100


def cmst_153():  # bond price (pesos)
    face, coupon_rate, yield_rate, m, y = 100_000, 0.08, 0.10, 2, 10
    c_pmt = face * coupon_rate / m
    iy = yield_rate / m
    np = m * y
    return c_pmt * (1 - (1 + iy) ** (-np)) / iy + face * (1 + iy) ** (-np)


def cmst_154():  # real interest rate (%)
    i_m, f = 0.112, 0.04
    return ((1 + i_m) / (1 + f) - 1) * 100


def cmst_158():  # tape length + temperature correction magnitude (mm)
    l_req, l_nom, err_len, t, ts, alpha = 150.0, 50.0, 0.018, 35.0, 20.0, 11.6e-6
    return (err_len + l_nom * alpha * (t - ts)) * (l_req / l_nom) * 1000


def cmst_159():  # net pull and sag correction (mm)
    l, area, e, w, ps, p = 50.0, 3.2, 200_000.0, 0.40, 50.0, 80.0
    cp = (p - ps) * l * 1000 / (area * e)
    cs = -(w ** 2 * l ** 3) / (24 * p ** 2) * 1000
    return cp + cs


def cmst_160():  # horizontal distance from slope (m)
    from math import sqrt
    s, h = 84.50, 16.50
    return sqrt(s ** 2 - h ** 2)


def cmst_161():  # differential levelling elevation of B (m)
    el_a, bs1, fs1, bs2, fs2 = 105.420, 1.845, 0.612, 2.104, 1.357
    return el_a + bs1 - fs1 + bs2 - fs2


def cmst_162():  # horizon sight distance (km)
    from math import sqrt
    h1, h2, c = 1.60, 2.40, 0.0675
    return sqrt(h1 / c) + sqrt(h2 / c)


def cmst_163():  # weighted mean elevation difference (m)
    dh = [12.00, 14.10, 10.50]
    lengths = [1.0, 2.0, 4.0]
    weights = [1.0 / l for l in lengths]
    return sum(w * d for w, d in zip(weights, dh)) / sum(weights)


def cmst_164():  # closing line DA length (m)
    from math import sqrt
    lats = [85.0, 25.0, -70.0]
    deps = [30.0, 75.0, -15.0]
    return sqrt(sum(lats) ** 2 + sum(deps) ** 2)


def cmst_165():  # Compass rule latitude correction (mm)
    perim, e_lat, l_ab = 400.0, -0.160, 120.0
    return -e_lat * (l_ab / perim) * 1000


def cmst_166():  # Transit rule latitude correction (mm)
    sum_abs, e_lat, lat_bc = 250.0, 0.250, -62.500
    return -e_lat * (abs(lat_bc) / sum_abs) * 1000


def cmst_167():  # lot area by coordinates (m^2)
    pts = [(100, 100), (180, 140), (210, 60), (120, 40)]
    n = len(pts)
    return abs(sum(pts[i][0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * pts[i][1] for i in range(n))) / 2


def cmst_168():  # stadia elevation of B (m)
    from math import radians, sin
    el_a, hi, k, c, s, theta, rr = 42.50, 1.48, 100, 0.30, 1.85, radians(18.0), 1.60
    v = 0.5 * k * s * sin(2 * theta) + c * sin(theta)
    return el_a + hi + v - rr


def cmst_169():  # simple curve tangent T, 20 m arc basis (m)
    from math import pi, radians, tan
    i_deg, d_deg = 36.0, 4.0
    r = 20 * 180 / (pi * d_deg)
    return r * tan(radians(i_deg / 2))


def cmst_170():  # simple curve external distance E (m)
    from math import cos, radians, tan
    t, i_deg = 85.00, 48.0
    r = t / tan(radians(i_deg / 2))
    return r * (1 / cos(radians(i_deg / 2)) - 1)


def cmst_171():  # simple curve long chord C, 20 m chord basis (m)
    from math import radians, sin
    i_deg, d_deg = 40.0, 5.0
    r = 10 / sin(radians(d_deg / 2))
    return 2 * r * sin(radians(i_deg / 2))


def cmst_172():  # compound curve common tangent (m)
    from math import radians, tan
    r1, i1, r2, i2 = 150.0, 24.0, 300.0, 40.0
    return r1 * tan(radians(i1 / 2)) + r2 * tan(radians(i2 / 2))


def cmst_173():  # vertical crest curve rise from PC to highest point (m)
    g1, g2, length = 0.045, -0.015, 240.0
    x_max = g1 * length / (g1 - g2)
    return g1 * x_max + (g2 - g1) * x_max ** 2 / (2 * length)


def cmst_174():  # vertical sag curve elevation at Sta 1+220 (m)
    g1, g2, length, el_pc, x = -0.028, 0.032, 180.0, 48.20, 120.0
    return el_pc + g1 * x + (g2 - g1) * x ** 2 / (2 * length)


def cmst_175():  # spiral shift p (mm)
    ls, r = 60.0, 250.0
    return ls ** 2 / (24 * r) * 1000


def cmst_176():  # prismoidal volume (m^3)
    length, a1, am, a2 = 40.0, 24.0, 32.0, 52.0
    return length * (a1 + 4 * am + a2) / 6


def cmst_177():  # borrow pit volume (m^3)
    area = 20.0 * 20.0
    h1 = [1.2, 1.8, 2.0, 1.4]
    h2 = [1.6, 2.2, 1.9, 1.5]
    h4 = [2.4]
    return area * (sum(h1) + 2 * sum(h2) + 4 * sum(h4)) / 4


def cmst_178():  # interior angle at B from azimuths (degrees)
    az_ab, az_bc = 48.50, 112.25
    az_ba = az_ab + 180.0
    return az_ba - az_bc


def cmst_183():  # SSD upgrade (m)
    v, t, f, g_grade, g = 90.0 / 3.6, 2.5, 0.32, 0.035, 9.81
    return v * t + v ** 2 / (2 * g * (f + g_grade))


def cmst_184():  # initial speed from skid marks on upgrade (km/h)
    from math import sqrt
    d, f, g_grade, g = 54.0, 0.42, 0.030, 9.81
    return sqrt(2 * g * d * (f + g_grade)) * 3.6


def cmst_185():  # minimum curve radius (m)
    v, e, f = 100.0, 0.08, 0.12
    return v ** 2 / (127 * (e + f))


def cmst_186():  # required superelevation (%)
    v, r, f = 80.0, 320.0, 0.10
    return (v ** 2 / (127 * r) - f) * 100


def cmst_187():  # max safe speed on curve (km/h)
    from math import sqrt
    r, e, f = 240.0, 0.06, 0.14
    return sqrt(127 * r * (e + f))


def cmst_188():  # crest vertical curve length S < L (m)
    from math import sqrt
    a, s, h1, h2 = 3.0 - (-2.5), 160.0, 1.08, 0.60
    return a * s ** 2 / (100 * (sqrt(2 * h1) + sqrt(2 * h2)) ** 2)


def cmst_189():  # crest vertical curve length S > L (m)
    from math import sqrt
    a, s, h1, h2 = 1.5 - (-1.0), 180.0, 1.08, 0.60
    return 2 * s - 200 * (sqrt(h1) + sqrt(h2)) ** 2 / a


def cmst_190():  # sag vertical curve length S < L (m)
    a, s = abs(-3.2 - 2.8), 180.0
    return a * s ** 2 / (120 + 3.5 * s)


def cmst_191():  # horizontal sightline offset M (m)
    from math import cos, radians
    r, s = 350.0, 140.0
    return r * (1 - cos(radians(28.65 * s / r)))


def cmst_192():  # flexible pavement Structural Number
    return 0.44 * 4.0 + 0.14 * 8.0 * 1.25 + 0.11 * 10.0 * 1.00


def cmst_193():  # ESALs for 100 passes of 110 kN axle
    return 100 * (110.0 / 80.0) ** 4


def cmst_194():  # Westergaard radius of relative stiffness (mm)
    e, h, mu, k = 28_000.0, 250.0, 0.15, 50.0 / 1000.0
    return (e * h ** 3 / (12 * (1 - mu ** 2) * k)) ** 0.25


def cmst_195():  # rational method peak runoff (m^3/s)
    c, i, a = 0.65, 120.0, 4.5
    return c * i * a / 360.0


def cmst_196():  # superelevation runoff length (m)
    w, n, e, delta = 3.6, 1, 6.0, 0.50
    return w * n * e / delta


def cmst_197():  # spiral transition length from lateral jerk (m)
    v, c, r = 90.0 / 3.6, 0.60, 250.0
    return v ** 3 / (c * r)


def cmst_198():  # composite rational peak runoff (m^3/s)
    areas = [2.0, 3.0, 5.0]
    coeffs = [0.90, 0.50, 0.25]
    i = 100.0
    cw = sum(a * c for a, c in zip(areas, coeffs)) / sum(areas)
    return cw * i * sum(areas) / 360.0


def cmst_207():  # Greenshields capacity q_max (veh/h)
    uf, kj = 84.0, 120.0
    return uf * kj / 4.0


def cmst_208():  # Greenshields flow at k = 30 (veh/h)
    uf, kj, k = 90.0, 100.0, 30.0
    return uf * (1 - k / kj) * k


def cmst_209():  # space-mean speed (km/h)
    length = 500.0
    times = [25.0, 30.0, 40.0, 50.0]
    return (len(times) * length / sum(times)) * 3.6


def cmst_210():  # peak hour factor
    v, v15 = 1_440.0, 420.0
    return v / (4.0 * v15)


def cmst_211():  # peak 15-minute flow rate (veh/h)
    v, phf = 1_360.0, 0.85
    return v / phf


def cmst_212():  # average vehicle spacing (m)
    u, q = 72.0, 1_800.0
    return (u * 1000.0) / q


def cmst_213():  # gravity model trips T_i1
    pi, a1, t1, a2, t2 = 1_200.0, 3_000.0, 10.0, 5_000.0, 20.0
    w1 = a1 / (t1 ** 2)
    w2 = a2 / (t2 ** 2)
    return pi * w1 / (w1 + w2)


def cmst_214():  # multinomial logit rail share (%)
    from math import exp
    u_car, u_bus, u_rail = -1.2, -1.8, -0.9
    ec, eb, er = exp(u_car), exp(u_bus), exp(u_rail)
    return er / (ec + eb + er) * 100.0


def cmst_215():  # Wardrop user equilibrium q1 (veh/h)
    q_total = 3_000.0
    return (14.0 + 0.003 * q_total - 10.0) / (0.005 + 0.003)


def cmst_216():  # M/M/1 average queue length L_q (veh)
    lam, mu = 24.0, 32.0
    rho = lam / mu
    return rho ** 2 / (1.0 - rho)


def cmst_217():  # ICAO corrected runway length (m)
    l0, elev, temp, std_temp, grad = 2_000.0, 600.0, 27.0, 11.1, 1.0
    fe = 1.0 + 0.07 * (elev / 300.0)
    ft = 1.0 + 0.01 * (temp - std_temp)
    fg = 1.0 + 0.10 * grad
    return l0 * fe * ft * fg


def cmst_218():  # signalized lane capacity (veh/h)
    s, g, c = 1_800.0, 36.0, 90.0
    return s * g / c


def cmst_219():  # Poisson probability for k = 2 in 30 s (%)
    from math import exp, factorial
    rate_per_min, minutes, k = 6.0, 0.5, 2
    lam = rate_per_min * minutes
    return exp(-lam) * (lam ** k) / factorial(k) * 100.0


def cmst_220():  # trip generation regression
    h, w = 450, 620
    return 1.4 * h + 0.6 * w


def cmst_231():  # total mass of 16 mm bars (kg)
    n, d, length = 80, 16.0, 6.0
    return n * length * (d ** 2 / 162.0)


def cmst_232():  # number of 9 m, 20 mm bars in 2000 kg
    mass, d, length = 2_000.0, 20.0, 9.0
    return mass / (length * (d ** 2 / 162.0))


def cmst_233():  # CHB blocks with 5% waste
    length, height, rate, waste = 18.0, 3.2, 12.5, 0.05
    return length * height * rate * (1.0 + waste)


def cmst_234():  # lumber board feet
    n, t, w, length = 60, 2, 6, 12
    return n * t * w * length / 12.0


def cmst_235():  # timber moisture content (%)
    wet, dry = 468.0, 360.0
    return (wet - dry) / dry * 100.0


def cmst_236():  # wet stockpile sand mass (kg)
    w_ssd, m_tot, abs_r = 1_200.0, 0.080, 0.020
    return w_ssd * (1.0 + m_tot) / (1.0 + abs_r)


def cmst_237():  # coarse aggregate voids (%)
    bulk_density, gsb, rho_w = 1_600.0, 2.65, 1_000.0
    return (1.0 - bulk_density / (gsb * rho_w)) * 100.0


def cmst_238():  # net mixing water (kg)
    cement, wc, free_water = 375.0, 0.48, 18.0
    return cement * wc - free_water


def cmst_239():  # steel tie rod elongation (mm)
    from math import pi
    d, length, e, p = 25.0, 2_400.0, 200_000.0, 90_000.0
    area = pi * d ** 2 / 4.0
    return p * length / (area * e)


def cmst_240():  # HMA air voids (%)
    gmb, gmm = 2.356, 2.480
    return (1.0 - gmb / gmm) * 100.0


def cmst_241():  # mortar cement bags
    area, mortar_rate, waste, bags_per_m3 = 50.0, 0.015, 0.10, 12.0
    return area * mortar_rate * (1.0 + waste) * bags_per_m3
