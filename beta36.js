/* Bêta 36, interface et test isolé. Le moteur de missions réel reste inchangé. */
(()=>{
const root=$('modal'),main=$('main'),nav=document.querySelector('nav'),header=document.querySelector('header'),h1=header.querySelector('h1');
const swapHeading=text=>{h1.hidden=false;h1.textContent=text;h1.className='heading36'};
const stats35=stats;
stats=function(tab){
 stats35(tab);
 main.querySelector('h2')?.remove();
 const tabs=main.querySelector('.actions');if(tabs){tabs.classList.add('stats-tabs36');for(const b of tabs.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',String(b.dataset.tab===tab));}
 if(tab==='today'){
  const progress=main.querySelector('progress');if(progress){const heading=progress.previousElementSibling;heading?.remove();progress.insertAdjacentHTML('beforebegin',homeStats());progress.remove();}
  const p=Array.from(main.querySelectorAll(':scope > p')).find(x=>x.textContent.includes('validations / avancées'));
  if(p)p.textContent=s.history.filter(x=>x.date===day()).length+' validations / avancées';
 }
};
function labelFor(id){return $(id)?.closest('label')}
function group(title,children){const section=document.createElement('section');section.className='settings-panel36';const heading=document.createElement('h3');heading.textContent=title;section.append(heading,...children.filter(Boolean));return section}
const oldSettings=settings;
settings=function(){
 oldSettings();
 const heading=main.querySelector('h2');
 const palette=main.querySelector('.palette28'),goal=labelFor('goal'),toggles=['music','effects','anim'].map(labelFor),volumes=['mv','ev'].map(labelFor),track=labelFor('track');
 if(palette){palette.querySelector('p')?.remove();palette.classList.add('settings-panel36')}
 toggles.forEach((label,i)=>{const input=label.querySelector('input');const text=label.textContent.trim();label.replaceChildren(document.createTextNode(text),input);label.classList.add('switch36');input.setAttribute('role','switch')});
 volumes.forEach((label,i)=>{const input=label.querySelector('input'),value=document.createElement('output');value.textContent=input.value+' %';value.htmlFor=input.id;const span=document.createElement('span');span.textContent=label.textContent.trim();const row=document.createElement('span');row.className='range-head36';row.append(span,value);label.replaceChildren(row,input);label.classList.add('range36');input.addEventListener('input',()=>{value.textContent=input.value+' %'})});
 if(track){const select=$('track');track.replaceChildren(document.createTextNode('Morceau'),select);if(!select.value)select.value='music.wav'}
 const oldData=Array.from(main.querySelectorAll('#export,#restore,#rescue')),illustrations=main.querySelector('details'),versionNote=Array.from(main.querySelectorAll('p')).find(x=>x.textContent.includes('Données locales'));
 const testButton=document.createElement('button');testButton.id='test-card36';testButton.className='wide';testButton.textContent='Créer une carte de test';testButton.onclick=testCard;
 main.replaceChildren(heading,group('Objectif',[goal]),palette,group('Son et animations',[...toggles.slice(0,2),track,...volumes,toggles[2]]),group('Test rapide',[testButton]),illustrations,group('Données',oldData),versionNote);
};
function testCard(){
 const kind=$('test-material38')?.value||'classic',urgent=$('test-urgent38')?.checked||false;const m={id:'isolated-test36',title:'Carte de test',type:kind,effort:'Tranquille',xp:100,urgent,requires:[],art:'card',created:day()};
 show(paper(m,'')+'<p class="test-note36">Test · XP fictifs</p><div class="actions test-actions36"><button id="test-light36">Tester l’accomplissement</button><button id="test-burn36">Tester la combustion</button></div><button id="close" class="wide">Retour</button>');
 DeckUI35.scoreUpdate(root,0,s.settings.goal,0);window.Deck38?.interactive(root.querySelector('.mission'),m);window.Deck38?.sound('open',m.type,m.xp,m.urgent);
 let busy=false;
 function lock(){if(busy)return false;busy=true;root.querySelectorAll('button').forEach(b=>b.disabled=true);return true}
 $('test-light36').onclick=async()=>{if(!lock())return;try{await DeckEffects35.rewardVisual({xp:m.xp,start:0,today:m.xp,goal:s.settings.goal,doneCount:1,kind:'complete',crossed:false})}finally{close()}};
 $('test-burn36').onclick=async()=>{if(!lock())return;try{foley('tear');await pixels(root.querySelector('.mission'))}finally{close()}};
}
const prevEditor=editor;
editor=function(m={}){
 prevEditor(m);
 // Keep original form inputs/validation in place, remove manual overrides from visible form.
 root.classList.add('editor36');
 for(const id of ['xp','unit']){const field=$(id);if(field){field.readOnly=true;field.closest('label')?.classList.add('xp-hidden36')}}
 if(!m.id){
  root.querySelector(':scope > h2')?.remove();
  $('artpreview')?.setAttribute('hidden','');
  const extra=root.querySelector('.form27 details');
  if(extra){const summary=extra.querySelector('summary');summary.textContent='Illustration et options facultatives';}
  const criteria=root.querySelector('.form27 .choices27')?.closest('.panel27');
  if(criteria)for(const b of criteria.querySelectorAll('button'))b.type='button';
 }
};
const prevShow=show;
show=function(html){root.classList.remove('editor36');prevShow(html);window.DeckMaterials35?.refresh()};
function brand(){
 const el=document.createElement('span');el.className='todo-brand36';el.setAttribute('aria-label','TO-DO');const img=document.createElement('img');img.src='todo-braise.png';img.alt='TO-DO';el.append(img);
 const layer=document.createElement('span');layer.className='title-embers36';layer.setAttribute('aria-hidden','true');
 for(let i=0;i<8;i++){const p=document.createElement('i');p.style.cssText='--x:'+(9+i*12)+'%;--y:'+(32+i*17%58)+'%;--delay:'+(-i*.47)+'s;--duration:'+(3+i%3*.7)+'s';layer.append(p)}
 el.append(layer);h1.className='';h1.hidden=false;h1.replaceChildren(el);
}
const previous=render;
render=function(){
 previous();
 // Original nav controls retain listeners, but are never shown as redundant shortcuts.
 for(const id of ['stats','settings'])$(id)?.setAttribute('hidden','');
 header.querySelector('.list-score36')?.remove();
 nav.dataset.mode36=view==='list'?(selecting?'selection':'list'):view;
 const back=$('back34');if(back)back.hidden=view==='home'||(view==='list'&&selecting);
 if(view==='home'){h1.replaceChildren();h1.hidden=true;return}
 if(view==='list'){
  h1.hidden=true;header.insertAdjacentHTML('beforeend','<div class="list-score36">'+homeStats()+'</div>');
  const actions=main.querySelector(':scope > .actions');
  if(selecting){$('select')?.remove();const bar=main.querySelector('.selection-bar');if(bar){for(const b of [...bar.children])nav.append(b);bar.remove()}}
  else if($('select'))nav.append($('select'));
  actions?.remove();
 }else{swapHeading(view==='stats'?'Statistiques':'Réglages');if(view==='settings'){main.querySelector('h2')?.remove();if($('deck-version')){$('deck-version').textContent='Deck Test — bêta 42';$('deck-version').classList.add('version36')}if(main.querySelector('p small'))main.querySelector('p small').textContent='Bêta 42 · Données locales, sans synchronisation automatique.';}}
};
// Remove moved controls before any render to avoid duplicate IDs. Keep back/stats/settings original listeners.
const render36=render;
render=function(){for(const id of ['select','cancel-select','confirm'])nav.querySelector('#'+id)?.remove();render36();window.DeckMaterials35?.refresh();};
render();
})();
