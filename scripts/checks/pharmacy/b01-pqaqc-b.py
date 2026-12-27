"""Answer checks for mock board slice b01-pqaqc-b (Quality Assurance / Quality Control)."""

import math


def pqaqc_b01_055():
    bulk, tapped = 0.48, 0.60
    return (tapped - bulk) / tapped * 100


def pqaqc_b01_056():
    pct_wv, mw, i = 0.90, 58.44, 1.85
    g_per_l = pct_wv * 10
    return (g_per_l / mw) * i * 1000


def pqaqc_b01_060():
    ref = [28, 52, 70, 84, 94]
    test = [24, 46, 65, 80, 91]
    n = len(ref)
    msd = sum((r - t) ** 2 for r, t in zip(ref, test)) / n
    return 50 * math.log10(((1 + msd) ** -0.5) * 100)


def pqaqc_b01_061():
    c0, k0, k1 = 100, 1.5, 0.0050
    t90_vit = (0.10 * c0) / k0
    t90_abx = -math.log(0.90) / k1
    return t90_abx - t90_vit


def pqaqc_b01_066():
    n0, sal, d121 = 1e2, 1e-6, 1.5
    return d121 * math.log10(n0 / sal)


def pqaqc_b01_067():
    k, log_red = 0.230, 4
    return (log_red * math.log(10)) / k


def pqaqc_b01_073():
    measured_5um, limit_5um = 45, 29
    return measured_5um - limit_5um


def pqaqc_b01_074():
    delta_z, slope = 0.60, 4.0
    return 10 ** (delta_z / slope)


def pqaqc_b01_085():
    acute_titer, convalescent_titer = 40, 640
    return convalescent_titer / acute_titer


def pqaqc_b01_086():
    wbc, pct_lymph, pct_cd4 = 4800, 0.25, 0.30
    return wbc * pct_lymph * pct_cd4


def pqaqc_b01_091():
    maternal_deaths, live_births = 3, 2400
    return (maternal_deaths / live_births) * 100000


def pqaqc_b01_092():
    sens, spec = 0.90, 0.80
    return sens / (1 - spec)


def pqaqc_b01_097():
    points = [(0.05, 0.55), (0.15, 0.80), (0.45, 0.92)]
    return max(sens - fpr for fpr, sens in points)


def pqaqc_b01_098():
    i_exp, i_unexp = 48, 6
    return ((i_exp - i_unexp) / i_exp) * 100



