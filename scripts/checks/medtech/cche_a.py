"""Answer checks for practice bank part cche-a (Clinical Chemistry)."""


def cche_008():
    r, rpm = 14.0, 3000
    return 1.118e-5 * r * (rpm ** 2)


def cche_018():
    mass_g, factor = 0.0982, 1.0033
    return mass_g * factor * 1000.0
