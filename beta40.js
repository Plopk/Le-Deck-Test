/* Beta 40: selections independent of gameplay, local dictation, real-history ritual. */
(()=>{
'use strict';
const body=document.body,main=$('main'),root=$('modal'),D=window.DeckDictation40;
const interfaces={casino:'Casino enchanté',hearth:'Gardien des braises',alchemy:'Arcade alchimique'};
const preference=()=>Object.hasOwn(interfaces,s.settings.interface40)?s.settings.interface40:'hearth';
const hearth=document.createElement('canvas');hearth.id='hearth40';hearth.width=195;hearth.height=411;hearth.hidden=true;hearth.setAttribute('aria-hidden','true');body.prepend(hearth);
const ctx=hearth.getContext('2d'),atlas=new Image(),room=new Image();atlas.src='ritual-hearth40.png';room.src='ritual-room40.png';let frameIndex=-1, lastF=0;
function apply(){body.dataset.interface40=preference();if(!s.settings.homeBackground37)body.dataset.homeBg37='hearth';else if(s.settings.homeBackground37==='hearth')body.dataset.homeBg37='hearth';hearth.hidden=body.dataset.homeBg37!=='hearth';}
const drift=Array.from({length:45},(_,i)=>({x:(i*53)%195,y:(i*79)%411,v:14+i%17,phase:i*2.7}));
function animate(t){requestAnimationFrame(animate);if(!ctx||hearth.hidden||document.hidden||body.classList.contains('ritual-active40')||!atlas.complete||!atlas.naturalWidth||!room.complete||!room.naturalWidth)return;const motion=DeckMotion.enabled(),f=motion?Math.floor(t/100)%16:0;if(f===frameIndex&&(!motion||t-lastF<50))return;frameIndex=f;lastF=t;ctx.clearRect(0,0,195,411);ctx.imageSmoothingEnabled=false;ctx.drawImage(room,0,0,195,411);ctx.drawImage(atlas,f%4*195,Math.floor(f/4)*191,195,191,0,220,195,191);if(motion){for(const p of drift){const y=(p.y-t/1000*p.v%411+411)%411,x=p.x+Math.sin(t/1100+p.phase)*6;ctx.globalAlpha=Math.min(.65,y/55,(411-y)/50);ctx.fillStyle=p.phase%2>1?'#ffc66d':'#ee7528';ctx.fillRect(Math.floor(x),Math.floor(y),1+(p.phase%3>2),1)}ctx.globalAlpha=1}}
requestAnimationFrame(animate);
const oldSettings=settings;settings=function(){
 oldSettings();
 const panel=document.createElement('section');panel.className='settings-panel36';const h=document.createElement('h3');h.textContent='Identité de l’interface';const label=document.createElement('label');label.textContent='Direction artistique';const select=document.createElement('select');select.id='interface40';for(const [v,n] of Object.entries(interfaces)){const opt=new Option(n,v);select.add(opt)}select.value=preference();select.onchange=()=>{s.settings.interface40=select.value;save();apply()};label.append(select);panel.append(h,label);main.querySelector('.palette28')?.before(panel);
 const test=document.createElement('button');test.id='test-ritual41';test.className='wide';test.textContent='Tester la cinématique';test.onclick=()=>startRitual(true);(main.querySelector('#test-card36')?.parentElement||main).append(test);preload();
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
const ritualMusic=new Audio('./ritual-music41.wav');ritualMusic.preload='auto';let ritualGain=null,maskCanvas=null,maskField=[],maskPoints=[],maskLast=-1,musicStopped=false,musicWasPaused=false;
function musicStart41(){musicStopped=false;musicWasPaused=false;if(!s.settings.music||!s.settings.mv)return;try{audio().catch(()=>{});if(ac&&!ritualGain){ritualGain=ac.createGain();ac.createMediaElementSource(ritualMusic).connect(ritualGain).connect(ac.destination)}if(ritualGain){ritualGain.gain.value=Math.min(1.5,s.settings.mv/100*2.2);ritualMusic.volume=1}else ritualMusic.volume=Math.min(1,s.settings.mv/100*2.2);ritualMusic.currentTime=0;ritualMusic.play().catch(()=>{})}catch{}}
function prepareMask41(){maskLast=-1;maskField=[];maskPoints=[];maskCanvas=document.createElement('canvas');maskCanvas.id='transition40';maskCanvas.width=195;maskCanvas.height=411;body.append(maskCanvas);
const boxes=[...document.querySelectorAll('header,#main .score35,#main .category23,#add,#main .settings-panel36,#main .palette28,#main #options23,#main #stats23,nav')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
const nx=32,ny=68;for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){let th=.12+.76*(1-(y+.5)/ny)+.08*Math.sin(x*.71+y*.37)+.05*Math.cos(x*1.7-y*.61);maskField.push(Math.max(.02,Math.min(.98,th)))}
for(const r of boxes){let count=Math.min(750,Math.max(80,Math.round(r.width*r.height/28)));for(let i=0;i<count;i++){const x=Math.max(0,Math.min(194,(r.left+Math.random()*r.width)/innerWidth*195)),y=Math.max(0,Math.min(410,(r.top+Math.random()*r.height)/innerHeight*411));const th=maskField[Math.min(67,Math.floor(y/411*68))*32+Math.min(31,Math.floor(x/195*32))];maskPoints.push({x,y,th,v:(Math.random()-.5)*95,u:35+Math.random()*110,c:['#ff6a1a','#ffad35','#ffe6a1'][i%3]})}}
}
function phase41(p,t,paused){if(!active)return;if(t>=6650){ritualMusic.pause();musicStopped=true}else if(paused){musicWasPaused=true;ritualMusic.pause()}else if(musicWasPaused&&!musicStopped&&s.settings.music&&s.settings.mv){musicWasPaused=false;ritualMusic.play().catch(()=>{})}
if(p===null||!maskCanvas||Math.abs(p-maskLast)<.012&&p!==0&&p!==1)return;maskLast=p;const g=maskCanvas.getContext('2d');g.clearRect(0,0,195,411);
if(p<=0){frame.style.clipPath='inset(100%)';return}if(p>=1){frame.style.clipPath='none';return}const w=innerWidth/32,h=innerHeight/68;let path=[];for(let y=0;y<68;y++){let start=-1;for(let x=0;x<=32;x++){const visible=x<32&&maskField[y*32+x]<=p;if(visible&&start<0)start=x;if(!visible&&start>=0){path.push('M'+(start*w).toFixed(2)+' '+(y*h).toFixed(2)+'H'+(x*w).toFixed(2)+'V'+((y+1)*h).toFixed(2)+'H'+(start*w).toFixed(2)+'Z');start=-1}}}
const clip='path("'+path.join(' ')+'")';frame.style.clipPath=CSS.supports('clip-path',clip)?clip:'inset('+((1-p)*100)+'% 0 0)';for(const e of maskPoints){const q=(p-e.th)*2.1;if(q<0||q>1)continue;g.globalAlpha=(1-q)*.95;g.fillStyle=e.c;g.fillRect(Math.floor(e.x+e.v*q),Math.floor(e.y-e.u*q),q<.25?2:1,2)}g.globalAlpha=1;
}
function closeRitual(){if(!active)return;active=false;ritualMusic.pause();maskCanvas?.remove();maskCanvas=null;body.classList.remove('ritual-active40');if(frame){frame.style.clipPath='none';frame.classList.remove('active40');frame.hidden=true}for(const el of [document.querySelector('header'),main,document.querySelector('nav')])el.inert=false;music();($('ritual40')||$('test-ritual41'))?.focus()}
function startRitual(test=false){if(active||(!test&&(view!=='home'||testMode||sum(s.history.filter(h=>h.date===day()))<s.settings.goal)))return;const rows=test?[{title:'Carte de test',xp:150,kind:'classic',artUrl:'art-card.png',effort:'Tranquille'},{title:'Récurrente de test',xp:200,kind:'permanent',artUrl:'art-dog.png',effort:'Chiant'},{title:'Chantier de test',xp:350,kind:'major',artUrl:'art-tool.png',effort:'Ultra chiant'}]:ritualData();if(!rows.length)return;preload();const api=frame.contentWindow?.DeckRitual40;if(!api?.ready()){toast('Le rituel se charge. Réessaie dans un instant.');return}
 active=true;body.classList.add('ritual-active40');soundtrack.pause();if(DeckMotion.enabled()){prepareMask41();frame.style.clipPath='inset(100%)'}else frame.style.clipPath='none';frame.hidden=false;frame.classList.add('active40');for(const el of [document.querySelector('header'),main,document.querySelector('nav')])el.inert=true;if(DeckMotion.enabled())musicStart41();try{api.start(rows,{palette:s.settings.buttonPalette,music:false,mv:s.settings.mv,effects:s.settings.effects,ev:s.settings.ev,anim:DeckMotion.enabled(),phase:phase41},closeRitual)}catch(e){closeRitual();toast('Rituel indisponible.')}
}
const prev=render;render=function(){prev();apply();if(view==='home'){bindAdd();if(!testMode&&sum(s.history.filter(h=>h.date===day()))>=s.settings.goal&&ritualData().length){const score=main.querySelector('.score35');if(score){const b=document.createElement('button');b.id='ritual40';b.textContent='Célébrer la journée';b.onclick=()=>startRitual(false);score.append(b);preload()}}}};
window.Deck40={ritualData,interpret};render();
})();
