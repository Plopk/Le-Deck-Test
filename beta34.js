/* Beta 34: presentation only; XP and persistence remain in app.js. */
(()=>{
window.deck34Heat=true;document.querySelectorAll('.ember27').forEach(x=>x.remove());
const root=$('modal');
const oldRender=render;render=function(){oldRender();document.body.dataset.category34=view==='list'?group:'';if(view!=='home'){const nav=document.querySelector('nav');if(!$('back34')){const b=document.createElement('button');b.id='back34';b.textContent='←';b.setAttribute('aria-label','Retour aux catégories');b.onclick=()=>go('home');nav.prepend(b)}document.querySelectorAll('.line.urgent').forEach(el=>el.classList.add('heat34'))}document.querySelectorAll('.category23.urgent23').forEach(el=>el.classList.add('heat34'));if(view==='settings'){const t=$('track');if(t)t.options[0].textContent='Casino hypnotique';}};
const oldEditor=editor;editor=function(m={}){oldEditor(m);if(m.id)return;const p=[...root.querySelectorAll('.panel27')].find(x=>x.querySelector('#quick'));if(p){p.classList.add('title34');root.insertBefore(p,root.querySelector('.bar27'));$('quick').placeholder='Titre ou dictée de la mission';}};
const oldShow=show;show=function(html){oldShow(html);const c=root.querySelector('.mission');if(c){if(c.dataset.material==='permanent'){const star=document.createElement('i');star.className='spark34';star.setAttribute('aria-hidden','true');c.append(star)}if(c.querySelector('.ember27')||c.classList.contains('emberFallback27'))c.classList.add('heat34');if(DeckMotion.enabled())c.animate([{transform:'scale(.97)',opacity:.85},{transform:'scale(1)',opacity:1}],{duration:250,easing:'ease-out'});}};
// Avoid allocating a WebGL context per urgent item. The old background remains.
flame20=el=>el.classList.add('heat34');
const oldGo=go;go=function(v){oldGo(v);if(DeckMotion.enabled())$('main').animate([{opacity:.85,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'})};
const h=document.querySelector('header h1');h.innerHTML='<img class="logo34" src="logo34.png" alt="Le Deck">';
render();
})();
