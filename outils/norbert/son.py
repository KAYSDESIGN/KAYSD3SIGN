import numpy as np,soundfile as sf,json,subprocess
from scipy.signal import butter,sosfilt,resample_poly
SR=44100;D=13.3;n=int(SR*D);rg=np.random.default_rng(3)
mus=np.zeros(n);fx=np.zeros(n);vo=np.zeros(n)
def put(b,t,x,g=1):
    i=int(t*SR);x=x[:max(0,n-i)];b[i:i+len(x)]+=g*x
T=lambda d:np.arange(int(d*SR))/SR
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def bell(d):
    t=T(d);x=np.zeros(len(t))
    for k in np.arange(0,d,.045):
        i=int(k*SR);u=t[:len(t)-i];f=1.0 if int(k/.045)%2 else 1.06
        x[i:]+=np.exp(-u*16)*(np.sin(2*np.pi*2100*f*u)+.6*np.sin(2*np.pi*3370*f*u)+.35*np.sin(2*np.pi*5200*f*u))
    return x/abs(x).max()
def thud(f=90,d=.35):t=T(d);return np.sin(2*np.pi*(f*t+f*.08*(1-np.exp(-t*25))))*np.exp(-t*13)+.5*bp(rg.normal(size=len(t)),150,2500)*np.exp(-t*45)
def whoosh(d,a=500,b=3500):t=T(d);return bp(rg.normal(size=len(t)),a,b)*np.sin(np.pi*t/d)**2
def boing(f0,f1,d):t=T(d);f=f0+(f1-f0)*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*4)
def pluck(f,d=.45):t=T(d);return sum(np.sin(2*np.pi*f*k*t)/k**1.6*np.exp(-t*(7+3*k)) for k in range(1,6))
put(fx,0,bell(2.42),.5);put(fx,0,boing(250,700,.4),.45);put(fx,.42,thud(110),.6)
put(fx,2.12,whoosh(.28),.7);put(fx,2.4,thud(130),1.2);put(fx,2.42,boing(900,300,.35),.3)
for k in np.arange(3.4,5.25,.105):put(fx,k,bp(rg.normal(size=1200),1800,5000)*np.exp(-np.arange(1200)/200),.8)
put(fx,3.35,whoosh(1.8,300,1400),.35)
for s in(4.3,):t=T(.7);put(fx,s,bp(((t*42)%1-.5)*np.sin(np.pi*t/.7),80,900),.7)
put(fx,5.52,boing(350,1500,.3),.55);put(fx,5.52,thud(160,.25),.7)
for k in np.arange(7.3,9.2,.131):put(fx,k,thud(200+30*(int(k*8)%2),.12),.5)
for k in(7.35,8.3):put(fx,k,whoosh(.6),.55)
t=T(.42);put(fx,9.3,bp(np.sign(np.sin(2*np.pi*np.cumsum(900-600*t/.42)/SR)),400,3000)*np.exp(-t*4),.28);put(fx,9.3,whoosh(.45,1500,6000),.5)
for k,g in((11.4,.6),(11.47,.2)):t=T(.15);put(fx,k,np.sin(2*np.pi*2600*t)*np.exp(-t*45)+.6*np.sin(2*np.pi*4100*t)*np.exp(-t*60),g)
put(fx,11.5,whoosh(.3),.6);put(fx,11.8,thud(70,.5),1.4);put(fx,11.82,boing(180,320,.45),.35)
put(fx,12.9,bell(.4),.55)
N=lambda m:440*2**((m-69)/12)
# musique originale : pizzicato, puis version rapide pendant la course
def seq(a,b,st,notes,g):
    i=0;k=a
    while k<b-.02:
        m=notes[i%len(notes)]
        if m:put(mus,k,pluck(N(m)),g)
        if i%4==0:put(mus,k,pluck(N([48,43,45,41][(i//4)%4]),.6),g*1.1)
        k+=st;i+=1
seq(.45,3.2,.2,[72,0,76,79,0,76,74,71,72,0,69,72,0,76],.2)
seq(3.4,5.4,.17,[79,76,72,76,77,74,71,74],.2)
seq(7.3,9.25,.1,[72,74,76,77,79,77,76,74,71,72,74,76,77,76,74,72],.24)
env=np.zeros(n)
for k,s in{"1":.75,"2":3.55,"3":5.8,"4":7.5,"5":10.1,"6":12.1}.items():
    w,sr=sf.read(f"voix/M1_{k}.wav");w=resample_poly(w,147,160) if sr==48000 else resample_poly(w,SR,sr)
    w=w/np.sqrt(np.mean(w[abs(w)>.02]**2))*.17
    put(vo,s,w)
    print(k,s,round(s+len(w)/SR,2))
e=[float(np.sqrt(np.mean(vo[int(i/24*SR):int((i+1)/24*SR)]**2))) for i in range(int(D*24))]
e=[0 if 84<=i<112 else min(1,x*3.6) for i,x in enumerate(e)]
json.dump(e,open("voix.json","w"))
a=np.convolve(abs(vo),np.ones(4000)/4000,'same');duck=1-.62*np.clip(a/.06,0,1)
mx=vo*1.25+duck*(fx*.42+mus*.8)
mx=np.tanh(mx*1.3)/1.3;mx[-300:]*=np.linspace(1,0,300)
sf.write("brut.wav",np.stack([mx,mx],1),SR)
