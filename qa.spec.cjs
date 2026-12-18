const {test,expect}=require('@playwright/test');
const key='deck-test-v2-beta16';
test('Accueil, ressources, palettes et persistance',async({page},info)=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});await page.goto('/');await expect(page.locator('.category23')).toHaveCount(3);await page.screenshot({path:info.outputPath('accueil.png')});await page.locator('#options23').click();await expect(page.locator('.paletteChoice28')).toHaveCount(7);await expect(page.locator('#deck-version')).toHaveText('Deck Test — bêta 42');await expect(page.getByText('Thème de l’interface',{exact:true})).toHaveCount(0);await page.locator('[data-palette=balatroCasino]').click();await page.reload();await expect(page.locator('body')).toHaveAttribute('data-button-palette','balatroCasino');expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).settings.buttonPalette,key)).toBe('balatroCasino');expect(errors).toEqual([]);});
test('Création, rechargement et grande carte',async({page},info)=>{await page.goto('/');await page.locator('#add').click();await expect(page.locator('.create27')).toBeVisible();await page.screenshot({path:info.outputPath('creation.png')});await page.locator('#quick').fill('Mission QA');await page.locator('#submit').click();await expect(page.locator('.mission[role=button]')).toBeVisible();await page.waitForTimeout(2000);await expect(page.locator('.mission[role=button]')).toBeVisible();await page.locator('.mission[role=button]').click();await expect(page.locator('.category23').first()).toBeVisible({timeout:10000});await page.reload();await page.locator('.category23').first().click();await page.locator('[data-card]').filter({hasText:'Mission QA'}).click();await expect(page.locator('.mission')).toBeVisible();await page.screenshot({path:info.outputPath('carte.png')});expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).missions.some(m=>m.title.includes('Mission QA')),key)).toBeTruthy();});
test('Cache et démarrage hors ligne',async({page})=>{
  const {spawn}=require('node:child_process');
  const {once}=require('node:events');
  const net=require('node:net');
  const probe=net.createServer();
  await new Promise((resolve,reject)=>{probe.once('error',reject);probe.listen(0,'127.0.0.1',resolve);});
  const port=probe.address().port;
  await new Promise(resolve=>probe.close(resolve));
  const url=`http://127.0.0.1:${port}/`;
  const server=spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{cwd:__dirname,stdio:'ignore'});
  const stopped=once(server,'exit');
  try {
    await expect.poll(async()=>{try{return (await fetch(url)).status;}catch{return 0;}},{timeout:10000}).toBe(200);
    await page.goto(url);
    await page.evaluate(()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Service worker non prêt')),15000))]));
    await page.reload();
    await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
    await expect(page.locator('.category23')).toHaveCount(3);
    server.kill();
    await stopped;
    await expect.poll(async()=>{try{await fetch(url);return false;}catch{return true;}}).toBe(true);
    await page.reload();
    await expect(page.locator('.category23')).toHaveCount(3);
  } finally {
    if(server.exitCode===null && server.signalCode===null){server.kill();await stopped;}
  }
});

test('Accomplissement classique et XP persistés',async({page})=>{
  await page.goto('/');
  await page.locator('#add').click();
  await page.locator('#quick').fill('Mission XP QA');
  await page.locator('#submit').click();
  await expect(page.locator('.mission[role=button]')).toBeVisible();
  await page.locator('.mission[role=button]').click();
  await expect(page.locator('#modal')).not.toHaveAttribute('open','',{timeout:15000});
  await page.locator('[data-group="classic"]').click();
  await page.locator('[data-card]').filter({hasText:'Mission XP QA'}).click();
  await page.locator('#done').click();
  await expect(page.locator('#modal.reward-running .reward-copy34')).toBeVisible();
  await expect(page.locator('#modal.reward-running canvas.fx20')).toBeVisible();
  await page.screenshot({path:'test-results/reward-'+test.info().project.name+'.png'});
  await expect.poll(()=>page.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));const m=s.missions.find(m=>m.title==='Mission XP QA');return {done:m?.done,xp:s.history.filter(h=>h.id===m?.id).reduce((a,h)=>a+h.xp,0)}},key)).toEqual({done:true,xp:50});
  await expect(page.locator('#modal')).not.toHaveAttribute('open','',{timeout:15000});
  await page.reload();
  await expect.poll(()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)).history.filter(h=>h.title==='Mission XP QA').length,key)).toBe(1);
});

test('Navigation basse et identité des catégories',async({page})=>{
 await page.goto('/');
 for(const category of ['classic','permanent','major']){
  await page.locator(`[data-group="${category}"]`).click();
  await expect(page.locator('body')).toHaveAttribute('data-category34',category);
  await expect(page.locator('#back34')).toBeVisible();
  const box=await page.locator('#back34').boundingBox();expect(box.y).toBeGreaterThan(500);expect(box.height).toBeGreaterThanOrEqual(44);await expect(page.locator('#home')).toHaveCount(0);await expect(page.locator('#consult')).toHaveCount(0);await expect(page.locator('#select')).toHaveText('Finir une tâche');
  await page.locator('#back34').click();
 }
 await page.locator('#add').click();await expect(page.locator('.title34 #quick')).toBeVisible();
 const title=await page.locator('#quick').boundingBox(),criteria=await page.locator('.form27').boundingBox();expect(title.y).toBeGreaterThan(criteria.y);
});

const fixture=()=>({version:2,missions:[
 {id:'qa-ivory',title:'Classique urgente QA',type:'classic',effort:'Très facile',xp:50,urgent:true,requires:[],created:'2026-12-17'},
 {id:'qa-gold',title:'Or QA',type:'permanent',effort:'Tranquille',xp:100,frequency:1,quota:1,bonus:0,requires:[],created:'2026-12-17'},
 {id:'qa-poly',title:'Chantier QA',type:'major',effort:'Chiant',xp:200,requires:[],created:'2026-12-17'}
],history:[],settings:{goal:2000,anim:true,music:false,effects:false,buttonPalette:'royal'},quotes:[]});
async function seed35(page){
 await page.addInitScript(({key,data})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(data))},{key,data:fixture()});
 await page.goto('/');
}
test('Matières, shader partagé animé et couleurs fonctionnelles',async({page},info)=>{
 await seed35(page);
 await expect(page.locator('header')).toBeHidden();
 await expect(page.locator('.score35 .xp35')).toHaveText('0');
 await expect(page.locator('[data-group=classic] .embers35 i')).toHaveCount(8);
 await page.locator('[data-group=major]').click();
 await expect(page.locator('.category-text35')).toHaveText('Chantiers');
 await expect(page.locator('body')).toHaveAttribute('data-material35',/^(webgl|raster)$/);
 const texture=()=>page.locator('.line .poly36').first().evaluate(c=>c.toDataURL());
 const before=await texture();expect(before.length).toBeGreaterThan(50);await page.locator('.line .poly36').first().evaluate(c=>c.dataset.probe='stable');
 await expect.poll(texture).not.toBe(before);await expect(page.locator('.line .poly36').first()).toHaveAttribute('data-probe','stable');
 await page.screenshot({path:info.outputPath('liste-polychrome.png')});
 // Click on a row outside its text button.
 await page.locator('.line .rowxp').click();
 await expect(page.locator('.hd-card[data-material=major]')).toBeVisible();
 const b=await page.locator('.hd-card[data-material=major] .hd-surface .poly36').evaluate(c=>c.toDataURL());
 expect(b).toContain('data:image/png');await page.screenshot({path:info.outputPath('carte-polychrome.png')});
 await page.locator('#close').click();await page.locator('#back34').click();
 await page.locator('[data-group=permanent]').click();await page.locator('[data-card="qa-gold"]').click();
 await expect(page.locator('.hd-card .gold35')).toHaveCount(2);
 expect(await page.locator('.gold35').first().evaluate(x=>getComputedStyle(x).animationName)).toBe('goldSpark35');
 await page.locator('#close').click();await page.locator('#back34').click();
 await page.locator('[data-group=classic]').click();await expect(page.locator('.line .embers35 i')).toHaveCount(8);
 await page.locator('[data-card="qa-ivory"]').click();await expect(page.locator('.hd-card .embers35 i')).toHaveCount(8);
 await expect(page.locator('#done')).toHaveText('Finir une tâche');expect(await page.locator('#done').evaluate(x=>getComputedStyle(x).backgroundColor)).toBe('rgb(35, 132, 94)');
 await expect(page.locator('.hd-card .gold35')).toHaveCount(0);
});

async function watchEffect37(page){
 await page.evaluate(()=>{
  window.effectSeen37={copy:false,canvas:false,clip:false,mask:false};
  const scan=()=>{const c=document.querySelector('.effect-copy35');const v=window.effectSeen37;if(c){v.copy=true;v.clip||=c.style.clipPath.startsWith('path(');v.mask||=!!c.style.maskImage;}v.canvas||=!!document.querySelector('.effect-running35 canvas.fx20');};
  window.effectWatcher37?.disconnect();window.effectWatcher37=new MutationObserver(scan);window.effectWatcher37.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['style','class']});scan();
 });
}

test('Combustion progressive, suppression et persistance',async({page},info)=>{
 await seed35(page);await page.locator('[data-group=classic]').click();await page.locator('[data-card="qa-ivory"]').click();
 await page.getByRole('button',{name:'Options',exact:true}).click();
 await watchEffect37(page);await page.locator('#delete').click();
 await expect.poll(()=>page.evaluate(()=>window.effectSeen37.copy&&window.effectSeen37.canvas)).toBe(true);
 await page.screenshot({path:info.outputPath('suppression.png')});
 await expect(page.locator('#modal')).not.toHaveAttribute('open','',{timeout:10000});
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).missions.map(m=>m.id),key)).toEqual(['qa-gold','qa-poly']);
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).history.length,key)).toBe(0);
 await page.reload();await page.locator('[data-group=classic]').click();await expect(page.locator('[data-card="qa-ivory"]')).toHaveCount(0);
});
test('Animations désactivées et sauvegarde des réglages',async({page})=>{
 await seed35(page);await page.locator('#options23').click();await page.locator('#anim').uncheck();
 await page.locator('#back34').click();await page.locator('[data-group=major]').click();
 const texture=()=>page.locator('.line .poly36').first().evaluate(c=>c.toDataURL());
 await expect(page.locator('body')).not.toHaveClass(/motion-on/);
 const a=await texture();await page.waitForTimeout(500);expect(await texture()).toBe(a);
 await page.reload();expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).settings.anim,key)).toBe(false);
});

test('Bêta 36 : navigation, score commun et réglages compacts',async({page},info)=>{
 await seed35(page);
 const count=()=>page.locator('nav button:visible').count();
 await expect(page.locator('header')).toBeHidden();
 await page.locator('#stats23').click();await expect(page.locator('header h1')).toHaveText('Statistiques');expect(await count()).toBe(1);
 await expect(page.locator('#main .score35')).toHaveCount(1);await expect(page.locator('#main progress')).toHaveCount(0);
 const today=page.locator('[data-tab=today]');expect(await today.evaluate(e=>e.scrollWidth<=e.clientWidth)).toBeTruthy();
 await page.locator('[data-tab=history]').click();await expect(page.locator('#hist')).toBeVisible();
 await page.locator('#back34').click();await page.locator('#options23').click();await expect(page.locator('header h1')).toHaveText('Réglages');expect(await count()).toBe(1);
 await expect(page.locator('.score35')).toHaveCount(0);await expect(page.locator('.paletteChoice28')).toHaveCount(7);
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).settings.buttonPalette,key)).toBe('balatroCasino');
 await expect(page.locator('#track option')).toHaveCount(5);await expect(page.locator('#music')).toHaveAttribute('role','switch');
 await page.locator('#track').selectOption('music-prisme.wav');await page.reload();await page.locator('#options23').click();await expect(page.locator('#track')).toHaveValue('music-prisme.wav');
 await page.screenshot({path:info.outputPath('reglages36.png')});
 await page.locator('#back34').click();await page.locator('[data-group=classic]').click();expect(await count()).toBe(2);
 await expect(page.locator('header .score35')).toHaveCount(1);await expect(page.locator('nav #select')).toBeVisible();
 await page.locator('#select').click();expect(await count()).toBe(2);await expect(page.locator('nav #confirm')).toBeVisible();
 await page.locator('#cancel-select').click();await expect(page.locator('nav #select')).toBeVisible();
});
test('Bêta 36 : critères automatiques et sélection exclusive',async({page},info)=>{
 await seed35(page);await page.locator('#add').click();
 await expect(page.locator('#artpreview')).toBeHidden();await expect(page.locator('#xp')).toBeHidden();
 await page.locator('#quick').fill('Récurrent QA');
 await page.locator('.choices27 [data-value=permanent]').click();
 await expect(page.locator('.choices27 [aria-pressed=true]')).toHaveCount(1);
 await expect(page.locator('.choices27 [data-value=permanent]')).toHaveAttribute('aria-pressed','true');
 await page.locator('.criteria40 summary').click();await page.locator('#effort').selectOption('Chiant');await expect(page.locator('#xp')).toHaveValue('200');
 await page.screenshot({path:info.outputPath('creation36.png')});
 await page.locator('#submit').click();await page.locator('.mission[role=button]').click();
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).missions.find(m=>m.title==='Récurrent QA')?.xp,key)).toBe(200);
 await page.locator('#add').click();await page.locator('#quick').fill('Chantier QA neuf');await page.locator('.choices27 [data-value=major]').click();
 await page.locator('.criteria40 summary').click();await page.locator('#mode').selectOption('session');await page.locator('#effort').selectOption('Tranquille');await expect(page.locator('#xp')).toHaveValue('500');await expect(page.locator('#unit')).toHaveValue('100');await expect(page.locator('#unit')).toBeHidden();
 await page.locator('#submit').click();await page.locator('.mission[role=button]').click();
 expect(await page.evaluate(k=>{const m=JSON.parse(localStorage.getItem(k)).missions.find(m=>m.title==='Chantier QA neuf');return [m?.xp,m?.unit,m?.mode]},key)).toEqual([500,100,'session']);
});
test('Bêta 36 : carte de test isolée, effets de production et stockage inchangé',async({page},info)=>{
 await seed35(page);await page.locator('#options23').click();
 const saved=()=>page.evaluate(k=>localStorage.getItem(k),key),before=await saved();
 for(const kind of ['light','burn']){
  await page.locator('#test-card36').click();await expect(page.locator('.test-note36')).toBeVisible();await expect(page.locator('#modal .xp35')).toHaveText('0');
  await page.locator('#test-'+kind+'36').click();await expect(page.locator('.effect-running35 .effect-copy35')).toBeVisible();
  await page.screenshot({path:info.outputPath('test-'+kind+'.png')});
  await expect(page.locator('#modal')).not.toHaveAttribute('open','',{timeout:10000});
  expect(await saved()).toBe(before);
 }
 await page.locator('#anim').uncheck();const off=await saved();
 await page.locator('#test-card36').click();await page.locator('#test-light36').click();await expect(page.locator('#modal')).not.toHaveAttribute('open','');
 expect(await saved()).toBe(off);
});

test('Bêta 36 : conservation des données, audio et largeur réduite',async({page})=>{
 const data=fixture();data.history=[{id:'old',title:'Mission passée',date:'2026-12-17',xp:350,kind:'complete',art:'card',suit:'♠'}];data.settings.goal=2400;data.settings.mv=42;data.settings.ev=65;
 await page.addInitScript(({key,data})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(data))},{key,data});
 await page.setViewportSize({width:320,height:700});await page.goto('/');
 const stored=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 expect(stored.history).toEqual(data.history);expect(stored.missions.map(m=>[m.id,m.xp])).toEqual(data.missions.map(m=>[m.id,m.xp]));expect(stored.settings.goal).toBe(2400);
 const fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
 expect(await fit()).toBe(true);await page.locator('#stats23').click();expect(await fit()).toBe(true);await page.locator('#back34').click();await page.locator('#options23').click();expect(await fit()).toBe(true);
 for(const name of ['music-veille.wav','music-prisme.wav']){const dur=await page.evaluate(name=>new Promise((resolve,reject)=>{const a=new Audio('./'+name);a.onloadedmetadata=()=>resolve(a.duration);a.onerror=()=>reject(Error('Audio illisible '+name));}),name);expect(dur).toBeGreaterThan(30);}
 await page.locator('#back34').click();await page.locator('[data-group=major]').click();expect(await fit()).toBe(true);
});

test('Bêta 37 : rubans, titre, préférence conservée et titres de listes',async({page},info)=>{
 await seed35(page);await expect(page.locator('body')).toHaveAttribute('data-home-bg37','hearth');
 await expect(page.locator('header')).toBeHidden();await expect(page.locator('.todo-brand36')).toHaveCount(0);
 await page.locator('#options23').click();await page.locator('#home-bg37').selectOption('ribbons');await page.locator('#back34').click();await page.screenshot({path:info.outputPath('rubans.png')});
 await page.locator('#options23').click();await page.locator('#home-bg37').selectOption('swirl');await page.locator('#back34').click();await expect(page.locator('body')).toHaveAttribute('data-home-bg37','swirl');
 await page.screenshot({path:info.outputPath('tourbillon.png')});await page.reload();await expect(page.locator('body')).toHaveAttribute('data-home-bg37','swirl');
 await page.locator('#options23').click();await page.locator('#home-bg37').selectOption('ribbons');await page.locator('#anim').uncheck();await page.locator('#back34').click();
 await expect(page.locator('header')).toBeHidden();
 await page.setViewportSize({width:320,height:700});
 for(const c of ['classic','permanent','major']){await page.locator('[data-group='+c+']').click();const h=page.locator('.category-text35');await expect(h).toBeVisible();expect(await h.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThanOrEqual(24);expect(await h.evaluate(e=>e.scrollWidth<=e.parentElement.clientWidth)).toBeTruthy();await page.screenshot({path:info.outputPath(c+'-320.png')});await page.locator('#back34').click();}
});
test('Bêta 37 : masque progressif sans URL ni disparition prématurée',async({page},info)=>{
 await seed35(page);await page.locator('#options23').click();
 for(const kind of ['light','burn']){
  await page.locator('#test-card36').click();await watchEffect37(page);await page.locator('#test-'+kind+'36').click();
  await expect.poll(()=>page.evaluate(()=>window.effectSeen37.clip&&window.effectSeen37.copy&&window.effectSeen37.canvas)).toBe(true);
  expect(await page.evaluate(()=>window.effectSeen37.mask)).toBe(false);
  await page.screenshot({path:info.outputPath(kind+'-clip.png')});await expect(page.locator('#modal')).not.toHaveAttribute('open','',{timeout:10000});
 }
});

test('Bêta 38 : forge ascendante, attente et sortie explicite',async({page},info)=>{
 await seed35(page);const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.locator('#add').click();await page.locator('#quick').fill('Forge QA');await page.locator('#submit').click();
 const c=page.locator('.mission[role=button]'),modal=page.locator('#modal');await expect(c).toBeVisible();
 await expect(modal).toHaveAttribute('data-forge38','building');await expect(c).toHaveAttribute('aria-disabled','true');
 await expect.poll(()=>c.evaluate(e=>Number(e.dataset.forgeProgress38||0))).toBeGreaterThan(0);
 await page.screenshot({path:info.outputPath('forge.png')});
 await expect(modal).toHaveAttribute('data-forge38','ready',{timeout:8000});await expect(c).not.toHaveAttribute('aria-disabled','true');
 expect(await c.evaluate(e=>e.style.clipPath)).toBe('');
 await page.waitForTimeout(2500);await expect(modal).toHaveAttribute('open','');await expect(page.locator('.forge-hint38')).toBeVisible();
 await page.screenshot({path:info.outputPath('forge-ready.png')});await c.click();await expect(modal).not.toHaveAttribute('open','');
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).missions.filter(m=>m.title==='Forge QA').length,key)).toBe(1);expect(errors).toEqual([]);
});
test('Bêta 38 : test isolé des matières, mouvement réduit et réaction',async({page},info)=>{
 await seed35(page);await page.locator('#options23').click();
 const saved=()=>page.evaluate(k=>localStorage.getItem(k),key),before=await saved();
 await page.locator('#test-material38').selectOption('major');await page.locator('#test-urgent38').check();await page.locator('#test-card36').click();
 const c=page.locator('.mission');await expect(c).toHaveAttribute('data-material','major');await expect(c.locator('.embers35')).toHaveCount(1);
 await c.dispatchEvent('pointerdown',{pointerId:1,isPrimary:true,button:0,clientX:110,clientY:320});await expect(c).toHaveClass(/touch38/);
 await page.screenshot({path:info.outputPath('touch-poly.png')});await c.dispatchEvent('pointerup',{pointerId:1});await expect(c).not.toHaveClass(/touch38/);await page.locator('#close').click();
 expect(await saved()).toBe(before);
 await page.locator('#anim').uncheck();const off=await saved();await page.locator('#test-forge38').click();await expect(page.locator('#modal')).toHaveAttribute('data-forge38','ready');await expect(page.locator('.forge-particles38')).toHaveCount(0);await page.locator('.mission[role=button]').click();await expect(page.locator('#modal')).not.toHaveAttribute('open','');expect(await saved()).toBe(off);
});
test('Bêta 38 : synthèse audio réelle et respect du réglage effets',async({page})=>{
 await page.addInitScript(()=>{window.audio38={osc:0,noise:0};const C=window.AudioContext||window.webkitAudioContext;if(C){const proto=C.prototype;for(const [method,key] of [['createOscillator','osc'],['createBufferSource','noise']]){const old=proto[method];proto[method]=function(...a){window.audio38[key]++;return old.apply(this,a)}}}});
 await seed35(page);await page.locator('#options23').click();await page.locator('#effects').check();await page.locator('#test-material38').selectOption('major');await page.locator('#test-card36').click();
 await expect.poll(()=>page.evaluate(()=>window.audio38.osc)).toBeGreaterThan(0);await expect.poll(()=>page.evaluate(()=>window.audio38.noise)).toBeGreaterThan(0);
 await page.locator('#close').click();await page.locator('#effects').uncheck();
 const before=await page.evaluate(()=>({...window.audio38}));await page.locator('#test-card36').click();await page.waitForTimeout(300);expect(await page.evaluate(()=>window.audio38)).toEqual(before);await page.locator('#close').click();
});

test('Bêta 39 : échéance persistante, urgence et annulation',async({page},info)=>{
 await seed35(page);
 const tomorrow=await page.evaluate(()=>{let d=new Date();d.setDate(d.getDate()+1);return DeckDeadline39.localDay(d)});
 await page.locator('#add').click();await page.locator('#quick').fill('Échéance QA');await page.locator('.criteria40 summary').click();await page.locator('#deadline39').fill(tomorrow);await page.locator('#submit').click();
 await expect(page.locator('#modal')).toHaveAttribute('data-forge38','ready',{timeout:10000});await page.locator('.mission[role=button]').click();
 await expect(page.locator('[data-group=classic]')).toHaveAttribute('data-urgency39','4');await page.reload();
 await page.locator('[data-group=classic]').click();const b=page.locator('[data-card]').filter({hasText:'Échéance QA'});await expect(b).toContainText('Échéance demain');await b.click();
 await expect(page.locator('.mission')).toHaveAttribute('data-urgency39','4');await page.screenshot({path:info.outputPath('deadline.png')});
 const before=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 await page.locator('#done').click();await expect(page.locator('.undo39 button')).toBeVisible({timeout:10000});await page.locator('.undo39 button').click();
 const after=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);expect(after.missions).toEqual(before.missions);expect(after.history).toEqual(before.history);
});
test('Bêta 39 : son événementiel et curseur gain musical',async({page})=>{
 await seed35(page);await page.locator('#options23').click();await page.locator('#music').check();await page.locator('#effects').check();
 await page.locator('#mv').focus();await page.locator('#mv').press('Home');await expect.poll(()=>page.evaluate(()=>DeckAudio39.musicValue)).toBeLessThan(.02);
 await page.locator('#mv').press('End');await expect.poll(()=>page.evaluate(()=>DeckAudio39.musicValue)).toBeGreaterThan(.9);
 await page.locator('#test-forge38').click();await expect(page.locator('#modal')).toHaveAttribute('data-forge38','ready',{timeout:10000});await page.locator('.mission[role=button]').click();
 for(const [button,k] of [['#test-light36','reward'],['#test-burn36','burn']]){await page.locator('#test-card36').click();await page.locator(button).click();await expect(page.locator('#modal')).not.toHaveAttribute('open','',{timeout:10000});expect(await page.evaluate(k=>DeckAudio39.counts[k],k)).toBeGreaterThan(0)}
 expect(await page.evaluate(()=>DeckAudio39.counts.forge)).toBeGreaterThan(0);
 expect(await page.evaluate(()=>DeckAudio39.failed)).toEqual({forge:0,reward:0,burn:0});
});
test('Bêta 39 : annuler une récurrente et une étape',async({page})=>{
 const data=fixture();data.settings.anim=false;data.missions.push({id:'qa-steps',title:'Étapes QA',type:'major',effort:'Chiant',xp:200,mode:'steps',steps:['Un','Deux'],step:0,requires:[],created:'2026-12-17'});
 await page.addInitScript(({key,data})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(data))},{key,data});await page.goto('/');
 const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 for(const [category,id] of [['permanent','qa-gold'],['major','qa-steps']]){
  await page.locator('[data-group='+category+']').click();await page.locator('[data-card="'+id+'"]').click();const before=await state();
  await page.locator('#done').click();await expect(page.locator('.undo39 button')).toBeVisible({timeout:8000});await page.locator('.undo39 button').click();
  const after=await state();expect(after.missions).toEqual(before.missions);expect(after.history).toEqual(before.history);await page.locator('#back34').click();
 }
});

test('Bêta 40 : interface, palette et fond indépendants, dictée locale et sauvegarde',async({page},info)=>{
 await seed35(page);await page.locator('#options23').click();
 await page.locator('#interface40').selectOption('alchemy');await page.locator('#home-bg37').selectOption('hearth');
 await page.locator('[data-palette=jade]').click();await page.reload();
 await expect(page.locator('body')).toHaveAttribute('data-interface40','alchemy');
 await expect(page.locator('body')).toHaveAttribute('data-button-palette','jade');
 await expect(page.locator('body')).toHaveAttribute('data-home-bg37','hearth');
 await page.screenshot({path:info.outputPath('beta40-accueil.png')});
 await page.locator('#add').click();await expect(page.locator('.criteria40')).toBeVisible();
 await page.locator('#quick').fill('Acheter un cadeau pour demain, classique, tranquille, urgent');
 await expect(page.locator('#title')).toHaveValue('Acheter un cadeau');
 await expect(page.locator('#effort')).toHaveValue('Tranquille');
 await expect(page.locator('#urgent')).toBeChecked();
 const expected=await page.evaluate(()=>DeckDictation40.parse('cadeau pour demain').deadline);
 await expect(page.locator('#deadline39')).toHaveValue(expected);
 await page.screenshot({path:info.outputPath('beta40-creation.png')});
 await page.locator('#submit').click();await expect(page.locator('.mission[role=button]')).toBeVisible();
 await expect.poll(()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)).missions.filter(m=>m.title==='Acheter un cadeau').length,key)).toBe(1);
});

test('Bêta 40 : rituel avec vraies données sans crédit supplémentaire',async({page},info)=>{
 const data=fixture();data.settings.anim=false;data.settings.music=false;data.settings.effects=false;data.settings.goal=100;
 const today=new Date().toLocaleDateString('sv-SE');data.history=[{id:'qa-gold',title:'Mission récurrente QA',date:today,xp:150,kind:'complete',art:'dog',suit:'♦'}];
 await page.addInitScript(({key,data})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(data))},{key,data});
 await page.goto('/');await expect(page.locator('#ritual40')).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>document.querySelector('#ritual-frame40')?.contentWindow.DeckRitual40?.ready()||false),{timeout:30000}).toBe(true);
 const before=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 await page.locator('#ritual40').click();await expect(page.locator('#ritual-frame40')).toBeVisible();
 const scene=page.frameLocator('#ritual-frame40');await expect(scene.locator('.total')).toHaveText('150 XP');
 await page.screenshot({path:info.outputPath('beta40-rituel.png')});
 await scene.locator('#returnRitual').click();await expect(page.locator('#ritual-frame40')).toBeHidden();
 const after=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);expect(after).toEqual(before);
});

test('Bêta 41 : test du rituel isolé et fond continu',async({page},info)=>{
 const data=fixture();data.settings.anim=false;data.settings.music=false;data.settings.effects=false;data.settings.homeBackground37='hearth';
 await page.addInitScript(({key,data})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(data))},{key,data});
 await page.goto('/');await expect(page.locator('#hearth40')).toBeVisible();
 await page.locator('#options23').click();await expect(page.locator('#hearth40')).toBeVisible();
 await expect(page.locator('#test-ritual41')).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>document.querySelector('#ritual-frame40')?.contentWindow.DeckRitual40?.ready()||false),{timeout:30000}).toBe(true);
 const before=await page.evaluate(k=>localStorage.getItem(k),key);
 await page.locator('#test-ritual41').click();const scene=page.frameLocator('#ritual-frame40');
 await expect(scene.locator('.total')).toHaveText('700 XP');await scene.locator('#returnRitual').click();
 await expect(page.locator('#ritual-frame40')).toBeHidden();expect(await page.evaluate(k=>localStorage.getItem(k),key)).toBe(before);
 await page.screenshot({path:info.outputPath('beta41-reglages.png')});
});
test('Bêta 41 : titre Chantiers facetté et fond continu',async({page},info)=>{
 await page.goto('/');await page.locator('[data-group=major]').click();
 await expect(page.locator('.category-banner .hd-crystal')).toBeVisible();
 await expect(page.locator('.category-banner .poly36')).toBeVisible();
 await expect(page.locator('.category-text35')).toHaveText('Chantiers');
 await page.screenshot({path:info.outputPath('beta41-chantiers.png')});
});

test('Bêta 42 : accueil sans titre et migration du bonus sans réécriture historique',async({page},info)=>{
 const data=fixture();data.settings.goal=2400;data.missions.find(m=>m.type==='permanent').bonus=50;
 data.history=[{id:'historic',title:'Historique',date:'2026-12-10',xp:150,kind:'complete',art:'card',suit:'♦'}];
 await page.addInitScript(({key,data})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(data))},{key,data});
 await page.goto('/');await expect(page.locator('header')).toBeHidden();await expect(page.locator('.todo-brand36')).toHaveCount(0);
 await expect(page.locator('.score35')).toBeVisible();await expect(page.locator('#add')).toBeVisible();
 const saved=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 expect(saved.settings.goal).toBe(2400);expect(saved.history).toEqual(data.history);
 expect(saved.missions.find(m=>m.type==='permanent').bonus).toBe(20);
 await page.screenshot({path:info.outputPath('beta42-accueil.png')});
 await page.locator('#options23').click();await expect(page.locator('header h1')).toHaveText('Réglages');await expect(page.locator('#deck-version')).toHaveText('Deck Test — bêta 42');
});
