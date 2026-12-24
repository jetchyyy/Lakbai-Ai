"""Answer checks for b03-esas-b."""
from math import *


def esas_b03_052():
    k = 12*0.5
    return k


def esas_b03_058():
    k = sqrt(2*4.9e12/1.737e6)/1000
    return k


def esas_b03_064():
    k = 100*(490+270)/1400
    return k


def esas_b03_072():
    k = 100*0.08/0.1
    return k


def esas_b03_073():
    P = 1000000
    return 0.10*P + P*0.06/(1.06**5 - 1)


def esas_b03_074():
    k = 30000/160
    A = pi*8**2
    return k


def esas_b03_075():
    th = radians(25)
    N = 6*9.81*cos(th)+60*sin(th)
    k = (60*cos(th)-6*9.81*sin(th)-0.2*N)/6
    return k


def esas_b03_079():
    k = 2**5*4
    return k


def esas_b03_081():
    A = 60*120
    k = 1.5*8000/A
    return k


def esas_b03_082():
    s = 4; seen = []
    while s not in seen:
        seen.append(s); s = 4 if s == 13 else s+1
    k = len(seen)
    return k


def esas_b03_083():
    k = 3*1e6/600000
    return k


def esas_b03_084():
    M = 1000*3*1.2
    k = M-2000
    return k


def esas_b03_085():
    k = abs(3-12)/6
    return k


def esas_b03_087():
    return 0.80*5.67e-8*0.50*(400**4 - 300**4)


def esas_b03_088():
    T = lambda s: 2*pi*sqrt(0.6/s)
    k = T(150)
    return k


def esas_b03_091():
    k = 100-2-6-2
    return k


def esas_b03_093():
    k = (0xB7 & 0x0F) ^ (0xB7 >> 4)
    return k


def esas_b03_094():
    F = 5000*(1.005**24-1)/0.005
    k = F*1.005**36
    return k


def esas_b03_095():
    Qb = 450000/300
    k = 100*(2200-Qb)/2200
    return k


def esas_b03_051():
    s = 500
    for _ in range(6):
        s = 0.96*s + 40
    return s


def esas_b03_060():
    return ((1000 - 880)/((1000 + 880)/2))/((55 - 50)/((55 + 50)/2))


def esas_b03_067():
    A = pi*0.20**2/4
    F = 150000*A + 1000*0.10*(0.10/A)
    return sqrt(2)*F/1000


def esas_b03_068():
    return 100*((1.08*1.12*0.95)**(1/3) - 1)


def esas_b03_078():
    return 100*(763 - 417)/2258


def esas_b03_080():
    return 1000*0.020*0.50/(1.2e22*1.6e-19*0.40e-3)
