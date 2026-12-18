/* Original physical + magical card presentation. Uses production card DOM, no new face or rule. */
(()=>{
'use strict';
const root=$('modal'),duration=1500,clamp=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,t)=>a+(b-a)*t;
const hash=(i,j)=>{const a=Math.sin(i*127.1+j*311.7)*43758.5453;return a-Math.floor(a)};
const level=xp=>Math.min(4,Math.max(0,Math.floor(Math.log2(Math.max(50,Number(xp)||50)/50))));
const colors={classic:['#fff8df','#f3d9a1','#bda27a'],permanent:['#fff9c8','#f8ce67','#bd8b36'],major:['#fff2e4','#a3e6dc','#ddb5ec'],none:['#fff8df','#f3d9a1','#bda27a']};
function meta(c,m){return {kind:m?.type||c.dataset.material||'classic',xp:m?reward(m):parseInt(c.querySelector('.hd-xp')?.textContent)||100,urgent:m?.urgent||c.classList.contains('urgent35')||!!c.querySelector('.hd-urgent')}}
let seq=0,noiseBuffer;
function noise(t,d,gain,frequency,mode='bandpass'){
 if(!noiseBuffer){noiseBuffer=ac.createBuffer(1,Math.floor(ac.sampleRate*.5),ac.sampleRate);const data=noiseBuffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1}
 const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=noiseBuffer;f.type=mode;f.frequency.value=frequency;f.Q.value=.7;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.0001,gain),t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.connect(f).connect(g).connect(window.DeckAudio39?.fxInput()||ac.destination);src.start(t,0,d);src.stop(t+d+.01);
}
function sound38(event,kind='classic',xp=100,urgent=false,step=0){
 if(!s.settings.effects||!s.settings.ev||document.hidden)return;
 if(window.DeckAudio39&&['forge','burn'].includes(event)){window.DeckAudio39.cue(event);return}
 try{audio().then(()=>{
  if(!s.settings.effects||!s.settings.ev||document.hidden)return;
  const t=ac.currentTime+.012,v=s.settings.ev/100,n=level(xp),variation=[1,.98,1.025,.965,1.015][seq++%5],base=(kind==='permanent'?520:kind==='major'?440:330)*variation;
  const note=(f,delay,d,g,w='triangle')=>tone(f,t+delay,d,v*g,w);
  const chord=(f,delay,g)=>{note(f,delay,.22,g);if(n>=1)note(f*1.5,delay+.025,.23,g*.48,'sine');if(n>=2)note(f*2,delay+.062,.24,g*.32,'sine');if(n>=3)note(f*2.5,delay+.09,.23,g*.21,'sine');if(n>=4)note(f*3,delay+.12,.2,g*.13,'sine')};
  if(event==='open'||event==='touch'){
   noise(t,event==='open'?.11:.055,v*(event==='open'?.12:.07),kind==='classic'?1350:kind==='permanent'?2100:1650);
   if(kind==='classic'){note(base*.5,.014,.08,.08,'sine');if(n>0)note(base,.028,.12,.055+n*.008,'triangle')}
   else chord(base,.02,event==='open'?.12:.07);
   if(kind==='permanent')note(base*2.76,.04,.16,.045,'sine');
   if(kind==='major')note(base*1.26,.045,.18,.045,'sine');
   if(urgent)noise(t+.04,.10,v*.045,2700,'highpass');
  }else if(event==='forge'){
   noise(t,.13,v*.09,1200);[1,1.125,1.25,1.5,2].forEach((ratio,i)=>note(base*ratio,i*.23,.23,.09+i*.009,'triangle'));chord(base*2,1.22,.13);
  }else if(event==='reward'){
   const f=440*Math.pow(2,step/7);note(f,0,.13,.23+n*.025);if(step===6)chord(f,.065,.09);
  }else if(event==='burn'){
   [0,.08,.23,.38].forEach((delay,i)=>noise(t+delay,.09,v*(.12-i*.02),2300-i*350,'bandpass'));
   note(140,0,.22,.07,'triangle');note(85,.16,.23,.035,'sine');
  }else if(event==='store'){noise(t,.08,v*.09,1000);note(base*.6,.035,.12,.055,'sine')}
 }).catch(()=>{})}catch{}
}
function front(p,x){return clamp(1-p+(0.045*Math.sin(x*11+p*14)+.018*Math.sin(x*37-p*10))*Math.sin(Math.PI*p))}
function poly(p){if(p<=0)return 'inset(100% 0 0)';if(p>=1)return 'none';const a=Array.from({length:25},(_,i)=>{const x=i/24;return (x*100).toFixed(2)+'% '+(front(p,x)*100).toFixed(2)+'%'});return 'polygon('+a.join(',')+',100% 100%,0 100%)'}
function resetTouch(c){c.classList.remove('touch38');c.style.removeProperty('--rx38');c.style.removeProperty('--ry38');c.style.removeProperty('--fx38');c.style.removeProperty('--fy38')}
function interactive(c,m){
 if(!c||c.dataset.interactive38)return;c.dataset.interactive38='1';const details=meta(c,m);
 let id=null,rect=null, sparks=null,lastSound=0;
 const stop=()=>{id=null;resetTouch(c);sparks?.remove();sparks=null};
 c.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||root.classList.contains('reward-running')||root.dataset.forge38==='building'||c.dataset.storing)return;
  if(e.target.closest('button,a,input,select'))return;
  rect=c.getBoundingClientRect();id=e.pointerId;
  if(performance.now()-lastSound>140){sound38('touch',details.kind,details.xp,details.urgent);lastSound=performance.now()}
  if(!DeckMotion.enabled())return;
  c.classList.add('touch38');move(e);
  if(details.urgent){sparks=document.createElement('span');sparks.className='touch-embers38';sparks.setAttribute('aria-hidden','true');for(let i=0;i<9;i++){let p=document.createElement('i');p.style.cssText='--x:'+((e.clientX-rect.left)/rect.width*100)+'%;--y:'+((e.clientY-rect.top)/rect.height*100)+'%;--dx:'+Math.round((hash(i,8)-.5)*75)+'px;--dy:'+Math.round(-20-hash(i,4)*62)+'px';sparks.append(p)}c.append(sparks)}
 });
 function move(e){if(id!==e.pointerId||!DeckMotion.enabled()||!rect)return;const x=clamp((e.clientX-rect.left)/rect.width),y=clamp((e.clientY-rect.top)/rect.height);c.style.setProperty('--rx38',((.5-y)*10)+'deg');c.style.setProperty('--ry38',((x-.5)*10)+'deg');c.style.setProperty('--fx38',x*100+'%');c.style.setProperty('--fy38',y*100+'%')}
 c.addEventListener('pointermove',move);for(const ev of ['pointerup','pointercancel','pointerleave','lostpointercapture'])c.addEventListener(ev,stop);

}
let operation=0;
function forge(c,{dismiss=true}={}){
 if(!c)return Promise.resolve();const token=++operation,m=meta(c);c.getAnimations?.().forEach(a=>a.cancel());
 c.dataset.forge38='true';root.dataset.forge38='building';
 const hint=document.createElement('p');hint.className='forge-hint38';hint.textContent='Toucher la carte pour continuer';hint.hidden=true;root.append(hint);
 if(dismiss){c.setAttribute('aria-disabled','true');c.onclick=null;c.onkeydown=null}
 let canvas=null,raf=0,timer=0,finished=false,start=null;
 function ready(){
  if(finished)return;finished=true;cancelAnimationFrame(raf);clearTimeout(timer);canvas?.remove();
  if(token!==operation||!c.isConnected||!root.open){hint.remove();return}
  c.style.removeProperty('clip-path');c.style.removeProperty('-webkit-clip-path');root.classList.remove('forge-running38','reward-running');root.dataset.forge38='ready';c.removeAttribute('aria-disabled');hint.hidden=false;interactive(c);
  if(dismiss){
   const leave=async()=>{if(c.dataset.storing||root.dataset.forge38!=='ready')return;c.dataset.storing='1';root.dataset.forge38='leaving';resetTouch(c);sound38('store',m.kind,m.xp);
    if(DeckMotion.enabled()){root.classList.add('reward-running');try{await DeckMotion.play(c,[{transform:'translateY(0)',opacity:1},{transform:'translateY(35px) scale(.93)',opacity:0}],240)}finally{root.classList.remove('reward-running')}}
    if(c.isConnected&&root.open){delete root.dataset.forge38;close()}
   };
   c.onclick=leave;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();leave()}};
  }
 }
 if(!DeckMotion.enabled()){ready();sound38('open',m.kind,m.xp,m.urgent);return Promise.resolve()}
 root.classList.add('forge-running38','reward-running');c.style.clipPath=c.style.webkitClipPath=poly(0);sound38('forge',m.kind,m.xp,m.urgent);
 try{
  canvas=document.createElement('canvas');canvas.className='forge-particles38';canvas.setAttribute('aria-hidden','true');canvas.width=Math.ceil(innerWidth/2);canvas.height=Math.ceil(innerHeight/2);root.append(canvas);const g=canvas.getContext('2d');if(!g)throw Error('Canvas indisponible');
  const r=c.getBoundingClientRect(),palette=colors[m.kind]||colors.classic,ps=Array.from({length:168},(_,i)=>{const x=hash(i+1,19),y=hash(i+7,83),arrive=.20+.68*(1-y),travel=.16+hash(i,27)*.11;return {x,y,arrive,travel,side:i%2?1:-1,offset:hash(i,11),size:i%7===0?2:1,shade:i%3}});
  let last=-Infinity;
  function tick(t){
   if(token!==operation||!c.isConnected||!root.open){ready();return}
   if(start===null)start=t;const f=clamp((t-start)/duration);
   if(t-last<29&&f<1){raf=requestAnimationFrame(tick);return}last=t;
   const p=clamp((f-.10)/.82);c.style.clipPath=c.style.webkitClipPath=poly(p);c.dataset.forgeProgress38=p.toFixed(3);
   g.clearRect(0,0,canvas.width,canvas.height);
   if(p>0&&p<1){
    for(let i=0;i<48;i++){const x=i/47,y=front(p,x);g.globalAlpha=.35+hash(i,Math.floor(f*24))*.6;g.fillStyle=palette[i%3];g.fillRect(Math.round((r.left+x*r.width)/2),Math.round((r.top+y*r.height)/2),i%5===0?3:2,2)}
   }
   for(const a of ps){const born=a.arrive-a.travel;if(f<born||f>a.arrive+.07)continue;const k=clamp((f-born)/a.travel),e=k*k*(3-2*k);
    const sx=a.side<0?Math.max(5,r.left-22-a.offset*27):Math.min(innerWidth-5,r.right+22+a.offset*27),sy=Math.min(innerHeight-10,r.bottom+36+a.offset*48);
    const tx=r.left+a.x*r.width,ty=r.top+a.y*r.height,px=lerp(sx,tx,e)+a.side*Math.sin(k*Math.PI)*18,py=lerp(sy,ty,e)-Math.sin(k*Math.PI)*24;
    g.globalAlpha=f>a.arrive?clamp(1-(f-a.arrive)/.07):Math.min(1,k*6);g.fillStyle=palette[a.shade];g.fillRect(Math.round(px/2),Math.round(py/2),a.size,a.size);
   }
   if(f>.91){g.globalAlpha=Math.sin(clamp((f-.91)/.09)*Math.PI)*.20;g.fillStyle=palette[0];g.fillRect(r.left/2,r.top/2,r.width/2,r.height/2)}
   g.globalAlpha=1;if(f<1)raf=requestAnimationFrame(tick);else ready();
  }
  raf=requestAnimationFrame(tick);timer=setTimeout(ready,duration+700);
 }catch{ready()}
 return Promise.resolve();
}
appearance20=c=>forge(c);
const oldCard=card;card=function(m){oldCard(m);const c=root.querySelector('.mission');if(!c||!m)return;interactive(c,m);sound38('open',m.type,reward(m),m.urgent);if(DeckMotion.enabled()){c.getAnimations?.().forEach(a=>a.cancel());DeckMotion.play(c,[{transform:'translateY(18px) rotate(-2deg)',opacity:.78},{transform:'translateY(-3px) rotate(.3deg)',opacity:1},{transform:'translateY(0) rotate(0)',opacity:1}],300)}};
const oldPixels=pixels;pixels=function(c){const m=c?meta(c):{};sound38('burn',m.kind,m.xp,m.urgent);return oldPixels(c)};
const oldShow=show;show=function(html){++operation;delete root.dataset.forge38;root.classList.remove('forge-running38');oldShow(html)};
root.addEventListener('cancel',e=>{if(root.dataset.forge38)e.preventDefault()});
window.Deck38={forge,interactive,sound:sound38,level,front,poly,meta};
const oldSettings=settings;settings=function(){
 oldSettings();
 const test=$('test-card36');if(!test)return;
 const label=document.createElement('label');label.textContent='Matière de test';const select=document.createElement('select');select.id='test-material38';
 for(const [v,t] of [['classic','Ivoire'],['permanent','Or'],['major','Polychrome']]){const opt=document.createElement('option');opt.value=v;opt.textContent=t;select.append(opt)}label.append(select);
 const urgentLabel=document.createElement('label');urgentLabel.className='switch36';urgentLabel.textContent='Urgence de test';const check=document.createElement('input');check.type='checkbox';check.id='test-urgent38';check.setAttribute('role','switch');urgentLabel.append(check);
 const build=document.createElement('button');build.id='test-forge38';build.className='wide';build.textContent='Tester la forge lumineuse';
 build.onclick=()=>{const m={id:'isolated-forge38',title:'Carte de test',type:select.value,effort:'Tranquille',xp:100,urgent:check.checked,requires:[],art:'card',created:day()};show(paper(m,''));const c=root.querySelector('.mission');c.setAttribute('role','button');c.tabIndex=0;c.setAttribute('aria-label','Fermer la carte de test');forge(c)};
 test.before(label,urgentLabel);test.after(build);
};
})();
