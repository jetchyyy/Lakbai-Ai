"""Answer checks for b02-esas-a."""
from math import *


def esas_b02_003():
    A1 = 1e6*0.1/(1-1.1**-5)
    B = A1*(1-1.1**-3)/0.1
    AP = 0.14/(1-1.14**-3)
    k = B*AP
    return k


def esas_b02_004():
    V = (12.6/0.1+12/0.2)/(10+5+1/3)
    I2 = (12-V)/0.2
    k = I2
    return k


def esas_b02_006():
    from itertools import combinations, product
    ones = {0,1,2,5,8,9,10,14}
    cubes = [c for c in product('01-', repeat=4)]
    cells = lambda c: {m for m in range(16) if all(x=='-' or x==format(m,'04b')[i] for i,x in enumerate(c))}
    imp = [cells(c) for c in cubes if cells(c) <= ones]
    primes = [p for p in imp if not any(p < q for q in imp)]
    k = sum(any(sum(m in q for q in primes)==1 for m in p) for p in primes)
    return k


def esas_b02_008():
    k = 0.5*165*(48**2-36**2)/1000
    return k


def esas_b02_009():
    a = (1-1.1**-4)/0.1; b = (1-1.1**-6)/0.1
    k = 60000*a+90000*b*1.1**-4
    return k


def esas_b02_012():
    Q_w = 2*4.19*40
    k = (Q_w-0.5*2.1*10-0.5*334)/(2.5*4.19)
    return k


def esas_b02_014():
    m = 45/15
    k = 120*(1+m)
    return k


def esas_b02_015():
    k = (47-106) % 256
    return k


def esas_b02_016():
    vy = sqrt(2*9.81*11)
    k = hypot(4,vy)
    return k


def esas_b02_021():
    dyn = 1000*9.81*3/1000
    k = -(9.81*1.5+dyn)
    return k


def esas_b02_030():
    A = 200000*1.08**3
    k = (A+100000)*1.1**3
    return k


def esas_b02_037():
    E = 0.5*1800*0.15**2
    k = E/(0.3*4*9.81)
    return k


def esas_b02_038():
    vt2 = 49-4*9.81*0.8
    k = 2*vt2/0.8-19.62
    return k


def esas_b02_042():
    def C(n): return 1 if n<2 else 1+C(n-1)+C(n-2)
    k = C(5)
    return k


def esas_b02_045():
    k = 45000**2*2/(2*300e-6*200e9)
    return k


def esas_b02_046():
    k = 200000*(1-1.21**-4)/0.21
    return k


def esas_b02_047():
    AP = 0.12/(1-1.12**-5)
    k = (600000-150000*1.12**-5)*AP
    return k


def esas_b02_001():
    return 15.6*(24/30)**3


def esas_b02_010():
    mem = (0x3A7F19C4).to_bytes(4, 'little')
    v = int.from_bytes(mem[1:3], 'little')
    return v


def esas_b02_013():
    return 75000/(2*0.707*6.0*90)


def esas_b02_017():
    return degrees(asin(2*546e-9*600e3))


def esas_b02_025():
    r, rc, k = 18, 2.0, 1.4
    return 100*(1 - (rc**k - 1)/(k*(rc - 1))/r**(k - 1))


def esas_b02_031():
    angel = 2/(8 + 2)
    fund = 10/40
    return 100*(1 - angel)*(1 - fund)


def esas_b02_033():
    return 250000*0.80*0.90*0.95


def esas_b02_036():
    e = 30000/(240*69e3 + 40*200e3)
    return 200e3*e


def esas_b02_048():
    return 12*9 + 30


def esas_b02_049():
    T1, T2 = 300, 400
    m1, m2 = 800*0.5/T1, 200*1.5/T2
    return (m1*T1 + m2*T2)/(m1 + m2) - 273
