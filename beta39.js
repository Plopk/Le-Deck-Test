/* Beta 39: dates, material headings, score feedback, transactional last-action undo. */
(()=>{
'use strict';
const root=$('modal'),main=$('main'),D=window.DeckDeadline39;
const clone=x=>JSON.parse(JSON.stringify(x));
const oldEditor=editor;editor=function(m={}){
 oldEditor(m);
 const label=document.createElement('label');label.className='deadline39';label.textContent='Échéance facultative';
 const date=document.createElement('input');date.type='date';date.id='deadline39';date.value=D.dateIndex(m.deadline)!==null?m.deadline:'';label.append(date);
 const urgent=$('urgent')?.closest('label');if(urgent)urgent.after(label);else root.prepend(label);
 const preview=$('artpreview'),extra=root.querySelector('.form27 details');
 if(preview){preview.hidden=false;if(extra)extra.append(preview);preview.classList.add('preview39')}
};
function heat(el,score){
 if(!el)return;const grade=D.grade(score);el.dataset.urgency39=grade;el.style.setProperty('--heat39',score/100);
 let layer=el.querySelector(':scope > .flames39');
 if(!grade){layer?.remove();return}
 if(!layer){layer=document.createElement('span');layer.className='flames39';layer.setAttribute('aria-hidden','true');el.append(layer)}
 if(layer.dataset.grade!==String(grade)){layer.replaceChildren();layer.dataset.grade=grade;
 for(let i=0;i<grade*(el.classList.contains('line')?10:5);i++){const p=document.createElement('i');p.style.cssText='--x:'+((i*37+9)%100)+'%;--delay:'+(-i*.37)+'s;--d:'+(1.15+i%5*.21)+'s;--h:'+(4+grade*3+i%4*3)+'px;--dx:'+((i%5-2)*9)+'px';layer.append(p)}}
}
const deadlineScore=m=>D.dateIndex(m.deadline)===null?0:D.urgency({...m,urgent:false});
function refreshHeat(){
 if(view==='home'){for(const b of main.querySelectorAll('[data-group]')){const ms=s.missions.filter(m=>m.type===b.dataset.group&&!m.done);heat(b,Math.max(0,...ms.map(deadlineScore)))}}
 if(view==='list'){for(const b of main.querySelectorAll('[data-card]')){const m=s.missions.find(x=>x.id===b.dataset.card);if(!m)continue;heat(b.closest('.line'),Math.max(m.urgent?65:0,deadlineScore(m)));let note=b.querySelector('.date-note39');if(!note&&D.info(m)){note=document.createElement('small');note.className='date-note39';b.append(note)}if(note)note.textContent=D.info(m)}}
 if(root.open&&currentCard&&!root.classList.contains('reward-running')){const m=s.missions.find(x=>x.id===currentCard);if(m){heat(root.querySelector('.mission'),deadlineScore(m));let note=root.querySelector('.card-date39');if(note)note.textContent=D.info(m)}}
}
let txn=null,timer=0,previousView=view;
function clearUndo(){clearTimeout(timer);txn=null;document.querySelectorAll('.undo39').forEach(e=>e.remove())}
function renderUndo(){
 document.querySelectorAll('.undo39').forEach(e=>e.remove());
 if(!txn||!txn.expires||Date.now()>=txn.expires||root.classList.contains('reward-running'))return;
 const bar=document.createElement('div');bar.className='undo39';bar.setAttribute('role','status');
 const info=document.createElement('span');info.textContent='+'+txn.xp+' XP';
 const b=document.createElement('button');b.textContent='Annuler';b.onclick=undo;bar.append(info,b);
 (root.open?root:document.body).append(bar);
}
function startUndo(){if(!txn||txn.expires)return;txn.expires=Date.now()+5000;timer=setTimeout(clearUndo,5000);renderUndo()}
function undo(){
 const t=txn;if(!t||!t.expires||Date.now()>=t.expires)return;
 const i=s.missions.findIndex(m=>m.id===t.before.id);
 if(i<0||JSON.stringify(s.missions[i])!==t.after||s.history.length!==t.length+t.records.length||JSON.stringify(s.history.slice(t.length))!==JSON.stringify(t.records)){clearUndo();toast('Annulation indisponible : données modifiées.');return}
 s.missions[i]=t.before;s.history.splice(t.length,t.records.length);if(t.goal===undefined)delete s.goalCelebrated;else s.goalCelebrated=t.goal;
 clearUndo();queue=[];batchMode=false;selecting=false;selected.clear();group=t.before.type;view='list';save();close();toast('Accomplissement annulé');
}
function track(m,fn){return function(e){
 const before=clone(m),length=s.history.length,goal=s.goalCelebrated,prior=sum(s.history.filter(h=>h.date===day()));
 const result=fn.call(this,e);
 if(testMode||s.history.length===length)return result;
 clearUndo();const records=clone(s.history.slice(length)),xp=sum(records);
 txn={before,length,goal,records,xp,after:JSON.stringify(m),expires:0};
 if(!m.done&&!root.classList.contains('reward-running')&&records.every(h=>h.kind!=='complete')){
 const now=sum(s.history.filter(h=>h.date===day()));if(prior<s.settings.goal&&now>=s.settings.goal&&s.goalCelebrated!==day()){s.goalCelebrated=day();save();celebrateGoal(root);sound(75)}startUndo();
 }else if(!root.classList.contains('reward-running'))startUndo();
 return result;
}}
const oldCard=card;card=function(m){oldCard(m);if(!m)return;
 if(D.info(m)){const note=document.createElement('p');note.className='card-date39';note.textContent=D.info(m);root.querySelector('.mission')?.after(note)}
 heat(root.querySelector('.mission'),deadlineScore(m));
 for(const k of ['done','finish']){const b=$(k);if(b?.onclick)b.onclick=track(m,b.onclick)}
 renderUndo();
};
let pulseTimer=0;
function pulse(kind){document.body.dataset.pulse39=kind;clearTimeout(pulseTimer);pulseTimer=setTimeout(()=>delete document.body.dataset.pulse39,1100)}
function rewardStart(el,xp){const score=el.querySelector('.score35');if(!score)return;score.classList.add('reward39');const gain=document.createElement('span');gain.className='gain39';gain.textContent='+'+xp+' XP';score.append(gain);pulse('reward')}
function rewardTick(el){const score=el.querySelector('.xp35');if(score&&DeckMotion.enabled())score.animate([{filter:'brightness(1.7)',transform:'scale(1.10)'},{filter:'none',transform:'scale(1)'}],{duration:220})}
function celebrateGoal(el){pulse('goal');const score=el.querySelector('.score35');if(score){score.classList.add('goal39');const note=document.createElement('span');note.className='goal-note39';note.textContent='Objectif quotidien atteint !';score.append(note)}}
const oldAfter=afterReward;afterReward=function(m){oldAfter(m);pulse(s.goalCelebrated===day()&&txn?.goal!==day()?'goal':'reward');startUndo()};
const oldRender=render;render=function(){oldRender();refreshHeat();renderUndo();
 if(view!==previousView&&DeckMotion.enabled()&&view==='list')main.animate([{opacity:.7,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:180});previousView=view;
};
const oldShow=show;show=function(html){oldShow(html);renderUndo()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshHeat()});window.addEventListener('pageshow',refreshHeat);setInterval(()=>{if(!document.hidden&&!root.classList.contains('reward-running'))refreshHeat()},60000);
window.Deck39={rewardStart,rewardTick,celebrateGoal,refreshHeat};render();
})();
