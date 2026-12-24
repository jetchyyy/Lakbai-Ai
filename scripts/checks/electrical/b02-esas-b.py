"""Answer checks for b02-esas-b."""
from math import *


def esas_b02_053():
    def F(a,b,c): return (a and b) or ((a ^ c) and not b)
    k = sum(all(F(a,b,c)==a for a in (0,1)) for b in (0,1) for c in (0,1))
    return k


def esas_b02_055():
    k = 100*(990-8)/(3230-192-8)
    return k


def esas_b02_056():
    k = 900000*2**0.6
    return k


def esas_b02_060():
    k = 4800/400
    return k


def esas_b02_064():
    a = (3-0.25*5)*9.81/8
    k = 3*(9.81-a)
    return k


def esas_b02_065():
    k = 2*1000/400
    return k


def esas_b02_066():
    F = 10000*(1.09**8-1)/0.09
    k = F*1.09
    return k


def esas_b02_068():
    J = pi*(80**4-60**4)/32
    T = 50*J/40/1000
    k = 2*pi*600*T/60/1000
    return k


def esas_b02_070():
    k = 4*10*log(4)
    return k


def esas_b02_074():
    k = (10/6)**2
    return k


def esas_b02_075():
    k = sqrt(2*1800*600/24)
    return k


def esas_b02_077():
    k = 48000*165/120
    return k


def esas_b02_080():
    k = 4+4
    return k


def esas_b02_081():
    cyc = 1+200+199*2+1
    k = cyc*0.02
    return k


def esas_b02_082():
    k = 100/(0.85*25)
    return k


def esas_b02_084():
    k = 1500*0.9/2
    return k


def esas_b02_085():
    a = [8,3,9,1,6]; k = 0
    for p in range(2):
        for i in range(4):
            if a[i] > a[i+1]: a[i], a[i+1] = a[i+1], a[i]; k += 1
    return k


def esas_b02_086():
    RT = 0.287*298.15
    k = 2*500/RT
    return k


def esas_b02_087():
    k = 32*0.09*0.6*12/0.025**2/1000
    return k


def esas_b02_088():
    a = 1500*2*pi/60/6
    k = 0.45*a+2.5
    return k


def esas_b02_090():
    J = 0.5*600*0.02
    k = J/0.4-5
    return k


def esas_b02_091():
    k = 100000-0.25*(100000-50000)
    return k


def esas_b02_094():
    k = ceil(100**2*50/(20**2*30))
    return k


def esas_b02_096():
    vx = 10-6*cos(radians(40)); vy = 6*sin(radians(40))
    k = hypot(vx,vy)
    return k


def esas_b02_100():
    AP = 0.1/(1-1.1**-10)
    k = (2e6*AP+150000)/50
    return k
