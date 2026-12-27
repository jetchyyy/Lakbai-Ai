"""Answer checks for mock board slice b02-pqaqc-b (Quality Assurance / Quality Control)."""

import math


def pqaqc_b02_054():
    h, d = 3.2, 10.0
    r = d / 2
    return math.degrees(math.atan(h / r))


def pqaqc_b02_055():
    t_half = 42.0
    k = math.log(2) / t_half
    return -math.log(0.90) / k


def pqaqc_b02_056():
    v0, vf = 92.0, 74.0
    return v0 / vf


def pqaqc_b02_059():
    x1, y1 = 2.90, -1.70
    x2, y2 = 3.20, -2.60
    slope = (y2 - y1) / (x2 - x1)
    x_25 = 1000.0 / 298.15
    log_k25 = y1 + slope * (x_25 - x1)
    k25 = 10 ** log_k25
    return -math.log(0.90) / k25


def pqaqc_b02_060():
    lowest_dose, abs_lower_limit = 72.0, 65.0
    return lowest_dose - abs_lower_limit


def pqaqc_b02_065():
    d_250, log_red = 0.50, 3
    return d_250 * log_red


def pqaqc_b02_066():
    cfu, dil_factor, vol_plated = 45, 100, 1.0
    return (cfu / vol_plated) * dil_factor


def pqaqc_b02_071():
    t1, log_d1 = 111.0, 1.301
    t2, log_d2 = 131.0, -0.699
    z = (t2 - t1) / (log_d1 - log_d2)
    d_121 = 2.00
    return d_121 * (10 ** ((121.0 - 125.0) / z))


def pqaqc_b02_072():
    k_intrathecal, max_dose_ml_h, weight_kg, lam = 0.2, 5.0, 70.0, 0.03
    m = max_dose_ml_h / weight_kg
    el = k_intrathecal / m
    return int(el / lam)


def pqaqc_b02_073():
    n0, n14 = 5.0e5, 1.2e3
    return math.log10(n0 / n14)


def pqaqc_b02_074():
    width, height, velocity = 1.2, 0.6, 0.45
    return width * height * velocity * 60.0


def pqaqc_b02_085():
    measured_conc, dil_factor = 8.5, 20
    return measured_conc * dil_factor


def pqaqc_b02_086():
    igg_day10, igm_day10 = 20.0, 8.0
    return igg_day10 / igm_day10


def pqaqc_b02_092():
    deaths, cases = 9, 180
    return (deaths / cases) * 100.0


def pqaqc_b02_093():
    cer, eer = 12.0, 8.0
    return ((cer - eer) / cer) * 100.0


def pqaqc_b02_097():
    py_free = 150 * 5
    py_lost = 30 * 2
    py_cases = 20 * 3
    cases = 20
    return (cases / (py_free + py_lost + py_cases)) * 1000.0


def pqaqc_b02_098():
    median_drug_x, median_std_care = 18.0, 12.0
    return median_drug_x - median_std_care


def pqaqc_b02_099():
    upper_ci, lower_ci = 0.80, 0.58
    return upper_ci - lower_ci
