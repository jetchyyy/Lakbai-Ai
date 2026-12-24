"""Answer checks for b03-esas-a."""
from math import *


def esas_b03_001():
    AP = 0.1/(1-1.1**-5)
    AG = 1/0.1-5/(1.1**5-1)
    k = 250000*AP+20000+6000*AG
    return k


def esas_b03_002():
    k = 6*100000/1.08
    return k


def esas_b03_004():
    n = -log(1-200000*0.1/50000)/log(1.1)
    k = floor(n)
    return k


def esas_b03_007():
    k = 2*9
    return k


def esas_b03_008():
    t = 12e6/8*0.02
    k = 65536-t
    return k


def esas_b03_009():
    return 5.0*4.5*2*84/1000


def esas_b03_010():
    s = 40000/(pi*10**2)
    k = s/2
    return k


def esas_b03_014():
    k = 3e8*4000/(2*24.15e9)
    return k


def esas_b03_017():
    k = 100*72000/480000
    return k


def esas_b03_020():
    k = 0.8*0.7
    return k


def esas_b03_021():
    k = 60*9.81*2/1.5**2
    return k


def esas_b03_023():
    k = 20*(100/(25*20))**1.25
    return k


def esas_b03_028():
    k = 2*pi*sqrt(1.2*cos(radians(35))/9.81)
    return k


def esas_b03_032():
    w1 = 900*2*pi/60
    wf = 3*w1/4.5
    E1 = 0.5*3*w1**2; E2 = 0.5*4.5*wf**2
    k = (E1-E2)/1000
    return k


def esas_b03_033():
    k = (30000*150+20000*50)/50000
    return k


def esas_b03_034():
    k = 5+0.08*80
    return k


def esas_b03_039():
    k = (12*3-6*1)/5
    return k


def esas_b03_041():
    k = sum(j for i in range(1,5) for j in range(i,5))
    return k


def esas_b03_044():
    Q = 40*25000/1000
    k = 0.88*0.4*0.98*Q
    return k


def esas_b03_045():
    A, P = 1.0*0.5, 1.0 + 2*0.5
    return A*(A/P)**(2/3)*sqrt(0.0010)/0.013


def esas_b03_049():
    k = next(r for r in range(1,10) if 2**r >= 11+r+1)
    return k


def esas_b03_050():
    k = 3000+0.35*11000
    return k


def esas_b03_003():
    return (640 - 200)/(2800 - 200)


def esas_b03_005():
    w = 3000*2*pi/60
    return 7850*(w*0.50)**2/1e6


def esas_b03_024():
    return 4800000/((700000 + 900000)/2)


def esas_b03_026():
    A = 112000/12
    lo, hi = 1e-6, 0.2
    for _ in range(100):
        i = (lo + hi)/2
        lo, hi = (i, hi) if A*(1 - (1 + i)**-12)/i > 100000 else (lo, i)
    return 100*((1 + i)**12 - 1)


def esas_b03_035():
    return 1000*2/3*0.62*0.80*sqrt(2*9.81)*0.150**1.5


def esas_b03_048():
    return 500000*1.1**4 - 500000*(1 + 4*0.10)
