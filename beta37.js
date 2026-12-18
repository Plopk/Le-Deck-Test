/* Beta 37: independent home background preference and visible title accents. */
(()=>{
 const body=document.body,main=$('main');
 const pref=()=>['swirl','jade','twilight'].includes(s.settings.homeBackground37)?s.settings.homeBackground37:'ribbons';
 function apply(){body.dataset.homeBg37=pref();}
 const priorSettings=settings;
 settings=function(){
  priorSettings();
  const panel=document.createElement('section');panel.className='settings-panel36';
  const heading=document.createElement('h3');heading.textContent='Fond de l’application';
  const label=document.createElement('label');label.textContent='Animation du fond';
  const select=document.createElement('select');select.id='home-bg37';
  for(const [value,name] of [['ribbons','Rubans lumineux'],['swirl','Tourbillon précédent'],['jade','Aurore émeraude'],['twilight','Crépuscule corail']]){const opt=document.createElement('option');opt.value=value;opt.textContent=name;select.append(opt)}
  select.value=pref();select.onchange=()=>{s.settings.homeBackground37=select.value;save();apply()};
  label.append(select);panel.append(heading,label);
  main.querySelector('.palette28')?.after(panel);
 };
 const prev=render;
 render=function(){
  apply();prev();
  if(view!=='home')return;
  const brand=document.querySelector('.todo-brand36');if(!brand)return;
  const shine=document.createElement('span');shine.className='shine37';shine.setAttribute('aria-hidden','true');brand.append(shine);
  const old=brand.querySelector('.title-embers36');if(old)old.remove();
  const layer=document.createElement('span');layer.className='title-flames37';layer.setAttribute('aria-hidden','true');
  for(let j=0;j<12;j++){const e=document.createElement('i');e.style.cssText=`--x:${8+j*7.7}%;--y:${j%3===0?78:85}%;--delay:${-j*.31}s;--duration:${2.5+j%4*.43}s;--s:${j%3===0?1.3:.85}`;layer.append(e)}
  brand.append(layer);
 };
 render();
})();
