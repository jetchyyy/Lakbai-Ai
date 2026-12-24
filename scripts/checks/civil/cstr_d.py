"""Answer checks for scripts/civil-bank/cstr-d/quizzes.json: cstr_NNN() returns the answer in the options' unit."""
from math import exp, pi, sqrt


def cstr_277():  # bottom-fiber stress at service, MPa (comp +, tens -)
    b, h, pi_force, span, w, loss = 250, 450, 600_000, 6, 18, 0.15
    pe = pi_force * (1 - loss)
    area = b * h
    s = b * h**2 / 6
    m = w * span**2 / 8 * 1e6
    return pe / area - m / s


def cstr_278():  # top-fiber stress at transfer, MPa (comp -, tens +)
    b, h, span, e, pi_force, wd = 300, 600, 10, 180, 1_200_000, 4.32
    area = b * h
    s = b * h**2 / 6
    md = wd * span**2 / 8 * 1e6
    return -pi_force / area + pi_force * e / s - md / s


def cstr_279():  # required initial prestress Pi, kN
    area, inertia, yb, e, mt, loss = 200_000, 6.0e9, 280, 160, 240e6, 0.18
    pe = (mt * yb / inertia) / (1 / area + e * yb / inertia)
    return pe / (1 - loss) / 1000


def cstr_280():  # load-balancing Pe, kN
    span, e, w = 12, 0.220, 22
    return w * span**2 / (8 * e)


def cstr_281():  # net bottom-fiber stress at service, MPa (comp -, tens +)
    b, h, span, e, pe, w = 350, 700, 14, 240, 1_500_000, 30
    w_bal = 8 * (pe / 1000) * (e / 1000) / span**2
    w_net = w - w_bal
    m_net = w_net * span**2 / 8 * 1e6
    area = b * h
    s = b * h**2 / 6
    return -pe / area + m_net / s


def cstr_282():  # elastic shortening loss, MPa
    b, h, e, aps, fpi, md, eci, es = 300, 500, 120, 1100, 1300, 45e6, 25_000, 195_000
    area = b * h
    inertia = b * h**3 / 12
    pi_force = aps * fpi
    fcgp = pi_force / area + pi_force * e**2 / inertia - md * e / inertia
    return (es / eci) * fcgp


def cstr_283():  # anchorage seating loss, MPa
    span_mm, ep, slip = 28_000, 195_000, 6
    return ep * slip / span_mm


def cstr_284():  # dead-end force after friction, kN
    length, alpha, k_wobble, mu, pj = 36, 0.24, 0.0020, 0.20, 1800
    return pj * exp(-(mu * alpha + k_wobble * length))


def cstr_285():  # max uniform service load, kN/m
    b, h, span, pe, e, fc = 300, 550, 9, 960_000, 150, 40
    area = b * h
    s = b * h**2 / 6
    ft_allow = -0.62 * sqrt(fc)
    m_max = (pe / area + pe * e / s - ft_allow) * s / 1e6
    return 8 * m_max / span**2


def cstr_286():  # flexural cracking moment, kN-m
    b, h, pe, e, fc = 250, 500, 750_000, 140, 35
    area = b * h
    s = b * h**2 / 6
    fr = 0.62 * sqrt(fc)
    return (pe / area + pe * e / s + fr) * s / 1e6


def cstr_287():  # design flexural strength phi Mn, kN-m
    b, dp, aps, fpu, gamma_p, fc, beta1, phi = 350, 580, 1120, 1860, 0.28, 42, 0.75, 0.90
    rho_p = aps / (b * dp)
    fps = fpu * (1 - (gamma_p / beta1) * rho_p * (fpu / fc))
    a = aps * fps / (0.85 * fc * b)
    return phi * aps * fps * (dp - a / 2) / 1e6


def cstr_292():  # T-beam bottom-fiber stress at transfer, MPa
    bf, tf, bw, h = 600, 120, 200, 520
    hw = h - tf
    af, aw = bf * tf, bw * hw
    area = af + aw
    yf, yw = h - tf / 2, hw / 2
    yb = (af * yf + aw * yw) / area
    inertia = bf * tf**3 / 12 + af * (yf - yb) ** 2 + bw * hw**3 / 12 + aw * (yw - yb) ** 2
    pi_force, e, md = 1_100_000, 160, 32e6
    return pi_force / area + pi_force * e * yb / inertia - md * yb / inertia


def cstr_293():  # max initial prestress Pi at transfer, kN
    b, h, fci, e, md = 250, 500, 28, 120, 25e6
    area = b * h
    s = b * h**2 / 6
    fc_allow = 0.60 * fci
    return (fc_allow + md / s) / (1 / area + e / s) / 1000


def cstr_294():  # total prestress loss, %
    fpi, es, cr, sh, re = 1380, 95, 110, 65, 42
    return (es + cr + sh + re) / fpi * 100


def cstr_295():  # harped tendon midspan load balancing Pe, kN
    span, p, e = 10, 160, 0.250
    return p * span / (4 * e)


def cstr_296():  # two-point harped tendon load balancing Pe, kN
    a, p, e = 4, 90, 0.200
    return p * a / e


def cstr_297():  # top-fiber stress under total service load, MPa
    area, st, pe, e, md, ml = 160_000, 14.0e6, 1_050_000, 130, 110e6, 140e6
    return pe / area - pe * e / st + (md + ml) / st


def cstr_298():  # net upward camber at transfer, mm
    span_mm, eci, inertia, e, pi_force, wd = 10_000, 26_000, 3.2e9, 140, 900_000, 4.5
    up = pi_force * e * span_mm**2 / (8 * eci * inertia)
    down = 5 * wd * span_mm**4 / (384 * eci * inertia)
    return up - down


def cstr_299():  # minimum bottom section modulus Sb, mm^3
    md, ml, r_loss, fci_allow = 90e6, 180e6, 0.15, 16.8
    return (r_loss * md + ml) / ((1 - r_loss) * fci_allow)


def cstr_300():  # effective prestressing force Pe, kN
    aps, fpi, loss = 987, 1320, 210
    return aps * (fpi - loss) / 1000


def cstr_305():  # LRFD column design compressive strength, kN
    area, ry, span_mm, k, fy, e, phi = 9100, 63.5, 4500, 1.0, 345, 200_000, 0.90
    slend = k * span_mm / ry
    fe = pi**2 * e / slend**2
    fcr = 0.658 ** (fy / fe) * fy if slend <= 4.71 * sqrt(e / fy) else 0.877 * fe
    return phi * fcr * area / 1000


def cstr_306():  # ASD box column allowable compressive strength, kN
    area, r, k, span_mm, fy, e, omega = 7600, 77.7, 2.1, 5000, 345, 200_000, 1.67
    slend = k * span_mm / r
    fe = pi**2 * e / slend**2
    fcr = 0.658 ** (fy / fe) * fy if slend <= 4.71 * sqrt(e / fy) else 0.877 * fe
    return fcr * area / omega / 1000


def cstr_307():  # governing LRFD column compressive strength, kN
    area, rx, ry, lx, kx, ly, ky, fy, e, phi = 10_300, 132, 52.0, 9000, 1.0, 4000, 0.80, 248, 200_000, 0.90
    slend = max(kx * lx / rx, ky * ly / ry)
    fe = pi**2 * e / slend**2
    fcr = 0.658 ** (fy / fe) * fy if slend <= 4.71 * sqrt(e / fy) else 0.877 * fe
    return phi * fcr * area / 1000


def cstr_308():  # compact braced beam design moment, kN-m
    fy, zx, phi = 345, 1.42e6, 0.90
    return phi * fy * zx / 1e6


def cstr_309():  # max factored uniform load wu, kN/m
    span, zx, fy, phi = 8.0, 1.80e6, 248, 0.90
    phi_mn = phi * fy * zx / 1e6
    return 8 * phi_mn / span**2


def cstr_310():  # limiting unbraced length Lp, m
    ry, e, fy = 48.0, 200_000, 345
    return 1.76 * ry * sqrt(e / fy) / 1000


def cstr_311():  # design web shear strength phi_v Vn, kN
    d, tw, fy, cv, phi_v = 460, 9.0, 345, 1.0, 1.00
    return phi_v * 0.6 * fy * (d * tw) * cv / 1000


def cstr_312():  # beam-column interaction ratio (Pr/Pc >= 0.2)
    pu, pc, mux, mcx = 640, 1600, 180, 360
    return pu / pc + (8 / 9) * (mux / mcx)


def cstr_313():  # biaxial beam-column interaction ratio (Pr/Pc < 0.2)
    pu, pc, mux, mcx, muy, mcy = 150, 1500, 180, 300, 48, 120
    return pu / (2 * pc) + mux / mcx + muy / mcy


def cstr_314():  # timber beam max uniform service load, kN/m
    b, d, span, fb = 150, 300, 4.5, 12.4
    m_max = fb * b * d**2 / 6 / 1e6
    return 8 * m_max / span**2


def cstr_315():  # timber beam horizontal shear stress at d, MPa
    b, d, span, w = 100, 250, 4.0, 10.5
    v_crit = w * (span / 2 - d / 1000) * 1000
    return 1.5 * v_crit / (b * d)


def cstr_316():  # timber joist span-to-deflection ratio L/Delta
    b, h, span_mm, e, wl = 50, 200, 3600, 10_500, 2.4
    inertia = b * h**3 / 12
    delta = 5 * wl * span_mm**4 / (384 * e * inertia)
    return span_mm / delta


def cstr_317():  # timber column allowable axial load, kN
    b, d, fc_adj = 150, 150, 6.80
    return b * d * fc_adj / 1000


def cstr_322():  # welded box column governing slenderness ratio
    b, h, t, span_mm, kx, ky = 240, 300, 12, 6000, 1.0, 0.75
    bi, hi = b - 2 * t, h - 2 * t
    area = b * h - bi * hi
    ix = (b * h**3 - bi * hi**3) / 12
    iy = (h * b**3 - hi * bi**3) / 12
    rx, ry = sqrt(ix / area), sqrt(iy / area)
    return max(kx * span_mm / rx, ky * span_mm / ry)


def cstr_323():  # max unbraced length for inelastic buckling, m
    ry, fy, e, k = 55, 248, 200_000, 1.0
    return 4.71 * sqrt(e / fy) * ry / k / 1000


def cstr_324():  # NSCP 2001 ASD allowable bending moment, kN-m
    fy, sx = 248, 920e3
    return 0.66 * fy * sx / 1e6


def cstr_325():  # max factored moment in beam-column, kN-m
    pu, pc, mcx = 720, 1800, 450
    return (1 - pu / pc) * (9 / 8) * mcx


def cstr_326():  # pipe column LRFD design compressive strength, kN
    area, r, span_mm, k, fy, e, phi = 5430, 74.6, 4800, 1.0, 248, 200_000, 0.90
    slend = k * span_mm / r
    fe = pi**2 * e / slend**2
    fcr = 0.658 ** (fy / fe) * fy if slend <= 4.71 * sqrt(e / fy) else 0.877 * fe
    return phi * fcr * area / 1000


def cstr_327():  # min timber beam depth d, mm
    b, span, w, fb = 120, 5.0, 8.0, 11.5
    m_max = w * span**2 / 8 * 1e6
    return sqrt(6 * m_max / (b * fb))


def cstr_328():  # timber column allowable axial load with Ylinen Cp, kN
    b, d, le, emin, fc_star, c = 200, 200, 4200, 4500, 9.0, 0.80
    fce = 0.822 * emin / (le / d) ** 2
    r = fce / fc_star
    cp = (1 + r) / (2 * c) - sqrt(((1 + r) / (2 * c)) ** 2 - r / c)
    return fc_star * cp * b * d / 1000


def cstr_329():  # timber beam max midspan concentrated load, kN
    b, d, span, fb = 100, 200, 3.2, 13.0
    m_max = fb * b * d**2 / 6 / 1e6
    return 4 * m_max / span


def cstr_333():  # LRFD tension plate design strength, kN
    w, t, fy, fu, hole, u = 160, 10, 248, 400, 24, 1.0
    ag = w * t
    an = (w - 2 * hole) * t
    return min(0.90 * fy * ag, 0.75 * fu * u * an) / 1000


def cstr_334():  # ASD tension plate allowable strength, kN
    w, t, fy, fu, hole, u = 160, 12, 345, 450, 26, 1.0
    ag = w * t
    an = (w - hole) * t
    return min(fy * ag / 1.67, fu * u * an / 2.00) / 1000


def cstr_335():  # LRFD angle tensile rupture strength, kN
    ag, t, hole, xbar, conn_len, fu, phi = 1920, 10, 24, 28.2, 225, 400, 0.75
    an = ag - hole * t
    u = 1 - xbar / conn_len
    return phi * fu * u * an / 1000


def cstr_336():  # LRFD staggered bolt tension plate strength, kN
    w, t, fy, fu, g, s, hole, u = 240, 10, 248, 400, 60, 30, 26, 1.0
    wn = min(w - 2 * hole, w - 3 * hole + 2 * s**2 / (4 * g))
    return min(0.90 * fy * w * t, 0.75 * fu * u * wn * t) / 1000


def cstr_337():  # LRFD splice plate with 0.85*Ag net area cap, kN
    w, t, hole, fy, fu, u = 200, 10, 20, 345, 450, 1.0
    ag = w * t
    an = min((w - hole) * t, 0.85 * ag)
    return min(0.90 * fy * ag, 0.75 * fu * u * an) / 1000


def cstr_338():  # LRFD block shear design strength, kN
    t, fy, fu, end, pitch, gage, hole, ubs, phi = 12, 248, 400, 60, 75, 80, 24, 1.0, 0.75
    agv = 2 * (end + pitch) * t
    anv = 2 * (end + pitch - 1.5 * hole) * t
    ant = (gage - hole) * t
    rn = min(0.6 * fu * anv, 0.6 * fy * agv) + ubs * fu * ant
    return phi * rn / 1000


def cstr_339():  # LRFD single-shear 4-bolt group strength, kN
    n, d, fnv, phi = 4, 20, 372, 0.75
    ab = pi * d**2 / 4
    return n * phi * fnv * ab / 1000


def cstr_340():  # LRFD double-shear 6-bolt group strength, kN
    n, planes, d, fnv, phi = 6, 2, 22, 469, 0.75
    ab = pi * d**2 / 4
    return planes * n * phi * fnv * ab / 1000


def cstr_341():  # LRFD bolt bearing/tearout strength, kN
    d, t, fu, lc, phi = 20, 12, 400, 28, 0.75
    return phi * min(1.2 * lc * t * fu, 2.4 * d * t * fu) / 1000


def cstr_342():  # minimum number of double-shear bolts
    from math import ceil
    pu, d, fnv, phi = 680, 20, 372, 0.75
    cap1 = 2 * phi * fnv * (pi * d**2 / 4) / 1000
    return ceil(pu / cap1)


def cstr_343():  # LRFD longitudinal fillet weld group strength, kN
    w, length, fexx, phi = 8, 2 * 180, 480, 0.75
    return phi * 0.60 * fexx * 0.707 * w * length / 1000


def cstr_344():  # LRFD transverse fillet weld strength, kN
    from math import sin
    w, length, fexx, phi, theta_deg = 10, 200, 480, 0.75, 90
    factor = 1 + 0.5 * sin(theta_deg * pi / 180) ** 1.5
    return phi * 0.60 * fexx * 0.707 * w * length * factor / 1000


def cstr_345():  # required length of each longitudinal fillet weld, mm
    pu, w, fexx, phi = 420, 10, 480, 0.75
    qw = phi * 0.60 * fexx * 0.707 * w / 1000
    return pu / (2 * qw)


def cstr_346():  # 6-bolt eccentric bracket max bolt force, kN
    p, e = 120, 250
    bolts = [(x, y) for x in (-60, 60) for y in (-100, 0, 100)]
    j = sum(x**2 + y**2 for x, y in bolts)
    m = p * e
    return max(sqrt((m * y / j) ** 2 + (p / len(bolts) + m * x / j) ** 2) for x, y in bolts)


def cstr_347():  # 4-bolt eccentric horizontal load max bolt force, kN
    p, e = 90, 180
    bolts = [(x, y) for x in (-60, 60) for y in (-80, 80)]
    j = sum(x**2 + y**2 for x, y in bolts)
    m = p * e
    return max(sqrt((p / len(bolts) + m * y / j) ** 2 + (m * x / j) ** 2) for x, y in bolts)


def cstr_352():  # LRFD two-line staggered bolt tension plate, kN
    w, t, fy, fu, g, s, hole, u = 180, 10, 345, 450, 80, 40, 24, 1.0
    wn = min(w - hole, w - 2 * hole + s**2 / (4 * g))
    return min(0.90 * fy * w * t, 0.75 * fu * u * wn * t) / 1000


def cstr_353():  # LRFD 3-bolt lap splice shear vs bearing/tearout, kN
    d, t, fu, fnv, lc_end, lc_int, phi = 20, 8, 400, 372, 20, 46, 0.75
    shear1 = phi * fnv * (pi * d**2 / 4) / 1000
    end_b = phi * min(1.2 * lc_end * t * fu, 2.4 * d * t * fu) / 1000
    int_b = phi * min(1.2 * lc_int * t * fu, 2.4 * d * t * fu) / 1000
    return min(shear1, end_b) + 2 * min(shear1, int_b)


def cstr_354():  # eccentric horizontal welds max force per mm, N/mm
    length, h, pu, e = 150, 200, 160_000, 220
    fv = pu / (2 * length)
    m = pu * e
    j = 2 * (length**3 / 12 + length * (h / 2) ** 2)
    ftx = m * (h / 2) / j
    fty = m * (length / 2) / j
    return sqrt(ftx**2 + (fv + fty) ** 2)


def cstr_355():  # balanced heel weld force on angle, kN
    pu, y_toe, leg = 360, 71.8, 100
    return pu * y_toe / leg


def cstr_356():  # ASD longitudinal fillet weld strength, kN
    w, length, fexx, omega = 10, 250, 480, 2.00
    return 0.60 * fexx * 0.707 * w * length / omega / 1000


def cstr_357():  # min tension plate thickness for yielding, mm
    w, fy, pu, phi = 140, 248, 450_000, 0.90
    return pu / (phi * fy * w)


def cstr_361():  # cylinder compressive strength f'c, MPa
    d, p = 150, 540_000
    return p / (pi * d**2 / 4)


def cstr_362():  # splitting tensile strength T, MPa
    d, length, p = 150, 300, 215_000
    return 2 * p / (pi * length * d)


def cstr_363():  # modulus of rupture fr (third-point), MPa
    b, d, span, p = 150, 150, 450, 32_000
    return p * span / (b * d**2)


def cstr_364():  # absolute volume SSD fine aggregate mass, kg
    mw, mc, sgc, mca, sgca, air, sgfa = 190, 380, 3.15, 1050, 2.68, 0.02, 2.62
    v_fa = 1.0 - (mw / 1000 + mc / (1000 * sgc) + mca / (1000 * sgca) + air)
    return v_fa * 1000 * sgfa


def cstr_365():  # adjusted mixing water mass, kg
    w_mix, mfa, mc_fa, abs_fa, mca, mc_ca, abs_ca = 185, 720, 0.055, 0.015, 1080, 0.008, 0.018
    return w_mix - (mfa * (mc_fa - abs_fa) + mca * (mc_ca - abs_ca))


def cstr_366():  # fineness modulus of sand
    cum_ret = [2, 14, 32, 56, 82, 96]
    return sum(cum_ret) / 100


def cstr_367():  # average core strength as % of f'c
    fc, cores = 28, [24.2, 23.5, 25.8]
    return (sum(cores) / len(cores)) / fc * 100


def cstr_368():  # trial batch SSD coarse aggregate mass, kg
    cement_per_m3, ca_ratio, batch_vol = 360, 3.2, 0.35
    return cement_per_m3 * ca_ratio * batch_vol


def cstr_369():  # stockpile damp coarse aggregate mass, kg
    m_ssd, mc, abs_pct = 1120, 0.060, 0.025
    return m_ssd * (1 + mc - abs_pct)


def cstr_370():  # rebar tensile test percent elongation
    l0, lf = 200, 236
    return (lf - l0) / l0 * 100


def cstr_371():  # three-test moving average strength, MPa
    tests = [27.5, 29.0, 28.1]
    return sum(tests) / len(tests)
