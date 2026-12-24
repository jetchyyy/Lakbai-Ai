"""Answer checks for esas-b."""
from math import *


def esas_102():
    bits = int('11100110', 2)
    return bits - 2**8


def esas_106():
    bcd = '01111001'
    return int(bcd[:4], 2)*10 + int(bcd[4:], 2)


def esas_109():
    space = 2**20
    chip = 64*1024
    return space//chip


def esas_113():
    n = 0
    while 2**n < 600:
        n += 1
    return n


def esas_114():
    period_ns = 12+12+12+12+8
    return 1e3/period_ns


def esas_115():
    f = 1e6
    for m in (10, 16, 2):
        f /= m
    return f/1000


def esas_125():
    s = 0
    for k in range(1, 6):
        s += k*k
    return s


def esas_126():
    vals = {0: 1, 1: 1}
    for n in range(2, 6):
        vals[n] = vals[n-1] + 2*vals[n-2]
    return vals[5]


def esas_127():
    n, c = 90, 0
    while n > 1:
        n //= 2
        c += 1
    return c


def esas_133():
    total = 0
    for ch in '2F5':
        total = total*16 + '0123456789ABCDEF'.index(ch)
    return total


def esas_134():
    levels = 2**10
    return 5.00/levels*1000


def esas_135():
    cycle = 1/16e6
    return 400*250*4*cycle*1000


def esas_136():
    period = 16e6/20e3
    return 100*280/period


def esas_141():
    words = 2**16
    bytes_each = 8//8
    return words*bytes_each/1024


def esas_142():
    T = 10 + 2*5 + 3
    return 1000/T
