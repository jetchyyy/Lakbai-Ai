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


def esas_b02_065():
    k = 2*1000/400
    return k


def esas_b02_070():
    k = 4*10*log(4)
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


def esas_b02_087():
    k = 32*0.09*0.6*12/0.025**2/1000
    return k


def esas_b02_090():
    J = 0.5*600*0.02
    k = J/0.4-5
    return k


def esas_b02_094():
    k = ceil(100**2*50/(20**2*30))
    return k


def esas_b02_096():
    vx = 10-6*cos(radians(40)); vy = 6*sin(radians(40))
    k = hypot(vx,vy)
    return k


def esas_b02_064():
    m, h, k, g = 20, 0.50, 12000, 9.81
    return 1000*(m*g + sqrt((m*g)**2 + 2*k*m*g*h))/k


def esas_b02_066():
    F = 150000*(1.1**5 - 1)/0.1
    return 100*((F/500000)**(1/5) - 1)


def esas_b02_068():
    I = pi*50**4/64
    return pi**2*200000*I/2500**2/1000


def esas_b02_074():
    return 600/(1 - 0.40)


def esas_b02_086():
    T2s = 300*6**(0.4/1.4)
    return 300 + (T2s - 300)/0.82


def esas_b02_088():
    r, h, w, mu, g = 40, 1.2, 1.8, 0.70, 9.81
    return 3.6*min(sqrt(mu*g*r), sqrt(g*r*(w/2)/h))


def esas_b02_091():
    A = 800000*0.01/(1 - 1.01**-36)
    return 12*8000 + 36*A - 800000


def esas_b02_100():
    from itertools import combinations
    p = [(500, 120), (400, 100), (350, 95), (250, 55)]
    return 1000*max(sum(v for _, v in s) for n in range(5) for s in combinations(p, n) if sum(c for c, _ in s) <= 1000)
