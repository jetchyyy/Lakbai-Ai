"""Answer checks for EMAT part A (emat-001 to emat-098)."""
from math import cos, log10, pi, radians, sin, sqrt


def emat_001():
    v, r, x = 230.0, 12.0, 16.0
    return v / sqrt(r**2 + x**2)


def emat_002():
    z1 = complex(6.0, 8.0)
    z2 = complex(10.0, -5.0)
    return (z1 * z2 / (z1 + z2)).real


def emat_003():
    z = complex(-1.0, sqrt(3.0)) ** 4
    return z.real


def emat_004():
    p_out, p_in = 32.0, 40e-3
    return 10.0 * log10(p_out / p_in)


def emat_005():
    t_a, t_b, t_together = 6.0, 9.0, 2.0
    remaining = 1.0 - t_together * (1.0 / t_a + 1.0 / t_b)
    return remaining * t_b


def emat_006():
    a11, a12, b1 = 12.0, -4.0, 28.0
    a21, a22, b2 = -4.0, 10.0, 8.0
    det = a11 * a22 - a12 * a21
    det2 = a11 * b2 - b1 * a21
    return det2 / det


def emat_007():
    # (2s^2 + 5s + 9) / ((s + 1)(s + 2)^2) = A/(s + 1) + B/(s + 2) + C/(s + 2)^2
    # Evaluate at s = -1 for A:
    a = (2 * (-1) ** 2 + 5 * (-1) + 9) / ((-1 + 2) ** 2)
    # Leading s^2 coefficient: A + B = 2
    return 2.0 - a


def emat_008():
    v2, v5 = 18.0, 16.0 / 3.0
    r = (v5 / v2) ** (1.0 / 3.0)
    return v2 / (r**2)


def emat_009():
    # 2x^2 - kx + 16 = 0, roots r and 2r, k > 0
    # 2r^2 = 16 / 2 => r = sqrt(16 / (2 * 2))
    r = sqrt(16.0 / 4.0)
    return 2.0 * (3.0 * r)


def emat_010():
    from math import comb
    # Constant term in (2x - x^-2)^9: 9 - r - 2r = 0 => r = 3
    n = 9
    r = n // 3
    return comb(n, r) * (2 ** (n - r)) * ((-1) ** r)


def emat_011():
    perim, area = 140.0, 1200.0
    s = perim / 2.0
    return (s - sqrt(s**2 - 4.0 * area)) / 2.0
