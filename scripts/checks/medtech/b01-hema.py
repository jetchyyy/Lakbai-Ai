"""Answer checks for MTLE mock board b01-hema (Hematology)."""


def hema_b01_017():
    mcv, rbc = 72.0, 4.50
    return (mcv * rbc) / 10
