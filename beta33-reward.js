/* Lot 3: independent reward effect. Deletion retains beta26 combustion. */
(()=>{
const duration=1500;
celebrate=async function(m,h){
 const root=$('modal'),card=root.querySelector('.mission'),counter=root.querySelector('.home-stats b');
 const today=sum(s.history.filter(x=>x.date===day())),start=today-h.xp,goal=s.settings.goal;
 const crossed=today>=goal&&start<goal&&s.goalCelebrated!==day();
 root.classList.add('reward-running');root.querySelectorAll('button').forEach(b=>b.disabled=true);
 const update=x=>{if(counter)counter.textContent=x+' / '+goal+' XP';const bar=root.querySelector('.daily-track i');if(bar)bar.style.width=Math.min(100,x/goal*100)+'%'};
 const note=(i)=>{if(s.settings.effects&&s.settings.ev)audio().then(()=>tone(440*Math.pow(2,i/7),ac.currentTime,.12,s.settings.ev/100*.18,'triangle')).catch(()=>{})};
 update(start);if(s.settings.effects&&s.settings.ev)duck();
 try{
 if(card&&counter&&DeckMotion.enabled()){
 await new Promise(resolve=>{
 const r=card.getBoundingClientRect(),q=counter.getBoundingClientRect(),tx=q.left+q.width/2,ty=q.top+q.height/2;
 const mask=document.createElement('canvas'),layer=document.createElement('canvas');
 mask.width=24;mask.height=34;const mg=mask.getContext('2d');
 layer.className='fx20';layer.width=Math.ceil(innerWidth/2);layer.height=Math.ceil(innerHeight/2);root.append(layer);const g=layer.getContext('2d');
 const cells=Array.from({length:816},(_,i)=>({x:i%24,y:Math.floor(i/24),rank:((i*137)%817)/817}));
 const ps=cells.filter((_,i)=>i%5===0).map((p,i)=>({...p,b:.06+p.rank*.52,end:.70+(i%6)*.055,a:i*2.39996}));
 let t0=null,last=-100,credited=0,finished=false;
 function finish(){if(finished)return;finished=true;clearTimeout(timer);layer.remove();card.style.opacity='0';resolve()}
 const timer=setTimeout(finish,duration+400);
 function frame(t){try{if(finished)return;if(!card.isConnected){finish();return}if(t0===null)t0=t;const f=Math.min(1,(t-t0)/duration);if(t-last>=30||f===1){last=t;mg.clearRect(0,0,24,34);mg.fillStyle='#fff';for(const p of cells)if(f<.06+p.rank*.52)mg.fillRect(p.x,p.y,1,1);const url=`url(${mask.toDataURL()})`;card.style.maskImage=card.style.webkitMaskImage=url;card.style.maskSize=card.style.webkitMaskSize='100% 100%';card.style.maskRepeat=card.style.webkitMaskRepeat='no-repeat';g.clearRect(0,0,layer.width,layer.height);let arrived=0;for(const p of ps){if(f>=p.end){arrived++;continue}if(f<p.b)continue;const k=(f-p.b)/(p.end-p.b),x=r.left+(p.x+.5)*r.width/24,y=r.top+(p.y+.5)*r.height/34,arc=Math.sin(Math.PI*k)*32;const px=(x+(tx-x)*k*k+Math.cos(p.a)*arc)/2,py=(y+(ty-y)*k*k+Math.sin(p.a)*arc)/2;g.fillStyle=['#fff9d6','#ffe39a','#f7c75b'][p.x%3];g.fillRect(Math.round(px),Math.round(py),p.x%3===0?2:1,p.x%3===0?2:1)}const step=Math.floor(arrived/ps.length*6);if(step>credited){credited=step;update(start+Math.round(h.xp*step/6));note(step)}}if(f<1)requestAnimationFrame(frame);else finish()}catch(e){console.error('Reward effect',e);finish()}}
 requestAnimationFrame(frame);
 });
 }
 update(today);
 if(crossed){s.goalCelebrated=day();save();if(s.settings.effects&&s.settings.ev)sound(75);if(counter&&DeckMotion.enabled()){counter.parentElement.classList.add('goal-flash17');await new Promise(r=>setTimeout(r,500))}}
 }finally{root.classList.remove('reward-running');afterReward(m)}
};
})();
