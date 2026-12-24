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
    i1=1/(1j*(0.2+0.2*0.1/0.3))
    v=1-i1*0.2j
    i2=-v/0.2j; i0=-v/0.1j
    ib=i0+a*a*i1+a*i2; ic=i0+a*i1+a*a*i2
    return abs(ib+ic)


def eeps_b02_007():
    return max(120*sin(2*pi*k/100000+radians(30))-80*sin(2*pi*k/100000-radians(60)) for k in range(100000))


def eeps_b02_008():
    n=10000; flux=0
    for k in range(n):
        r=0.02+(k+0.5)*0.08/n
        flux+=4e-7*pi*10/(2*pi*r)*1.0*0.08/n
    return 100*flux*377*1000


def eeps_b02_009():
    d=[80*0.7,60*0.8,40*0.5]
    return sum(d)/1.20*1.25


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
    best=min((40*p+0.1*p*p+50*(450-p)+0.05*(450-p)**2,p) for p in [x/10 for x in range(500,2501)] if 50<=450-p<=250)
    p1=best[1]
    # the unit not at a limit sets lambda
    return 40+0.2*p1


def eeps_b02_017():
    lamp=(0.0,6.0); pt=(4.5,0.0)
    r=(lamp[0]-pt[0],lamp[1]-pt[1]); d=sqrt(r[0]**2+r[1]**2)
    normal=(-1.0,0.0)
    return 3000/d**2*(r[0]*normal[0]+r[1]*normal[1])/d


def eeps_b02_018():
    R,L,C=60,0.1,1e-6
    def mag(f):
        w=2*pi*f
        return abs(1/(R+1j*w*L-1j/(w*C)))
    f0=1/(2*pi*sqrt(L*C)); target=mag(f0)/sqrt(2)
    def root(a,b):
        for _ in range(100):
            m=(a+b)/2
            if (mag(m)-target)*(mag(a)-target)>0: a=m
            else: b=m
        return a
    return root(f0,5*f0)-root(f0/5,f0)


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
    best=0
    for k in range(0,18001):
        d=radians(k/100)
        i=(polar(132e3,degrees(d))-132e3)/complex(10,40)/sqrt(3)
        p=3*(132e3/sqrt(3))*i.real
        best=max(best,p)
    return best/1e6


def eeps_b02_024():
    return max(1.0**2/2*(1/0.8-1/1.2)*sin(2*radians(k/100)) for k in range(0,9001))


def eeps_b02_025():
    v,i=solve([('V','a',0,polar(230,0)),('V','c',0,polar(230,60)),('R','a',0,10),('R','c','a',-10j)])
    return i[2]-i[3]


def eeps_b02_026():
    return (sqrt((0.8+0.05)**2+(0.6+0.8)**2)-1)*100


def eeps_b02_028():
    Et=100*sin(radians(30)); Dn=1*100*cos(radians(30))
    return sqrt(Et**2+(Dn/4)**2)


def eeps_b02_029():
    phase_secondary=230
    ratio=7620/230
    return sqrt(3)*phase_secondary*ratio/1000


def eeps_b02_030():
    def cost(r):
        R=2*50*r/1000
        return 40**2*R*3000/1000*12
    return cost(3.4)-cost(2.0)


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
    n=10000
    return sum(8000*2*pi*sin((k+0.5)*radians(30)/n) for k in range(n))*radians(30)/n


def eeps_b02_037():
    L=600/40e6
    return 300e6*L/600


def eeps_b02_038():
    v,i=solve([('V','e',0,1+0j),('R','e','p',0.25j),('R','p','q',0.05j),('R','q',0,0.20j)])
    return abs(i[1]*sqrt(3))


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
    L,A=1.2, 1/1.2
    return 5.00*L/A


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
    overall=0.88*0.42*0.97
    return 3600/overall/24000


def eeps_b02_048():
    # image charge: potential of the wire above the plane per unit charge
    V=(log(1/0.01)-log(1/20.0))/(2*pi*8.854e-12)
    return 1/V*1000*1e9


def eeps_b02_049():
    w=2*pi*5e3
    zf=1/(1/100e3+1j*w*1.59e-9)
    return abs(zf/10e3)


def eeps_b02_050():
    i,h=0.0,1e-6
    for _ in range(30000):
        v,c=solve([('V','s',0,24),('R','s','n',8),('R','n',0,8),('R','n','m',4),('I','m',0,i)])
        i+=h*v['m']/0.2
    return i
