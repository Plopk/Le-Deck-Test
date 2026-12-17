/* Lot 3: independent reward effect. Deletion retains beta26 combustion. */
(()=>{
const duration=1500;
celebrate=async function(m,h){
 const root=$('modal'),original=root.querySelector('.mission'),counter=root.querySelector('.home-stats b');
 let card=original;
 const today=sum(s.history.filter(x=>x.date===day())),start=today-h.xp,goal=s.settings.goal;
 const crossed=today>=goal&&start<goal&&s.goalCelebrated!==day();
 root.classList.add('reward-running');root.querySelectorAll('button').forEach(b=>b.disabled=true);
 const update=x=>{if(counter)counter.textContent=x+' / '+goal+' XP';const bar=root.querySelector('.daily-track i');if(bar)bar.style.width=Math.min(100,x/goal*100)+'%'};
 const note=(i)=>{if(s.settings.effects&&s.settings.ev)audio().then(()=>tone(440*Math.pow(2,i/7),ac.currentTime,.12,s.settings.ev/100*.38,'triangle')).catch(()=>{})};
 update(start);if(s.settings.effects&&s.settings.ev){duck();soundtrack.volume=Math.min(1,s.settings.mv/100)*.12;}
 try{
 if(original&&counter&&DeckMotion.enabled()){
 const rect=original.getBoundingClientRect();card=original.cloneNode(true);card.removeAttribute('id');card.classList.add('reward-copy34');card.setAttribute('aria-hidden','true');Object.assign(card.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',boxSizing:'border-box'});root.append(card);original.classList.add('reward-original34');
 await new Promise(resolve=>{
 const r=card.getBoundingClientRect(),q=counter.getBoundingClientRect(),tx=q.left+q.width/2,ty=q.top+q.height/2;
 const layer=document.createElement('canvas');
 layer.className='fx20';layer.width=Math.ceil(innerWidth/2);layer.height=Math.ceil(innerHeight/2);root.append(layer);const g=layer.getContext('2d');
 const cells=Array.from({length:816},(_,i)=>({x:i%24,y:Math.floor(i/24),rank:((Math.sin(i*127.1+311.7)*43758.5453)%1+1)%1}));
 const ps=cells.filter((_,i)=>i%5===0).map((p,i)=>({...p,b:.06+p.rank*.52,end:.70+(i%6)*.055,a:i*2.39996}));
 let t0=null,last=-100,credited=0,finished=false;
 function finish(){if(finished)return;finished=true;clearTimeout(timer);layer.remove();card.remove();resolve()}
 const timer=setTimeout(finish,duration+400);
 function frame(t){try{if(finished)return;if(!card.isConnected){finish();return}if(t0===null){t0=t;requestAnimationFrame(frame);return}const f=Math.min(1,(t-t0)/duration);if(t-last>=30||f===1){last=t;const path=cells.filter(p=>f<.06+p.rank*.52).map(p=>{const x=p.x*r.width/24,y=p.y*r.height/34,w=r.width/24,h=r.height/34;return `M${x} ${y}h${w}v${h}h${-w}Z`}).join(' ');card.style.clipPath=path?`path('${path}')`:'inset(100%)';g.clearRect(0,0,layer.width,layer.height);let arrived=0;for(const p of ps){if(f>=p.end){arrived++;continue}if(f<p.b)continue;const k=(f-p.b)/(p.end-p.b),x=r.left+(p.x+.5)*r.width/24,y=r.top+(p.y+.5)*r.height/34,arc=Math.sin(Math.PI*k)*32;const px=(x+(tx-x)*k*k+Math.cos(p.a)*arc)/2,py=(y+(ty-y)*k*k+Math.sin(p.a)*arc)/2;g.fillStyle=['#fff9d6','#ffe39a','#f7c75b'][p.x%3];g.fillRect(Math.round(px),Math.round(py),p.x%3===0?2:1,p.x%3===0?2:1)}const step=Math.floor(arrived/ps.length*6);if(step>credited){credited=step;update(start+Math.round(h.xp*step/6));note(step)}}if(f<1)requestAnimationFrame(frame);else finish()}catch(e){console.error('Reward effect',e);finish()}}
 requestAnimationFrame(frame);
 });
 }
 update(today);
 if(crossed){s.goalCelebrated=day();save();if(s.settings.effects&&s.settings.ev)sound(75);if(counter&&DeckMotion.enabled()){counter.parentElement.classList.add('goal-flash17');await new Promise(r=>setTimeout(r,500))}}
 }finally{if(card!==original)card.remove();original?.classList.remove('reward-original34');root.classList.remove('reward-running');afterReward(m)}
};
})();
