const config20={
  "version": 1,
  "settings": [
    {
      "effect": 3,
      "target": 0,
      "values": [
        0.5,
        94,
        82,
        2,
        "#ffe2a0"
      ]
    },
    {
      "effect": 4,
      "target": 1,
      "values": [
        1,
        27,
        71,
        7,
        "#fffddd"
      ]
    },
    {
      "effect": 0,
      "target": 1,
      "values": [
        1.5,
        100,
        100,
        6,
        "#ff7b32"
      ]
    },
    {
      "effect": 1,
      "target": 2,
      "values": [
        1.1,
        53,
        43,
        4,
        "#ff5127"
      ]
    },
    {
      "effect": 0,
      "target": 1,
      "values": [
        1.5,
        88,
        93,
        6,
        "#ffd775"
      ]
    }
  ],
  "cards": {
    "width": 92,
    "radius": 5,
    "edge": 3,
    "step": 2.9,
    "layers": 7,
    "tilt": 16,
    "depth": 800,
    "elastic": 29,
    "inertia": 57,
    "lift": 4,
    "resolution": 65,
    "ratio": 135,
    "filter": 0,
    "zoom": 100,
    "contrast": 59,
    "grain": 16,
    "bevel": 1,
    "outline": 1,
    "ornament": 0,
    "shadow": 22,
    "ink": 81,
    "pattern": 0,
    "light": 53,
    "spacing": 2,
    "classicColor": "#f2e8cf",
    "permanentColor": "#e8b94f",
    "majorColor": "#d6a5a9",
    "materials": [
      {
        "mode": 0,
        "values": [
          0.68,
          1.27,
          0.65,
          1,
          0.6
        ]
      },
      {
        "mode": 5,
        "values": [
          0.62,
          1.44,
          0.75,
          0.44,
          0.38
        ]
      },
      {
        "mode": 3,
        "values": [
          0.29,
          0.7,
          0.7,
          0.72,
          0.46
        ]
      }
    ]
  }
};
const oldRender20=render;render=function(){oldRender20();if(view!=='home')return;let main=$('main'),stats=main.querySelector('.home-stats');stats.insertAdjacentHTML('beforeend','<button id="options20" aria-label="Options">⚙</button><button id="stats20">Statistiques</button>');$('options20').onclick=()=>go('settings');$('stats20').onclick=()=>go('stats');main.querySelectorAll('.stack').forEach((el,i)=>{el.querySelectorAll('.pile-category18,.deck19symbol,.deck19urgent').forEach(x=>x.remove());el.querySelectorAll('.pile-layer').forEach((x,j)=>{if(j>=7)x.remove()});let face=el.querySelector('.mini');face.classList.add('mat20');let old=el.onclick;el.onclick=()=>{if(!DeckMotion.enabled()){old();return}if(el.dataset.busy)return;el.dataset.busy='1';face.classList.add('press20');setTimeout(()=>{if(el.isConnected)old()},500)};if(el.classList.contains('urgent-pile'))flame20(el.querySelector('.pile-shell'))});};
function flame20(el){let c=document.createElement('canvas');c.className='fire20';c.width=48;c.height=64;el.append(c);let g=c.getContext('2d');function draw(t){if(!c.isConnected)return;g.clearRect(0,0,48,64);for(let i=0;i<32;i++){let x=(i*17)%48,y=63-((t*.025+i*11)%48);if(x>7&&x<40&&y>12)continue;g.fillStyle=['#ff5127','#ff9d39','#ffdc78'][i%3];g.fillRect(x,y,2,3+i%3)}requestAnimationFrame(draw)}requestAnimationFrame(draw)}
const show20=show;show=function(html){show20(html);let d=$('modal'),c=d.querySelector('.mission');d.classList.toggle('card20',!!c);d.classList.remove('editor20');if(c){d.insertAdjacentHTML('afterbegin',homeStats());if(c.querySelector('.hd-urgent')||c.classList.contains('urgent')||s.missions.find(x=>x.id===currentCard)?.urgent)flame20(c)}};
const editor20=editor;editor=function(m={}){editor20(m);let d=$('modal');d.classList.add('editor20');if(m.id)return;let quick=$('quick'),bar=d.querySelector('.creation17'),parse=$('parse'),submit=$('submit'),dict=$('dictate'),preview=$('artpreview');let advanced=document.createElement('div');advanced.className='advanced20';for(let el of [...d.children])if(![quick,bar,preview].includes(el)&&el.tagName!=='H2'&&el.id!=='close')advanced.append(el);advanced.hidden=true;d.insertBefore(advanced,bar);let opt=document.createElement('button');opt.textContent='Options avancées';opt.onclick=()=>{advanced.hidden=!advanced.hidden};bar.append(opt,$('close'));parse.hidden=true;submit.textContent='Créer la carte';let orig=submit.onclick;submit.onclick=()=>{if(quick.value.trim()&&!$('title').value.trim())parse.click();orig()};quick.oninput=()=>parse.click();let recognition=null;dict.onclick=()=>{if(recognition){recognition.stop();return}let R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){quick.focus();toast('Utilisez la dictée du clavier.');return}try{let r=new R();recognition=r;r.lang='fr-FR';r.interimResults=true;r.onresult=e=>{quick.value=Array.from(e.results).map(x=>x[0].transcript).join(' ');parse.click()};r.onend=()=>{recognition=null;dict.textContent='Dicter'};r.onerror=()=>{recognition=null;dict.textContent='Dicter';toast('Dictée indisponible')};r.start();dict.textContent='Terminer la dictée'}catch{recognition=null;quick.focus()}}};
function fx20(el,target,duration,color,absorb){return new Promise(resolve=>{if(!el||!DeckMotion.enabled()){resolve();return}let r=el.getBoundingClientRect(),q=target?.getBoundingClientRect(),c=document.createElement('canvas');c.className='fx20';$('modal').append(c);c.width=Math.ceil(innerWidth/3);c.height=Math.ceil(innerHeight/3);let g=c.getContext('2d'),start=performance.now(),ps=Array.from({length:110},(_,i)=>({x:r.left+(i*37%101)/101*r.width,y:r.top+(i*61%103)/103*r.height,a:i*2.4}));function draw(t){let f=Math.min(1,(t-start)/duration);g.clearRect(0,0,c.width,c.height);el.style.opacity=String(Math.max(0,1-f*2));for(let p of ps){let k=Math.max(0,(f-.12)/.88),x=p.x+Math.cos(p.a)*24*Math.sin(f*Math.PI),y=p.y-25*f;if(absorb&&q){x+=(q.left+q.width/2-x)*k*k;y+=(q.top+q.height/2-y)*k*k}g.globalAlpha=1-f*.65;g.fillStyle=color;g.fillRect(Math.round(x/3),Math.round(y/3),2,2)}if(f<1&&el.isConnected)requestAnimationFrame(draw);else{c.remove();resolve()}}requestAnimationFrame(draw)})}
function appearance20(c){if(!DeckMotion.enabled())return Promise.resolve();c.getAnimations?.().forEach(a=>a.cancel());return c.animate([{opacity:0,clipPath:'inset(100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:1000,fill:'backwards'}).finished.catch(()=>{})}
pixels=el=>fx20(el,null,1500,'#ff7b32',false);
celebrate=async function(m,h,before=[]){let today=sum(s.history.filter(x=>x.date===day())),start=today-h.xp,root=$('modal'),c=root.querySelector('.mission');if(!c){show(paper(m,''));c=root.querySelector('.mission')}let counter=root.querySelector('.home-stats b');if(counter)counter.textContent=start+' / '+s.settings.goal+' XP';root.querySelectorAll('button').forEach(b=>b.disabled=true);sound(25);let task=fx20(c,counter,1500,'#ffd775',true);if(DeckMotion.enabled()){for(let i=1;i<=6;i++)setTimeout(()=>{if(counter?.isConnected){counter.textContent=(start+Math.round(h.xp*i/6))+' / '+s.settings.goal+' XP';if(s.settings.effects)audio().then(()=>tone(330+i*85,ac.currentTime,.08,s.settings.ev/100*.07,'square')).catch(()=>{})}},250*i)}await task;if(today>=s.settings.goal&&start<s.settings.goal&&s.goalCelebrated!==day()){s.goalCelebrated=day();save();sound(75);if(counter){counter.textContent=today+' / '+s.settings.goal+' XP';counter.parentElement.classList.add('goal-flash17');await new Promise(r=>setTimeout(r,500))}}afterReward(m)};
applyTheme=function(){document.body.dataset.theme='custom'};render();
document.addEventListener('click',e=>{if(!e.target.closest('.urgent-pile')||!s.settings.effects)return;audio().then(()=>{let len=Math.floor(ac.sampleRate*.32),buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0),v=0;for(let i=0;i<len;i++){if(i%12===0)v=Math.random()*2-1;d[i]=v*(1-i/len)*.10*s.settings.ev/100}let src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);src.start()}).catch(()=>{})},true);
