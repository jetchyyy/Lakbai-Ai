"""Answer checks for Civil mock board 2, CHGE."""
from math import *

def chge_b02_001():
    q_,I6,I2=100,0.203,0.175
    return q_*(I6-I2)

def chge_b02_002():
    old=1.0; new=0.5+0.5/4
    return (sqrt(old/new)-1)*100

def chge_b02_003():
    h=4.5; y1,y2=h*sqrt(1/3),h*sqrt(2/3)
    return (2/3)*(y2**3-y1**3)/(y2**2-y1**2)

def chge_b02_004():
    d10,d60,cc=0.12,1.8,1
    return sqrt(cc*d10*d60)

def chge_b02_006():
    D1,D2,R,Cd,g=0.3,0.15,0.18,0.98,9.81
    dh=R*(13.6-1)
    return Cd*pi*D2**2/4*sqrt(2*g*dh/(1-(D2/D1)**4))*1000

def chge_b02_007():
    pa,pv,g,hl,n=101.3,4.25,9.81,1.1,3.2
    return (pa-pv)/g-hl-n

def chge_b02_008():
    D_,u,vr,r=0.15,9,22,1000
    Q=pi*D_**2/4*vr
    return r*Q*(vr-u)*u/1000

def chge_b02_009():
    D,th,h,g=1.5,radians(50),4.0,9.81
    A=pi*D*D/4; F=g*h*A; yb=h/sin(th); I=pi*D**4/64
    return F*I/(yb*A)

def chge_b02_010():
    LA,kA,LB,kB,H=300,4,200,1,500
    return H-H*(LA/kA)/(LA/kA+LB/kB)

def chge_b02_011():
    V=8000; dem=[10,35,30,25]; sup=[0,50,50,0]
    c=[0]
    for s,d in zip(sup,dem): c.append(c[-1]+s-d)
    return (max(c)-min(c))/100*V

def chge_b02_012():
    V,rc,gm,tv,gl,w=10000,0.95,18.5,8,14.5,0.09
    return ceil(rc*gm*V/(tv*gl/(1+w)))

def chge_b02_013():
    s,ra,dy,g=0.5,0.15,0.12,9.81
    return sqrt(2*g*dy/((s-ra)**2-ra**2))*60/(2*pi)

def chge_b02_014():
    Q_,d,r=0.0012,0.008,0.25
    return (Q_/2)/(pi*d*d/4)/r*60/(2*pi)

def chge_b02_015():
    A,d1,s,d2=30*9,2.0,1.025,1.9
    return A*(d1*s-d2)

def chge_b02_017():
    D1,D2_,Q_,r=0.15,0.05,0.03,1000
    A1,A2=pi*D1**2/4,pi*D2_**2/4; V1,V2=Q_/A1,Q_/A2
    return r/2*(V2**2-V1**2)*A1-r*Q_*(V2-V1)

def chge_b02_018():
    h1,r1,h2,r2,r=12,10,13.5,40,100
    return sqrt(h1**2+(h2**2-h1**2)*log(r/r1)/log(r2/r1))

def chge_b02_021():
    y1,y2,b,g=2.4,0.4,3.0,9.81
    return b*sqrt(2*g*(y1-y2)/(1/y2**2-1/y1**2))

def chge_b02_022():
    g1,g2,Gs,gw,V=13.0,16.5,2.70,9.81,1000
    e=lambda g:(Gs*gw-g)/(g-gw)
    return V*(1+e(g2))/(1+e(g1))

def chge_b02_023():
    P,q_,md,ph,fire=40000,150,1.8,2.7,70
    avg=P*q_/86400
    return max(ph*avg,md*avg+fire)

def chge_b02_024():
    H,L,d,f,K,dn,Cv,g=45,600,0.3,0.02,0.5,0.1,0.98,9.81
    a=(dn/d)**2
    vj=sqrt(2*g*H/(1/Cv**2+(f*L/d+K)*a*a))
    return vj*pi*dn*dn/4*1000

def chge_b02_025():
    L,b,W1,z1,W2,z2,g=8,4,200,1.0,100,3.0,9.81
    W=W1+W2; d=W/(g*L*b)
    return d/2+(L*b**3/12)/(L*b*d)-(W1*z1+W2*z2)/W

def chge_b02_026():
    Sf,cv,t=300,1.2,1
    def U(Hd):
        T=cv*t/Hd**2
        u=sqrt(4*T/pi)
        return u if u<=0.6 else 1-10**((1.781-T)/0.933)/100
    return Sf*(3*U(1.5)+5*U(2.5))/8

def chge_b02_027():
    D_,h,gs,gw,gf,FS=4.0,2.4,19.5,9.81,17,2.5
    return (FS*gw*h-(gs-gw)*D_)/gf

def chge_b02_028():
    s3,dev,ph=200,160,radians(28)
    N=tan(pi/4+ph/2)**2
    return s3-dev/(N-1)

def chge_b02_029():
    R,a,L,g=4,radians(30),5,9.81
    h=R*sin(a); FH=g*h*h/2*L; FV=g*L*(R*R*a/2-R*sin(a)*R*cos(a)/2)
    return hypot(FH,FV)

def chge_b02_030():
    H,L,g,ph=2,3,18,radians(30)
    Kp=(1+sin(ph))/(1-sin(ph))
    return 0.5*g*H*H*(Kp-1/Kp)*L

def chge_b02_031():
    p,b,top,g=30,1.5,1.0,9.81
    hb=p/g+top+b/2
    return b**2/(12*hb)*1000

def chge_b02_032():
    V,b,dT,Ev,p=0.50,2.1e-4,15,2200,2.0
    return V*(b*dT-p/Ev)*1000

def chge_b02_033():
    mv,H,t,m,b=0.25,4,80,55,40
    return mv*(t+4*m+b)/6*H

def chge_b02_034():
    P,Df,g,gs,gw,Nq,Ng,FS=900,1.2,18,20,9.81,22.5,19.7,3
    lo,hi=0.5,6.0
    for i in range(60):
        B=(lo+hi)/2
        cap=B*B*(g*Df*Nq+0.4*(gs-gw)*B*Ng)/FS
        lo,hi=(B,hi) if cap<P else (lo,B)
    return B

def chge_b02_036():
    r1,r2,z,d,g=0.10,0.15,0.20,1.5,9.81
    n=2000; dr=(r2-r1)/n
    up=sum(2*pi*r*(d-z*(r-r1)/(r2-r1))*dr for r in (r1+(i+.5)*dr for i in range(n)))
    return g*(pi*r2*r2*(d-z)-up)*1000

def chge_b02_037():
    m,mc,ms,Gw,w,g=196,209,92,0.90,0.14,9.81
    V=(mc-ms)-(mc-m)/Gw
    return m/V*g/(1+w)

def chge_b02_038():
    B,r=2.5,0.20
    return B/sqrt(r)-B

def chge_b02_039():
    H,e0,Cs,s0,ds=4,0.85,0.06,140,70
    return Cs*H/(1+e0)*log10(s0/(s0-ds))*1000

def chge_b02_040():
    s,t=150,90
    p=atan(t/s); c=s+t*tan(p)
    return c*(1+sin(p))

def chge_b02_041():
    r,g=0.60,9.81
    return g*(2/3)*pi*r**3

def chge_b02_042():
    Q_,z,n,g=4.0,1.5,0.015,9.81
    y=(2*Q_**2/(g*z*z))**0.2
    A=z*y*y; R=A/(2*y*sqrt(1+z*z))
    return (n*(Q_/A)/R**(2/3))**2

def chge_b02_043():
    H,g,c,gw=6,18,20,9.81
    z=2*c/g
    return 0.5*(g*H-2*c)*(H-z)+0.5*gw*z*z

def chge_b02_046():
    L,H,a,r,g=3.0,1.2,3.0,1000,9.81
    return (r*a*L+r*g*H)/1000

def chge_b02_047():
    H,emax,emin,d1,d2=5,0.9,0.5,0.35,0.70
    e1,e2=(emax-d*(emax-emin) for d in (d1,d2))
    return H*(e1-e2)/(1+e1)*1000

def chge_b02_048():
    H,g,ph,q_=5,18,radians(30),20
    Ka=(1-sin(ph))/(1+sin(ph))
    Pq,Ps=Ka*q_*H,0.5*Ka*g*H*H
    return (Pq*H/2+Ps*H/3)/(Pq+Ps)

def chge_b02_049():
    t60,hl,hf=12,0.0125,6.0
    T60=pi/4*0.6**2; T90=1.781-0.933*log10(10)
    return t60*T90/T60*(hf/hl)**2/(60*24*365)

def chge_b02_050():
    H,a,B,gc,g,mu,FS=10,2,7,23.5,9.81,0.65,1.5
    W=gc*(a+B)/2*H
    A=FS*g/2; Bq=mu*g*B/2; Cq=-mu*W
    return (-Bq+sqrt(Bq*Bq-4*A*Cq))/(2*A)
