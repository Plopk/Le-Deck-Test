/* Live-card dissolution / combustion; same independent clone for both. */
(()=>{
const root=$('modal'),duration=1500;
const clamp=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,f)=>a+(b-a)*f;
const hash=(x,y)=>{const a=Math.sin(x*127.1+y*311.7)*43758.5453;return a-Math.floor(a)};
function noise(x,y){const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);return lerp(lerp(hash(a,b),hash(a+1,b),u),lerp(hash(a,b+1),hash(a+1,b+1),u),v)}
// Contiguous, multiscale erosion: a light front breaks into fine luminous fragments.
function rank(x,y){return clamp(.22*x+.18*(1-y)+.34*noise(x*5,y*5)+.19*noise(x*13,y*13)+.07*noise(x*31,y*31))}
function createLightMask(w,h){
 const mask=document.createElement('canvas'),edge=document.createElement('canvas');mask.width=edge.width=w;mask.height=edge.height=h;
 const mg=mask.getContext('2d'),eg=edge.getContext('2d'),mi=mg.createImageData(w,h),ei=eg.createImageData(w,h),field=new Float32Array(w*h);
 for(let i=0;i<field.length;i++)field[i]=rank((i%w+.5)/w,(Math.floor(i/w)+.5)/h);
 function draw(progress){
  const cut=progress*1.16-.08;
  for(let i=0;i<field.length;i++){let p=i*4,d=field[i]-cut,keep=d>0;mi.data[p]=mi.data[p+1]=mi.data[p+2]=255;mi.data[p+3]=keep?255:0;
   ei.data[p]=255;ei.data[p+1]=d<.023?250:219;ei.data[p+2]=d<.023?222:146;ei.data[p+3]=keep&&d<.045&&progress>0&&progress<1?Math.round(230*(1-d/.045)):0}
  mg.putImageData(mi,0,0);eg.putImageData(ei,0,0);
 }
 return {mask,edge,draw,dispose(){}};
}
function createBurnMask(w,h){
 let engine;try{engine=window.deckBurn26.engine(w,h);root.dataset.burn35='webgl'}catch{engine=window.deckBurn26.fallback(w,h);root.dataset.burn35='raster'}
 const mask=document.createElement('canvas'),edge=document.createElement('canvas');mask.width=edge.width=w;mask.height=edge.height=h;const mg=mask.getContext('2d'),eg=edge.getContext('2d');
 function draw(progress){engine.draw(progress,0);mg.clearRect(0,0,w,h);mg.drawImage(engine.c,0,0);engine.draw(progress,1);eg.clearRect(0,0,w,h);eg.drawImage(engine.c,0,0)}
 return {mask,edge,draw,dispose(){engine.dispose()}};
}
// Convert contiguous opaque runs of the exact existing binary alpha field to CSS geometry.
 // No asynchronous PNG decode or image replacement during either animation.
function maskGeometry(data,w,h,width,height){
 const sx=width/w,sy=height/h,fmt=n=>Math.round(n*100)/100;
 let path=[],active=new Map();
 function emit(run){let x=fmt(run.x*sx),y=fmt(run.y*sy),x2=fmt(run.end*sx),y2=fmt(run.bottom*sy);path.push(`M${x} ${y}H${x2}V${y2}H${x}Z`)}
 for(let y=0;y<h;y++){
  const next=new Map();
  for(let x=0;x<w;){while(x<w&&data[(y*w+x)*4+3]<128)x++;if(x===w)break;const start=x;while(x<w&&data[(y*w+x)*4+3]>=128)x++;
   const key=start+':'+x,run=active.get(key)||{x:start,end:x,y,bottom:y};run.bottom=y+1;next.set(key,run);active.delete(key);
  }
  for(const run of active.values())emit(run);active=next;
 }
 for(const run of active.values())emit(run);
 return path.length?'path("'+path.join(' ')+'")':'inset(100%)';
}
function cloneVisible(original,kind){
 // Scroll only if the card is outside the viewport. The modal remains the top layer.
 root.scrollTop=0;
 original.getAnimations?.().forEach(a=>a.cancel());
 let r=original.getBoundingClientRect();
 if(r.top<5||r.bottom>innerHeight-5){original.scrollIntoView({block:'center',behavior:'auto'});r=original.getBoundingClientRect()}
 const copy=original.cloneNode(true);copy.removeAttribute('id');copy.removeAttribute('role');copy.removeAttribute('tabindex');
 copy.classList.add('effect-copy35');if(kind==='light')copy.classList.add('reward-copy34');copy.setAttribute('aria-hidden','true');
 Object.assign(copy.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',position:'fixed'});
 // Freeze the exact material at the start; no missing canvas content in a clone.
 const originals=original.querySelectorAll('canvas.poly36'),copies=copy.querySelectorAll('canvas.poly36');originals.forEach((c,i)=>{const dst=copies[i];if(dst){dst.width=c.width;dst.height=c.height;dst.getContext('2d')?.drawImage(c,0,0)}});
 root.classList.add('effect-running35','reward-running');root.append(copy);
 original.classList.add('effect-original35','reward-original34');
 return {copy,r};
}
function runEffect(original,kind,target,onCredit){
 if(!original||!DeckMotion.enabled())return Promise.resolve();
 let copy,r,layer,mask,timeout,raf,done=false,resolve,processed=0;
 const promise=new Promise(r=>resolve=r);
 const buttons=[...root.querySelectorAll('button')],states=buttons.map(b=>b.disabled);
 buttons.forEach(b=>b.disabled=true);
 function finish(){
  if(done)return;done=true;cancelAnimationFrame(raf);clearTimeout(timeout);
  try{mask?.dispose()}catch{}
  layer?.remove();copy?.remove();
  // Keep the original invisible until the caller closes the modal in its continuation.
  root.classList.remove('effect-running35','reward-running');
  if(original?.isConnected){original.style.visibility='hidden';original.classList.remove('effect-original35','reward-original34')}
  buttons.forEach((b,i)=>{if(b.isConnected)b.disabled=states[i]});
  resolve();
 }
 try{
  ({copy,r}=cloneVisible(original,kind));const w=Math.max(1,Math.ceil(r.width/(kind==='light'?2.2:2.5))),h=Math.max(1,Math.ceil(r.height/(kind==='light'?2.2:2.5)));
  mask=kind==='light'?createLightMask(w,h):createBurnMask(w,h);
  layer=document.createElement('canvas');layer.className='fx20';layer.width=Math.ceil(innerWidth/2);layer.height=Math.ceil(innerHeight/2);root.append(layer);
  const g=layer.getContext('2d');g.imageSmoothingEnabled=false;
  const q=target?.getBoundingClientRect();let tx=q?q.left+q.width/2:r.left+r.width/2,ty=q?q.top+q.height/2:r.top;
  const particles=Array.from({length:kind==='light'?352:91},(_,i)=>{
   const u=kind==='light'?((i%16)+.5)/16:hash(i+1,19),v=kind==='light'?(Math.floor(i/16)+.5)/22:hash(i+7,83),a=i*2.39996;
   const born=kind==='light'? .08+.58*clamp((rank(u,v)+.08)/1.16):.12+hash(i,59)*.66;
   return {u,v,a,born,end:kind==='light'?Math.min(.985,born+.34+.14*hash(i,7)):.99,size:i%6===0?3:2,shade:i%3};
  });
  let first=null,last=-Infinity;
  // First render is unmasked; removal begins only after the actual clone is visible.
  function frame(t){
   try{
    if(done)return;if(!copy.isConnected||!root.open){finish();return}
    if(first===null){first=t;raf=requestAnimationFrame(frame);return}
    const f=clamp((t-first)/duration);
    if(t-last<29&&f<1){raf=requestAnimationFrame(frame);return}last=t;
    g.clearRect(0,0,layer.width,layer.height);
    const progress=kind==='light'?clamp((f-.08)/.58):clamp((f-.08)/.86);
    if(progress>0){
     mask.draw(progress);
     const geometry=maskGeometry(mask.mask.getContext('2d').getImageData(0,0,w,h).data,w,h,r.width,r.height);
     const clip=CSS.supports('clip-path',geometry)?geometry:`inset(0 0 ${Math.round(progress*100)}% 0)`;
     copy.style.clipPath=copy.style.webkitClipPath=clip;
     g.drawImage(mask.edge,r.left/2,r.top/2,r.width/2,r.height/2);
    }
    let arrived=particles.filter(p=>f>=p.end).length;
    if(kind==='light'&&arrived!==processed){processed=arrived;onCredit?.(arrived,particles.length)}
    if(kind==='light'&&target){const fill=target.querySelector('i');const tr=target.getBoundingClientRect();tx=tr.left+(fill?.getBoundingClientRect().width||0);ty=tr.top+tr.height/2;}
    for(const p of particles){if(f>=p.end){continue}if(f<p.born)continue;const k=clamp((f-p.born)/(p.end-p.born)),x=r.left+p.u*r.width,y=r.top+p.v*r.height;
     let px,py;
     if(kind==='light'){const arc=Math.sin(Math.PI*k)*(13+12*hash(p.u*200,p.v*200)),v=k*k*(3-2*k);px=lerp(x,tx,v)+Math.cos(p.a)*arc;py=lerp(y,ty,v)+Math.sin(p.a)*arc-14*Math.sin(Math.PI*k);g.globalAlpha=Math.max(.35,1-k*.43);g.fillStyle=['#fffbe6','#ffe8a6','#f5cd70'][p.shade]}
     else{px=x+Math.sin(k*3+p.a)*10*k;py=y-42*k;g.globalAlpha=(1-k)*.9;g.fillStyle=['#ffdb7b','#f98131','#b74725'][p.shade]}
     if(kind==='light'){
      const gx=Math.round(px/2),gy=Math.round(py/2),alpha=g.globalAlpha;
      g.globalAlpha=alpha*.20;g.fillStyle='#ffba36';g.fillRect(gx-2,gy-2,p.size+4,p.size+4);
      g.globalAlpha=alpha*.45;g.fillStyle='#ffdf79';g.fillRect(gx-1,gy-1,p.size+2,p.size+2);
      g.globalAlpha=alpha;g.fillStyle=p.shade===0?'#fffce8':p.shade===1?'#ffe89b':'#f9c95b';
      if(p.size===2&&Math.sin(f*45+p.a)>.15){g.fillRect(gx-2,gy,5,1);g.fillRect(gx,gy-2,1,5)}
     }
     g.fillRect(Math.round(px/2),Math.round(py/2),p.size,p.size);
    }g.globalAlpha=1;
    if(kind==='light'&&arrived>0&&arrived<particles.length){g.fillStyle='#ffdc8d';g.globalAlpha=.85;g.fillRect(Math.round(tx/2)-1,Math.round(ty/2)-3,3,7);g.globalAlpha=1}
    if(f<1)raf=requestAnimationFrame(frame);else finish();
   }catch(e){console.warn('Deck effet 35 : repli fin immédiate',e);finish()}
  }
  timeout=setTimeout(finish,duration+700);raf=requestAnimationFrame(frame);
 }catch(e){console.warn('Deck effet 35 indisponible',e);finish()}
 return promise;
}
pixels=el=>runEffect(el,'burn',null,null);
// Production reward presentation, callable with an isolated fictitious counter.
async function rewardVisual({xp,start,today,goal,doneCount,kind,crossed,onCross}){
 const original=root.querySelector('.mission'),counter=root.querySelector('.xp35'),track=root.querySelector('.daily-track');
 DeckUI35.scoreUpdate(root,start,goal,Math.max(0,doneCount-(kind==='complete'?1:0)));window.Deck39?.rewardStart(root,xp);
 if(s.settings.effects&&s.settings.ev){duck();if(window.DeckAudio39)window.DeckAudio39.cue('reward');else soundtrack.volume=Math.min(1,s.settings.mv/100)*.12}
 const note=i=>{if(window.Deck38){window.Deck38.sound('reward',original?.dataset.material||'classic',xp,false,i);return}if(s.settings.effects&&s.settings.ev)audio().then(()=>tone(440*Math.pow(2,i/7),ac.currentTime,.12,s.settings.ev/100*.38,'triangle')).catch(()=>{})};
 try{
  let lastNote=0;await runEffect(original,'light',track,(n,total)=>{DeckUI35.scoreUpdate(root,start+Math.round(xp*n/total),goal,n===total?doneCount:undefined);const step=Math.floor(n*6/total);if(step>lastNote){lastNote=step;note(step);window.Deck39?.rewardTick(root,step)}});
  DeckUI35.scoreUpdate(root,today,goal,doneCount);
  if(crossed){onCross?.();window.Deck39?.celebrateGoal(root);if(s.settings.effects&&s.settings.ev)sound(75);if(counter&&DeckMotion.enabled()){counter.closest('.score35')?.classList.add('goal-flash17');await new Promise(r=>setTimeout(r,500))}}
  if(DeckMotion.enabled()&&root.open){await new Promise(resolve=>{const hint=document.createElement('p');hint.className='reward-hold41';hint.textContent='Toucher pour continuer';hint.tabIndex=0;root.append(hint);const buttons=[...root.querySelectorAll('button')],states=buttons.map(b=>b.disabled);buttons.forEach(b=>b.disabled=true);let timer;const end=e=>{if(e){e.preventDefault();e.stopImmediatePropagation()}clearTimeout(timer);root.removeEventListener('click',end,true);hint.removeEventListener('keydown',key);hint.remove();buttons.forEach((b,i)=>{if(b.isConnected)b.disabled=states[i]});resolve()};const key=e=>{if(e.key==='Enter'||e.key===' ')end(e)};hint.addEventListener('keydown',key);root.addEventListener('click',end,true);timer=setTimeout(end,2000)})}
 }finally{/* Original stays hidden until its caller closes/replaces the modal. */}
}
celebrate=async function(m,h){
 const history=s.history.filter(x=>x.date===day()),today=sum(history),start=today-h.xp,goal=s.settings.goal,doneCount=history.filter(x=>x.kind==='complete').length;
 const crossed=today>=goal&&start<goal&&s.goalCelebrated!==day();
 try{await rewardVisual({xp:h.xp,start,today,goal,doneCount,kind:h.kind,crossed,onCross:()=>{s.goalCelebrated=day();save()}})}finally{afterReward(m)}
};
window.DeckEffects35={rank,createLightMask,maskGeometry,runEffect,rewardVisual};
})();
