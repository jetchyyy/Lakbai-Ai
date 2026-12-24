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
