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
