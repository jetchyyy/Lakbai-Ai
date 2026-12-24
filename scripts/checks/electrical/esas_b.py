"""Answer checks for esas-b."""
from math import *


def esas_102():
    bits = int('11100110', 2)
    return bits - 2**8


def esas_106():
    bcd = '01111001'
    return int(bcd[:4], 2)*10 + int(bcd[4:], 2)


def esas_109():
    space = 2**20
    chip = 64*1024
    return space//chip


def esas_113():
    n = 0
    while 2**n < 600:
        n += 1
    return n


def esas_114():
    period_ns = 12+12+12+12+8
    return 1e3/period_ns


def esas_115():
    f = 1e6
    for m in (10, 16, 2):
        f /= m
    return f/1000


def esas_125():
    s = 0
    for k in range(1, 6):
        s += k*k
    return s


def esas_126():
    vals = {0: 1, 1: 1}
    for n in range(2, 6):
        vals[n] = vals[n-1] + 2*vals[n-2]
    return vals[5]


def esas_127():
    n, c = 90, 0
    while n > 1:
        n //= 2
        c += 1
    return c


def esas_133():
    total = 0
    for ch in '2F5':
        total = total*16 + '0123456789ABCDEF'.index(ch)
    return total


def esas_134():
    levels = 2**10
    return 5.00/levels*1000


def esas_135():
    cycle = 1/16e6
    return 400*250*4*cycle*1000


def esas_136():
    period = 16e6/20e3
    return 100*280/period


def esas_141():
    words = 2**16
    bytes_each = 8//8
    return words*bytes_each/1024


def esas_142():
    T = 10 + 2*5 + 3
    return 1000/T


def esas_145():
    stress = 2500/50
    strain = stress/117000
    return strain*40000


def esas_146():
    free = 17e-6*50*2000
    force = free*115000*200/2000
    return force/1000


def esas_147():
    area = 2*pi*10**2/4
    return 12000/area


def esas_148():
    T = 30e3*60/(2*pi*1150)
    J = pi*0.040**4/32
    return T*0.020/J/1e6


def esas_149():
    T = 45000/(2*pi*870/60)*1000
    return (T*16/pi/40)**(1.0/3)


def esas_150():
    J = pi/32*(60**4 - 40**4)
    rad = 800*1000*1200/(80000*J)
    return rad*180/pi


def esas_151():
    M = 4000*9000
    I = pi*280**4/64
    return M*140/I


def esas_152():
    return 1.5*600/(2*6.0)


def esas_153():
    allowable = 320/3.2
    return allowable*pi*20**2/4/1000


def esas_154():
    axial = 1.2/1500
    lateral = 0.33*axial
    return lateral*25


def esas_155():
    strain = 20e3/(240*70e3 + 40*200e3)
    return strain*200e3*40/1000


def esas_156():
    area = pi/4*60**2 - pi/4*20**2
    return 90000/area


def esas_159():
    R = 1800
    M = R*0.60*1000
    I = 90*110**3/12
    return M*55/I


def esas_161():
    return 15.0*(57+273)/(27+273)


def esas_162():
    density = 101/(0.287*(25+273))
    return density*0.8


def esas_163():
    du1 = 50 - 32
    du2 = 0 + 12
    return du1 + du2


def esas_164():
    eta = (527-27)/(527+273)
    return 1.0/eta


def esas_165():
    w = 14/3.2
    return 14 + w


def esas_166():
    p1, v1, p2, n = 800, 0.05, 200, 1.3
    v2 = v1*(p1/p2)**(1/n)
    return (p1*v1 - p2*v2)/(n - 1)


def esas_167():
    return 100*(1*3600)/9000


def esas_168():
    p2 = 100*8**1.4
    return 300*p2*(1/8)/100


def esas_169():
    n = 20000
    dv = (0.06-0.02)/n
    return sum(600*0.02/(0.02+(i+0.5)*dv)*dv for i in range(n))


def esas_170():
    return 9.0/4.186/(36-28)


def esas_171():
    R = 0.025/(0.04*2)
    return (45-25)/R


def esas_176():
    T2_over_T1 = 9**0.4
    return 100*(1 - 1/T2_over_T1)
