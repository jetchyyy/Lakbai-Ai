"""Answer checks for b02-eeps-b."""
from math import sqrt, pi, log, log10, exp, sin, cos, tan, asin, acos, atan, atan2, radians, degrees, floor, ceil
import cmath

from netlist import par, polar, solve


def eeps_b02_051():
    pc_loss=100**2/1000
    return 250-pc_loss


def eeps_b02_052():
    # solve node 3 from 0 = Y31 V1 + Y33 V3 with V1 = 1, others shorted
    V3=-(4j*1)/(-12j)
    return -8j*1+4j*V3


def eeps_b02_053():
    v=40e3/0.20
    w=1.602e-19*0.20/1.673e-27
    return v/w*1000


def eeps_b02_054():
    ir=(1.05-1.00)/2e3
    return ir*(10e3+2e3+10e3)


def eeps_b02_055():
    V=400/sqrt(3)
    i1=V/((18+24j)/3); i2=V/10
    return abs(i1+i2)


def eeps_b02_056():
    s=polar(100,degrees(acos(0.6)))-100j
    return abs(s)*1000/(sqrt(3)*400)


def eeps_b02_057():
    lo,hi=0.0,8760.0
    for _ in range(100):
        m=(lo+hi)/2
        if 12000+2.0*m > 3000+6.5*m: lo=m
        else: hi=m
    return lo


def eeps_b02_058():
    n=60000; s=0
    def leg(t): return 600 if sin(t)>0 else 0
    for k in range(n):
        t=2*pi*(k+0.5)/n
        s+=(leg(t)-leg(t-2*pi/3))*sin(t+pi/6)
    peak=2*s/n
    return peak/sqrt(2)


def eeps_b02_059():
    spot=180*350
    group=200*160+30*350
    return spot-group


def eeps_b02_060():
    df=0.0
    for _ in range(20000):
        df+=0.001*(-0.10-df/0.050-1.0*df)
    return -df*60


def eeps_b02_061():
    n=4000
    return sqrt(sum((12 if (k+0.5)*4/n<1 else -4)**2 for k in range(n))/n)


def eeps_b02_062():
    v,i=solve([('V','a',0,24),('R','a','b',2),('V','c','b',6),('R','c','p',3),('R','p',0,5)])
    return v['p']


def eeps_b02_063():
    parts=[('V','s',0,300),('R','s','a',100/0.035),('R','a','b',100/0.015),('R','b',0,100/0.005),('I','a',0,0.020),('I','b',0,0.010)]
    v,i=solve(parts)
    return (v['a']-v['b'])/i[2]/1000


def eeps_b02_064():
    poles=[0,-4,-6,-10]; zeros=[]
    return (sum(poles)-sum(zeros))/(len(poles)-len(zeros))


def eeps_b02_065():
    lo,hi=0.0,100.0
    for _ in range(60):
        d=(lo+hi)/2
        lag=((100-d)-d)/0.290
        lo,hi=(d,hi) if lag>80 else (lo,d)
    return (lo+hi)/2


def eeps_b02_066():
    v,i=solve([('V','a',0,250),('R','a','t',0.10),('V','b',0,245),('R','b','t',0.08),('I','t',0,200)])
    return (250-v['t'])/0.10


def eeps_b02_068():
    k=3/6
    return 1.8*k*k


def eeps_b02_069():
    return sqrt(1.0**2+(0.8*0.75)**2)


def eeps_b02_070():
    y,a=-10j,1.05
    v1,v2=1.0,0.0
    i_secondary=(v1/a-v2)*y
    return i_secondary/a


def eeps_b02_071():
    load=11.5e3/230
    floor=60 if 11.5>=10 else 0
    return float(max(load,floor))


def eeps_b02_072():
    n=200000; V=0
    for k in range(n):
        r=0.01+(k+0.5)*0.03/n
        er=3 if r<0.02 else 6
        V+=1/(4*pi*8.854e-12*er*r*r)*0.03/n
    return 1/V*1e12


def eeps_b02_073():
    # wires at (0,0) and (0.05,0); P at distances 3 cm and 4 cm
    x=(0.03**2-0.04**2+0.05**2)/(2*0.05); y=sqrt(0.03**2-x*x)
    bx=by=0
    for x0,I in ((0,45),(0.05,20)):
        dx,dy=x-x0,y; r2=dx*dx+dy*dy
        bx+=-4e-7*pi*I*dy/(2*pi*r2); by+=4e-7*pi*I*dx/(2*pi*r2)
    return sqrt(bx*bx+by*by)*1e6


def eeps_b02_074():
    lo,hi=0.0,180.0
    for _ in range(100):
        m=(lo+hi)/2
        v=sqrt(2)*400*6/(2*pi)*(sin(radians(m)+pi/6)-sin(radians(m)-pi/6))
        if v>-300: lo=m
        else: hi=m
    return lo


def eeps_b02_075():
    secondary=24000*5/1200
    return secondary*(0.5+0.8+0.2)*(1+10)


def eeps_b02_077():
    wire=(1.2+0.1j)*40/1000
    return 230/abs(0.01+0.02j+2*wire)/1000


def eeps_b02_078():
    demand=62.5/0.25
    return demand/400


def eeps_b02_079():
    # supernode x-y: y = x - 2x = -x
    lhs=1/3+1/6-1/4
    return (18/3)/lhs


def eeps_b02_080():
    n=100000
    w=[max(0.0,sin(2*pi*(k+0.5)/n)) for k in range(n)]
    rms=sqrt(sum(x*x for x in w)/n); av=sum(w)/n
    return 35*av/rms


def eeps_b02_081():
    return 0.5/100*23.45 + 2*0.01


def eeps_b02_082():
    pin=50*746/0.91
    return pin/0.86/460/sqrt(3)


def eeps_b02_083():
    n=10000; T=60/900
    ph=lambda t:250*0.35*0.012*cos(2*pi*t/T)
    h=1e-7
    return sqrt(sum(((ph(k*T/n+h)-ph(k*T/n-h))/(2*h))**2 for k in range(n))/n)


def eeps_b02_084():
    out=2000*0.5*0.8
    loss=40+90*(0.5)**2
    return out/(out+loss)*100


def eeps_b02_086():
    n,a,b=100000,0.005,0.015
    dr=(b-a)/n
    return sum(1e12*dr/(2*pi*(a+(k+0.5)*dr)*1000) for k in range(n))/1e6


def eeps_b02_087():
    w=next(x for x in [sqrt(3)] if abs(((1j*x+1)**3).imag)<1e-9)
    ku=-((1j*w+1)**3).real
    tu=2*pi/w
    return 0.6*ku/(tu/2)


def eeps_b02_090():
    p1=1.2/(0.3+0.6*0.6/1.2); p2=1.2/(0.3+0.6)
    return p1-p2


def eeps_b02_091():
    best=0
    for k in range(1,200000):
        R=k/1000
        p=(100/(5+R))**2*R
        if abs(p-375)<0.05: best=max(best,R/(R+5)*100)
    return best


def eeps_b02_092():
    total=lambda rc,dt: rc*(1+0.0040*dt)+(900-rc)*(1-0.0005*dt)
    lo,hi=0.0,900.0
    for _ in range(60):
        mid=(lo+hi)/2
        lo,hi=(mid,hi) if total(mid,50)<total(mid,0) else (lo,mid)
    return (lo+hi)/2


def eeps_b02_094():
    v,i=solve([('V','a',0,polar(1.02,5)),('V','b',0,1+0j),('R','a','b',0.05+0.10j)])
    return (1*i[2].conjugate()).real


def eeps_b02_095():
    # unit turns ratio per unit: winding current 3 pu flows in one delta winding, scaled by 1/sqrt(3) on the line base
    If=3.0
    winding_base_on_line=1/sqrt(3)
    return If*winding_base_on_line


def eeps_b02_096():
    I1=1.0; Ih=0.75*I1
    I=sqrt(I1**2+Ih**2)
    return 1*I1*0.95/(1*I)


def eeps_b02_097():
    def Z(w): return 1/(1/(8+1j*w*20e-3)+1j*w*50e-6)
    lo,hi=200.0,2000.0
    for _ in range(100):
        m=(lo+hi)/2
        if Z(m).imag>0: lo=m
        else: hi=m
    return Z(lo).real


def eeps_b02_098():
    lf=0.4
    return 120*(0.3*lf+0.7*lf*lf)*8760/1000


def eeps_b02_100():
    # integrate arc length of the parabola y = 4S x^2 / L^2
    n=100000; s=0
    for k in range(n):
        x=-150+(k+0.5)*300/n
        s+=sqrt(1+(8*8*x/300**2)**2)*300/n
    return s-300
