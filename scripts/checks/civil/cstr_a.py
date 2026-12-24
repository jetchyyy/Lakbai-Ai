"""Answer checks for scripts/civil-bank/cstr-a/quizzes.json: cstr_NNN() returns the answer in the options' unit."""
from math import atan, cos, exp, pi, sin, sqrt, tan


def cstr_011():  # min horizontal force to prevent sliding down, N
    m, g, deg, mu = 50, 9.81, 30, 0.25
    th = deg * pi / 180
    w = m * g
    return w * (sin(th) - mu * cos(th)) / (cos(th) + mu * sin(th))


def cstr_012():  # max climb distance along ladder, m
    length, m_lad, m_per, deg, mu, g = 6, 20, 70, 60, 0.35, 9.81
    th = deg * pi / 180
    w_lad, w_per = m_lad * g, m_per * g
    nb = mu * (w_lad + w_per)
    return (nb * length * sin(th) - w_lad * (length / 2) * cos(th)) / (w_per * cos(th))


def cstr_013():  # min holding force at slack end, kN
    turns, mu, t1 = 1.25, 0.30, 40
    beta = turns * 2 * pi
    return t1 / exp(mu * beta)


def cstr_014():  # horizontal force to start lifting block with wedge, kN
    deg, w, mu = 10, 12, 0.25
    th = deg * pi / 180
    phi = atan(mu)
    return w * (tan(th + phi) + tan(phi))


def cstr_015():  # min sag at midspan, m
    span, w, t_max = 60, 18, 1200
    v = w * span / 2
    h = sqrt(t_max**2 - v**2)
    return w * span**2 / (8 * h)


def cstr_016():  # tension in cable segment AB, kN
    span, xa, xb, xc, sag_b, pb, pc = 12, 0, 4, 8, 3, 30, 50
    ray = (pb * (span - xb) + pc * (span - xc)) / span
    rax = ray * (xb - xa) / sag_b
    return sqrt(rax**2 + ray**2)


def cstr_017():  # equivalent moment at fixed end A, kN-m
    p1, x1, p2, x2, m0 = 40, 2, 25, 5, 30
    return p1 * x1 + p2 * x2 + m0


def cstr_018():  # max push height before tipping, m
    w_crate, width, mu = 800, 0.9, 0.35
    p_slide = mu * w_crate
    return (w_crate * (width / 2)) / p_slide


def cstr_019():  # torque transmitted by belt, N-m
    r, deg, mu, t1 = 0.25, 180, 0.28, 1500
    beta = deg * pi / 180
    t2 = t1 / exp(mu * beta)
    return (t1 - t2) * r


def cstr_020():  # hanging mass to impend motion up the incline, kg
    m1, deg, mu = 40, 35, 0.20
    th = deg * pi / 180
    return m1 * (sin(th) + mu * cos(th))


def cstr_021():  # horizontal tension in cable with supports at different elevations, kN
    span, h_diff, sag_a, w = 80, 4, 5, 10
    # x1 / span = sqrt(sag_a) / (sqrt(sag_a) + sqrt(sag_a + h_diff))
    sag_b = sag_a + h_diff
    x1 = span * sqrt(sag_a) / (sqrt(sag_a) + sqrt(sag_b))
    return w * x1**2 / (2 * sag_a)


def cstr_026():  # centroid y-bar from bottom of tee, mm
    bf, tf, bw, h = 160, 20, 25, 220
    hw = h - tf
    a_f = bf * tf
    a_w = bw * hw
    y_f = h - tf / 2
    y_w = hw / 2
    return (a_f * y_f + a_w * y_w) / (a_f + a_w)


def cstr_027():  # centroidal Ix of tee, mm^4
    bf, tf, bw, h = 180, 20, 20, 200
    hw = h - tf
    a_f, a_w = bf * tf, bw * hw
    y_f, y_w = h - tf / 2, hw / 2
    yb = (a_f * y_f + a_w * y_w) / (a_f + a_w)
    i_f = bf * tf**3 / 12 + a_f * (y_f - yb) ** 2
    i_w = bw * hw**3 / 12 + a_w * (y_w - yb) ** 2
    return i_f + i_w


def cstr_028():  # radius of gyration rx of wide-flange, mm
    bf, tf, tw, d = 160, 16, 10, 300
    hw = d - 2 * tf
    area = 2 * bf * tf + hw * tw
    ix = bf * d**3 / 12 - (bf - tw) * hw**3 / 12
    return sqrt(ix / area)


def cstr_029():  # centroidal Ix of box section, mm^4
    b, h, t = 150, 250, 15
    bi, hi = b - 2 * t, h - 2 * t
    return (b * h**3 - bi * hi**3) / 12


def cstr_030():  # polar moment of inertia J of hollow circle, mm^4
    d, di = 120, 80
    return pi * (d**4 - di**4) / 32


def cstr_031():  # y-bar of rectangle with circular hole, mm
    b, h, d, y_hole = 200, 120, 60, 40
    a_rect = b * h
    a_hole = pi * d**2 / 4
    return (a_rect * (h / 2) - a_hole * y_hole) / (a_rect - a_hole)


def cstr_032():  # I of right triangle about axis through vertex parallel to base, mm^4
    b, h = 180, 240
    ic = b * h**3 / 36
    area = b * h / 2
    dist = 2 * h / 3
    return ic + area * dist**2


def cstr_033():  # centroidal I of semicircle parallel to diameter, mm^4
    r = 90
    return (pi / 8 - 8 / (9 * pi)) * r**4


def cstr_034():  # x-bar of unequal angle from outer vertical face, mm
    h, b, t = 150, 100, 12
    # Vertical leg t x h at x = t/2; remaining horizontal leg (b - t) x t at x = t + (b - t)/2
    a1, x1 = t * h, t / 2
    a2, x2 = (b - t) * t, t + (b - t) / 2
    return (a1 * x1 + a2 * x2) / (a1 + a2)


def cstr_035():  # parallel-axis transfer between two non-centroidal axes, mm^4
    area, d1, i1, d2 = 3000, 40, 8.40e6, 70
    ic = i1 - area * d1**2
    return ic + area * d2**2


def cstr_036():  # centroid y-bar of semicircular wire + diameter, mm
    r = 100
    l_arc = pi * r
    y_arc = 2 * r / pi
    l_diam = 2 * r
    return (l_arc * y_arc) / (l_arc + l_diam)


def cstr_041():  # braking distance, m
    v0_kmh, a = 108, 4.5
    v0 = v0_kmh / 3.6
    return v0**2 / (2 * a)


def cstr_042():  # horizontal range from cliff, m
    v0, deg, h, g = 32, 35, 15, 9.81
    th = deg * pi / 180
    vx = v0 * cos(th)
    vy = v0 * sin(th)
    t = (vy + sqrt(vy**2 + 2 * g * h)) / g
    return vx * t


def cstr_043():  # max speed on flat curve without skidding, km/h
    r, mu, g = 120, 0.45, 9.81
    v_ms = sqrt(mu * g * r)
    return v_ms * 3.6


def cstr_044():  # total acceleration on circular path, m/s^2
    r, at, t = 80, 2.0, 5.0
    v = at * t
    an = v**2 / r
    return sqrt(at**2 + an**2)


def cstr_045():  # cord tension in connected blocks, N
    m1, m2, mu, g = 30, 20, 0.25, 9.81
    a = (m2 * g - mu * m1 * g) / (m1 + m2)
    return m2 * (g - a)


def cstr_046():  # distance up rough incline before stopping, m
    v0, deg, mu, g = 8, 25, 0.18, 9.81
    th = deg * pi / 180
    return v0**2 / (2 * g * (sin(th) + mu * cos(th)))


def cstr_047():  # max spring compression, m
    m, h, k, g = 4, 0.60, 1600, 9.81
    # 0.5*k*x^2 - m*g*x - m*g*h = 0
    w = m * g
    return (w + sqrt(w**2 + 2 * k * w * h)) / k


def cstr_048():  # average impulsive force, N
    m, v1, v2, dt = 0.45, 18, -26, 0.008
    return m * abs(v2 - v1) / dt


def cstr_049():  # post-impact velocity of 5 kg sphere, m/s
    m1, v1, m2, v2, e = 3, 6, 5, -2, 0.70
    # m1*v1 + m2*v2 = m1*v1p + m2*v2p; v2p - v1p = e*(v1 - v2)
    return (m1 * v1 + m2 * v2 + m1 * e * (v1 - v2)) / (m1 + m2)


def cstr_050():  # ideal banking angle, deg
    r, v_kmh, g = 250, 90, 9.81
    v = v_kmh / 3.6
    return atan(v**2 / (g * r)) * 180 / pi


def cstr_051():  # motor input power, kW
    m, v, eff, g = 600, 2.5, 0.80, 9.81
    p_out = m * g * v
    return (p_out / eff) / 1000


def cstr_056():  # max bending moment under triangular load, kN-m
    span, w_max = 8, 24
    return w_max * span**2 / (9 * sqrt(3))


def cstr_057():  # max positive moment in AB of overhanging beam, kN-m
    lab, lbc, w, p_c = 6, 3, 18, 20
    total_l = lab + lbc
    ra = (w * total_l * (total_l / 2 - lbc) - p_c * lbc) / lab
    x = ra / w
    return ra * x - w * x**2 / 2


def cstr_058():  # moment just right of x=4 m, kN-m
    span, m0, x_m, p, x_p = 10, 60, 4, 25, 7
    # clockwise couple m0 at x_m -> Ma + ...: sum M_B = 0 => Ra*span = m0 + p*(span - x_p)
    # Wait: clockwise couple tends to rotate beam CW, so Ra upward?
    # Let's be careful: M_B = 0: Ra*span - p*(span - x_p) - m0 = 0 (if CW is positive: Ra*span CW, m0 CW, p*(span-x_p) CCW)
    # Wait: Ra upward creates CW moment about B! p downward creates CCW moment about B! CW couple m0 creates CW moment about B!
    # So Ra*span + m0 - p*(span - x_p) = 0 => Ra = (p*(span - x_p) - m0) / span
    ra = (p * (span - x_p) - m0) / span
    # Just right of x_m: M = Ra*x_m + m0 (clockwise couple jumps M UP by +m0)
    return ra * x_m + m0


def cstr_059():  # resisting moment at fixed support A of compound beam, kN-m
    xc, xd, xe, xp, p, w = 5, 9, 12, 2, 30, 15
    # Part CDE: sum M_C = 0 => Rd*(xd - xc) = w*(xe - xc)*((xe - xc)/2)
    l_cde = xe - xc
    rd = (w * l_cde * (l_cde / 2)) / (xd - xc)
    # Shear at hinge C from CDE: Vc_down_on_AC = w*l_cde - rd (since on CDE, Vc up + Rd = w*l_cde => Vc = w*l_cde - rd acts UP on CDE, so DOWN on AC)
    vc_on_ac = w * l_cde - rd
    return p * xp + vc_on_ac * xc


def cstr_060():  # bending moment magnitude at fixed end A of cantilever with trapezoidal load, kN-m
    span, w1, w2 = 5, 10, 28
    # Uniform part w1 over span + triangular part (w2 - w1) peaking at free end B (arm 2*span/3)
    return w1 * span * (span / 2) + 0.5 * (w2 - w1) * span * (2 * span / 3)


def cstr_061():  # location x from A where V = 0, m
    span, p, xp, w, xw1 = 9, 24, 3, 12, 4
    lw = span - xw1
    # sum M_B = 0 => Ra*span = p*(span - xp) + w*lw*(lw/2)
    ra = (p * (span - xp) + w * lw * (lw / 2)) / span
    # V(x) = ra - p - w*(x - xw1) = 0
    return xw1 + (ra - p) / w


def cstr_062():  # bending moment at support C of double-overhanging beam, kN-m (magnitude)
    lcd, w, pd = 2, 20, 40
    return w * lcd**2 / 2 + pd * lcd


def cstr_063():  # shear force in middle segment (2 < x < 5), kN
    span, p1, x1, p2, x2, m_b = 8, 35, 2, 45, 5, 40
    # CCW couple m_b at B: sum M_B = 0 => Ra*span - p1*(span - x1) - p2*(span - x2) - m_b = 0
    ra = (p1 * (span - x1) + p2 * (span - x2) + m_b) / span
    return ra - p1


def cstr_064():  # shear magnitude at 1.5 m from fixed support A, kN
    span, w, p, xp, x = 4, 14, 22, 3, 1.5
    # to the right of x=1.5: load on (1.5 to 4) plus point load at x=3
    return w * (span - x) + p


def cstr_065():  # vertical reaction at B of compound beam, kN
    x_b, x_c, x_d, w = 6, 8, 12, 20
    # Part CD: sum M_C = 0 => Rd = w*(x_d - x_c)/2
    rd = w * (x_d - x_c) / 2
    vc_on_ac = w * (x_d - x_c) - rd  # downward on AC at C
    # Part AC: sum M_A = 0 => Rb*x_b = w*x_c*(x_c/2) + vc_on_ac*x_c
    return (w * x_c**2 / 2 + vc_on_ac * x_c) / x_b


def cstr_066():  # uniform load intensity w, kN/m
    span, p, xp, ra = 10, 40, 4, 64
    # Ra = w*span/2 + p*(span - xp)/span
    return (ra - p * (span - xp) / span) / (span / 2)


def cstr_071():  # Warren truss diagonal BD force, kN
    # A(0,0), B(4,0), C(8,0), D(2,3), E(6,3); load 50 kN down at B
    dx, dy, p = 2, 3, 50
    ra = p / 2
    # Joint A: F_AD * (dy / sqrt(dx^2 + dy^2)) + ra = 0 => F_AD = -ra * L_AD / dy (compression)
    # Joint D (only A, B, E connect): vertical eq gives F_BD * (dy/L) + F_AD * (dy/L) = 0 => F_BD = -F_AD (tension)
    diag = sqrt(dx**2 + dy**2)
    return ra * diag / dy


def cstr_072():  # Howe roof truss top chord U1U2 compressive force, kN
    # L0(0,0), L1(3,0), L2(6,0), L3(9,0), L4(12,0), U1(3,2), U2(6,4), U3(9,2)
    # Loads: 20 at U1, 30 at U2, 20 at U3
    p1, p2, p3, panel, h_ridge = 20, 30, 20, 3, 4
    r0 = (p1 * 3 * panel + p2 * 2 * panel + p3 * panel) / (4 * panel)
    # Cut through U1U2, U1L2, L1L2; take moments about L2(6, 0)
    # U1U2 slopes from (3,2) to (6,4): dx=3, dy=2, passes through L0(0,0)!!
    # Wait: line through (3,2) and (6,4) has slope 2/3, so at x=0, y=0!
    # So moment arm of U1U2 about L2(6,0): perpendicular distance from (6,0) to line y = (2/3)x is 6 * sin(atan(2/3)) = 6 * (2 / sqrt(13))
    # Or resolve F_U1U2 at U2(6,4): horizontal component Fx at y=4 gives arm 4, vertical component Fy passes through L2(6,0)!
    # Wait: resolving at U2(6,4) means Fy passes through L2(6,0), so only Fx * 4 creates moment about L2!
    # Thus Fx * 4 = r0 * 6 - p1 * 3, and F_U1U2 = Fx * sqrt(13) / 3
    fx = (r0 * 2 * panel - p1 * panel) / h_ridge
    return fx * sqrt(panel**2 + (h_ridge / 2) ** 2) / panel


def cstr_073():  # Cantilever truss member CE tensile force, kN
    # A(0,3) pin, B(0,0) roller, C(4,3), D(4,0), E(8,3); loads 24 at C, 36 at E
    panel, h, pc, pe = 4, 3, 24, 36
    # Joint E: E(8,3) connects to C(4,3) and D(4,0); vertical eq: F_DE * (3/5) = pe => F_DE = pe * 5 / 3 (comp)
    # Horizontal eq at E: F_CE = F_DE * (4/5) = pe * 4 / 3
    return pe * panel / h


def cstr_074():  # 3-panel Pratt truss diagonal U1L2 force, kN
    # L0(0,0) pin, L1(4,0), L2(8,0), L3(12,0) roller, U1(4,3), U2(8,3)
    # Loads: 40 down at L1, 20 down at L2, 15 right at U1
    panel, h, p1, p2, hw = 4, 3, 40, 20, 15
    span = 3 * panel
    # sum M_L0 = 0 => R_L3 * 12 = 40*4 + 20*8 + 15*3 = 160 + 160 + 45 = 365
    r3 = (p1 * panel + p2 * 2 * panel + hw * h) / span
    r0y = p1 + p2 - r3
    # Cut U1U2, U1L2, L1L2; sum Fy = 0 on left part: r0y - p1 - F_U1L2 * (h / diag) = 0
    # Wait: if r0y - p1 < 0, F_U1L2 is in compression if assumed tension (pointing down-right from U1 to L2)
    diag = sqrt(panel**2 + h**2)
    return abs(r0y - p1) * diag / h


def cstr_075():  # pitched Pratt truss central vertical U2L2 tension, kN
    # L0(0,0)..L4(16,0) panel=4; U1(4,3), U2(8,6), U3(12,3); loads 30 at U1, 40 at U2, 30 at U3
    panel, h_eave, h_ridge, p1, p2, p3 = 4, 3, 6, 30, 40, 30
    r0 = (p1 + p2 + p3) / 2
    # Cut U1U2, U1L2, L1L2, sum M_L2(8,0) = 0:
    # Horizontal component of F_U1U2 at U2(8,6) has arm h_ridge=6
    f_u1u2_x = (r0 * 2 * panel - p1 * panel) / h_ridge
    slope = (h_ridge - h_eave) / panel
    f_u1u2_y = f_u1u2_x * slope
    # Joint U2: two symmetric top chords push UP with 2*f_u1u2_y, load p2 pushes DOWN
    return 2 * f_u1u2_y - p2


def cstr_076():  # Three-hinged gabled frame horizontal reaction at E, kN
    # A(0,0), B(0,4), C(6,7), D(12,4), E(12,0); 30 right at B, 48 down at C
    span, h_eave, h_ridge, p_lat, p_vert = 12, 4, 7, 30, 48
    # Whole frame sum M_A = 0 => Ey * span = p_lat * h_eave + p_vert * (span / 2)
    ey = (p_lat * h_eave + p_vert * (span / 2)) / span
    # Part CDE sum M_C = 0 => Ex * h_ridge = Ey * (span / 2)
    return ey * (span / 2) / h_ridge


def cstr_077():  # Three-hinged asymmetric portal frame horizontal reaction at A, kN
    # A(0,0), B(0,6), C(5,6), D(10,6), E(10,2); w = 16 kN/m on BD (0 to 10 m)
    span, ya, ye, yc, w = 10, 0, 2, 6, 16
    half = span / 2
    # Whole frame: sum M_A = 0 => Ey * span + Ex * (ye - ya) = w * span * half
    # Part CDE: sum M_C = 0 => Ex * (yc - ye) + w * half * (half / 2) = Ey * half
    # Wait: on CDE, Ey is up (CCW about C: Ey*5), w on CD is down (CW: w*5*2.5), Ex at E is left (CW: Ex*(6-2)=4*Ex)
    # So Ey*5 = Ex*4 + 16*5*2.5 => Ey = 0.8*Ex + 40
    # Whole frame about A(0,0): Ey*10 (CCW) + Ex*2 (CCW, since Ex is left at y=2 above A) = 16*10*5 = 800
    # 10*(0.8*Ex + 40) + 2*Ex = 800 => 10*Ex + 400 = 800 => Ex = 40 kN!
    # And sum Fx = 0 => Ax = Ex!
    ey_c = w * half**2 / 2
    ex = (w * span * half - (ey_c / half) * span) / ((yc - ye) / half * span + (ye - ya))
    return ex


def cstr_078():  # Three-hinged frame with uniform lateral load on column AB, Ey, kN
    # A(0,0), B(0,6), C(4,6), D(8,6), E(8,0); w = 12 kN/m right on AB
    span, h, w = 8, 6, 12
    # Whole frame sum M_A = 0 => Ey * span = w * h * (h / 2)
    return (w * h * (h / 2)) / span


def cstr_079():  # Three-hinged frame resultant force at hinge C, kN
    # A(0,0), B(0,5), C(4,5), F(6,5), D(8,5), E(8,0); w = 20 kN/m on BC, P = 36 kN down at F
    span, h, w, p, xf = 8, 5, 20, 36, 6
    half = span / 2
    # Whole frame sum M_A = 0 => Ey * span = w * half * (half / 2) + p * xf
    ey = (w * half * (half / 2) + p * xf) / span
    # Part CDE sum M_C = 0 => Ex * h + p * (xf - half) = Ey * half
    ex = (ey * half - p * (xf - half)) / h
    cx = ex
    cy = ey - p  # vertical force at C
    return sqrt(cx**2 + cy**2)


def cstr_080():  # Statically determinate L-frame resisting moment at A, kN-m
    h, l_bc, w, p_b = 4, 5, 15, 20
    return w * l_bc * (l_bc / 2) + p_b * h


def cstr_081():  # 3-panel Pratt truss bottom chord L1L2 force, kN
    # L0(0,0) pin, L1(3,0), L2(6,0), L3(9,0) roller, U1(3,4), U2(6,4)
    # Loads: 48 at L1, 60 at L2
    panel, h, p1, p2 = 3, 4, 48, 60
    r0 = (p1 * 2 * panel + p2 * panel) / (3 * panel)
    # Cut U1U2, U1L2, L1L2; sum M_U1 = 0 => F_L1L2 * h = r0 * panel
    return r0 * panel / h


def cstr_086():  # governing factored axial load on column, kN
    d, l, lr = 420, 280, 90
    return max(1.4 * d, 1.2 * d + 1.6 * l + 0.5 * lr, 1.2 * d + 1.6 * lr + 1.0 * l)


def cstr_087():  # governing net factored uplift tension, kN
    d, l, w_up = 80, 45, 120
    # Downward positive: 0.9*d - w_up (uplift negative), 1.2*d + 1.0*l - w_up
    u1 = w_up - 0.9 * d
    u2 = w_up - (1.2 * d + 1.0 * l)
    return max(u1, u2)


def cstr_088():  # factored uniform load wu on floor beam, kN/m
    trib, t_slab, gamma_c, sdl, ll = 3.2, 0.15, 24, 1.2, 2.4
    dl = t_slab * gamma_c + sdl
    return (1.2 * dl + 1.6 * ll) * trib


def cstr_089():  # reduced office live load, kPa
    l0, kll, at = 2.4, 4, 64
    return l0 * (0.25 + 4.57 / sqrt(kll * at))


def cstr_090():  # wind velocity pressure qz, kPa
    kz, kzt, kd, v = 0.85, 1.0, 0.85, 65
    return (0.613 * kz * kzt * kd * v**2) / 1000


def cstr_091():  # seismic base shear V (medium period), kN
    w, i_f, r, t, ca, cv, z, nv = 18_000, 1.0, 8.5, 0.65, 0.44, 0.64, 0.40, 1.2
    v_eq = cv * i_f * w / (r * t)
    v_max = 2.5 * ca * i_f * w / r
    v_min = max(0.11 * ca * i_f * w, 0.8 * z * nv * i_f * w / r)
    return max(v_min, min(v_eq, v_max))


def cstr_092():  # seismic base shear V (short period, upper cap governs), kN
    w, i_f, r, t, ca, cv = 12_000, 1.25, 5.5, 0.25, 0.44, 0.64
    v_eq = cv * i_f * w / (r * t)
    v_max = 2.5 * ca * i_f * w / r
    return min(v_eq, v_max)


def cstr_093():  # factored axial load on 3-story interior column, kN
    bx, by, qu, floors = 6, 8, 14.5, 3
    return bx * by * qu * floors


def cstr_094():  # midspan bending moment of simple beam, kN-m
    span, w, p, xp = 6, 10, 30, 2
    ra = w * span / 2 + p * (span - xp) / span
    mid = span / 2
    return ra * mid - w * mid**2 / 2 - p * (mid - xp)


def cstr_095():  # max bending moment of simple beam with 3 point loads, kN-m
    span = 10
    loads = [(2, 20), (6, 30), (8, 10)]
    ra = sum(p * (span - x) for x, p in loads) / span
    # Check moment at each load point
    moments = []
    for x_k, _ in loads:
        m = ra * x_k - sum(p * (x_k - x) for x, p in loads if x < x_k)
        moments.append(m)
    return max(moments)
