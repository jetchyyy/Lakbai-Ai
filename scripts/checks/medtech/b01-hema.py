"""Answer checks for MTLE mock board b01-hema (Hematology)."""


def hema_b01_017():
    mcv, rbc = 72.0, 4.50
    return (mcv * rbc) / 10


def hema_b01_021():
    cells, dil, area, depth = 54, 1, 18, 0.1
    return (cells * dil) / (area * depth)


def hema_b01_039():
    pt, npp, mix = 68.0, 28.0, 32.0
    return (pt - mix) / (pt - npp) * 100


def hema_b01_040():
    sens, spec = 0.84, 0.92
    return sens / (1 - spec)
