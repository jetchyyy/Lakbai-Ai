"""Answer checks for practice bank part cmic-a (Clinical Microscopy)."""


def cmic_005():
    u, vol_24h, p, bsa = 96, 1800, 1.2, 1.60
    v_min = vol_24h / 1440
    return (u * v_min / p) * (1.73 / bsa)


def cmic_006():
    sg, glu, prot = 1.028, 2, 1
    return sg - glu * 0.004 - prot * 0.003


def cmic_013():
    reading, water_bias = 1.021, 0.003
    return reading - water_bias
