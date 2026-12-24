"""Answer checks for b02-eeps-a."""
from math import sqrt, pi, log, log10, exp, sin, cos, tan, asin, acos, atan, atan2, radians, degrees, floor, ceil
import cmath

from netlist import par, polar, solve


def eeps_b02_001():
    r_total = 1500/3/30**2
    return r_total-0.25


def eeps_b02_002():
    v,h=0.0,1e-4
    for _ in range(100000):
        i=0.5*0.40*v/0.10
        v+=h*(9.81-i*0.5*0.40/0.020)
    return v


def eeps_b02_003():
    vc,h=0.0,1e-5
    tau=(6e3*3e3/9e3+2e3)*50e-6
    t=0.0
    while t<tau-1e-9:
        v,i=solve([('V','s',0,18),('R','s','n',6000),('R','n',0,3000),('R','n','c',2000),('V','c',0,vc)])
        vc+=h*i[3]/50e-6; t+=h
    v,i=solve([('V','s',0,18),('R','s','n',6000),('R','n',0,3000),('R','n','c',2000),('V','c',0,vc)])
    return i[2]*1000


def eeps_b02_005():
    n=30000; drop=0
    for k in range(n):
        x=(k+0.5)*300/n
        drop+=1.5*(300-x)*0.0004*300/n
    return drop


def eeps_b02_006():
    a=polar(1,120)
    V=[polar(10,0),polar(230,0),polar(20,60)]
    I=[polar(5,-60),polar(40,-30),polar(8,0)]
    phase=lambda s,k: s[0]+s[1]*a**(-k)+s[2]*a**k
    return sum(phase(V,k)*phase(I,k).conjugate() for k in range(3)).real/1000


def eeps_b02_007():
    lo,hi=0.0,pi/2/314
    for _ in range(60):
        mid=(lo+hi)/2
        lo,hi=(mid,hi) if 325*sin(314*mid)<200 else (lo,mid)
    return lo*1000


def eeps_b02_008():
    n=10000; flux=0
    for k in range(n):
        r=0.02+(k+0.5)*0.08/n
        flux+=4e-7*pi*10/(2*pi*r)*1.0*0.08/n
    return 100*flux*377*1000


def eeps_b02_009():
    rho,L,a=100,3.0,0.008
    return rho/(2*pi*L)*(log(4*L/a)-1)


def eeps_b02_011():
    # conductor weight ~ sum of turns x current over winding sections
    Nt,Ns=2400,2160
    Ih,Il=1/2400,1/2160
    auto=(Nt-Ns)*Ih + Ns*(Il-Ih)
    two=Nt*Ih+Ns*Il
    return auto/two*100


def eeps_b02_012():
    n=10000; flux=0
    for k in range(n):
        r=0.05+(k+0.5)*0.03/n
        flux+=600*4e-7*pi*400/(2*pi*r)*0.025*0.03/n
    return 400*flux*1000


def eeps_b02_013():
    def vo(R):
        v,i=solve([('V','a',0,12),('R','a','x',6),('R','x',0,12),('E','y','x',0.5,'x',0),('R','y','o',8),('R','o',0,R)])
        return v['o']**2/R
    lo,hi=0.1,500.0
    for _ in range(200):
        a,b=lo+(hi-lo)/3,hi-(hi-lo)/3
        if vo(a)<vo(b): lo=a
        else: hi=b
    return vo(lo)


def eeps_b02_014():
    return 0.0100*120/1000*1000


def eeps_b02_015():
    lo,hi=0.0,8e-3
    for _ in range(100):
        m=(lo+hi)/2
        if 12e-3*(1-m*500/4)**2>m: lo=m
        else: hi=m
    return lo*1000


def eeps_b02_016():
    unknowns=0
    for bus in ['slack']+['pv']*6+['pq']*23:
        unknowns+={'slack':0,'pv':1,'pq':2}[bus]
    return unknowns


def eeps_b02_017():
    seen=0.6*(0.6*cos(radians(60)))
    return 1800/seen


def eeps_b02_018():
    y=1/complex(6,8)
    return 1/y.real


def eeps_b02_019():
    def ratio(z): return exp(-2*pi*z/sqrt(1-z*z))
    lo,hi=1e-6,0.99
    for _ in range(100):
        m=(lo+hi)/2
        if ratio(m)>4.5/18: lo=m
        else: hi=m
    return lo


def eeps_b02_020():
    n=100000; al=radians(120)
    v=sum(230*sqrt(2)*sin(al+(k+0.5)*pi/n) for k in range(n))/n
    return (v+200)/4


def eeps_b02_021():
    ib=10e6/(sqrt(3)*13.8e3)
    return ib/abs(0.20j+0.08+0.16j)/1000


def eeps_b02_022():
    old=complex(1,0); new=complex(0.96,-0.05)
    return old+1.6*(new-old)


def eeps_b02_023():
    a,b,c=0.20j,0.12j,0.25j
    det=a*c-b*b
    y11,y12,y22=c/det,-b/det,a/det+1/0.15j
    return y22/(y11*y22-y12*y12)


def eeps_b02_024():
    return max(1.0**2/2*(1/0.8-1/1.2)*sin(2*radians(k/100)) for k in range(0,9001))


def eeps_b02_025():
    v,i=solve([('V','a',0,polar(230,0)),('V','c',0,polar(230,60)),('R','a',0,10),('R','c','a',-10j)])
    return i[2]-i[3]


def eeps_b02_026():
    def torque(r,x):
        i=1/complex(r,x)
        return abs(i)**2*r
    return torque(2.0,1.0)/torque(0.4,4.0)


def eeps_b02_028():
    Et=100*sin(radians(30)); Dn=1*100*cos(radians(30))
    return sqrt(Et**2+(Dn/4)**2)


def eeps_b02_029():
    phase_secondary=230
    ratio=7620/230
    return sqrt(3)*phase_secondary*ratio/1000


def eeps_b02_030():
    E=lambda h: h/(h*h+81)**1.5
    lo,hi=0.1,30.0
    for _ in range(200):
        a,b=lo+(hi-lo)/3,hi-(hi-lo)/3
        lo,hi=(a,hi) if E(a)<E(b) else (lo,b)
    return (lo+hi)/2


def eeps_b02_031():
    return max(degrees(atan(0.5*w/1000)-atan(0.1*w/1000)) for w in range(1,100000))


def eeps_b02_032():
    vb_lv=13.2e3*480/13800
    zb=vb_lv**2/2e6
    return abs(0.12+0.09j)/zb


def eeps_b02_033():
    slip_speed=1800-1740
    return 120*30/4-slip_speed


def eeps_b02_034():
    q_phase=30e3/3
    Xc=400**2/q_phase
    return 1/(2*pi*60*Xc)*1e6


def eeps_b02_035():
    D,R,f,Vs=0.4,50,20e3,10.0
    Vo=Vs/(1-D); IL=Vo/R/(1-D)
    # boundary: ripple equals twice the average current
    return Vs*D/f/(2*IL)*1e6


def eeps_b02_036():
    daylight=12000*2.0/100
    return max(0,500-daylight)


def eeps_b02_037():
    L=600/40e6
    return 300e6*L/600


def eeps_b02_038():
    ia,ib=1000,2000
    va=ia*10+(ia+ib)*6
    return va/ia


def eeps_b02_039():
    def p1_of(lam):
        lo,hi=0.0,1000.0
        for _ in range(100):
            m=(lo+hi)/2
            if (8+0.02*m)/(1-2*0.0004*m)<lam: lo=m
            else: hi=m
        return lo
    p=p1_of(12.0); q=(12-10)/0.02
    return p+q-0.0004*p*p


def eeps_b02_040():
    phase=21.2*0.85*0.95*1.0*log(3.0*100/1.0)
    return abs(polar(phase,0)-polar(phase,-120))


def eeps_b02_041():
    kinetic=400*5.0+250*4.0
    return kinetic/100


def eeps_b02_042():
    v,i=solve([('V','a',0,20),('R','a','b',4),('I',0,'b',3),('R','b',0,12)])
    return v['b']*3


def eeps_b02_043():
    ns=120*60/4
    s=(ns-(-900))/ns
    return s*60


def eeps_b02_044():
    parts=[('R','t',0,1.2)]
    for s in range(3):
        low=0
        for k in range(4):
            a,b='e%d%d'%(s,k),('t' if k==3 else 'n%d%d'%(s,k))
            parts+=[('V',a,low,1.5),('R',a,b,0.6)]
            low=b
    v,i=solve(parts)
    return v['t']/1.2


def eeps_b02_045():
    w=1000.0
    # v = jw(L1 i1 + M i2) = jw(M i1 + L2 i2), v = 1
    a,b,c,d=1j*w*0.06,1j*w*0.02,1j*w*0.02,1j*w*0.04
    det=a*d-b*c
    i1=(d-b)/det; i2=(a-c)/det
    return (1/(i1+i2)/(1j*w)).real*1000


def eeps_b02_046():
    Ka=50*2/5
    s=1e-4
    # R(s) = 4*2/s^3, final value theorem
    G=50*(s+2)/(s*s*(s+5))
    return s*(8/s**3)/(1+G)


def eeps_b02_047():
    area,head,n=2.0e6,4.0,1000
    slab=head/n
    joules=sum(1025*area*slab*9.81*(k+0.5)*slab for k in range(n))
    return joules/3.6e9


def eeps_b02_048():
    # image charge: potential of the wire above the plane per unit charge
    V=(log(1/0.01)-log(1/20.0))/(2*pi*8.854e-12)
    return 1/V*1000*1e9


def eeps_b02_049():
    w=2*pi*5e3
    zf=1/(1/100e3+1j*w*1.59e-9)
    return abs(zf/10e3)


def eeps_b02_050():
    v1,v2,h=100.0,0.0,1e-6
    for _ in range(150000):
        i=(v1-v2)/2000
        v1-=i*h/100e-6; v2+=i*h/300e-6
    return v2
