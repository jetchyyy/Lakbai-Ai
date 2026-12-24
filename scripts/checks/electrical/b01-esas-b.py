"""Answer checks for b01-esas-b."""
from math import *


def esas_b01_051():
    k = 80/(0.5+0.6+1.0)
    return k


def esas_b01_054():
    work_left=5000000-2000000
    money_left=5000000-2500000
    return work_left/money_left


def esas_b01_056():
    Td = 500*9.81*0.15
    k = Td/(30*0.8)
    return k


def esas_b01_058():
    k = 400*(1-0.0036*38)
    return k


def esas_b01_059():
    M = 9.81*(60*2+150*3)/1000
    k = M/(4*sin(radians(30)))
    return k


def esas_b01_060():
    k = 112000-40000*(1+0.12*8/12)
    return k


def esas_b01_062():
    import cmath
    k=cmath.sqrt(1j*2*pi*60*4*pi*1e-7/1.72e-8)
    return 1000/k.real


def esas_b01_064():
    AP = 0.09/(1-1.09**-7)
    k = (400000*1.09**-3+900000*1.09**-7)*AP
    return k


def esas_b01_066():
    k = 250*0.02
    return k


def esas_b01_067():
    price,book,rate=450000,300000,0.25
    gain=price-book
    return price-rate*gain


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
    for load in range(256):
        count,ticks=load,0
        while True:
            count=(count+1)%256; ticks+=1
            if count==0: break
        if ticks==200: return load


def esas_b01_080():
    flow=pi*0.0125**2*20
    momentum_in,momentum_out=1000*flow*20,0.0
    return momentum_in-momentum_out


def esas_b01_081():
    frame=sum(2.5e-3 for digit in range(4))
    return 1/frame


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
    k = 2*4-0.5*4
    return k


def esas_b01_091():
    k = 0.4*10*0.75+0.6*15
    return k


def esas_b01_095():
    PA = (1-1.1**-5)/0.1
    d = 500000-110000*PA
    k = d*1.1**5
    return k


def esas_b01_096():
    price=600.0
    for _ in range(200):
        price=600+0.40*price
    return price
