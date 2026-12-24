"""Answer checks for b01-esas-a."""
from math import *


def esas_b01_001():
    t = asin(sin(radians(52))/1.33)
    k = 1.5*tan(t)
    return k


def esas_b01_002():
    k = sum(1 for a in (0,1) for b in (0,1) for c in (0,1) if (a and b) or not c)
    return k


def esas_b01_003():
    i = 1.02**(1/3)-1
    k = 9000*((1+i)**36-1)/i
    return k


def esas_b01_004():
    lam = 343/120
    k = lam/4
    return k


def esas_b01_005():
    F = 3500*9.81*0.08
    k = (F+900)*12.5/1000
    return k


def esas_b01_006():
    k = 2*1.005*30
    return k


def esas_b01_010():
    g = 0b11010; b = g
    for s in (1,2,3,4): b ^= g >> s
    k = b
    c = 0; up = 0
    for i in range(5):
        c ^= (g >> i) & 1; up += c << i
    return k


def esas_b01_011():
    k = 480000*0.75**2*0.25
    return k


def esas_b01_012():
    k = 100*0.02/0.98*365/35
    return k


def esas_b01_013():
    H = 85*0.92
    k = 2e6/(0.86*9810*H)
    return k


def esas_b01_018():
    AE = 400*70000
    k = (28000*1500+10000*1000)/AE
    return k


def esas_b01_021():
    k = 20*6**(log(0.9)/log(2))
    return k


def esas_b01_022():
    k = 15*14+20
    return k


def esas_b01_023():
    A = 500000*0.01/(1-1.01**-36)
    bal = lambda m: A*(1-1.01**-(36-m))/0.01
    k = 0.01*bal(12)
    return k


def esas_b01_024():
    k = 160*pi*14*6/1000
    return k


def esas_b01_025():
    k = ceil((155000+45000)/3500)
    return k


def esas_b01_027():
    k = 2400*11/9600
    return k


def esas_b01_028():
    PA = (1-1.1**-6)/0.1
    PG = (PA - 6*1.1**-6)/0.1
    k = 250000*PA-30000*PG
    return k


def esas_b01_030():
    k = 180*0.7**2*1.2**2
    return k


def esas_b01_032():
    a = 12*9.81/(12+0.60/0.2**2)
    k = 12*(9.81-a)
    return k


def esas_b01_033():
    k = 25*2.4**2
    return k


def esas_b01_039():
    k = 60*40*3600*2.016/(2*96485)
    return k


def esas_b01_041():
    n = 8.0*5*3600/(2*96485)
    k = 24*n*24.5
    return k


def esas_b01_043():
    Q1 = 2.5*pi*0.05**2/4
    k = (0.012-Q1)/(pi*0.065**2/4)
    return k


def esas_b01_044():
    k = 2.4e6/300000
    return k


def esas_b01_045():
    TH, TL = 328.15, 301.15
    k = 9/(0.45*TH/(TH-TL))
    return k


def esas_b01_049():
    k = 0.9/(1+sqrt(9/4))
    return k
