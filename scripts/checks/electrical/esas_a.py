"""Answer checks for esas-a."""
from math import *


def esas_001():
    return 63.55*(250*8*3600)/(2*96485)/1000


def esas_002():
    grams = 10500e3 * 0.040 * 12e-6
    charge = grams / 107.87 * 96485
    return charge / (6.0 * 0.90) / 60


def esas_003():
    return (0.80 - -0.25) - 0.50*0.60


def esas_004():
    total = (24 - 12.4) / 8.0
    return total - 0.20


def esas_005():
    wh_from_battery = 1200*5.0/0.90
    return wh_from_battery/(48*0.60)


def esas_006():
    return 100*390/(950*1.95)


def esas_007():
    return (0.57*9.2)/(0.68*9.8)


def esas_008():
    voc = 49.5 + 49.5*0.0028*15
    return floor(600/voc)*voc


def esas_012():
    input_kw = 500/0.36
    kg_per_s = input_kw/45000
    return kg_per_s*3600/0.85


def esas_013():
    kmol = 250/16
    return kmol*44


def esas_014():
    rated = 1.44*1000/0.80
    return rated/35 - rated/180
