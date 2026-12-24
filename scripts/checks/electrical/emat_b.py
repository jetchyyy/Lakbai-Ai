"""Answer checks for EMAT part B (emat-099 to emat-196)."""
from math import acos, asin, atan, cos, exp, factorial, gamma, log, log10, pi, radians, sin, sqrt


def _simpson(f, a, b, n=2000):
    """Composite Simpson's rule on [a, b] with even n."""
    h = (b - a) / n
    s = f(a) + f(b)
    for k in range(1, n):
        s += (4 if k % 2 else 2) * f(a + k * h)
    return s * h / 3.0


def emat_099():
    # Area between y = 10x - x^2 and y = 4x (intersections 0 and 6)
    return _simpson(lambda x: (10.0 * x - x**2) - 4.0 * x, 0.0, 6.0)


def emat_100():
    # Area between y = 9 - x^2 and y = x + 3 (intersections -3 and 2)
    return _simpson(lambda x: (9.0 - x**2) - (x + 3.0), -3.0, 2.0)


def emat_101():
    # Volume of y = sqrt(x) on [0, 4] revolved about x-axis
    return pi * _simpson(lambda x: x, 0.0, 4.0)


def emat_102():
    # Pappus's theorem: semicircular plate r = 3.0 cm revolved about crown tangent
    r = 3.0
    area = 0.5 * pi * r**2
    dist = r - 4.0 * r / (3.0 * pi)
    return 2.0 * pi * dist * area


def emat_103():
    # Volume of y = 4x - x^2 on [0, 4] revolved about y-axis (shells)
    return 2.0 * pi * _simpson(lambda x: x * (4.0 * x - x**2), 0.0, 4.0)


def emat_104():
    # Arc length of y = x^3/6 + 1/(2x) on [1, 3]
    return _simpson(lambda x: sqrt(1.0 + (0.5 * x**2 - 0.5 / (x**2)) ** 2), 1.0, 3.0)


def emat_105():
    # y-bar of centroid of region enclosed by y = 2x and y = x^2 on [0, 2]
    area = _simpson(lambda x: 2.0 * x - x**2, 0.0, 2.0)
    mx = 0.5 * _simpson(lambda x: (2.0 * x) ** 2 - (x**2) ** 2, 0.0, 2.0)
    return mx / area


def emat_106():
    # Q = int_0^2 6*t*exp(-t/2) dt
    return _simpson(lambda t: 6.0 * t * exp(-t / 2.0), 0.0, 2.0)


def emat_107():
    # W = int_0^3 60 / ((t + 1)(t + 3)) dt
    return _simpson(lambda t: 60.0 / ((t + 1.0) * (t + 3.0)), 0.0, 3.0)


def emat_108():
    # RMS of i(theta) = 12*sin(theta) on [pi/3, pi], 0 elsewhere on [0, 2*pi]
    return sqrt(_simpson(lambda th: (12.0 * sin(th)) ** 2, pi / 3.0, pi) / (2.0 * pi))


def emat_109():
    # Average of i(t) = 8t on [0, 2], 0 on (2, 4]
    return _simpson(lambda t: 8.0 * t, 0.0, 2.0) / 4.0


def emat_110():
    # int_0^3 27 / (x^2 + 9)^(3/2) dx
    return _simpson(lambda x: 27.0 / (x**2 + 9.0) ** 1.5, 0.0, 3.0)


def emat_111():
    # W = int_0^inf 2 * (6*t*exp(-t))^2 dt
    return _simpson(lambda t: 2.0 * (6.0 * t * exp(-t)) ** 2, 0.0, 30.0, n=4000)


def emat_112():
    # int_0^(pi/2) sin^3(x) cos^2(x) dx
    return _simpson(lambda x: (sin(x) ** 3) * (cos(x) ** 2), 0.0, pi / 2.0)
