"""Answer checks for scripts/civil-bank/cstr-c/quizzes.json: cstr_NNN() returns the answer in the options' unit."""
from math import pi, sqrt


def cstr_189():  # net tensile strain eps_t
    b, d, n, dia, fc, beta1, fy, es = 350, 535, 4, 28, 21, 0.85, 415, 200_000
    area = n * pi * dia**2 / 4
    a = area * fy / (0.85 * fc * b)
    c = a / beta1
    return 0.003 * (d - c) / c


def cstr_190():  # balanced steel ratio rho_b, %
    fc, beta1, fy = 35, 0.80, 415
    return (0.85 * fc * beta1 / fy) * (600 / (600 + fy)) * 100


def cstr_191():  # transition-zone phi*Mn, kN-m
    b, d, dt, n, dia, fc, beta1, fy, es = 300, 485, 512, 6, 28, 35, 0.80, 415, 200_000
    area = n * pi * dia**2 / 4
    a = area * fy / (0.85 * fc * b)
    c = a / beta1
    et = 0.003 * (dt - c) / c
    ety = fy / es
    phi = 0.65 + 0.25 * (et - ety) / (0.005 - ety)
    return phi * area * fy * (d - a / 2) / 1e6


def cstr_192():  # required As, mm^2
    mu, b, d, fc, fy, phi = 240e6, 320, 460, 28, 415, 0.90
    rn = mu / (phi * b * d**2)
    rho = (0.85 * fc / fy) * (1 - sqrt(1 - 2 * rn / (0.85 * fc)))
    return rho * b * d


def cstr_193():  # As,min, mm^2
    bw, d, fc, fy = 300, 520, 35, 415
    return max(sqrt(fc) / (4 * fy), 1.4 / fy) * bw * d


def cstr_194():  # max uniform service live load wL, kN/m
    span, b, h, d, n, dia, fc, fy, phi, gamma_c, w_ds = 7, 300, 550, 485, 4, 25, 28, 415, 0.90, 23.6, 10
    area = n * pi * dia**2 / 4
    a = area * fy / (0.85 * fc * b)
    phi_mn = phi * area * fy * (d - a / 2) / 1e6
    wu_max = 8 * phi_mn / span**2
    w_d = (b / 1000) * (h / 1000) * gamma_c + w_ds
    return (wu_max - 1.2 * w_d) / 1.6


def cstr_195():  # T-beam effective flange width bf, mm
    ln, hf, bw, sw = 8400, 110, 300, 2200
    return bw + 2 * min(8 * hf, sw / 2, ln / 8)


def cstr_196():  # T-beam phi*Mn (a <= hf), kN-m
    bf, hf, bw, d, n, dia, fc, fy, phi = 1200, 120, 300, 485, 4, 25, 28, 415, 0.90
    area = n * pi * dia**2 / 4
    a = area * fy / (0.85 * fc * bf)
    return phi * area * fy * (d - a / 2) / 1e6


def cstr_197():  # T-beam phi*Mn (a > hf), kN-m
    bf, hf, bw, d, n, dia, fc, fy, phi = 600, 80, 250, 720, 6, 28, 24, 415, 0.90
    area = n * pi * dia**2 / 4
    cf = 0.85 * fc * (bf - bw) * hf
    asw = area - cf / fy
    a = asw * fy / (0.85 * fc * bw)
    mn = cf * (d - hf / 2) + asw * fy * (d - a / 2)
    return phi * mn / 1e6


def cstr_198():  # doubly reinforced beam phi*Mn (compression steel yields), kN-m
    b, d, dp, n1, d1, n2, d2, fc, fy, phi = 300, 580, 45, 6, 25, 2, 20, 21, 415, 0.90
    area = n1 * pi * d1**2 / 4
    asp = n2 * pi * d2**2 / 4
    a = (area - asp) * fy / (0.85 * fc * b)
    mn = (area - asp) * fy * (d - a / 2) + asp * fy * (d - dp)
    return phi * mn / 1e6


def cstr_199():  # compression steel stress f's (does not yield), MPa
    b, d, dp, n1, d1, n2, d2, fc, beta1, fy = 300, 485, 75, 5, 25, 4, 25, 28, 0.85, 415
    area = n1 * pi * d1**2 / 4
    asp = n2 * pi * d2**2 / 4
    aq = 0.85 * fc * beta1 * b
    bq = asp * 600 - area * fy
    cq = -asp * 600 * dp
    c = (-bq + sqrt(bq**2 - 4 * aq * cq)) / (2 * aq)
    return 600 * (c - dp) / c


def cstr_200():  # doubly reinforced design, required A's, mm^2
    mu, b, d, dp, fc, beta1, fy, phi = 650e6, 300, 560, 60, 28, 0.85, 415, 0.90
    c_max = 3 / 8 * d
    a_max = beta1 * c_max
    as1 = 0.85 * fc * a_max * b / fy
    mn1 = as1 * fy * (d - a_max / 2)
    mn2 = mu / phi - mn1
    return mn2 / (fy * (d - dp))


def cstr_201():  # one-way slab phi*Mn per m width, kN-m
    b, d, s, dia, fc, fy, phi = 1000, 120, 160, 12, 21, 275, 0.90
    area = (b / s) * pi * dia**2 / 4
    a = area * fy / (0.85 * fc * b)
    return phi * area * fy * (d - a / 2) / 1e6


def cstr_202():  # one-way slab design spacing of 12mm bars, mm
    mu, b, d, dia, fc, fy, phi = 22e6, 1000, 130, 12, 21, 415, 0.90
    rn = mu / (phi * b * d**2)
    rho = (0.85 * fc / fy) * (1 - sqrt(1 - 2 * rn / (0.85 * fc)))
    as_req = rho * b * d
    ab = pi * dia**2 / 4
    return ab * b / as_req


def cstr_203():  # cracking moment Mcr of rect beam, kN-m
    b, h, fc, lam = 300, 550, 28, 1.0
    fr = 0.62 * lam * sqrt(fc)
    ig = b * h**3 / 12
    return fr * ig / (h / 2) / 1e6


def cstr_204():  # cracking moment Mcr of T-beam (positive bending), kN-m
    bf, hf, bw, h, fc, lam = 800, 100, 250, 500, 28, 1.0
    a1, y1 = (bf - bw) * hf, h - hf / 2
    a2, y2 = bw * h, h / 2
    yb = (a1 * y1 + a2 * y2) / (a1 + a2)
    ig = (bf - bw) * hf**3 / 12 + a1 * (y1 - yb) ** 2 + bw * h**3 / 12 + a2 * (y2 - yb) ** 2
    fr = 0.62 * lam * sqrt(fc)
    return fr * ig / yb / 1e6


def cstr_205():  # elastic cracked transformed section concrete stress fc, MPa
    b, d, area, n, m = 300, 450, 1500, 8, 85e6
    kd = (-n * area + sqrt((n * area) ** 2 + 2 * b * n * area * d)) / b
    icr = b * kd**3 / 3 + n * area * (d - kd) ** 2
    return m * kd / icr


def cstr_206():  # max bar spacing for crack control, mm
    cc, fy = 40, 415
    fs = 2 / 3 * fy
    return min(380 * (280 / fs) - 2.5 * cc, 300 * (280 / fs))


def cstr_207():  # effective moment of inertia Ie, mm^4
    ig, icr, mcr, ma = 4500e6, 1800e6, 42, 68
    ratio = (mcr / ma) ** 3
    return min(ig, ratio * ig + (1 - ratio) * icr)


def cstr_208():  # two-layer tension steel phi*Mn, kN-m
    b, h, y1, n1, y2, n2, dia, fc, fy, phi = 350, 600, 60, 3, 120, 2, 25, 28, 415, 0.90
    d1, d2 = h - y1, h - y2
    ab = pi * dia**2 / 4
    a1, a2 = n1 * ab, n2 * ab
    area = a1 + a2
    d = (a1 * d1 + a2 * d2) / area
    a = area * fy / (0.85 * fc * b)
    return phi * area * fy * (d - a / 2) / 1e6


def cstr_209():  # cantilever beam required As, mm^2
    span, wu, b, d, fc, fy, phi = 3.0, 40, 300, 440, 28, 415, 0.90
    mu = wu * span**2 / 2 * 1e6
    rn = mu / (phi * b * d**2)
    rho = (0.85 * fc / fy) * (1 - sqrt(1 - 2 * rn / (0.85 * fc)))
    return rho * b * d


def cstr_210():  # max As for tension-controlled (eps_t = 0.005), mm^2
    b, d, fc, beta1, fy = 320, 480, 28, 0.85, 415
    c_max = 0.003 / (0.003 + 0.005) * d
    a_max = beta1 * c_max
    return 0.85 * fc * a_max * b / fy


def cstr_219():  # factored shear at d from support face, kN
    ln, d, wu = 6.0, 0.45, 65
    return wu * (ln / 2 - d)


def cstr_220():  # threshold 0.5*phi*Vc, kN
    bw, d, fc, lam, phi = 350, 520, 28, 1.0, 0.75
    vc = 0.17 * lam * sqrt(fc) * bw * d / 1000
    return 0.5 * phi * vc


def cstr_221():  # design shear strength phi*Vn, kN
    bw, d, fc, lam, phi, legs, dia, fyt, s = 350, 500, 28, 1.0, 0.75, 2, 10, 275, 150
    vc = 0.17 * lam * sqrt(fc) * bw * d / 1000
    av = legs * pi * dia**2 / 4
    vs = av * fyt * d / s / 1000
    return phi * (vc + vs)


def cstr_222():  # max stirrup spacing s_max, mm
    bw, d, fc, lam, phi, vu = 300, 560, 28, 1.0, 0.75, 350
    vc = 0.17 * lam * sqrt(fc) * bw * d / 1000
    vs = vu / phi - vc
    v_lim = 0.33 * sqrt(fc) * bw * d / 1000
    return min(d / 4, 300) if vs > v_lim else min(d / 2, 600)


def cstr_223():  # max factored shear Vu,max limited by web crushing, kN
    bw, d, fc, lam, phi = 300, 480, 21, 1.0, 0.75
    vc = 0.17 * lam * sqrt(fc) * bw * d / 1000
    vs_max = 0.66 * sqrt(fc) * bw * d / 1000
    return phi * (vc + vs_max)


def cstr_224():  # minimum shear reinforcement Av,min, mm^2
    bw, s, fc, fyt = 400, 200, 35, 275
    return max(0.062 * sqrt(fc), 0.35) * bw * s / fyt


def cstr_225():  # 3-leg 10mm stirrup spacing, mm
    bw, d, vu, fc, lam, phi, legs, dia, fyt = 450, 550, 390, 28, 1.0, 0.75, 3, 10, 275
    vc = 0.17 * lam * sqrt(fc) * bw * d / 1000
    vs = vu / phi - vc
    av = legs * pi * dia**2 / 4
    return av * fyt * d / (vs * 1000)


def cstr_226():  # torsion threshold phi*Tth, kN-m
    b, h, fc, lam, phi = 350, 600, 28, 1.0, 0.75
    acp = b * h
    pcp = 2 * (b + h)
    tth = 0.083 * lam * sqrt(fc) * acp**2 / pcp / 1e6
    return phi * tth


def cstr_227():  # torsion closed stirrup parameter At/s, mm^2/mm
    tu, phi, xo, yo, fyt = 24e6, 0.75, 260, 460, 275
    aoh = xo * yo
    ao = 0.85 * aoh
    return tu / (phi * 2 * ao * fyt)


def cstr_228():  # tension development length ld (top 25mm), mm
    fy, psit, psie, dia, lam, fc = 415, 1.3, 1.0, 25, 1.0, 28
    return max(300, fy * psit * psie * dia / (1.7 * lam * sqrt(fc)))


def cstr_229():  # tension development length ld (bottom 16mm epoxy), mm
    fy, psit, psie, dia, lam, fc = 415, 1.0, 1.2, 16, 1.0, 28
    return max(300, fy * psit * psie * dia / (2.1 * lam * sqrt(fc)))


def cstr_230():  # 90-degree hook development length ldh, mm
    fy, psie, dia, lam, fc = 415, 1.0, 25, 1.0, 28
    return max(8 * dia, 150, 0.24 * fy * psie * dia / (lam * sqrt(fc)))


def cstr_235():  # tied square column phi*Pn,max, kN
    b, h, n, dia, fc, fy, phi = 400, 400, 8, 25, 28, 415, 0.65
    ag = b * h
    ast = n * pi * dia**2 / 4
    return 0.80 * phi * (0.85 * fc * (ag - ast) + fy * ast) / 1000


def cstr_236():  # spiral circular column phi*Pn,max, kN
    d, n, dia, fc, fy, phi = 450, 8, 28, 35, 415, 0.75
    ag = pi * d**2 / 4
    ast = n * pi * dia**2 / 4
    return 0.85 * phi * (0.85 * fc * (ag - ast) + fy * ast) / 1000


def cstr_237():  # square tied column side b, mm
    pu, rho_g, fc, fy, phi = 2800e3, 0.025, 28, 415, 0.65
    ag = pu / (0.80 * phi * (0.85 * fc * (1 - rho_g) + fy * rho_g))
    return sqrt(ag)


def cstr_238():  # max service live load PL on tied column, kN
    b, h, n, dia, fc, fy, phi, pd = 450, 450, 8, 25, 28, 415, 0.65, 900
    ag = b * h
    ast = n * pi * dia**2 / 4
    phi_pn = 0.80 * phi * (0.85 * fc * (ag - ast) + fy * ast) / 1000
    return (phi_pn - 1.2 * pd) / 1.6


def cstr_239():  # minimum longitudinal steel area Ast,min, mm^2
    b, h = 400, 550
    return 0.01 * b * h


def cstr_240():  # max tie spacing, mm
    b, h, db, dtie = 400, 500, 28, 10
    return min(16 * db, 48 * dtie, min(b, h))


def cstr_241():  # minimum spiral reinforcement ratio rho_s,min, %
    d, cover, fc, fyt = 500, 40, 28, 415
    dc = d - 2 * cover
    ag = pi * d**2 / 4
    ach = pi * dc**2 / 4
    return 0.45 * (ag / ach - 1) * fc / fyt * 100


def cstr_242():  # max spiral pitch s, mm
    rhos, dc, dia = 0.014, 420, 10
    asp = pi * dia**2 / 4
    return 4 * asp / (dc * rhos)


def cstr_243():  # balanced nominal axial load Pb, kN
    b, d, dp, n, dia, fc, beta1, fy = 400, 435, 65, 3, 25, 28, 0.85, 415
    area = n * pi * dia**2 / 4
    cb = 600 / (600 + fy) * d
    ab = beta1 * cb
    fps = min(fy, 600 * (cb - dp) / cb)
    cc = 0.85 * fc * ab * b
    return (cc + area * fps - area * fy) / 1000


def cstr_244():  # balanced eccentricity eb, mm
    b, h, d, dp, n, dia, fc, beta1, fy = 350, 500, 440, 60, 3, 28, 28, 0.85, 415
    area = n * pi * dia**2 / 4
    cb = 600 / (600 + fy) * d
    ab = beta1 * cb
    fps = min(fy, 600 * (cb - dp) / cb)
    cc = 0.85 * fc * ab * b
    cs = area * fps
    t = area * fy
    pb = cc + cs - t
    mb = cc * (h / 2 - ab / 2) + cs * (h / 2 - dp) + t * (d - h / 2)
    return mb / pb


def cstr_245():  # eccentrically loaded column phi*Pn at c=320mm, kN
    b, d, dp, n, dia, c, fc, beta1, fy, phi = 400, 435, 65, 4, 25, 320, 28, 0.85, 415, 0.65
    area = n * pi * dia**2 / 4
    a = beta1 * c
    fps = min(fy, 600 * (c - dp) / c)
    fs = min(fy, 600 * (d - c) / c)
    cc = 0.85 * fc * a * b
    return phi * (cc + area * fps - area * fs) / 1000


def cstr_246():  # eccentrically loaded column phi*Mn at c=140mm (tension-controlled), kN-m
    b, h, d, dp, n, dia, c, fc, beta1, fy, phi = 350, 450, 390, 60, 3, 25, 140, 28, 0.85, 415, 0.90
    area = n * pi * dia**2 / 4
    a = beta1 * c
    fps = min(fy, 600 * (c - dp) / c)
    cc = 0.85 * fc * a * b
    cs = area * fps
    t = area * fy
    mn = cc * (h / 2 - a / 2) + cs * (h / 2 - dp) + t * (d - h / 2)
    return phi * mn / 1e6


def cstr_247():  # plastic centroid from bottom face, mm
    b, h, n1, d1, y1, n2, d2, y2, fc, fy = 350, 500, 4, 28, 65, 2, 25, 435, 28, 415
    a1 = n1 * pi * d1**2 / 4
    a2 = n2 * pi * d2**2 / 4
    fc_force = 0.85 * fc * b * h
    f1 = a1 * fy
    f2 = a2 * fy
    return (fc_force * (h / 2) + f1 * y1 + f2 * y2) / (fc_force + f1 + f2)


def cstr_248():  # weak-axis slenderness ratio k*lu/r
    b, lu, k = 300, 4200, 1.0
    r = 0.30 * b
    return k * lu / r


def cstr_249():  # magnified factored moment Mc, kN-m
    cm, pu, pc, m2 = 0.85, 1600, 5200, 110
    delta = max(1.0, cm / (1 - pu / (0.75 * pc)))
    return delta * m2


def cstr_250():  # Euler critical buckling load Pc, kN
    ec, ig, beta_dns, klu = 24870, 2.025e9, 0.50, 4500
    ei_eff = 0.4 * ec * ig / (1 + beta_dns)
    return pi**2 * ei_eff / klu**2 / 1000


def cstr_256():  # square spread footing width B, m
    pd, pl, df, h, gc, gs, qa = 680, 520, 1.5, 0.5, 23.6, 18.0, 210
    qnet = qa - h * gc - (df - h) * gs
    return sqrt((pd + pl) / qnet)


def cstr_257():  # wall footing width B, m
    wd, wl, df, h, gc, gs, qa = 180, 140, 1.2, 0.4, 23.6, 17.5, 165
    qnet = qa - h * gc - (df - h) * gs
    return (wd + wl) / qnet


def cstr_258():  # factored net soil pressure qu, kPa
    b, pd, pl = 2.6, 750, 550
    return (1.2 * pd + 1.6 * pl) / (b * b)


def cstr_259():  # one-way shear Vu at d from column face, kN
    b, col, d, qu = 2.8, 0.45, 0.42, 280
    arm = (b - col) / 2 - d
    return qu * b * arm


def cstr_260():  # one-way shear capacity phi*Vc of footing, kN
    b, d, fc, lam, phi = 2500, 400, 21, 1.0, 0.75
    return phi * 0.17 * lam * sqrt(fc) * b * d / 1000


def cstr_261():  # two-way punching shear demand Vu, kN
    b, l, c1, c2, d, qu = 2.8, 3.2, 0.40, 0.50, 0.42, 260
    return qu * (b * l - (c1 + d) * (c2 + d))


def cstr_262():  # two-way punching shear capacity phi*Vc (rectangular column), kN
    c1, c2, d, alpha_s, fc, lam, phi = 300, 850, 450, 40, 28, 1.0, 0.75
    beta = c2 / c1
    bo = 2 * (c1 + d) + 2 * (c2 + d)
    vc = min(0.33, 0.17 * (1 + 2 / beta), 0.083 * (2 + alpha_s * d / bo)) * lam * sqrt(fc)
    return phi * vc * bo * d / 1000


def cstr_263():  # two-way punching shear capacity phi*Vc (square column), kN
    c, d, alpha_s, fc, lam, phi = 450, 500, 40, 28, 1.0, 0.75
    bo = 4 * (c + d)
    vc = min(0.33, 0.17 * (1 + 2 / 1.0), 0.083 * (2 + alpha_s * d / bo)) * lam * sqrt(fc)
    return phi * vc * bo * d / 1000


def cstr_264():  # square footing required flexural steel As, mm^2
    b_m, col_m, d, qu, fc, fy, phi = 2.6, 0.40, 420, 250, 21, 415, 0.90
    cant = (b_m - col_m) / 2
    mu = qu * b_m * cant**2 / 2 * 1e6
    b = b_m * 1000
    rn = mu / (phi * b * d**2)
    rho = (0.85 * fc / fy) * (1 - sqrt(1 - 2 * rn / (0.85 * fc)))
    return rho * b * d


def cstr_265():  # rectangular footing central band steel area, mm^2
    b, l, as_short = 2.2, 3.3, 4800
    beta = l / b
    gamma_s = 2 / (beta + 1)
    return gamma_s * as_short


def cstr_266():  # eccentrically loaded footing max bearing pressure (no uplift), kPa
    b, l, p, m = 2.4, 3.2, 1400, 280
    e = m / p
    return (p / (b * l)) * (1 + 6 * e / l)


def cstr_267():  # eccentrically loaded footing max bearing pressure (with uplift), kPa
    b, l, p, e = 2.0, 3.0, 900, 0.75
    return 2 * p / (3 * b * (l / 2 - e))


def cstr_268():  # combined footing length L for uniform pressure, m
    pa, xa, pb, spacing = 600, 0.5, 900, 4.5
    xb = xa + spacing
    xbar = (pa * xa + pb * xb) / (pa + pb)
    return 2 * xbar


def cstr_269():  # footing concrete design bearing strength phi*Bn, kN
    c, fc, phi = 400, 28, 0.65
    a1 = c * c
    return phi * 0.85 * fc * a1 * 2.0 / 1000


def cstr_270():  # minimum column-to-footing dowel area, mm^2
    c = 450
    return 0.005 * c * c


def cstr_271():  # max single pile load in 6-pile cap, kN
    p, mx, my = 2400, 180, 400
    xs = [-1.2, 0.0, 1.2, -1.2, 0.0, 1.2]
    ys = [-0.5, -0.5, -0.5, 0.5, 0.5, 0.5]
    sx2 = sum(x**2 for x in xs)
    sy2 = sum(y**2 for y in ys)
    return max(p / len(xs) + mx * y / sy2 + my * x / sx2 for x, y in zip(xs, ys))
