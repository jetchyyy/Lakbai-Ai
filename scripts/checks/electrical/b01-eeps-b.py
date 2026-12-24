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
    d1, d2, r1, v = 1.0, 0.5, 5.0, 1.0
    a1, a2 = pi * d1**2 / 4, pi * d2**2 / 4
    rho = r1 * a1 / (v / a1)
    return rho * (v / a2) / a2


def eeps_b01_064():
    r, D, m, delta = 1.0, 300.0, 0.85, 0.95
    return sqrt(3) * 21.1 * m * delta * r * log(D / r)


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
    A, B, V = polar(0.95, 2), polar(100, 75), 220.0
    def p(d):
        Vs = polar(V, d)
        Vr = V
        I = (Vs - A * Vr) / B
        return (Vr * I.conjugate()).real
    return max(p(k / 100) for k in range(18000))


def eeps_b01_073():
    return polar(1,0)+polar(5,-30-120)+polar(2,45+120)


def eeps_b01_074():
    n=200000
    return sum(max(50*sin(2*pi*k/n)-25,0)/5 for k in range(n))/n


def eeps_b01_075():
    v,i=solve([('V','o',0,13),('R','o','p',47e3),('R','p',0,10e3)])
    return 2*v['p']


def eeps_b01_076():
    J=120/(pi*0.004**2)
    return 4e-7*pi*J*pi*0.002**2/(2*pi*0.002)*1000


def eeps_b01_077():
    # linearised swing equation (2H/ws) d2x + Ps x = 0
    ws=2*pi*60
    Ps=(1.8*sin(asin(0.5)+1e-6)-0.9)/1e-6
    return sqrt(Ps*ws/(2*5.0))/(2*pi)


def eeps_b01_078():
    v,i=solve([('V','s',0,230+0j),('R','s','a',6),('R','a',0,8j),('R','s','b',5),('R','b',0,-12j)])
    return abs(v['a']-v['b'])


def eeps_b01_079():
    # equal frequency drop: dP = rating/(droop*60) * df
    ka=200/2.4; kb=300/3.0
    return 100*ka/(ka+kb)


def eeps_b01_082():
    P, hours, volts, depth, eff = 600, 2, 24, 0.80, 0.90
    drawn_wh = P * hours / eff
    return drawn_wh / volts / depth


def eeps_b01_084():
    a=polar(1,120)
    i=1/(0.5j)
    v0=-i*0.1j; v1=1-i*0.2j; v2=-i*0.2j
    return abs(v0+a*a*v1+a*v2)


def eeps_b01_085():
    a=polar(1,-120)
    Van=400/sqrt(3); Vbc=Van*(a-a.conjugate())
    Ia=polar(20,-degrees(acos(0.8)))
    return abs((Vbc*Ia.conjugate()).real)


def eeps_b01_086():
    L=[-2,-3,-4]
    delta=1-sum(L)+L[0]*L[1]
    return 20/delta


def eeps_b01_089():
    ih=20e6/(sqrt(3)*69e3)/40
    il=20e6/(sqrt(3)*13.8e3)/300
    return abs(il*sqrt(3)-ih)


def eeps_b01_090():
    ratio_I=5.5
    # T is proportional to I^2 R2 / s
    return ratio_I**2*(1/1.0)/(1/0.04)


def eeps_b01_091():
    # nodal equations at b and c
    vb,vc=None,None
    vb=(30/5-2)/(1/5+1/10)
    return vb/10


def eeps_b01_092():
    z=96/4.35; r=190/4.35**2; x=sqrt(z*z-r*r)
    i=10000/2300
    return i*(r*0.8+x*0.6)/2300*100


def eeps_b01_093():
    P, eta, share, c, rise = 100e3, 0.36, 0.85, 4.187, 8
    heat_in = P / eta
    return share * (heat_in - P) / (c * rise)


def eeps_b01_094():
    T=1/500
    va=117+30*0.5
    return va/220*T*1000


def eeps_b01_095():
    best=0
    for r in range(1,100000):
        R=r/100
        if (14-9.1)/R - 9.1/910 >= 0.010-1e-12: best=R
    return best


def eeps_b01_096():
    ifl=150e3/(sqrt(3)*230)
    return (ifl/0.02+4*100)/1000


def eeps_b01_097():
    C=(0.95*0.95-1)/60j
    M=[[0.95,60j],[C,0.95]]
    return (M[0][0]*M[0][0]+M[0][1]*M[1][0]).real


def eeps_b01_099():
    energy=70*0.60*8760
    return energy/(4*25*8760)


def eeps_b01_100():
    L1, L2, I0 = 0.20, 0.30, 10.0
    I = L1 * I0 / (L1 + L2)
    return 0.5 * L1 * I0**2 - 0.5 * (L1 + L2) * I**2
