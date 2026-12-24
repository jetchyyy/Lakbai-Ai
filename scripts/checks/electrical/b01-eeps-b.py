"""Answer checks for b01-eeps-b."""
from math import sqrt, pi, log, log10, exp, sin, cos, tan, asin, acos, atan, atan2, radians, degrees, floor, ceil
import cmath

from netlist import par, polar, solve


def eeps_b01_051():
    allowed = 0.02*230
    per_metre = 30*(2*4.3/1000)
    return allowed/per_metre


def eeps_b01_052():
    f_r = 90/60
    s = f_r/60
    return s*45


def eeps_b01_053():
    total=100*1/(10-1)
    # at range B: R1 is the shunt; meter branch is Rm + R2
    r1=0.0
    lo,hi=0.0,total
    for _ in range(100):
        m=(lo+hi)/2
        meter=100*m/(m+100+(total-m))
        if meter>1: hi=m
        else: lo=m
    return lo


def eeps_b01_054():
    B=1/0.25
    f=lambda d: B*sin(d) - (-0.8)
    h=1e-6
    d=radians(30)
    d-=f(d)/((f(d+h)-f(d-h))/(2*h))
    return degrees(d)


def eeps_b01_055():
    cond=10**2*0.08
    energy=300*15*100e-9/2 + 300*15*150e-9/2
    return cond+energy*20e3


def eeps_b01_057():
    m=polar(6,-65)
    t=lambda a: (m.conjugate()*a).imag
    return t(polar(4,25))/t(polar(4,-25))


def eeps_b01_058():
    n=10000; fx=fy=0
    for k in range(n):
        th=pi*(k+0.5)/n; dl=0.15*pi/n
        tx,ty=-sin(th),cos(th)
        fx+=40*dl*ty*0.25; fy-=40*dl*tx*0.25
    return sqrt(fx*fx+fy*fy)


def eeps_b01_059():
    p=12*0.6+10*0.8
    q=12*0.8-10*0.6
    return sqrt(p*p+q*q)*1000/(sqrt(3)*400)


def eeps_b01_061():
    r=350*(1+2.0*800e-6)
    return (10*r/(r+350) - 5)*1000


def eeps_b01_062():
    k_phi=(220-40*0.5)/(800*40)        # E = k * I_field * N
    T=40*40
    I2=sqrt(T/0.5)                      # field current is half the line current
    E=220-I2*(0.2+0.15)
    return E/(k_phi*I2/2)


def eeps_b01_063():
    v,i=solve([('V','a',0,48),('R','a','n',4),('V','b',0,36),('R','b','n',6),('V','c',0,-12),('R','c','n',12),('R','n',0,8)])
    return v['n']


def eeps_b01_064():
    ip = 100e6/(sqrt(3)*132e3)
    v_sec = 132e3/sqrt(3)*(110/132e3)
    return v_sec/(ip/600)


def eeps_b01_065():
    # eight identical cubes share the corner and enclose the whole charge
    cubes = 2**3
    return 24/cubes


def eeps_b01_066():
    return 144*115/100


def eeps_b01_067():
    xg=0.15*(100/25)
    x=par(xg,xg)+0.10*(100/50)
    return 100/x


def eeps_b01_068():
    md=1000
    energy=md*0.50*8760
    total=36000*md+4.0*energy
    return total/energy


def eeps_b01_069():
    v=[x for x in range(0,30) for y in range(0,30) for z in range(0,30) if x+y==14 and y+z==18 and z+x==20]
    return float(v[0])


def eeps_b01_070():
    best=0
    for k in range(-20000,20001):
        x=k/100
        i=abs(50/(20+30j+50+1j*x))
        best=max(best,i*i*50)
    return best


def eeps_b01_071():
    return abs(polar(8,0)+polar(9,-90)+polar(3,90))


def eeps_b01_072():
    bl = 2*pi*60*400e3/3e8
    A = cmath.cosh(1j*bl)
    return 345/abs(A)


def eeps_b01_073():
    return polar(1,0)+polar(5,-30-120)+polar(2,45+120)


def eeps_b01_074():
    n=200000
    return sum(max(50*sin(2*pi*k/n)-25,0)/5 for k in range(n))/n


def eeps_b01_075():
    v,i=solve([('V','o',0,13),('R','o','p',47e3),('R','p',0,10e3)])
    return 2*v['p']
