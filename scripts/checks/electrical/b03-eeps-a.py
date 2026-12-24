"""Answer checks for b03-eeps-a."""
from math import sqrt, pi, log, log10, exp, sin, cos, tan, asin, acos, atan, atan2, radians, degrees, floor, ceil
import cmath

from netlist import par, polar, solve


def eeps_b03_001():
    def vc(f):
        w=2*pi*f
        return abs((-1j/(w*20e-6))/(20+1j*w*50e-3-1j/(w*20e-6)))
    return max((k/100 for k in range(5000,25000)),key=vc)


def eeps_b03_002():
    n=200000; al=radians(60); p=0
    for k in range(n):
        t=2*pi*(k+0.5)/n
        i=1 if al<=t<pi+al else -1
        p+=sqrt(2)*sin(t)*i
    return p/n/(1*1)


def eeps_b03_003():
    I=polar(230/10,-degrees(atan(6/8)))
    Vph=230+I*(0.3+0.4j)
    return abs(Vph)*sqrt(3)


def eeps_b03_004():
    P=lambda dm: 1.5*1.0/0.8*sin(radians(30+4*dm))
    h=1e-4
    return (P(h)-P(-h))/(2*h)


def eeps_b03_005():
    flow=55000*7.2/3600
    return float(ceil(flow/40))


def eeps_b03_006():
    def phase(f):
        w=2*pi*f; zs=15.9e3-1j/(w*1e-9); zp=1/(1/15.9e3+1j*w*1e-9)
        return cmath.phase(zp/(zs+zp))
    lo,hi=100.0,1e6
    for _ in range(100):
        m=sqrt(lo*hi)
        if phase(m)>0: lo=m
        else: hi=m
    return lo/1000


def eeps_b03_007():
    vload=1.0-0.20*0.60
    return 1.0/vload


def eeps_b03_008():
    n=1
    while 1.96*sqrt(0.5*0.5/n)>0.04: n+=1
    return float(n)


def eeps_b03_009():
    return 200+0.70*(320-200)


def eeps_b03_010():
    # Im part of the characteristic polynomial zero on the jw axis
    def p(w,K): s=1j*w; return s*(s+1)*(s+2)*(s+3)+K
    lo,hi=0.5,1.5
    for _ in range(100):
        m=(lo+hi)/2
        if p(m,0).imag>0: lo=m
        else: hi=m
    return -p(lo,0).real


def eeps_b03_011():
    w=2*pi*60
    # fault current from the three capacitances is 3wCV; the coil current is V/(wL)
    return 1/(w*3*w*2.0e-6)


def eeps_b03_012():
    e=240-50*0.4
    return (240+e)/100-0.4


def eeps_b03_013():
    df=100/(400+600)
    return 600*df


def eeps_b03_014():
    v,i=solve([('V','a',0,231+0j),('V','b',0,227+0j),('R','a','x',0.004+0.012j),('R','x','b',0.004+0.012j)])
    return abs(i[2])


def eeps_b03_015():
    n=20000; B=0
    for k in range(n):
        B+=4e-7*pi*12*(0.10*pi/n)/(4*pi*0.10**2)
    return B*1e6


def eeps_b03_018():
    Ia=1.0; Ib=1.5
    V=Ia*16+(Ia+Ib)*10
    return V/Ia


def eeps_b03_019():
    zb=13.8**2/50
    lo,hi=0.0,5.0
    for _ in range(100):
        m=(lo+hi)/2
        ilg=3/(0.2+0.2+0.08+3*m/zb); i3=1/0.2
        if ilg>i3: lo=m
        else: hi=m
    return lo


def eeps_b03_020():
    def W(g): 
        L=800**2*4e-7*pi*25e-4/(2*g)
        return 0.5*L*2.0**2
    h=1e-7
    return abs((W(2e-3+h)-W(2e-3-h))/(2*h))/1


def eeps_b03_021():
    i0=20/(10+30); vc=i0*30; h=1e-7
    i,v=i0,vc
    di=(20-10*i-v)/0.5
    i+=h*di; v+=h*i/100e-6
    return (v-vc)/h


def eeps_b03_022():
    s1=(1200-1152)/1200; s2=(1200-960)/1200
    return 0.20*s2/s1-0.20


def eeps_b03_023():
    # Thevenin source implied by the first condition
    vth=3.0*(4+4)
    return vth/(4+8)


def eeps_b03_024():
    lo,hi=0.0,pi/2
    for _ in range(100):
        m=(lo+hi)/2
        if 5.0*sin(m)<3.0: lo=m
        else: hi=m
    return degrees(lo)


def eeps_b03_025():
    return max((a/100)*3*log(27.2/(a/100)) for a in range(1,2720))


def eeps_b03_026():
    return 300*8000**0.5/(81**0.5*81**0.5*81**0.25)


def eeps_b03_027():
    return 10/0.25**2


def eeps_b03_028():
    # swing from 0: find Pm whose first swing just reaches pi - asin(Pm/Pmax)
    def peak(P):
        d,w,h=0.0,0.0,1e-3
        du=pi-asin(P/1.8)
        while w>=0 and d<=du:
            w+=h*(P-1.8*sin(d)); d+=h*w
        return d-du
    lo,hi=0.1,1.79
    for _ in range(40):
        m=(lo+hi)/2
        if peak(m)<=0: lo=m
        else: hi=m
    return lo


def eeps_b03_030():
    return float(floor(20*230/180))


def eeps_b03_031():
    ns=1.0; n=ns*(1-0.04)
    return abs((-ns)-n)/ns*60


def eeps_b03_032():
    k=(13j-4j)/(3*4j)
    return abs(4000+k*4000)


def eeps_b03_033():
    a=polar(1,120)
    v0,v1,v2=polar(10,0),polar(230,0),polar(40,60)
    i0,i1,i2=polar(2,0),polar(20,-30),polar(10,60)
    va,vb,vc=v0+v1+v2, v0+a*a*v1+a*v2, v0+a*v1+a*a*v2
    ia,ib,ic=i0+i1+i2, i0+a*a*i1+a*i2, i0+a*i1+a*a*i2
    return (va*ia.conjugate()+vb*ib.conjugate()+vc*ic.conjugate()).real/1000


def eeps_b03_034():
    k=(280/40)/(460/60)
    return 300*k*k


def eeps_b03_035():
    d=asin(0.8/1.6)
    E=polar(1.6,-degrees(d))
    I=(1-E)/1.0j
    S=1*I.conjugate()
    return -S.imag


def eeps_b03_036():
    # inject 1 pu at bus 1 with the reactor drawing i from bus 2
    # v2 = Z21*1 - Z22*i and v2 = 0.2j*i
    i=0.10j/(0.20j+0.20j)
    return (0.30j-0.10j*i).imag


def eeps_b03_037():
    tr=0+(-6); det=0*(-6)-1*(-25)
    r=(tr+cmath.sqrt(tr*tr-4*det))/2
    return -r.real/abs(r)


def eeps_b03_038():
    n=200000; E=0
    for k in range(n):
        x=(k+0.5)*3/n; r2=4+x*x; c=2/sqrt(r2)
        E+=1500*c*c/r2*3/n
    return E


def eeps_b03_039():
    w=2*pi*60; C=1/(w*w*0.10)
    v,i=solve([('V','s',0,230+0j),('R','s','n',1j*w*0.10),('R','n',0,-1j/(w*C)),('R','n',0,20)])
    return abs(i[3])


def eeps_b03_040():
    n=100000; pd=0
    for k in range(n):
        v=18*sin(2*pi*(k+0.5)/n); i=v/8
        pd+=(24-abs(v))*abs(i)
    return pd/n


def eeps_b03_041():
    ia=120+3
    return 600/ia


def eeps_b03_042():
    v,i=solve([('V','a',0,12),('R','a','w',5000),('R','w',0,5000),('R','w',0,20000)])
    return (6-v['w'])/6*100


def eeps_b03_043():
    n=200000; W=0
    for k in range(n):
        t=(k+0.5)*(pi/2)/n
        x=0.10*tan(t); dx=0.10/cos(t)**2*(pi/2)/n
        E=20e-9*x/(4*pi*8.854e-12*(0.01+x*x)**1.5)
        W+=5e-9*E*dx
    return sqrt(2*W/2e-9)


def eeps_b03_044():
    B_per_amp=4e-7*pi*1200/0.60
    flux=B_per_amp*pi*0.015**2
    return 300*flux*1e6


def eeps_b03_045():
    w=2000.0
    z4=1000-1j/(w*1e-6)
    zx=2000*1000/z4
    return zx.imag/w


def eeps_b03_046():
    h=1e-7; vo=0; lo=hi=0
    for k in range(20000):
        vin=2 if (k*h)%0.002<0.001 else -2
        vo-=vin*h/(10e3*0.1e-6); lo=min(lo,vo); hi=max(hi,vo)
    return hi-lo


def eeps_b03_047():
    # worst case: one SCR leaks 6 mA less than the other three
    def v1(R):
        I=(3000 - 3*(-6e-3)*R*0 )/1
        # v_low + 3*v_other = 3000 and v_low - v_other = R*6e-3
        vo=(3000-R*6e-3)/4
        return vo+R*6e-3
    lo,hi=0.0,1e6
    for _ in range(100):
        m=(lo+hi)/2
        if v1(m)<900: lo=m
        else: hi=m
    return lo/1000


def eeps_b03_049():
    vb=polar(230,-120); vc=polar(230,120)
    v,i=solve([('V','a',0,230+0j),('V','b',0,vb),('V','c',0,vc),('R','a','n',-100j),('R','b','n',100),('R','c','n',100)])
    return max(abs(v['b']-v['n']),abs(v['c']-v['n']))


def eeps_b03_050():
    def v(Itest):
        v_,i=solve([('G',0,'n',0.25e-3,'n',0),('R','n',0,4000),('R','n',0,4000),('I',0,'n',Itest)])
        return v_['n']
    return v(1e-3)/1e-3*10e-6*1000
