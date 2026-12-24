"""Answer checks for b01-eeps-a."""
from math import sqrt, pi, log, log10, exp, sin, cos, tan, asin, acos, atan, atan2, radians, degrees, floor, ceil
import cmath

from netlist import par, polar, solve


def eeps_b01_001():
    # speed where the rotor frequency of machine 1 equals what machine 2 needs: f2 = 60 - N*6/120 = N*4/120
    return 60/((6+4)/120)


def eeps_b01_002():
    return 1/complex(0.1,0.5) + 1/0.8j + 0.15j + 0.25j


def eeps_b01_003():
    d=asin(1.0*0.5)
    S_r = polar(1,0)*((polar(1,degrees(d))-1)/0.5j).conjugate()
    return 0.6 - S_r.imag


def eeps_b01_004():
    v,i=solve([('V','a',0,20),('R','a','x',4),('R','x',0,10),('G',0,'x',0.2,'a','x')])
    return v['x']


def eeps_b01_005():
    out = 400e3*0.86*0.89
    return 400e3*2.50/out


def eeps_b01_006():
    ie_per_volt = 1/(25e-3/1.3e-3 + 270)
    return ie_per_volt*3300


def eeps_b01_007():
    def side(r): return 8*0.60*(4e-7*pi*50/(2*pi*r))
    return (side(0.020)-side(0.070))*1e6


def eeps_b01_008():
    const = 250*5.0 - 4.0**2*0.25
    inp = 250*40
    return (inp - const - (40-1.0)**2*0.25)/inp*100


def eeps_b01_009():
    def rk(v,dt,vs,r,T):
        n=20000; h=T/n
        for _ in range(n):
            k1=(vs-v)/(r*100e-6); k2=(vs-v-h*k1/2)/(r*100e-6); v+=h*k2
        return v
    return rk(rk(0,0,12,10e3,1.0),0,0,30e3,2.0)


def eeps_b01_010():
    x=4
    # place the load current at angle -phi and solve |4 + 7e^(-j phi)| = 10
    lo,hi=0.0,pi
    for _ in range(100):
        m=(lo+hi)/2
        if abs(4+7*cmath.exp(-1j*m))>10: lo=m
        else: hi=m
    return cos(lo)


def eeps_b01_011():
    k=1/(4*pi*8.854e-12)
    V=12e-9/(0.06/k+0.02/k)
    return V/0.02/1000


def eeps_b01_014():
    i,t,h=0.0,0.0,1e-9*100
    while i<0.040:
        i+=h*(100-20*i)/0.5; t+=h
    return t*1e6


def eeps_b01_015():
    E=lambda n: 0.5*2.5*(n*pi/30)**2
    return (E(1530)-E(1470))/1.2


def eeps_b01_016():
    a = 2*1.5+0.5
    b = 2*1.0+0.5
    return a-b


def eeps_b01_017():
    v,i=solve([('V','g',0,1+0j),('R','g','f',0.20j),('R','f','l',0.10j),('V','l',0,0+0j),('V','m',0,1+0j),('R','m','f',0.25j)]) if False else solve([('V','g',0,1+0j),('R','g','l',0.30j),('V','l',0,0+0j),('V','m',0,1+0j),('R','m','l',0.25j)])
    return abs(i[2]+0) if False else abs(i[1]+i[4])


def eeps_b01_019():
    w=1/sqrt(20e-3*0.5e-6)
    v,i=solve([('I',0,'a',4e-3+0j),('R','a',0,5000),('R','a',0,1j*w*20e-3),('R','a',0,-1j/(w*0.5e-6))])
    return abs(i[3])*1000


def eeps_b01_020():
    target = 1500/3**2
    return target*5**2/(3/5)


def eeps_b01_021():
    kn = 500/5
    return (kn*3.80 - 400)/400*100


def eeps_b01_022():
    cost=lambda a: 200*a+0.5*a*a+300*(600-a)+0.25*(600-a)**2
    return cost(300)-min(cost(k/30) for k in range(0,18001))


def eeps_b01_023():
    a=polar(1,120)
    Ib=5.0; Ic=-5.0
    return abs((a*Ib+a*a*Ic)/3)


def eeps_b01_024():
    s = polar(100, degrees(acos(0.8))) + 50
    return abs(s)


def eeps_b01_025():
    w=2*pi*60
    z2=-1j/(w*100e-12); z3=300.0; z4=1/(1/318.0+1j*w*0.5e-6)
    zx=z2*z3/z4   # balance: zx/z2 = z3/z4
    return zx.real/abs(zx.imag)
