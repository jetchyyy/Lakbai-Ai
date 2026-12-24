"""Answer checks for scripts/civil-bank/chge-a/quizzes.json."""
from math import cos, pi, radians, sin

GW = 9.81  # kN/m3
RHO_W = 1000  # kg/m3
G = 9.81  # m/s2


def chge_011():
    d, h, sg = 1.8, 2.5, 0.86
    vol = pi / 4 * d**2 * h
    return sg * RHO_W * G / 1000 * vol


def chge_012():
    side, weight, theta, vel, thickness = 0.60, 240, radians(25), 0.45, 1.8 / 1000
    area = side**2
    return weight * sin(theta) * thickness / (area * vel)


def chge_013():
    d, length, clr, rpm, mu = 0.080, 0.120, 0.15 / 1000, 900, 0.12
    omega = 2 * pi * rpm / 60
    r = d / 2
    vel = omega * r
    area = pi * d * length
    torque = mu * (vel / clr) * area * r
    return torque * omega


def chge_014():
    sg, mu = 0.88, 0.045
    return mu / (sg * RHO_W) * 1e6


def chge_015():
    sigma, rise, theta = 0.0728, 0.0180, radians(0)
    return 4 * sigma * cos(theta) / (GW * 1000 * rise) * 1000


def chge_016():
    d, sigma = 0.030, 0.040
    return 8 * sigma / d


def chge_017():
    vol, ev, dp = 0.85, 2.15e9, 6.45e6
    return dp * vol / ev * 1000


def chge_018():
    vac, hg_m, sg_hg = 24.0, 0.740, 13.6
    patm = sg_hg * GW * hg_m
    return patm - vac


def chge_021():
    hw, h_hg, sg_hg = 0.70, 0.42, 13.6
    return GW * (sg_hg * h_hg - hw)


def chge_022():
    hw, h_hg, h_oil, sg_hg, sg_oil = 0.60, 0.30, 1.10, 13.6, 0.85
    return GW * (sg_hg * h_hg + sg_oil * h_oil - hw)


def chge_023():
    hw, h_oil, sg_oil, h_piez = 2.0, 1.5, 0.82, 4.2
    return GW * (h_piez - hw - sg_oil * h_oil)


def chge_024():
    d, t, sigma = 900, 8, 120
    return 2 * t * sigma / d


def chge_025():
    b, h, top = 1.5, 2.4, 1.2
    hbar = top + h / 2
    force = GW * hbar * b * h
    ycp = hbar + h**2 / (12 * hbar)
    return force * (top + h - ycp) / h


def chge_026():
    length, theta, top = 2.8, radians(45), 1.4
    y_top = top / sin(theta)
    y_bar = y_top + length / 2
    y_cp = y_bar + length**2 / (12 * y_bar)
    return y_cp * sin(theta)


def chge_027():
    d, top = 2.0, 0.50
    y_bar = top + d / 2
    return y_bar + d**2 / (16 * y_bar)


def chge_028():
    b, length, theta, top = 1.8, 3.2, radians(50), 1.2
    y_top = top / sin(theta)
    y_bar = y_top + length / 2
    force = GW * y_bar * sin(theta) * b * length
    y_cp = y_bar + length**2 / (12 * y_bar)
    return force * (y_top + length - y_cp) / (length * sin(theta))


def chge_029():
    b, h, top = 2.4, 3.0, 0.60
    area = 0.5 * b * h
    hbar = top + 2 / 3 * h
    return GW * hbar * area


def chge_030():
    r, w = 2.0, 3.0
    fh = GW * (r / 2) * (r * w)
    fv = GW * (pi * r**2 / 4) * w
    return (fh**2 + fv**2) ** 0.5


def chge_031():
    r, w, h0 = 2.0, 2.5, 1.0
    return GW * w * (r * h0 + pi * r**2 / 4)


def chge_032():
    h_gate, y_hinge = 2.0, 0.85
    return h_gate / 2 + h_gate**2 / (12 * (h_gate / 2 - y_hinge))


def chge_033():
    top, base, height, hw, gc, mu = 1.5, 5.5, 9.0, 8.0, 24.0, 0.65
    w_dam = 0.5 * (top + base) * height * gc
    u_lift = 0.5 * GW * hw * base
    p_horiz = 0.5 * GW * hw**2
    return mu * (w_dam - u_lift) / p_horiz


def chge_034():
    top, base, height, h1, h2, gc = 2.0, 6.5, 10.0, 8.5, 2.0, 23.5
    w1 = top * height * gc
    w2 = 0.5 * (base - top) * height * gc
    p2 = 0.5 * GW * h2**2
    rm = w1 * (base - top / 2) + w2 * (2 / 3 * (base - top)) + p2 * (h2 / 3)
    slope = (base - top) / height  # tailwater also rests on the sloping face
    rm += 0.5 * GW * slope * h2**2 * (slope * h2 / 3)
    p1 = 0.5 * GW * h1**2
    u_rect = GW * h2 * base
    u_tri = 0.5 * GW * (h1 - h2) * base
    om = p1 * (h1 / 3) + u_rect * (base / 2) + u_tri * (2 / 3 * base)
    return rm / om


def chge_035():
    top, base, height, hw, gc = 1.8, 6.0, 8.0, 7.5, 24.0
    w1 = top * height * gc
    w2 = 0.5 * (base - top) * height * gc
    u = 0.5 * GW * hw * base
    p = 0.5 * GW * hw**2
    sum_v = w1 + w2 - u
    sum_m = w1 * (base - top / 2) + w2 * (2 / 3 * (base - top)) - u * (2 / 3 * base) - p * (hw / 3)
    x_bar = sum_m / sum_v
    e = base / 2 - x_bar
    return (sum_v / base) * (1 - 6 * e / base)


def chge_036():
    h_oil, sg, hw, b = 2.0, 0.80, 3.0, 4.0
    p_int = sg * GW * h_oil
    p_bot = p_int + GW * hw
    return b * (0.5 * p_int * h_oil + 0.5 * (p_int + p_bot) * hw)


def chge_040():
    ha, h_oil, dz, sg = 0.90, 0.25, 0.40, 0.78
    return GW * (ha - sg * h_oil - (ha - h_oil - dz))


def chge_041():
    theta, sg, length = radians(30), 0.85, 0.38
    return sg * GW * length * sin(theta)


def chge_042():
    from math import cos

    b, length, theta, top = 2.0, 2.5, radians(35), 0.80
    y_top = top / sin(theta)
    y_bar = y_top + length / 2
    force = GW * y_bar * sin(theta) * b * length
    y_cp = y_bar + length**2 / (12 * y_bar)
    return force * (y_cp - y_top) / (length * cos(theta))


def chge_043():
    b, h_gate, top_l, h_r = 2.0, 3.0, 1.5, 1.5
    f_l = GW * (top_l + h_gate / 2) * (b * h_gate)
    f_r = GW * (h_r / 2) * (b * h_r)
    return f_l - f_r


def chge_044():
    b1, b2, h = 3.0, 1.5, 2.0
    area = 0.5 * (b1 + b2) * h
    hbar = h * (b1 + 2 * b2) / (3 * (b1 + b2))
    return GW * hbar * area


def chge_045():
    b, hw, ho, sg = 1.6, 2.4, 1.8, 0.85
    return 0.5 * GW * hw**2 * b - 0.5 * sg * GW * ho**2 * b


def chge_046():
    r, length = 0.70, 3.0
    fh = GW * r * (2 * r * length)
    fv = GW * (0.5 * pi * r**2) * length
    return (fh**2 + fv**2) ** 0.5


def chge_047():
    base, height, hw, gc = 5.0, 7.5, 6.5, 24.0
    w_dam = 0.5 * base * height * gc
    u_lift = 0.5 * GW * hw * base
    p_horiz = 0.5 * GW * hw**2
    sum_v = w_dam - u_lift
    sum_m = w_dam * (2 / 3 * base) - u_lift * (2 / 3 * base) - p_horiz * (hw / 3)
    x_bar = sum_m / sum_v
    return base / 2 - x_bar


def chge_048():
    top, base, height, hw, gc = 1.2, 4.8, 9.0, 8.5, 23.5
    w1 = top * height * gc
    w2 = 0.5 * (base - top) * height * gc
    u = 0.5 * GW * hw * base
    p = 0.5 * GW * hw**2
    sum_v = w1 + w2 - u
    sum_m = w1 * (base - top / 2) + w2 * (2 / 3 * (base - top)) - u * (2 / 3 * base) - p * (hw / 3)
    x_bar = sum_m / sum_v
    return 2 * sum_v / (3 * x_bar)


def chge_049():
    height, fs_o, gc = 9.0, 1.50, 24.0
    return height * (0.5 * fs_o * GW / (gc - fs_o * GW)) ** 0.5


def chge_050():
    d_mm, h, area_s, sigma = 1200, 30.0, 300, 140
    p_mpa = GW * h / 1000
    return 2 * area_s * sigma / (p_mpa * d_mm)


def chge_051():
    d_mm, t_mm, p_mpa = 2400, 10, 1.50
    return p_mpa * d_mm / (4 * t_mm)


def chge_052():
    h = 3.60
    return 0.5 * GW * h**2 * (h / 3)


def chge_053():
    h_gate, ecc = 2.0, 0.10
    hbar = h_gate**2 / (12 * ecc)
    return hbar - h_gate / 2


def chge_058():
    nu, d, vel, length = 1.2e-4, 0.100, 1.50, 100.0
    re = vel * d / nu
    f = 64 / re
    return f * (length / d) * vel**2 / (2 * G)


def chge_059():
    q, d1, d2, dz, p1, hl = 0.080, 0.30, 0.15, 4.0, 250.0, 1.8
    v1 = q / (pi * d1**2 / 4)
    v2 = q / (pi * d2**2 / 4)
    return p1 + GW * ((v1**2 - v2**2) / (2 * G) - dz - hl)


def chge_060():
    dh, length, d, f, sum_k = 25.0, 240.0, 0.20, 0.024, 2.5
    vel = (2 * G * dh / (f * length / d + sum_k)) ** 0.5
    return vel * (pi * d**2 / 4) * 1000


def chge_061():
    dh, l1, d1, f1, l2, d2, f2 = 24.0, 300.0, 0.25, 0.020, 400.0, 0.20, 0.025
    k1 = 8 * f1 * l1 / (pi**2 * G * d1**5)
    k2 = 8 * f2 * l2 / (pi**2 * G * d2**5)
    return (dh / (k1 + k2)) ** 0.5 * 1000


def chge_062():
    q_tot, l1, d1, f1, l2, d2, f2 = 120.0, 300.0, 0.20, 0.022, 450.0, 0.25, 0.020
    k1 = 8 * f1 * l1 / (pi**2 * G * d1**5)
    k2 = 8 * f2 * l2 / (pi**2 * G * d2**5)
    ratio = (k2 / k1) ** 0.5
    return q_tot * ratio / (1 + ratio)


def chge_063():
    length, q, hf, c_hw = 1200.0, 0.150, 12.0, 120.0
    return (10.67 * length * q**1.852 / (c_hw**1.852 * hf)) ** (1 / 4.87) * 1000


def chge_064():
    dh, length, l_sum, d, f, patm, pvap = 8.0, 80.0, 20.0, 0.15, 0.024, 101.3, 2.4
    vh = dh / (f * length / d + 1.0)
    return (patm - pvap) / GW - vh * (1 + f * l_sum / d)


def chge_065():
    dh1, l1, d1, f1 = 15.0, 400.0, 0.25, 0.020
    dh2, l2, d2, f2 = 18.0, 500.0, 0.20, 0.022
    q1 = (dh1 * pi**2 * G * d1**5 / (8 * f1 * l1)) ** 0.5 * 1000
    q2 = (dh2 * pi**2 * G * d2**5 / (8 * f2 * l2)) ** 0.5 * 1000
    return q1 - q2


def chge_066():
    q, d1, d2 = 0.070, 0.15, 0.30
    v1 = q / (pi * d1**2 / 4)
    v2 = q / (pi * d2**2 / 4)
    return (v1 - v2) ** 2 / (2 * G)


def chge_067():
    d, cd, h = 0.050, 0.62, 3.20
    return cd * (pi * d**2 / 4) * (2 * G * h) ** 0.5 * 1000


def chge_068():
    dt, do, cd, h1, h2 = 2.0, 0.080, 0.60, 2.50, 0.40
    at = pi * dt**2 / 4
    ao = pi * do**2 / 4
    return 2 * at * (h1**0.5 - h2**0.5) / (cd * ao * (2 * G) ** 0.5)


def chge_069():
    length, h, cd = 2.5, 0.45, 0.62
    return (2 / 3) * cd * (2 * G) ** 0.5 * length * h**1.5


def chge_070():
    from math import tan

    theta, h, cd = radians(90), 0.36, 0.58
    return (8 / 15) * cd * (2 * G) ** 0.5 * tan(theta / 2) * h**2.5 * 1000


def chge_072():
    b, y, q, n = 2.4, 1.1, 4.5, 0.014
    area = b * y
    r = area / (b + 2 * y)
    return (q * n / (area * r ** (2 / 3))) ** 2


def chge_073():
    z, y, s, n = 1.5, 0.90, 0.0016, 0.015
    area = z * y**2
    r = area / (2 * y * (1 + z**2) ** 0.5)
    return (1 / n) * area * r ** (2 / 3) * s**0.5


def chge_074():
    from math import acos

    d, y, n, s = 1.20, 0.90, 0.013, 0.0020
    r_pipe = d / 2
    theta = 2 * pi - 2 * acos((y - r_pipe) / r_pipe)
    area = 0.5 * r_pipe**2 * (theta - sin(theta))
    r_hyd = area / (r_pipe * theta)
    return (1 / n) * area * r_hyd ** (2 / 3) * s**0.5


def chge_075():
    q, s, n = 6.0, 0.0008, 0.014
    y = (q * n / (2 ** (1 / 3) * s**0.5)) ** (3 / 8)
    return 2 * y


def chge_076():
    q, s, n = 10.0, 0.0009, 0.015
    return (q * n / (3**0.5 * 0.5 ** (2 / 3) * s**0.5)) ** (3 / 8)


def chge_077():
    b, y, q = 3.0, 1.40, 8.4
    v = q / (b * y)
    return y + v**2 / (2 * G)


def chge_078():
    b, q = 4.0, 12.0
    yc = ((q / b) ** 2 / G) ** (1 / 3)
    return 1.5 * yc


def chge_079():
    b, z, yc = 2.5, 1.5, 1.10
    area = (b + z * yc) * yc
    top_w = b + 2 * z * yc
    return (G * area**3 / top_w) ** 0.5


def chge_080():
    b, q, y1 = 3.5, 14.0, 0.50
    v1 = q / (b * y1)
    f1 = v1 / (G * y1) ** 0.5
    return 0.5 * y1 * ((1 + 8 * f1**2) ** 0.5 - 1)


def chge_081():
    q, y1, y2 = 16.0, 0.40, 1.80
    de = (y2 - y1) ** 3 / (4 * y1 * y2)
    return GW * q * de


def chge_086():
    w_air, w_sub = 480.0, 310.0
    return w_air / (w_air - w_sub)


def chge_087():
    h, sg_b, sg_o = 0.60, 0.90, 0.75
    return (sg_b - sg_o) / (1.0 - sg_o) * h


def chge_088():
    d, w, sg = 1.20, 2.50, 1.03
    vol = pi * d**3 / 6
    return sg * GW * vol - w


def chge_089():
    b, d, kg = 8.0, 2.20, 1.80
    kb = d / 2
    mb = b**2 / (12 * d)
    return kb + mb - kg


def chge_090():
    w, mg, theta = 1200.0, 0.85, radians(15)
    return w * mg * sin(theta)


def chge_091():
    d, sg = 0.80, 0.65
    return d / (8 * sg * (1 - sg)) ** 0.5


def chge_092():
    length, h, d = 4.0, 1.8, 1.2
    return G * 2 * (h - d) / length


def chge_093():
    length, width, h, d, ax = 5.0, 2.0, 2.0, 1.5, 3.20
    d_rem = h - (length / 2) * (ax / G)
    return width * length * (d - d_rem)


def chge_094():
    h, ay = 1.80, 3.50
    return GW * h * (1 + ay / G)


def chge_095():
    from math import atan, cos, degrees

    a, inc = 2.50, radians(15)
    ax = a * cos(inc)
    ay = a * sin(inc)
    return degrees(atan(ax / (G + ay)))


def chge_096():
    r, h, d = 0.60, 1.50, 1.10
    y_max = 2 * (h - d)
    omega = (2 * G * y_max / r**2) ** 0.5
    return omega * 60 / (2 * pi)


def chge_097():
    r, rpm = 0.50, 90.0
    omega = 2 * pi * rpm / 60
    y = omega**2 * r**2 / (2 * G)
    return 0.5 * pi * r**2 * y * 1000


def chge_098():
    r, h, rpm = 0.60, 1.00, 120.0
    omega = 2 * pi * rpm / 60
    return GW * (h + omega**2 * r**2 / (2 * G))


def chge_099():
    m_g, sg, a_mm2 = 35.0, 0.85, 40.0
    return (m_g / sg - m_g) * 1000 / a_mm2


def chge_100():
    length, d, ax = 3.0, 1.2, 2.40
    return GW * (d + (length / 2) * (ax / G))


def chge_105():
    d, vel = 0.050, 18.0
    area = pi * d**2 / 4
    return RHO_W * area * vel**2


def chge_106():
    from math import cos

    d, q, theta = 0.040, 0.030, radians(120)
    vel = q / (pi * d**2 / 4)
    fx = RHO_W * q * vel * (1 - cos(theta))
    fy = RHO_W * q * vel * sin(theta)
    return (fx**2 + fy**2) ** 0.5


def chge_107():
    from math import cos

    d, v, u, theta = 0.040, 24.0, 8.0, radians(150)
    area = pi * d**2 / 4
    return RHO_W * area * (v - u) ** 2 * (1 - cos(theta))


def chge_108():
    from math import cos

    q, v, u, theta = 0.060, 30.0, 14.0, radians(165)
    return RHO_W * q * (v - u) * (1 - cos(theta)) * u / 1000


def chge_109():
    d, q, p = 0.25, 0.180, 140.0
    area = pi * d**2 / 4
    vel = q / area
    fx = p * area + RHO_W * q * vel / 1000
    return (2**0.5) * fx


def chge_110():
    d1, q, p1 = 0.25, 0.220, 120.0
    a1 = pi * d1**2 / 4
    v1 = q / a1
    return p1 * a1 + RHO_W * q * v1 / 1000


def chge_111():
    d, vel, cd = 0.80, 2.50, 1.15
    area = pi * d**2 / 4
    return 0.5 * cd * RHO_W * vel**2 * area / 1000


def chge_112():
    d, sg, cd = 0.0120, 2.65, 0.45
    return (4 * (sg - 1) * G * d / (3 * cd)) ** 0.5


def chge_113():
    c, dv = 1420.0, 2.20
    return RHO_W * c * dv / 1000


def chge_114():
    length, d, t, es, ev = 600.0, 0.400, 0.008, 200e9, 2.15e9
    c = ((ev / RHO_W) / (1 + (ev * d) / (es * t))) ** 0.5
    return 2 * length / c


def chge_115():
    d1, d2, cd, dh = 0.20, 0.10, 0.94, 1.80
    a1 = pi * d1**2 / 4
    a2 = pi * d2**2 / 4
    return cd * a2 * (2 * G * dh / (1 - (a2 / a1) ** 2)) ** 0.5 * 1000


def chge_119():
    pop, q_lpd, f_md, q_fire = 45000, 160, 1.50, 35.0
    q_avg = pop * q_lpd / 86400
    return f_md * q_avg + q_fire


def chge_120():
    pop, q_lpd, f_ph = 60000, 180, 2.20
    q_avg = pop * q_lpd / (1000 * 24)
    return f_ph * q_avg


def chge_121():
    p1, p2, dt1, dt2 = 28000, 36400, 10, 15
    ka = (p2 - p1) / dt1
    return p2 + ka * dt2


def chge_122():
    p1, p2 = 32000, 41600
    return p2 * (p2 / p1)


def chge_123():
    dem = [200, 520, 440, 280]
    avg = sum(dem) / len(dem)
    cum = [0]
    for d in dem:
        cum.append(cum[-1] + (avg - d) * 6)
    return max(cum) - min(cum)


def chge_124():
    q, z1, z2, hl, eta = 0.080, 12.0, 54.0, 6.50, 0.76
    head = (z2 - z1) + hl
    return GW * q * head / eta


def chge_125():
    q, head, ep, em = 0.055, 38.0, 0.72, 0.90
    p_kw = GW * q * head / (ep * em)
    return p_kw * 1000 / 746


def chge_126():
    qs = [0.060, 0.020, -0.040, -0.050]
    ks = [1200, 2500, 1800, 1500]
    hfs = [k * q * abs(q) for k, q in zip(ks, qs)]
    sum_hf = sum(hfs)
    sum_ratio = sum(abs(hf / q) for hf, q in zip(hfs, qs))
    return -sum_hf / (2 * sum_ratio) * 1000


def chge_127():
    qs = [80.0, 30.0, -70.0]
    hfs = [7.20, 2.40, -3.60]
    sum_hf = sum(hfs)
    sum_ratio = sum(abs(hf / q) for hf, q in zip(hfs, qs))
    return -sum_hf / (1.852 * sum_ratio)


def chge_128():
    c, i_mmh, area_ha = 0.65, 95.0, 18.0
    return c * i_mmh * area_ha / 360


def chge_129():
    i_mmh = 80.0
    ca = 6.0 * 0.80 + 10.0 * 0.50 + 8.0 * 0.35
    return i_mmh * ca / 360


def chge_130():
    qp, tb_min = 4.50, 120.0
    return 0.5 * qp * (tb_min * 60)
