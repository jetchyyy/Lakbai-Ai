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


def esas_b03_003():
    V2 = 0.05*(1/6)**(1/1.3)
    k = (600*V2-100*0.05)/0.3
    Vb = 0.05*(1/6)**(1/1.4)
    return k


def esas_b03_004():
    n = -log(1-200000*0.1/50000)/log(1.1)
    k = floor(n)
    return k


def esas_b03_005():
    J = lambda d: pi*d**4/32
    t1 = 800*1.0/(80e9*J(0.06)); t2 = 800*0.8/(80e9*J(0.04))
    k = degrees(t1+t2)
    return k


def esas_b03_007():
    k = 2*9
    return k


def esas_b03_008():
    t = 12e6/8*0.02
    k = 65536-t
    return k


def esas_b03_009():
    k = 1.10-0.0592/2*log10(500)
    return k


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


def esas_b03_024():
    k = 240000/0.4
    return k


def esas_b03_026():
    k = (4200000+60000/0.12)-(3000000+150000/0.12)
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


def esas_b03_035():
    v = sqrt(2*9.81*12/40)
    A = pi*0.1**2/4
    k = v*A*1000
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
    A = pi*0.04**2/4
    k = 1000*A*400
    return k


def esas_b03_048():
    k = next(t for t in range(1,6) if 1200000-t*200000<=600000)
    return k


def esas_b03_049():
    k = next(r for r in range(1,10) if 2**r >= 11+r+1)
    return k


def esas_b03_050():
    k = 3000+0.35*11000
    return k
