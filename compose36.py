"""Original loop compositions, deterministic; no imported samples."""
import numpy as np, wave
from pathlib import Path
SR=22050
def compose(name,bpm,progression,melody,kind):
 beat=60/bpm;n=round(SR*beat*64);out=np.zeros((n,2),dtype=np.float64)
 rng=np.random.default_rng(360+kind)
 def add(start,dur,notes,amp,voice,pan=0):
  size=int(dur*SR); t=np.arange(size)/SR; a=np.zeros(size)
  for midi in notes:
   f=440*2**((midi-69)/12); ph=2*np.pi*f*t
   if voice=='pad': y=np.sin(ph+.07*np.sin(2*np.pi*1.3*t))+.22*np.sin(ph*2)+.09*np.sin(ph*3)
   elif voice=='bell': y=np.sin(ph)+.40*np.sin(ph*2.01)*np.exp(-t*5)+.14*np.sin(ph*3.02)*np.exp(-t*9)
   elif voice=='bass': y=np.sin(ph)+.22*np.sin(ph*2)+.1*np.sin(ph*3)
   else: y=np.sin(ph)+.12*np.sin(ph*3)+.04*np.sin(ph*5)
   a+=y
  a/=max(1,len(notes))
  attack={'pad':.16,'bell':.012,'bass':.025,'lead':.035}[voice];release={'pad':.36,'bell':.13,'bass':.08,'lead':.12}[voice]
  env=np.minimum(1,t/attack)*np.minimum(1,(dur-t)/release)
  if voice=='bell':env*=np.exp(-t*2.2)
  idx=(np.arange(size)+int(start*SR))%n
  out[idx,0]+=a*env*amp*np.sqrt((1-pan)/2);out[idx,1]+=a*env*amp*np.sqrt((1+pan)/2)
 def drum(start,typ):
  dur=.11 if typ=='hat' else .17;size=int(SR*dur);t=np.arange(size)/SR
  if typ=='hat':
   r=rng.normal(0,1,size);y=np.diff(r,prepend=0)*np.exp(-t*42)*.013
  else:y=np.sin(2*np.pi*(51*t+2*(1-np.exp(-t*34))))*np.exp(-t*26)*.095
  y*=np.minimum(1,t/.004)*np.minimum(1,(dur-t)/.018)
  ix=(np.arange(size)+int(start*SR))%n;out[ix]+=y[:,None]
 for bar in range(16):
  notes=progression[bar%len(progression)];start=bar*4*beat
  add(start,4*beat+.22,tuple(x+12 for x in notes),.14,'pad',-.1)
  for i,t in enumerate([0,1.5,2.5,3.5] if kind==0 else [0,2,3]):
   add(start+t*beat,.62*beat,[notes[0]-12+(0 if i%2==0 else 12)],.16,'bass')
  for i in range(8):
   if kind==0 or i%2==0:add(start+i*.5*beat,.78*beat,[notes[(i+bar)%len(notes)]+12],.052,'bell',(-.4 if i%2 else .4))
   if i%2:drum(start+i*.5*beat,'hat')
  for i in [0,2]:drum(start+i*beat,'kick')
  for k,offset in enumerate([.5,1.5,2.75] if kind==0 else [0,1.75,3]):
   m=melody[(bar*3+k)%len(melody)]
   if m:add(start+offset*beat,.9*beat,[m],.085 if kind==0 else .070,'lead',.15)
 dry=out.copy()
 out+=np.roll(dry,int(.27*SR),axis=0)*.10+np.roll(dry[:,::-1],int(.48*SR),axis=0)*.055
 out=np.tanh(out*1.8);out*=min(1,.70/max(.001,np.max(np.abs(out))))
 with wave.open(str(Path(name)),'wb') as w:w.setparams((2,2,SR,n,'NONE','not compressed'));w.writeframes((out*32767).astype('<i2').tobytes())
compose('music-veille.wav',96,[(50,53,57,60,64),(55,58,62,65,69),(48,52,55,59,62),(45,49,52,55,58)], [69,72,76,74,70,69,67,71,74,73,69,0,65,69,72,74,77,74,71,67,0,64,67,69],0)
compose('music-prisme.wav',84,[(45,48,52,55,59),(41,45,48,52,55),(48,52,55,59,62),(43,47,50,53,57)], [76,72,71,69,0,72,67,71,74,72,69,67,76,79,76,74,0,72,71,69,67,64,67,0],1)
