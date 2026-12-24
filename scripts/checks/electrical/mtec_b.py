"""Answer checks for MTEC part B."""
from math import acos, atan, ceil, cos, floor, pi, sin, sqrt, tan

from netlist import par, solve


def mtec_102():
    r1,r10=150,390
    ans=r10/r1
    return ans

def mtec_103():
    V=400
    ans=1+V/1000
    return ans

def mtec_105():
    a,b,c=396,404,388
    m=(a+b+c)/3
    ans=max(abs(a-m),abs(b-m),abs(c-m))/m*100
    return ans

def mtec_111():
    R,short=4.0,0.05
    ans=R*(1-short)
    return ans

def mtec_112():
    a,b,c=13,14,18
    m=(a+b+c)/3
    ans=(c-m)/m*100
    return ans

def mtec_114():
    n,d,D=1740,150,450
    ans=n*d/D
    return ans

def mtec_117():
    n,t,men=24,45,2
    ans=n*t/60*men
    return ans

def mtec_118():
    h,a,b,rate=6000,11.0,11.8,10.50
    ans=(b-a)*h*rate
    return ans

def mtec_124():
    Im,Rm,I=0.001,100,0.005
    ans=Im*Rm/(I-Im)
    return ans

def mtec_125():
    Vm,Rm,V=50,10000,300
    ans=Rm*(V/Vm-1)
    return ans

def mtec_126():
    a,b,I=200,5,3.4
    ans=I*a/b
    return ans

def mtec_129():
    P0,V,I=1472,230,8.0
    ans=P0/(V*I)
    return ans

def mtec_131():
    I,V=2.0,36
    ans=V/I
    return ans

def mtec_132():
    f,P0=57,4
    ans=120*f/P0
    return ans

def mtec_135():
    n,P0,f=1152,6,60
    Ns=120*f/P0
    ans=(Ns-n)/Ns*100
    return ans

def mtec_136():
    reading,N=6.5,10
    ans=reading/N
    return ans

def mtec_124():
    Im,Rm,I=0.001,100,0.005
    ans=Im*Rm/(I-Im)
    return ans

def mtec_125():
    Vm,Rm,V=50,10000,300
    ans=Rm*(V/Vm-1)
    return ans

def mtec_126():
    a,b,I=200,5,3.4
    ans=I*a/b
    return ans

def mtec_129():
    P0,V,I=1472,230,8.0
    ans=P0/(V*I)
    return ans

def mtec_131():
    I,V=2.0,36
    ans=V/I
    return ans

def mtec_132():
    f,P0=57,4
    ans=120*f/P0
    return ans

def mtec_135():
    n,P0,f=1152,6,60
    Ns=120*f/P0
    ans=(Ns-n)/Ns*100
    return ans

def mtec_136():
    reading,N=6.5,10
    ans=reading/N
    return ans

def mtec_151():
    d,rate=12,100000
    ans=d*rate
    return ans

def mtec_152():
    n,cap,hrs=50,20,8
    ans=ceil(n/cap)*hrs
    return ans

def mtec_153():
    n,hrs=2,400000
    ans=n*1e6/hrs
    return ans

def mtec_154():
    days,hrs=90,250000
    ans=days*1e6/hrs
    return ans

def mtec_161():
    n,t,m=18,12,30
    ans=(n*t+m)/60
    return ans

def mtec_165():
    need,period=300,120
    ans=ceil(need/period)
    return ans

def mtec_179():
    rod,out,mn=3000,450,2400
    ans=rod-out-mn
    return ans

def mtec_180():
    V,R=230,1000
    ans=V/R*1000
    return ans

def mtec_181():
    L,h=5.0,4.8
    ans=L/4
    return ans

def mtec_182():
    s,b,f=4,3,3
    ans=(s+b)/(s+b+f)*100
    return ans

def mtec_183():
    V,a,b,br=230,2500,1500,15
    ans=(a+b)/V-br
    return ans

def mtec_179():
    rod,out,mn=3000,450,2400
    ans=rod-out-mn
    return ans

def mtec_180():
    V,R=230,1000
    ans=V/R*1000
    return ans

def mtec_181():
    L,h=5.0,4.8
    ans=L/4
    return ans

def mtec_182():
    s,b,f=5,3,2
    ans=(s+b)/(s+b+f)*100
    return ans

def mtec_183():
    V,a,b,br=230,2500,1500,15
    ans=(a+b)/V-br
    return ans
