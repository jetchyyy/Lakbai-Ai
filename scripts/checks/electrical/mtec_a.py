"""Answer checks for MTEC part A."""
from math import acos, atan, ceil, cos, floor, pi, sin, sqrt, tan

from netlist import par, solve


def mtec_001():
    V,I,L,r=230,14,150,3.3
    ans=V-2*I*r*L/1000
    return ans

def mtec_002():
    V,I,r,p=230,20,5.3,0.03
    ans=p*V/(2*I*r)*1000
    return ans

def mtec_003():
    V,I,L,rho,p=230,25,60,0.0172,0.02
    A=2*rho*L*I/(p*V)
    sizes=[3.5,5.5,8.0,14,22,30]
    ans=min(s for s in sizes if s>=A)
    return ans

def mtec_004():
    P0,V0,V=3000,240,220
    ans=P0*(V/V0)**2
    return ans

def mtec_005():
    P0,cut=1000,0.10
    ans=P0/(1-cut)
    return ans

def mtec_006():
    V,P1,P2,Vr=230,1000,500,230
    R1,R2=Vr**2/P1,Vr**2/P2
    ans=V**2/(R1+R2)
    return ans

def mtec_008():
    V,R1,R2,R3=230,5,20,30
    v,i=solve([('V','a',0,V),('R','a','b',R1),('R','b',0,R2),('R','b',0,R3)])
    ans=i[1]
    return ans

def mtec_009():
    V,Rl,R2,R3=230,4,24,48
    v,i=solve([('V','a',0,V),('R','a','b',Rl),('R','b',0,R2),('R','b',0,R3)])
    ans=v['b']
    return ans

def mtec_010():
    V=230
    loads=[23,46,115]
    ans=sum(V/R for R in loads[1:])
    return ans

def mtec_011():
    V,a,b,cc=120,10,20,30
    ans=V*b/(a+b)
    return ans

def mtec_012():
    v,I=3.5,40
    ans=v*I
    return ans

def mtec_013():
    R,I,h,d,rate=0.15,28,8,30,12
    ans=I**2*R*h*d/1000*rate
    return ans

def mtec_014():
    rate,d=11.50,26
    ans=(10*36*10+746*3+1500*2)/1000*d*rate
    return ans

def mtec_015():
    n,a,b,h,d,rate,cost=40,46,18,12,30,12,24000
    ans=cost/(n*(a-b)*h*d/1000*rate)
    return ans

def mtec_016():
    V,R=400,19.2
    ans=sqrt(3)*V/R
    return ans

def mtec_017():
    P0=12
    ans=P0*2/3
    return ans

def mtec_018():
    P0,V=9,400
    R=V**2/(P0*1000)
    ans=V**2/(2*R)/1000
    return ans

def mtec_019():
    P0=6
    ans=3*P0
    return ans

def mtec_020():
    V,hp,eff,pf=230,3,0.80,0.82
    ans=hp*746/(V*eff*pf)
    return ans

def mtec_021():
    V,hp,eff,pf=400,15,0.88,0.85
    ans=hp*746/(sqrt(3)*V*eff*pf)
    return ans

def mtec_022():
    V,I,P0=400,52,30000
    ans=P0/(sqrt(3)*V*I)
    return ans

def mtec_023():
    P0,a,b=40,0.70,0.95
    ans=P0*(tan(acos(a))-tan(acos(b)))
    return ans

def mtec_024():
    V,R,X=230,12,16
    ans=V/sqrt(R**2+X**2)
    return ans

def mtec_026():
    Vs,Vc,Rc=48,24,480
    I=Vc/Rc
    ans=(Vs-Vc)*I
    return ans

def mtec_027():
    Vs,Vl,Pl=24,6,0.5
    I=Pl/Vl
    ans=(Vs-Vl)/I
    return ans

def mtec_028():
    V,E,r=14.4,12.0,0.16
    v,i=solve([('V','a',0,V),('R','a','b',r),('V','b',0,E)])
    ans=i[1]
    return ans

def mtec_029():
    E,V,I=25.2,23.4,60
    ans=(E-V)/I
    return ans

def mtec_030():
    R1,R2,T1=1.20,1.44,25
    ans=R2/R1*(234.5+T1)-234.5
    return ans

def mtec_031():
    R,r=8.6,21.5
    ans=R/r*1000
    return ans

def mtec_032():
    Ia,Ib,Ic=20,20,0
    import cmath
    ans=abs(Ia+Ib*cmath.rect(1,-2*pi/3)+Ic*cmath.rect(1,2*pi/3))
    return ans

def mtec_033():
    VL,R1,R2=400,20,60
    v,i=solve([('V','a',0,VL),('R','a','b',R1),('R','b',0,R2)])
    ans=VL-v['b']
    return ans

def mtec_034():
    V,I,R2=120,6,30
    ans=1/(I/V-1/R2)
    return ans

def mtec_035():
    Ilim,now,P1,V=80,58,1500,230
    ans=floor((Ilim-now)/(P1/V))
    return ans

def mtec_036():
    V,a,b,I=48,13,29,2
    ans=(V-a-b)/I
    return ans

def mtec_037():
    V,I=400,45
    S=sqrt(3)*V*I/1000
    sizes=[15,25,37.5,50,75]
    ans=min(s for s in sizes if s>=S)
    return ans

def mtec_038():
    V,rw,RL=230,0.45,13
    I=V/(RL+2*rw)
    ans=I**2*2*rw
    return ans

def mtec_039():
    a,b=230,400
    ans=(a/b)**2*100
    return ans

def mtec_040():
    K,n,t,V=600,15,50,230
    P0=n/K/(t/3600)*1000
    ans=P0/V
    return ans

def mtec_033():
    VL,R1,R2=400,20,60
    v,i=solve([('V','a',0,VL),('R','a','b',R1),('R','b',0,R2)])
    ans=VL-v['b']
    return ans

def mtec_034():
    V,I,R2=120,6,30
    ans=1/(I/V-1/R2)
    return ans

def mtec_035():
    Ilim,now,P1,V=80,58,1500,230
    ans=floor((Ilim-now)/(P1/V))
    return ans

def mtec_036():
    V,a,b,I=48,13,29,2
    ans=(V-a-b)/I
    return ans

def mtec_037():
    V,I=400,45
    S=sqrt(3)*V*I/1000
    sizes=[15,25,37.5,50,75]
    ans=min(s for s in sizes if s>=S)
    return ans

def mtec_038():
    V,rw,RL=230,0.45,13
    I=V/(RL+2*rw)
    ans=I**2*2*rw
    return ans

def mtec_039():
    a,b=230,400
    ans=(a/b)**2*100
    return ans

def mtec_040():
    K,n,t,V=600,15,50,230
    P0=n/K/(t/3600)*1000
    ans=P0/V
    return ans

def mtec_033():
    VL,R1,R2=400,20,60
    v,i=solve([('V','a',0,VL),('R','a','b',R1),('R','b',0,R2)])
    ans=VL-v['b']
    return ans

def mtec_034():
    V,I,R2=120,6,30
    ans=1/(I/V-1/R2)
    return ans

def mtec_035():
    Ilim,now,P1,V=80,58,1500,230
    ans=floor((Ilim-now)/(P1/V))
    return ans

def mtec_036():
    V,a,b,I=48,13,29,2
    ans=(V-a-b)/I
    return ans

def mtec_037():
    V,I=400,45
    S=sqrt(3)*V*I/1000
    sizes=[15,25,37.5,50,75]
    ans=min(s for s in sizes if s>=S)
    return ans

def mtec_038():
    V,rw,RL=230,0.45,13
    I=V/(RL+2*rw)
    ans=I**2*2*rw
    return ans

def mtec_039():
    a,b=230,400
    ans=(a/b)**2*100
    return ans

def mtec_040():
    K,n,t,V=600,15,50,230
    P0=n/K/(t/3600)*1000
    ans=P0/V
    return ans

def mtec_041():
    P0,f,n=4,60,1728
    Ns=120*f/P0
    ans=(Ns-n)/Ns*100
    return ans

def mtec_042():
    P0,f=6,60
    ans=120*f/P0
    return ans

def mtec_043():
    V,IL,Rf,Ra=230,42,115,0.25
    ans=V-(IL-V/Rf)*Ra
    return ans

def mtec_044():
    N1,N2,V=920,104,230
    ans=V*N2/N1
    return ans

def mtec_045():
    S,Vp,Vs=3000,400,230
    ans=S/Vs
    return ans

def mtec_046():
    S,Pc,Pcu,x=10000,250,600,0.5
    Po=x*S
    ans=Po/(Po+Pc+x**2*Pcu)*100
    return ans

def mtec_053():
    f,n=60,1160
    ans=2*round(120*f/n/2)
    return ans

def mtec_058():
    V1,I1,V2,I2=400,9.0,230,14.6
    ans=V2*I2/(V1*I1)*100
    return ans

def mtec_059():
    V=400
    ans=V/sqrt(3)
    return ans

def mtec_041():
    P0,f,n=4,60,1728
    Ns=120*f/P0
    ans=(Ns-n)/Ns*100
    return ans

def mtec_042():
    P0,f=6,60
    ans=120*f/P0
    return ans

def mtec_043():
    V,IL,Rf,Ra=230,42,115,0.25
    ans=V-(IL-V/Rf)*Ra
    return ans

def mtec_044():
    N1,N2,V=920,104,230
    ans=V*N2/N1
    return ans

def mtec_045():
    S,Vp,Vs=3000,400,230
    ans=S/Vs
    return ans

def mtec_046():
    S,Pc,Pcu,x=10000,250,600,0.5
    Po=x*S
    ans=Po/(Po+Pc+x**2*Pcu)*100
    return ans

def mtec_053():
    f,n=60,1160
    ans=2*round(120*f/n/2)
    return ans

def mtec_058():
    V1,I1,V2,I2=400,9.0,230,14.6
    ans=V2*I2/(V1*I1)*100
    return ans

def mtec_059():
    V=400
    ans=V/sqrt(3)
    return ans

def mtec_069():
    I=210
    ans=I/3
    return ans

def mtec_070():
    IL=52
    ans=IL/sqrt(3)
    return ans

def mtec_071():
    V,Ra,I=220,0.4,50
    ans=V/I-Ra
    return ans

def mtec_078():
    n,h,p,m,l=3,12,90,4,3
    ans=(n-1)*h+p+m*l
    return ans

def mtec_081():
    d1,d2,mult,tol=4,7,100,0.05
    ans=(10*d1+d2)*mult*(1+tol)
    return ans

def mtec_082():
    a,b=60,30
    ans=a*b/(a+b)
    return ans

def mtec_083():
    V,f,a,b=230,60,30e-6,20e-6
    ans=V*2*pi*f*(a+b)
    return ans

def mtec_084():
    Vs,Vd,I=24,2.0,0.015
    ans=(Vs-Vd)/I
    return ans

def mtec_085():
    V,Vz,Rs,RL=20,12,200,400
    ans=((V-Vz)/Rs-Vz/RL)*1000
    return ans

def mtec_086():
    V=24
    ans=2*sqrt(2)*V/pi
    return ans

def mtec_087():
    V,vd=24,0.7
    ans=sqrt(2)*V-2*vd
    return ans

def mtec_095():
    C,V0,V,R=100e-6,325,50,47000
    from math import log
    ans=R*C*log(V0/V)
    return ans

def mtec_096():
    C,V=470e-6,36
    ans=0.5*C*V**2
    return ans

def mtec_097():
    V,R=24,330
    ans=2*V**2/R
    return ans

def mtec_098():
    a,b,f=0.20,0.30,60
    ans=2*pi*f*(a+b)
    return ans
