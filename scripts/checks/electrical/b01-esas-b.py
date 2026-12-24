"""Answer checks for b01-esas-b."""
from math import *


def esas_b01_051():
    k = 80/(0.5+0.6+1.0)
    return k


def esas_b01_054():
    EF_A = 5; EF_B = 7
    EF_C = 5+4+6; EF_D = max(EF_A,EF_B)+6
    EF0 = max(5+4, EF_D)+3
    k = max(EF_C, EF_D)+3-EF0
    return k


def esas_b01_056():
    k = 2*1200/2000*15
    return k


def esas_b01_058():
    k = 400*(1-0.0036*38)
    return k


def esas_b01_059():
    M = 9.81*(60*2+150*3)/1000
    k = M/(4*sin(radians(30)))
    return k


def esas_b01_060():
    AP = 0.14/(1-1.14**-6); AF = AP-0.14
    k = 95000-350000*AP+40000*AF
    return k


def esas_b01_062():
    k = 80/2+4*80/2
    return k


def esas_b01_064():
    F = 5e6*1.05**10
    s = 0.09/(1.09**10-1)
    k = F*s
    return k


def esas_b01_066():
    k = 250*0.02
    return k


def esas_b01_067():
    d = 750000*0.08/(1.08**10-1)
    k = 800000-d*(1.08**4-1)/0.08
    return k


def esas_b01_070():
    k = 200000*exp(0.3)
    return k


def esas_b01_071():
    k = 6*1.2+4.905*1.44
    return k


def esas_b01_072():
    d = 17e-6*50*3000
    k = 110000*(d-1)/3000
    return k


def esas_b01_073():
    k = 80+9.81*2.5
    return k


def esas_b01_077():
    k = 1200/12
    return k


def esas_b01_080():
    k = 500*(256-16)/1000
    return k


def esas_b01_081():
    k = ceil(log2(10/0.005))
    return k


def esas_b01_083():
    a, b = 1, 1
    while b <= 50: a, b = b, a+b
    k = a
    return k


def esas_b01_086():
    Q = 1200-430-330
    k = Q/(4.19*12)
    return k


def esas_b01_088():
    k = 100*(1-(500/504)**2)
    return k


def esas_b01_089():
    F = 5000/(6*0.1)
    k = sqrt(4*F/(pi*60))
    return k


def esas_b01_090():
    k = 25.5/12
    return k


def esas_b01_091():
    k = 0.4*10*0.75+0.6*15
    return k


def esas_b01_095():
    n = 1
    while 260000*(1-1.12**-n)/0.12 < 900000: n += 1
    k = n
    return k


def esas_b01_096():
    k = (540000+360000)/900
    return k
