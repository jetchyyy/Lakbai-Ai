"""Answer checks for PhLE mock board b02-pceut-a (Pharmaceutics)."""

import math


def pceut_b02_003():
    v_acid, v_base, pka2 = 40.0, 60.0, 7.21
    return pka2 + math.log10((v_base * 0.10) / (v_acid * 0.10))


def pceut_b02_004():
    i, m, r, t = 1.85, 0.15, 0.0821, 310.0
    return i * m * r * t


def pceut_b02_007():
    x_e, p_e, x_w, p_w = 0.30, 59.0, 0.70, 23.8
    return x_e * p_e + x_w * p_w


def pceut_b02_008():
    pka, ph, k = 8.8, 6.8, 20.0
    return k / (1.0 + 10.0 ** (pka - ph))


def pceut_b02_012():
    h, d = 3.0, 12.0
    r = d / 2.0
    return math.degrees(math.atan(h / r))


def pceut_b02_013():
    rho_bulk, rho_true = 0.45, 1.50
    return (1.0 - rho_bulk / rho_true) * 100.0


def pceut_b02_017():
    gamma_s, gamma_l, gamma_ls = 72.8, 32.5, 15.6
    return gamma_s - (gamma_l + gamma_ls)


def pceut_b02_018():
    gamma, rho, cos_theta, r, g = 72.8, 1.00, 1.0, 0.020, 980.0
    return (2.0 * gamma * cos_theta) / (r * rho * g)


def pceut_b02_023():
    t_half = 20.0
    k1 = 0.693 / t_half
    return 0.105 / k1


def pceut_b02_024():
    c0, k1, t = 100.0, 0.015, 10.0
    return c0 * math.exp(-k1 * t)


def pceut_b02_027():
    k1, t1, t2, ea, r = 2.0e-4, 298.15, 318.15, 83140.0, 8.314
    return k1 * math.exp((ea / r) * (1.0 / t1 - 1.0 / t2))


def pceut_b02_028():
    c0, c40, t0, t40 = 80.0, 64.0, 0.0, 40.0
    k0 = (c0 - c40) / (t40 - t0)
    return (0.10 * c0) / k0


def pceut_b02_033():
    powder_kg, frac, density = 50.0, 0.15, 1.00
    sol_g = powder_kg * 1000.0 * frac
    return (sol_g / density) / 1000.0


def pceut_b02_034():
    avg_mg = 250.0
    tol = 0.10 if avg_mg <= 130.0 else (0.075 if avg_mg < 324.0 else 0.05)
    return avg_mg * (1.0 + tol)


def pceut_b02_039():
    vol_ml, tapped_density = 0.50, 0.64
    return vol_ml * tapped_density * 1000.0


def pceut_b02_040():
    stations, rpm, batch = 45, 30, 270000
    output = stations * rpm * 60
    return batch / output


def pceut_b02_041():
    n_powders, dose_mg, total_per_powder_mg = 24, 15.0, 200.0
    return n_powders * (total_per_powder_mg - dose_mg)


def pceut_b02_047():
    d_ratio, eta_ratio = 0.5, 2.0
    v_ratio = (d_ratio ** 2) / eta_ratio
    return 1.0 / v_ratio


def pceut_b02_048():
    c_high, c_low, c_target, v_total = 70.0, 20.0, 40.0, 500.0
    parts_high = c_target - c_low
    parts_low = c_high - c_target
    return (parts_high / (parts_high + parts_low)) * v_total
