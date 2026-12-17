/* Beta 35 — interface and effects. No changes to the task/reward/persistence engine. */
(()=>{
const root=$('modal');
const score=(xp,goal,n)=>`<section class="home-stats score35 ${xp>=goal?'goal-gold':''}"><div class="score-head35"><div class="score-cell35"><small>XP DU JOUR</small><b class="xp35">${xp}</b></div><div class="score-cell35 target35"><small>OBJECTIF</small><strong>${goal}</strong></div></div><div class="daily-track" role="progressbar" aria-label="XP quotidien" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(xp,goal)}"><i style="width:${Math.min(100,xp/goal*100)}%"></i></div><div class="score-foot35"><span class="score-missions35">${n} mission${n!==1?'s':''}</span><span class="score-rest35">${xp>=goal?'Objectif atteint · +'+(xp-goal)+' XP':(goal-xp)+' XP restants'}</span></div></section>`;
homeStats=function(){const h=s.history.filter(x=>x.date===day());return score(sum(h),s.settings.goal,h.filter(x=>x.kind==='complete').length)};
function scoreUpdate(root,xp,goal,n){
 const b=root.querySelector('.xp35');if(b)b.textContent=String(xp);
 const track=root.querySelector('.daily-track');if(track){track.setAttribute('aria-valuenow',String(Math.min(xp,goal)));track.querySelector('i').style.width=Math.min(100,xp/goal*100)+'%'}
 const text=root.querySelector('.score-rest35');if(text)text.textContent=xp>=goal?'Objectif atteint · +'+(xp-goal)+' XP':(goal-xp)+' XP restants';
 const count=root.querySelector('.score-missions35');if(count&&n!==undefined)count.textContent=n+' mission'+(n!==1?'s':'');
 root.querySelector('.score35')?.classList.toggle('goal-gold',xp>=goal);
}
const brand=document.querySelector('header h1');brand.innerHTML='<span class="brand35">LE DECK</span>';
// app.js originally binds #home on startup; remove only after those bindings exist.
$('home')?.remove();
const nav=document.querySelector('nav');
for(const [id,label,aria] of [['stats','Stats','Statistiques'],['settings','Réglages','Réglages']]){
 const b=$(id);if(!b)continue;const t=document.createElement('span');t.textContent=label;b.append(t);b.setAttribute('aria-label',aria);
}
function embers(el,count=1){
 if(!el)return;el.classList.add('urgent35');if(el.querySelector(':scope > .embers35'))return;
 const layer=document.createElement('span');layer.className='embers35';layer.setAttribute('aria-hidden','true');
 const n=Math.min(18,8+Math.max(0,count-1)*2);
 for(let i=0;i<n;i++){const p=document.createElement('i');p.style.cssText=`--x:${i%2?93-(i*7%12):2+(i*7%12)}%;--y:${22+(i*17%74)}%;--d:${-(i*.31)%3.4}s;--t:${1.7+(i%5)*.24}s;--dx:${i%2?-6:6}px;--sz:${i%3===0?3:2}px`;layer.append(p)}
 el.append(layer);
}
function glint(card){
 if(card.dataset.material!=='permanent'||card.querySelector('.gold35'))return;
 card.querySelectorAll('.spark34').forEach(e=>e.remove());
 for(let i=0;i<2;i++){const p=document.createElement('i');p.className='gold35'+(i?' second':'');p.setAttribute('aria-hidden','true');card.append(p)}
}
const previousRender=render;render=function(){
 previousRender();
 const back=$('back34');if(back){back.innerHTML='<span aria-hidden="true">←</span><span>Retour</span>';back.setAttribute('aria-label','Retour à l’accueil');back.onclick=()=>go('home')}
 if(view==='home'){
  for(const el of document.querySelectorAll('.category23')){const count=s.missions.filter(m=>m.type===el.dataset.group&&m.urgent&&!m.done&&available(m)).length;if(count)embers(el,count)}
 }
 if(view==='list'){
  $('consult')?.remove();const select=$('select');if(select){select.textContent='Finir une tâche';select.setAttribute('aria-label','Finir une tâche')}
  if($('confirm'))$('confirm').textContent='Finir la sélection';
  const heading=document.querySelector('.category-banner');if(heading&&!heading.querySelector('.category-text35')){heading.textContent='';const span=document.createElement('span');span.className='category-text35';span.textContent=types[group];heading.append(span)}
  for(const line of document.querySelectorAll('.line')){
   const b=line.querySelector('[data-card]'),m=b&&s.missions.find(x=>x.id===b.dataset.card);if(!m)continue;
   if(m.urgent)embers(line);
   const ck=line.querySelector('[data-select]');
   if(ck){b.onclick=()=>{if(!ck.disabled)ck.click()};}
   line.addEventListener('click',e=>{if(e.target.closest('button,input,summary'))return;if(ck){if(!ck.disabled)ck.click()}else b.click()});
  }
 }
 if(view==='settings'){
   if($('deck-version'))$('deck-version').textContent='Deck Test — bêta 35';
   for(const sm of $('main').querySelectorAll('p small'))if(sm.textContent.includes('Version 2.0 bêta'))sm.textContent='Bêta 35 · Données locales, sans synchronisation automatique.';
 }
};
const prevShow=show;show=function(html){
 prevShow(html);
 const c=root.querySelector('.hd-card');
 if(c){glint(c);if(c.querySelector('.hd-urgent')||c.classList.contains('heat34'))embers(c);}
 for(const b of root.querySelectorAll('button')){
   if(b.textContent.trim()==='Options')b.classList.add('options35');
   if(b.id==='done'&&b.textContent.trim()==='Accomplir')b.textContent='Finir une tâche';
   if(b.id==='finish')b.textContent='Finir une tâche';
 }
};
const prevEditor=editor;editor=function(m={}){prevEditor(m);root.classList.toggle('edit35',!!m.id);if(!m.id){const submit=$('submit');if(submit)submit.textContent='Créer la carte'}};
// Reset editor class when any other screen is shown.
const priorShow=show;show=function(html){root.classList.remove('edit35');priorShow(html)};
flame20=el=>{el.classList.add('heat34');embers(el)};
// Escape or backdrop cannot skip a transient, already persisted reward/deletion.
root.addEventListener('cancel',e=>{if(root.classList.contains('effect-running35'))e.preventDefault()});
window.DeckUI35={scoreUpdate,embers,glint};
render();
})();
