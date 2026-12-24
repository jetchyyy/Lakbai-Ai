"""Answer checks for scripts/civil-bank/cstr-b/quizzes.json: cstr_NNN() returns the answer in the options' unit."""
from math import cos, pi, radians, sin, sqrt


def cstr_101():  # bearing stress on plate, MPa
    p, d, t = 135_000, 22, 16
    return p / (2 * d * t)


def cstr_102():  # required bolt diameter for double shear, mm
    p, tau_allow = 160_000, 95
    area_one = p / (2 * tau_allow)
    return sqrt(4 * area_one / pi)


def cstr_103():  # total elongation of stepped bar, mm
    p1, l1, a1 = 90_000, 1200, 600
    p2, l2, a2 = 50_000, 1500, 400
    e = 200_000
    return (p1 * l1 / a1 + p2 * l2 / a2) / e


def cstr_104():  # load shared by steel core in composite column, kN
    p_total = 900
    a_s, e_s = 2400, 200_000
    a_c, e_c = 87_600, 25_000
    return p_total * (a_s * e_s) / (a_s * e_s + a_c * e_c)


def cstr_105():  # lateral contraction of bar, mm
    p, w, t, e, nu = 240_000, 50, 20, 200_000, 0.30
    eps_long = p / (w * t * e)
    return nu * eps_long * w


def cstr_106():  # reaction at left wall of indeterminate axial bar, kN
    p, a_len, b_len, area1, area2 = 120, 1.2, 1.8, 800, 500
    # Compatibility: R_A * a_len / area1 = R_B * b_len / area2, R_A + R_B = p
    k1 = area1 / a_len
    k2 = area2 / b_len
    return p * k1 / (k1 + k2)


def cstr_108():  # compressive thermal stress in restrained rail, MPa
    alpha, dt, e = 11.7e-6, 35, 200_000
    return alpha * dt * e


def cstr_109():  # thermal stress after closing initial gap, MPa
    l_mm, gap, alpha, dt, e = 2400, 0.6, 12e-6, 45, 200_000
    free_exp = alpha * l_mm * dt
    net_delta = free_exp - gap
    return (net_delta / l_mm) * e


def cstr_110():  # tensile stress in steel rod of composite thermal assembly, MPa
    a_s, e_s, alpha_s = 500, 200_000, 12e-6
    a_b, e_b, alpha_b = 1000, 100_000, 19e-6
    dt = 40
    # Compatibility: (alpha_b - alpha_s)*dt = F/(a_s*e_s) + F/(a_b*e_b)
    force = (alpha_b - alpha_s) * dt / (1 / (a_s * e_s) + 1 / (a_b * e_b))
    return force / a_s


def cstr_111():  # maximum allowable temperature rise without buckling, deg C
    d, l_mm, alpha, e = 40, 1600, 11.5e-6, 200_000
    area = pi * d**2 / 4
    i_val = pi * d**4 / 64
    p_cr = pi**2 * e * i_val / l_mm**2
    sigma_cr = p_cr / area
    return sigma_cr / (alpha * e)


def cstr_113():  # maximum shear stress in hollow shaft, MPa
    t_nmm, d_out, d_in = 4_200_000, 80, 50
    j = pi * (d_out**4 - d_in**4) / 32
    return t_nmm * (d_out / 2) / j


def cstr_114():  # power transmitted by solid shaft, kW
    d, tau_allow, rpm = 60, 55, 240
    j = pi * d**4 / 32
    t_nmm = tau_allow * j / (d / 2)
    t_nm = t_nmm / 1000
    omega = 2 * pi * rpm / 60
    return t_nm * omega / 1000


def cstr_115():  # angle of twist of stepped shaft, degrees
    t1, l1, d1 = 1_800_000, 1500, 50
    t2, l2, d2 = 1_000_000, 1200, 40
    g = 80_000
    j1 = pi * d1**4 / 32
    j2 = pi * d2**4 / 32
    theta_rad = t1 * l1 / (j1 * g) + t2 * l2 / (j2 * g)
    return theta_rad * 180 / pi


def cstr_116():  # resisting torque at fixed end A of indeterminate shaft, kN*m
    t_mid, l1, l2, d1, d2 = 6.0, 1.2, 1.8, 60, 45
    j1 = pi * d1**4 / 32
    j2 = pi * d2**4 / 32
    k1 = j1 / l1
    k2 = j2 / l2
    return t_mid * k1 / (k1 + k2)


def cstr_117():  # shear stress in thin-walled closed box tube, MPa
    b, h, t, torque = 120, 80, 6, 15_000_000
    a_m = (b - t) * (h - t)
    return torque / (2 * t * a_m)


def cstr_119():  # max tensile bending stress in T-beam, MPa
    bf, tf, bw, ht, moment = 160, 20, 20, 180, 18_000_000
    hs = ht - tf
    af, aw = bf * tf, bw * hs
    yf, yw = ht - tf / 2, hs / 2
    y_bar = (af * yf + aw * yw) / (af + aw)
    i_na = (bf * tf**3 / 12 + af * (yf - y_bar) ** 2) + (bw * hs**3 / 12 + aw * (y_bar - yw) ** 2)
    return moment * y_bar / i_na


def cstr_120():  # moment capacity of wide-flange steel beam, kN*m
    bf, tf, tw, d, sigma_allow = 150, 12, 8, 250, 165
    i_wf = (bf * d**3 - (bf - tw) * (d - 2 * tf) ** 3) / 12
    return sigma_allow * i_wf / (d / 2) / 1e6


def cstr_121():  # max tensile stress in bottom steel plate of transformed beam, MPa
    bw, hw, ts, ew, es, moment = 150, 250, 10, 10, 200, 25_000_000
    n = es / ew
    aw = bw * hw
    as_tr = n * bw * ts
    y_tr = (as_tr * (ts / 2) + aw * (ts + hw / 2)) / (as_tr + aw)
    i_tr = (bw * hw**3 / 12 + aw * (ts + hw / 2 - y_tr) ** 2) + (
        (n * bw) * ts**3 / 12 + as_tr * (y_tr - ts / 2) ** 2
    )
    return n * moment * y_tr / i_tr


def cstr_122():  # max bending stress under unsymmetric bending, MPa
    b, h, moment, deg = 100, 200, 12_000_000, 30
    th = radians(deg)
    iz = b * h**3 / 12
    iy = h * b**3 / 12
    mz = moment * cos(th)
    my = moment * sin(th)
    return mz * (h / 2) / iz + my * (b / 2) / iy


def cstr_123():  # max compressive stress in eccentrically loaded pier, MPa
    b, h, p, e = 400, 600, 1_200_000, 150
    area = b * h
    sec_mod = b * h**2 / 6
    return p / area + p * e / sec_mod


def cstr_124():  # max compressive stress under biaxial bending, MPa
    bx, hy, p, ex, ey = 500, 800, 1_600_000, 60, 90
    area = bx * hy
    sx = bx * hy**2 / 6
    sy = hy * bx**2 / 6
    return p / area + p * ey / sx + p * ex / sy


def cstr_127():  # transverse shear stress 60 mm above NA in rect beam, MPa
    b, h, shear, y = 120, 240, 48_000, 60
    q = b * (h / 2 - y) * (y + (h / 2 - y) / 2)
    i_val = b * h**3 / 12
    return shear * q / (i_val * b)


def cstr_128():  # max web shear stress in wide-flange beam, MPa
    bf, tf, tw, d, shear = 140, 14, 8, 240, 120_000
    i_val = (bf * d**3 - (bf - tw) * (d - 2 * tf) ** 3) / 12
    q_na = bf * tf * (d / 2 - tf / 2) + tw * (d / 2 - tf) * (d / 2 - tf) / 2
    return shear * q_na / (i_val * tw)


def cstr_129():  # nail spacing in built-up timber I-beam, mm
    bf, tf, bw, hw, shear, f_nail = 150, 30, 30, 180, 9000, 1200
    ht = 2 * tf + hw
    i_val = (bf * ht**3 - (bf - bw) * hw**3) / 12
    q_flange = bf * tf * (hw / 2 + tf / 2)
    flow = shear * q_flange / i_val
    return f_nail / flow


def cstr_130():  # max transverse shear stress in solid circular shaft, MPa
    d, shear = 100, 60_000
    area = pi * d**2 / 4
    return 4 * shear / (3 * area)


def cstr_132():  # max internal pressure in cylindrical tank with joint efficiencies, MPa
    d, t, sigma_allow, eff_long, eff_circ = 1200, 10, 140, 0.75, 0.50
    p_hoop = 2 * t * sigma_allow * eff_long / d
    p_long = 4 * t * sigma_allow * eff_circ / d
    return min(p_hoop, p_long)


def cstr_133():  # wall tensile stress in spherical pressure vessel, MPa
    d, t, p = 1800, 12, 1.6
    return p * d / (4 * t)


def cstr_134():  # normal stress perpendicular to helical weld seam, MPa
    d, t, p, deg = 800, 8, 2.0, 35
    s_hoop = p * d / (2 * t)
    s_long = p * d / (4 * t)
    # Normal to a seam at 35 deg to longitudinal axis is 35 deg from hoop direction
    th = radians(deg)
    return (s_hoop + s_long) / 2 + (s_hoop - s_long) / 2 * cos(2 * th)


def cstr_136():  # maximum principal stress, MPa
    sx, sy, txy = 80, -40, 45
    return (sx + sy) / 2 + sqrt(((sx - sy) / 2) ** 2 + txy**2)


def cstr_137():  # maximum in-plane shear stress, MPa
    sx, sy, txy = -30, 50, 30
    return sqrt(((sx - sy) / 2) ** 2 + txy**2)


def cstr_138():  # normal stress on rotated plane, MPa
    sx, sy, txy, deg = 60, 20, -30, 30
    th = radians(deg)
    return (sx + sy) / 2 + (sx - sy) / 2 * cos(2 * th) + txy * sin(2 * th)


def cstr_139():  # maximum principal strain from 45-deg rosette, strain
    ea, eb, ec = 400e-6, 250e-6, -100e-6
    gxy = 2 * eb - (ea + ec)
    return (ea + ec) / 2 + sqrt(((ea - ec) / 2) ** 2 + (gxy / 2) ** 2)


def cstr_141():  # Euler buckling load of fixed-pinned W-section column, kN
    ix, iy, length, k_eff, e = 80e6, 20e6, 4500, 0.7, 200_000
    return pi**2 * e * min(ix, iy) / (k_eff * length) ** 2 / 1000


def cstr_142():  # critical slenderness ratio at proportional limit
    e, sigma_pl = 200_000, 250
    return pi * sqrt(e / sigma_pl)


def cstr_144():  # cantilever tip deflection under uniform and point load, mm
    length, w, p, e, i_val = 3600, 12, 18_000, 200_000, 90e6
    ei = e * i_val
    return w * length**4 / (8 * ei) + p * length**3 / (3 * ei)


def cstr_145():  # deflection under eccentric point load on simple beam, mm
    length, a, p, e, i_val = 6000, 2000, 36_000, 200_000, 60e6
    b = length - a
    return p * a**2 * b**2 / (3 * e * i_val * length)


def cstr_146():  # tip deflection of overhanging beam, mm
    span, overhang, p, e, i_val = 6000, 2000, 24_000, 200_000, 80e6
    return p * overhang**2 * (span + overhang) / (3 * e * i_val)


def cstr_147():  # midspan deflection of stepped-EI simple beam, mm
    span, p, e, i_val = 6000, 40_000, 200_000, 50e6
    # Virtual work: int_0^(L/2) (P/4)*x^2/(2EI) dx + int_0^(L/2) (P/4)*u^2/(EI) du
    half = span / 2
    ei = e * i_val
    return (p / 4) * (half**3 / 3) * (1 / (2 * ei) + 1 / ei)


def cstr_148():  # vertical deflection at truss apex C by virtual work, mm
    span, height, p, area, e = 4000, 3000, 60_000, 1000, 200_000
    l_diag = sqrt((span / 2) ** 2 + height**2)
    n_diag_real = -(p / 2) * (l_diag / height)
    n_diag_virt = -0.5 * (l_diag / height)
    n_bot_real = (p / 2) * ((span / 2) / height)
    n_bot_virt = 0.5 * ((span / 2) / height)
    return (2 * n_diag_real * n_diag_virt * l_diag + n_bot_real * n_bot_virt * span) / (area * e)


def cstr_149():  # prop reaction R_B of propped cantilever (check by slope-deflection), kN
    span, w, p = 6.0, 10.0, 30.0
    # Slope-deflection: theta_A = 0, M_BA = 0 => 4*theta_B + FEM_BA = 0 => M_AB = -1.5 * FEM_AB
    fem_ab = w * span**2 / 12 + p * span / 8
    m_ab = 1.5 * fem_ab
    return (w * span**2 / 2 + p * (span / 2) - m_ab) / span


def cstr_150():  # prop reaction R_B under triangular load (check by virtual work), kN
    span, w0 = 4.8, 15.0
    # Virtual work: unit load at B gives m(x) = x (from B); real M(x) = -w0*x^3/(6*L)
    # int_0^L (w0*x^4)/(6*L) dx = w0*L^4/30; int_0^L x^2 dx = L^3/3
    delta_b0 = w0 * span**4 / 30
    f_bb = span**3 / 3
    return delta_b0 / f_bb


def cstr_151():  # fixed-end moment at A (check by virtual work / consistent deformation), kN*m
    span, a, p = 6.0, 2.0, 45.0
    b = span - a
    # Consistent deformation of simple span with end moments M_A, M_B:
    # theta_A0 = P*a*b*(L+b)/(6L), theta_B0 = P*a*b*(L+a)/(6L)
    # M_A*L/3 + M_B*L/6 = theta_A0; M_A*L/6 + M_B*L/3 = theta_B0
    th_a0 = p * a * b * (span + b) / (6 * span)
    th_b0 = p * a * b * (span + a) / (6 * span)
    return (4 * th_a0 - 2 * th_b0) / span


def cstr_152():  # interior support moment |M_B| of 2-span beam (check by moment distribution), kN*m
    l1, l2, w1, p2 = 6.0, 4.0, 18.0, 40.0
    # Modified stiffnesses (A and C are outer pins): k_BA = 3/(4*l1), k_BC = 3/(4*l2)
    k1 = 0.75 / l1
    k2 = 0.75 / l2
    df1 = k1 / (k1 + k2)
    fem_ba = w1 * l1**2 / 8
    fem_bc = -3 * p2 * l2 / 16
    return fem_ba - df1 * (fem_ba + fem_bc)


def cstr_153():  # interior support moment |M_B| with stepped EI (check by slope-deflection), kN*m
    l1, i1, l2, i2, w1 = 6.0, 2.0, 4.0, 1.0, 20.0
    # Slope-deflection: theta_A = 0, M_CB = 0 -> M_BC = (3*i2/l2)*theta_B
    # M_BA = (4*i1/l1)*theta_B + w1*l1^2/12 = 0 - M_BC
    k_ba = 4 * i1 / l1
    k_bc = 3 * i2 / l2
    fem_ba = w1 * l1**2 / 12
    theta_b = -fem_ba / (k_ba + k_bc)
    return abs(k_bc * theta_b)


def cstr_154():  # interior support moment |M_B| of 3-span symmetric beam (check by three-moment), kN*m
    span, w = 5.0, 16.0
    # Three-moment on AB-BC with M_A = 0 and M_C = M_B by symmetry:
    # 2*M_B*(L + L) + M_B*L = -w*L^3/4 - w*L^3/4 => 5*L*M_B = -w*L^3/2
    return (w * span**3 / 2) / (5 * span)


def cstr_155():  # support B moment from settlement (check by three-moment equation), kN*m
    span, ei, delta = 5.0, 40_000.0, 0.015
    # Three-moment with settlement: M_A = -0.5*M_B (from fixed end A) -> 2*M_A*L + M_B*L = -6*EI*delta/L
    #Wait: fixed end A gives M_A*L + 2*M_B*L + M_C*L? No:
    # Span A'A (length 0): 2*M_A*L + M_B*L = 6*EI*(delta/L) => M_A = -0.5*M_B + 3*EI*delta/L^2
    # Span AB-BC: M_A*L + 2*M_B*(2L) + 0 = 6*EI*(-delta/L - delta/L) = -12*EI*delta/L
    # (-0.5*M_B + 3*EI*delta/L^2)*L + 4*L*M_B = -12*EI*delta/L => 3.5*L*M_B = -15*EI*delta/L
    return (15 * ei * delta / span) / (3.5 * span)


def cstr_156():  # joint moment |M_B| in symmetric portal frame (check by slope-deflection), kN*m
    h, ic, span, ib, w = 4.0, 1.0, 6.0, 2.0, 24.0
    # Symmetry: theta_A = 0, theta_C = -theta_B, no sway
    # M_BA = (4*ic/h)*theta_B; M_BC = (2*ib/span)*(2*theta_B - theta_B) - w*span^2/12
    k_col = 4 * ic / h
    k_beam = 2 * ib / span
    theta_b = (w * span**2 / 12) / (k_col + k_beam)
    return k_col * theta_b


def cstr_157():  # base moment |M_AB| in unbraced portal frame (check by virtual work / stiffness), kN*m
    h, ic, span, ib, p_lat = 4.0, 1.0, 6.0, 2.0, 40.0
    # Relative stiffness ratio rho = k_beam / k_col = (ib/span)/(ic/h)
    # Standard unbraced portal frame formula: M_AB = (P*h/2) * (3*rho + 1) / (6*rho + 1)? Wait: let's solve 2x2 from stiffness!
    # Stiffness matrix for [theta_B, Delta]:
    # k11 = 4*ic/h + 6*ib/span (since theta_C = theta_B), k12 = -6*ic/h^2
    # k21 = 2*(-6*ic/h^2), k22 = 2*(12*ic/h^3)
    k11 = 4 * ic / h + 6 * ib / span
    k12 = -6 * ic / h**2
    k21 = 2 * k12
    k22 = 2 * (12 * ic / h**3)
    det = k11 * k22 - k12 * k21
    theta_b = (-k12 * p_lat) / det
    delta = (k11 * p_lat) / det
    return abs((2 * ic / h) * theta_b - (6 * ic / h**2) * delta)


def cstr_158():  # interior column shear by Portal Method, kN
    h_lat, n_bays = 90.0, 2
    # Portal method: n_bays -> 2 exterior columns (1 unit each) + (n_bays - 1) interior columns (2 units each)
    total_units = 2 * 1 + (n_bays - 1) * 2
    return h_lat * (2 / total_units)


def cstr_159():  # axial force in bottom exterior column by Portal Method, kN
    bay, h_top, h_bot, p_roof, p_floor = 6.0, 4.0, 5.0, 30.0, 50.0
    m_mid_bot = p_roof * (h_top + h_bot / 2) + p_floor * (h_bot / 2)
    return m_mid_bot / bay


def cstr_160():  # degree of static indeterminacy of plane frame with hinges
    m, r, j, c = 10, 9, 9, 2
    return 3 * m + r - 3 * j - c


def cstr_161():  # degree of static indeterminacy of plane truss
    b, r, j = 10, 4, 6
    return b + r - 2 * j


def cstr_162():  # slope at support A of simple beam by conjugate beam, mrad
    span, a, p, e, i_val = 6000, 2000, 30_000, 200_000, 50e6
    b = span - a
    # Conjugate beam: triangular M/EI load peaking at P*a*b/(L*EI) under the load
    m_peak = p * a * b / (span * e * i_val)
    total_load = 0.5 * span * m_peak
    # Centroid of triangle from B is (L + b) / 3
    return (total_load * (span + b) / (3 * span)) * 1000


def cstr_166():  # reaction R_B of 2-span continuous beam (check by moment distribution), kN
    l1, l2, p1, w2 = 6.0, 6.0, 36.0, 15.0
    # Modified stiffnesses (A and C outer pins): k_BA = 0.75/l1, k_BC = 0.75/l2 -> DF = 0.5 each
    fem_ba = 3 * p1 * l1 / 16
    fem_bc = -3 * w2 * l2**2 / 24  # -w*L^2/8
    m_b = fem_ba - 0.5 * (fem_ba + fem_bc)
    r_ba = p1 / 2 + m_b / l1
    r_bc = w2 * l2 / 2 + m_b / l2
    return r_ba + r_bc


def cstr_167():  # fixed-end moment |M_A| of propped cantilever with half-span load (check by slope-deflection), kN*m
    span, w = 6.0, 16.0
    # Partial load from 0 to a=L/2:
    # FEM_AB = -w*a^2/(12*L^2)*(6*L^2 - 8*a*L + 3*a^2)
    # FEM_BA = +w*a^3/(12*L^2)*(4*L - 3*a)
    a = span / 2
    fem_ab = -w * a**2 / (12 * span**2) * (6 * span**2 - 8 * a * span + 3 * a**2)
    fem_ba = w * a**3 / (12 * span**2) * (4 * span - 3 * a)
    # M_BA = 0 => 4*(EI/L)*theta_B + fem_ba = 0 => 2*(EI/L)*theta_B = -0.5*fem_ba
    return abs(fem_ab - 0.5 * fem_ba)


def cstr_168():  # spring reaction R_B at tip of cantilever (check by virtual work), kN
    span, e, i_mm4, w, k_spring = 4.0, 200e6, 80e-6, 15.0, 2500.0
    ei = e * i_mm4
    # Virtual work: int_0^L (-w*x^2/2)*(-x) dx / EI = w*L^4/(8*EI)
    delta_0 = w * span**4 / (8 * ei)
    f_bb = span**3 / (3 * ei) + 1 / k_spring
    return delta_0 / f_bb


def cstr_169():  # fixed-end moment |M_A| with uniform load + support settlement (check by consistent deformation), kN*m
    span, ei, w, delta = 6.0, 30_000.0, 20.0, 0.012
    # Superposition: w*L^2/12 + 6*EI*delta/L^2
    return w * span**2 / 12 + 6 * ei * delta / span**2


def cstr_170():  # horizontal deflection at tip C of L-frame by virtual work, mm
    h, span, ei, p = 3.0, 4.0, 20_000.0, 25.0
    # Real moment in column AB = -P*span; virtual moment from unit horizontal load at C = y (0 to h)
    return (p * span * h**2 / (2 * ei)) * 1000


def cstr_174():  # max positive shear at C on simple beam under moving w and P, kN
    span, x_c, w, p = 10.0, 4.0, 12.0, 50.0
    ord_pos = (span - x_c) / span
    area_pos = 0.5 * (span - x_c) * ord_pos
    return p * ord_pos + w * area_pos


def cstr_175():  # max bending moment at C on simple beam under moving w and P, kN*m
    span, x_c, w, p = 12.0, 4.0, 15.0, 60.0
    ord_max = x_c * (span - x_c) / span
    area = 0.5 * span * ord_max
    return p * ord_max + w * area


def cstr_176():  # max upward reaction R_B on overhanging beam under partial uniform live load, kN
    ov_left, span_bc, w = 2.0, 8.0, 10.0
    ord_a = 1.0 + ov_left / span_bc
    pos_len = ov_left + span_bc
    return w * (0.5 * pos_len * ord_a)


def cstr_177():  # max negative bending moment at C from plotted influence line, kN*m
    base_len, peak_ord, w = 6.0, 3.0, 14.0
    return w * (0.5 * base_len * peak_ord)


def cstr_178():  # max positive shear in panel BC of floor-beam girder, kN
    n_panels, panel_len, w, p = 4, 4.0, 10.0, 40.0
    span = n_panels * panel_len
    ord_b = -1.0 / n_panels
    ord_c = (n_panels - 2) / n_panels
    x_zero = panel_len + panel_len * (abs(ord_b) / (abs(ord_b) + ord_c))
    pos_len = span - x_zero
    return p * ord_c + w * (0.5 * pos_len * ord_c)


def cstr_179():  # max tensile force in diagonal U1L2 of Pratt truss under uniform live load, kN
    n_panels, panel_len, height, w = 4, 4.0, 3.0, 12.0
    span = n_panels * panel_len
    diag_len = sqrt(panel_len**2 + height**2)
    sin_th = height / diag_len
    ord_l1 = -(1.0 / n_panels) / sin_th
    ord_l2 = (2.0 / n_panels) / sin_th
    x_zero = panel_len + panel_len * (abs(ord_l1) / (abs(ord_l1) + ord_l2))
    pos_len = span - x_zero
    return w * (0.5 * pos_len * ord_l2)


def cstr_180():  # max tensile force in bottom chord L1L2 of Pratt truss, kN
    n_panels, panel_len, height, w, p = 4, 5.0, 4.0, 10.0, 40.0
    span = n_panels * panel_len
    # Moment center at U1 (x = panel_len): peak ordinate at L1
    ord_peak = (panel_len * (span - panel_len) / span) / height
    return p * ord_peak + w * (0.5 * span * ord_peak)


def cstr_181():  # max shear at left support A under 3 moving wheel loads, kN
    span = 16.0
    loads = [(0.0, 60.0), (4.0, 80.0), (7.0, 40.0)]
    best = 0.0
    for shift_x, _ in loads:
        total = 0.0
        for pos, val in loads:
            x = pos - shift_x
            if 0.0 <= x <= span:
                total += val * (span - x) / span
        best = max(best, total)
    return best


def cstr_182():  # max bending moment at x=6m on 18m simple span under 3 moving loads, kN*m
    span, xc = 18.0, 6.0
    loads = [(0.0, 30.0), (3.0, 70.0), (7.0, 50.0)]
    best = 0.0
    for target_pos, _ in loads:
        total = 0.0
        for pos, val in loads:
            x = xc + (pos - target_pos)
            if 0.0 <= x <= span:
                ord_val = x * (span - xc) / span if x <= xc else xc * (span - x) / span
                total += val * ord_val
        best = max(best, total)
    return best


def cstr_183():  # absolute max bending moment on 16m span under two loads, kN*m
    span, p1, p2, spacing = 16.0, 100.0, 60.0, 3.0
    r_tot = p1 + p2
    d1 = spacing * p2 / r_tot
    m1 = (r_tot / span) * (span / 2 - d1 / 2) ** 2
    d2 = spacing * p1 / r_tot
    m2 = (r_tot / span) * (span / 2 - d2 / 2) ** 2
    return max(m1, m2)


def cstr_184():  # absolute max bending moment on 20m span under three loads, kN*m
    span = 20.0
    loads = [(0.0, 50.0), (3.0, 90.0), (7.0, 60.0)]
    r_tot = sum(w for _, w in loads)
    x_bar = sum(x * w for x, w in loads) / r_tot
    best = 0.0
    for crit_x, _ in loads:
        dist_to_r = x_bar - crit_x
        x_crit = span / 2 - dist_to_r / 2
        x_res = span / 2 + dist_to_r / 2
        r_a = r_tot * (span - x_res) / span
        m_crit = r_a * x_crit
        for pos, w in loads:
            if pos < crit_x:
                m_crit -= w * (crit_x - pos)
        best = max(best, m_crit)
    return best
