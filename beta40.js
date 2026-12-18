/* Beta 40: selections independent of gameplay, local dictation, real-history ritual. */
(()=>{
'use strict';
const body=document.body,main=$('main'),root=$('modal'),D=window.DeckDictation40;
const interfaces={casino:'Casino enchanté',hearth:'Gardien des braises',alchemy:'Arcade alchimique'};
const preference=()=>Object.hasOwn(interfaces,s.settings.interface40)?s.settings.interface40:'hearth';
const hearth=document.createElement('canvas');hearth.id='hearth40';hearth.width=195;hearth.height=411;hearth.hidden=true;hearth.setAttribute('aria-hidden','true');body.prepend(hearth);
const ctx=hearth.getContext('2d'),atlas=new Image(),room=new Image();atlas.src='ritual-hearth40.png';room.src='ritual-room40.png';let frameIndex=-1, lastF=0;
function apply(){body.dataset.interface40=preference();if(!s.settings.homeBackground37)body.dataset.homeBg37='hearth';else if(s.settings.homeBackground37==='hearth')body.dataset.homeBg37='hearth';hearth.hidden=view!=='home'||body.dataset.homeBg37!=='hearth';}
const drift=Array.from({length:45},(_,i)=>({x:(i*53)%195,y:(i*79)%411,v:14+i%17,phase:i*2.7}));
function animate(t){requestAnimationFrame(animate);if(!ctx||hearth.hidden||document.hidden||body.classList.contains('ritual-active40')||!atlas.complete||!atlas.naturalWidth||!room.complete||!room.naturalWidth)return;const motion=DeckMotion.enabled(),f=motion?Math.floor(t/100)%16:0;if(f===frameIndex&&(!motion||t-lastF<50))return;frameIndex=f;lastF=t;ctx.clearRect(0,0,195,411);ctx.imageSmoothingEnabled=false;ctx.drawImage(room,0,0,195,411);ctx.drawImage(atlas,f%4*195,Math.floor(f/4)*191,195,191,0,220,195,191);if(motion){for(const p of drift){const y=(p.y-t/1000*p.v%411+411)%411,x=p.x+Math.sin(t/1100+p.phase)*6;ctx.globalAlpha=Math.min(.65,y/55,(411-y)/50);ctx.fillStyle=p.phase%2>1?'#ffc66d':'#ee7528';ctx.fillRect(Math.floor(x),Math.floor(y),1+(p.phase%3>2),1)}ctx.globalAlpha=1}}
requestAnimationFrame(animate);
const oldSettings=settings;settings=function(){
 oldSettings();
 const panel=document.createElement('section');panel.className='settings-panel36';const h=document.createElement('h3');h.textContent='Identité de l’interface';const label=document.createElement('label');label.textContent='Direction artistique';const select=document.createElement('select');select.id='interface40';for(const [v,n] of Object.entries(interfaces)){const opt=new Option(n,v);select.add(opt)}select.value=preference();select.onchange=()=>{s.settings.interface40=select.value;save();apply()};label.append(select);panel.append(h,label);main.querySelector('.palette28')?.before(panel);
 const bg=$('home-bg37');if(bg){bg.add(new Option('Foyer du gardien','hearth'),0);bg.value=s.settings.homeBackground37||'hearth';bg.onchange=()=>{s.settings.homeBackground37=bg.value;save();body.dataset.homeBg37=bg.value;apply()}}
};
function setField(id,val){const e=$(id);if(!e)return;e.value=val;e.dispatchEvent(new Event('change',{bubbles:true}))}
function interpret(text){const p=D.parse(text);if(!p.title)return;setField('type',p.type);setField('mode',p.mode);setField('effort',p.effort);
 $('old').checked=p.old;$('old').dispatchEvent(new Event('change',{bubbles:true}));$('urgent').checked=p.urgent;
 setField('freq',p.frequency);setField('quota',p.quota);if($('steps'))$('steps').value=p.steps.join('\n');if($('deadline39'))$('deadline39').value=p.deadline;
 const title=$('title');title.value=p.title;title.dispatchEvent(new Event('input',{bubbles:true}));
 if(p.illustration){let a=ART_BANK.find(x=>D.norm(x[1])===p.illustration||x[0]===p.illustration);if(a)setField('art',a[0]);else p.warnings.push('Illustration non reconnue.')}
 const status=root.querySelector('.dict-status40');if(status)status.textContent=p.warnings.join(' ')||'Critères interprétés. Vérifie avant de créer.';
 const summary=root.querySelector('.criteria40 summary');if(summary)summary.textContent='Critères · '+p.effort+(p.urgent?' · Urgente':'')+(p.deadline?' · '+p.deadline:'');if(p.warnings.length)root.querySelector('.criteria40')?.setAttribute('open','');
}
const oldEditor=editor;editor=function(m={}){
 oldEditor(m);if(m.id)return;
 const q=$('quick'),parse=$('parse'),title=$('title');if(!q||!title)return;
 const panel=[...root.querySelectorAll('.panel27')].find(x=>x.querySelector('#effort'));
 if(panel){const details=document.createElement('details');details.className='criteria40';const summary=document.createElement('summary');summary.textContent='Critères · '+$('effort').value;panel.querySelector('h3')?.remove();panel.before(details);details.append(summary,panel);const deadline=$('deadline39')?.closest('label');if(deadline&&!details.contains(deadline))panel.append(deadline);for(const id of ['effort','old','urgent','deadline39'])$(id)?.addEventListener('change',()=>{summary.textContent='Critères · '+$('effort').value+($('urgent').checked?' · Urgente':'')+($('deadline39')?.value?' · '+$('deadline39').value:'')})}
 q.placeholder='Phrase complète ou dictée';q.setAttribute('aria-label','Phrase à interpréter');const status=document.createElement('p');status.className='dict-status40';status.setAttribute('role','status');q.after(status);
 q.oninput=()=>interpret(q.value);if(parse)parse.onclick=()=>interpret(q.value);
 const dict=$('dictate');if(dict){dict.textContent='Dicter';dict.onclick=()=>listen(dict,false,text=>{if(!root.open)return;q.value=text;interpret(text)})}
};
let speech=null, hold=null,suppressUntil=0;
function listen(button,press,done){
 if(speech){if(!press)speech.stop();return}
 const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){toast('Dictée indisponible : utilise le clavier ou sa dictée intégrée.');if(view==='home'&&!root.open)editor();return}
 let r;try{r=new R()}catch{toast('Dictée indisponible');return}
 let text='',released=false,started=false,aborted=false,timeout=0,ended=false;
 const clean=()=>{clearTimeout(timeout);button.removeAttribute('data-listening40');button.textContent=button.dataset.original40||button.textContent;if(speech?.r===r)speech=null};
 const finish=()=>{if(ended)return;ended=true;clean();if(!aborted&&text.trim())done(text.trim());else if(!aborted)toast('Aucune phrase détectée.')};
 function stop(){released=true;if(started)try{r.stop()}catch{}else{clearTimeout(timeout);timeout=setTimeout(()=>{aborted=true;try{r.abort()}catch{}finish()},1800)}}
 function cancel(){aborted=true;try{r.abort()}catch{}finish()}
 speech={r,stop,cancel};button.dataset.original40=button.textContent;button.dataset.listening40='true';button.textContent='Parle maintenant…';r.lang='fr-FR';r.continuous=false;r.interimResults=true;
 r.onstart=()=>{started=true;clearTimeout(timeout);if(released)stop();else timeout=setTimeout(stop,35000)};
 r.onresult=e=>{text=Array.from(e.results).map(x=>x[0].transcript).join(' ')};
 r.onerror=e=>{aborted=true;finish();toast(e.error==='not-allowed'?'Micro non autorisé. Utilise la dictée du clavier.':'Dictée interrompue.')};
 r.onend=finish;timeout=setTimeout(cancel,4000);try{r.start()}catch{cancel();toast('Dictée indisponible')}
}
function bindAdd(){const b=$('add');if(!b||b.dataset.hold40)return;b.dataset.hold40='1';b.title='Toucher pour écrire, maintenir pour dicter';
 const originalClick=b.onclick;b.onclick=e=>{if(Date.now()<suppressUntil){e.preventDefault();return}return originalClick?.call(b,e)};
 b.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;const h={id:e.pointerId,x:e.clientX,y:e.clientY,fired:false,timer:null};hold=h;h.timer=setTimeout(()=>{if(hold!==h)return;h.fired=true;suppressUntil=Date.now()+1000;try{b.setPointerCapture(e.pointerId)}catch{}listen(b,true,text=>{if(view!=='home'||root.open)return;editor();$('quick').value=text;interpret(text)})},360)});
 b.addEventListener('pointermove',e=>{if(hold&&!hold.fired&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>15){clearTimeout(hold.timer);hold=null}});
 b.addEventListener('pointerup',()=>{if(!hold)return;clearTimeout(hold.timer);if(hold.fired){suppressUntil=Date.now()+1000;speech?.stop()}hold=null});
 for(const ev of ['pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{if(!hold)return;clearTimeout(hold.timer);if(hold.fired){suppressUntil=Date.now()+1000;speech?.cancel()}hold=null});
 b.addEventListener('contextmenu',e=>e.preventDefault());
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)speech?.cancel()});
/* Read-only celebration snapshot: one visual card per historically credited mission. */
function ritualData(){
 const rows=s.history.filter(h=>h.date===day()), result=new Map();
 for(const h of rows){const m=s.missions.find(x=>x.id===h.id),k=h.id||h.title;const old=result.get(k);if(old){old.xp+=h.xp;old.complete||=h.kind==='complete';continue}result.set(k,{title:h.title,xp:h.xp,kind:m?.type||h.type||'classic',artUrl:'art-'+art(h)+'.png',effort:m?.effort||'Tranquille',complete:h.kind==='complete',suitOverride:({'♣':'club','♦':'diamond','♥':'heart','♠':'spade','🔥':'flame'})[h.suit]||''})}
 return [...result.values()].map(({complete,...x})=>({...x,title:complete?x.title:x.title+' · Avancée'}));
}
let frame=null,active=false;
function preload(){if(frame)return;frame=document.createElement('iframe');frame.id='ritual-frame40';frame.title='Rituel des braises';frame.src='ritual40.html';frame.hidden=true;frame.setAttribute('allow','autoplay');frame.addEventListener('load',()=>{try{frame.contentWindow.DeckRitual40?.prepare(s.settings.buttonPalette)}catch{}});body.append(frame)}
const priorMusic=music;music=function(){if(active){soundtrack.pause();return}priorMusic()};
function transition(){if(!DeckMotion.enabled())return;const c=document.createElement('canvas');c.id='transition40';c.width=130;c.height=282;body.append(c);const g=c.getContext('2d');if(!g){c.remove();return}const boxes=[...document.querySelectorAll('header .todo-brand36,#main .score35,#main .category23,#add,#main #options23,#main #stats23')].map(e=>e.getBoundingClientRect());const ps=boxes.flatMap(r=>Array.from({length:Math.min(850,Math.max(100,Math.round(r.width*r.height/12)))},()=>({x:(r.left+Math.random()*r.width)/innerWidth*130,y:(r.top+Math.random()*r.height)/innerHeight*282,v:(Math.random()-.5)*68,u:18+Math.random()*85,d:Math.random()*.7,color:['#ff6a1a','#ffad35','#ffe6a1'][Math.floor(Math.random()*3)]})));let start=null;function tick(now){if(start===null)start=now;let p=(now-start)/1250;g.clearRect(0,0,130,282);for(const e of ps){let t=p-e.d;if(t<0||t>.65)continue;g.globalAlpha=(1-t/.65)*Math.min(1,t*15);g.fillStyle=e.color;g.fillRect(Math.floor(e.x+e.v*t),Math.floor(e.y-e.u*t),1+(e.d>.6),1)}if(p<1.4)requestAnimationFrame(tick);else c.remove()}requestAnimationFrame(tick)}
function closeRitual(){if(!active)return;active=false;body.classList.remove('ritual-active40');if(frame){frame.classList.remove('active40');frame.hidden=true}for(const el of [document.querySelector('header'),main,document.querySelector('nav')])el.inert=false;music();$('ritual40')?.focus()}
function startRitual(){if(active||view!=='home'||testMode||sum(s.history.filter(h=>h.date===day()))<s.settings.goal)return;const rows=ritualData();if(!rows.length)return;preload();const api=frame.contentWindow?.DeckRitual40;if(!api?.ready()){toast('Le rituel se charge. Réessaie dans un instant.');return}
 active=true;body.classList.add('ritual-active40');soundtrack.pause();frame.hidden=false;frame.classList.add('active40');for(const el of [document.querySelector('header'),main,document.querySelector('nav')])el.inert=true;transition();try{api.start(rows,{palette:s.settings.buttonPalette,music:s.settings.music,mv:s.settings.mv,effects:s.settings.effects,ev:s.settings.ev,anim:DeckMotion.enabled()},closeRitual)}catch(e){closeRitual();toast('Rituel indisponible.')}
}
const prev=render;render=function(){prev();apply();if(view==='home'){bindAdd();if(!testMode&&sum(s.history.filter(h=>h.date===day()))>=s.settings.goal&&ritualData().length){const score=main.querySelector('.score35');if(score){const b=document.createElement('button');b.id='ritual40';b.textContent='Célébrer la journée';b.onclick=startRitual;score.append(b);preload()}}}};
window.Deck40={ritualData,interpret};render();
})();
