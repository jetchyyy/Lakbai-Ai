"""Answer checks for b03-eeps-b."""
from math import sqrt, pi, log, log10, exp, sin, cos, tan, asin, acos, atan, atan2, radians, degrees, floor, ceil
import cmath

from netlist import par, polar, solve


def eeps_b03_051():
    def q_from_line(v2):
        I=(1.05-v2)/0.2j
        return (v2*I.conjugate()).imag
    # load Q equals what the line delivered at 0.95
    return q_from_line(0.95)-q_from_line(1.00)


def eeps_b03_052():
    dI=(48-12)*0.25/50e3/100e-6
    # charge above average is a triangle of height dI/2 and base T/2
    q=0.5*(dI/2)*(1/50e3/2)
    return q/100e-6*1000


def eeps_b03_053():
    e=240-40*0.5
    i=e/3.0
    return e*i/(1000*2*pi/60)


def eeps_b03_054():
    # integrate the field of the induced surface charge at the charge
    q,h=2e-6,0.05
    n=200000; F=0
    for k in range(n):
        t=(k+0.5)*(pi/2)/n
        r=h*tan(t); dr=h/cos(t)**2*(pi/2)/n
        d=sqrt(r*r+h*h)
        sig=q*h/(2*pi*d**3)
        F+=sig*2*pi*r*dr*q*h/(4*pi*8.854e-12*d**3)
    return F


def eeps_b03_055():
    R=4.0
    for _ in range(100): R=2+4*R/(4+R)
    return R


def eeps_b03_056():
    lo,hi=0.0,pi/2
    for _ in range(100):
        m=(lo+hi)/2
        if 2.0*0.8*sin(m)<1.0: lo=m
        else: hi=m
    return degrees(lo)


def eeps_b03_057():
    n=20000; flux=0
    for k in range(n):
        r=0.004+(k+0.5)*0.008/n
        flux+=4e-7*pi/(2*pi*r)*0.008/n
    return flux*1000*1e3


def eeps_b03_058():
    n=100000; T=2*pi/1000; s=0
    for k in range(n):
        t=k*T/n; x=0
        for V,w in ((20,1000),(12,3000)):
            Z=6+1j*w*0.008
            x+=V*sqrt(2)*sin(w*t-cmath.phase(Z))/abs(Z)
        s+=x*x
    return sqrt(s/n)


def eeps_b03_059():
    r=2*40*7.4/1000
    return 5**2*r+2.5


def eeps_b03_060():
    n=10000; T=2*pi/377; p=0
    for k in range(n):
        t=k*T/n
        e=pi*0.05**2*0.20*377*cos(377*t)
        p+=e*e/2e-3
    return p/n


def eeps_b03_061():
    # current in 12 ohm is linear in E
    def i(E):
        v,_=solve([('V','a',0,24),('R','a','x',4),('R','x',0,12),('R','x','b',6),('V','b',0,E)])
        return v['x']/12
    return (2.5-i(0))/(i(1)-i(0))


def eeps_b03_062():
    s=25*6.0e3
    return s/3/(460/sqrt(3))


def eeps_b03_063():
    x_source=1/(1000/100+1500/100)
    return 100/(x_source+0.10)


def eeps_b03_064():
    return (110/75-1)*100


def eeps_b03_065():
    n=10000; dx=500/n
    # current from the left end is half the total by symmetry
    v=250.0; i=250.0
    for k in range(n//2):
        v-=i*0.0002*dx; i-=1.0*dx
    return 250-v


def eeps_b03_067():
    C=pi*8.854e-12/log(4/0.015)
    return 1/(3e8*C)


def eeps_b03_068():
    return float(ceil(2000/(1+2000*0.05**2)))


def eeps_b03_069():
    return float(ceil(135*5/100))


def eeps_b03_070():
    kp=0.6*20; ti=4/2
    return kp/ti


def eeps_b03_071():
    re=25e-3/2e-3
    # apply 1 V at the emitter with the source zeroed
    ie_dev=1/(re+5000/101)
    return 1/(ie_dev+1/2000)


def eeps_b03_072():
    y=1/(8+6j)+1/(-25j)
    return -y.imag


def eeps_b03_073():
    Z=(0.05+0.5j)*400; Y=3.3e-6j*400
    x=Z*Y
    term=1; s=1
    for k in range(1,12):
        term*=x/((2*k)*(2*k+1)); s+=term
    return abs(Z*s)


def eeps_b03_074():
    best=max((k/1000 for k in range(1000,30000)),key=lambda a: a*a*10/abs(600+800j+a*a*10)**2)
    return best


def eeps_b03_075():
    energy_from_battery=3000*2/0.90
    usable=energy_from_battery/0.80
    return usable/48


def eeps_b03_076():
    # source transformation: two Thevenin branches in one loop
    return (5*6 + 2*12)/(6+4+12)


def eeps_b03_077():
    r2=4**2+3**2; c=4/sqrt(r2)
    return 5000*c*c/r2


def eeps_b03_078():
    v,i=solve([('V','s',0,10+0j),('R','s','x',4),('F',0,'x',2,1),('R','x',0,-8j)])
    return complex(v['x'])


def eeps_b03_079():
    lo,hi=1e-6,0.2
    for _ in range(100):
        m=(lo+hi)/2
        if 2*m*0.2/(m*m+0.04)<1/2.5: lo=m
        else: hi=m
    return lo


def eeps_b03_080():
    # current x flows A to B, then x-100 B to C, and 200-x flows A to C
    x=(0.1*100+0.2*200)/0.4
    return 0.2*(200-x)


def eeps_b03_081():
    # apply 1 V at bus 1 with bus 2 shorted: ideal a:1 then the admittance
    v2side=1/1.05
    i_series=v2side*(-10j)
    return i_series/1.05


def eeps_b03_083():
    return 30 + 6.15e-3/41e-6


def eeps_b03_084():
    i=lambda pf: 10e6/(sqrt(3)*33e3*pf)
    return 3*4*(i(0.70)**2-i(0.95)**2)/1000


def eeps_b03_085():
    z0=sqrt(1.2e-3/9.6e-9)
    return (2*z0-z0)/(2*z0+z0)


def eeps_b03_086():
    n=200000; b=0
    for k in range(n):
        t=2*pi*(k+0.5)/n
        v=300 if pi/6<t<5*pi/6 else (-300 if 7*pi/6<t<11*pi/6 else 0)
        b+=v*sin(t)
    return 2*b/n/sqrt(2)


def eeps_b03_087():
    k=(220-20*0.5)/(1500*1.0)   # flux 1 at 220 V
    flux=0.5
    ia=20*1.0/flux
    return (110-ia*0.5)/(k*flux)


def eeps_b03_088():
    n=100000; e=0
    for k in range(n):
        r=0.05+(k+0.5)*0.20/n
        e+=4e-7*pi*100/(2*pi*r)*20*0.20/n
    return e*1000


def eeps_b03_089():
    return abs(polar(10,0)+polar(10,-120-30)+polar(10,120-60))


def eeps_b03_090():
    v,i=solve([('R','t',0,6000),('R','m',0,3000),('R','t','n',4000),('R','m','n',12000),('R','t','m',1e-9),('I',0,'x',0)]) if False else (None,None)
    # source shorted: its two terminals become one node 0; inject 1 A between the capacitor nodes
    v,i=solve([('R',0,'p',6000),('R','p',0,3000),('R',0,'q',4000),('R','q',0,12000),('I','q','p',1.0)])
    return (v['p']-v['q'])*10e-6*1000


def eeps_b03_091():
    def mag(w): 
        G=9/(0.5j*w+1); return abs(G/(1+G))
    lo,hi=0.0,1000.0
    for _ in range(100):
        m=(lo+hi)/2
        if mag(m)>mag(0)/sqrt(2): lo=m
        else: hi=m
    return lo


def eeps_b03_092():
    i,W,h=0.0,0.0,1e-6
    for _ in range(200000):
        W+=50*i*h; i+=h*(50-10*i)/2
    return W


def eeps_b03_095():
    x1=0.15+0.10+0.20
    x0=0.10+0.60
    return 3/(2*x1+x0)


def eeps_b03_096():
    wm=2*pi*5000
    return sqrt(1-0.6**2)/(wm*0.6)*1e6


def eeps_b03_097():
    c1,c2=200e-12*5,200e-12
    dU=0.5*(c2-c1)*1000**2
    source=1000*(c2-c1)*1000
    return (dU-source)*1e6


def eeps_b03_098():
    volume=6*24*3600
    q=volume/(6*3600)
    return q*1000*9.81*150*0.86/1e6


def eeps_b03_099():
    return sqrt(100**2-60**2)-sqrt(100**2-80**2)


def eeps_b03_100():
    billing=400*0.90/0.75
    return 60000*8+billing*900
