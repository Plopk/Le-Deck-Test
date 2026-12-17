const {test,expect}=require('@playwright/test');
const key='deck-test-v2-beta16';
test('Accueil, ressources, palettes et persistance',async({page},info)=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});await page.goto('/');await expect(page.locator('.category23')).toHaveCount(3);await page.screenshot({path:info.outputPath('accueil.png')});await page.locator('#options23').click();await expect(page.locator('.paletteChoice28')).toHaveCount(8);await expect(page.locator('#deck-version')).toHaveText('Deck Test — bêta 35');await expect(page.getByText('Thème de l’interface',{exact:true})).toHaveCount(0);await page.locator('[data-palette=balatroCasino]').click();await page.reload();await expect(page.locator('body')).toHaveAttribute('data-button-palette','balatroCasino');expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).settings.buttonPalette,key)).toBe('balatroCasino');expect(errors).toEqual([]);});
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
 await expect(page.locator('.brand35')).toHaveText('LE DECK');
 await expect(page.locator('.score35 .xp35')).toHaveText('0');
 await expect(page.locator('[data-group=classic] .embers35 i')).toHaveCount(8);
 await page.locator('[data-group=major]').click();
 await expect(page.locator('.category-text35')).toHaveText('Chantiers');
 await expect(page.locator('body')).toHaveAttribute('data-material35',/^(webgl|raster)$/);
 const texture=()=>page.evaluate(()=>document.body.style.getPropertyValue('--poly35'));
 const before=await texture();expect(before.length).toBeGreaterThan(50);
 await expect.poll(texture).not.toBe(before);
 await page.screenshot({path:info.outputPath('liste-polychrome.png')});
 // Click on a row outside its text button.
 await page.locator('.line .rowxp').click();
 await expect(page.locator('.hd-card[data-material=major]')).toBeVisible();
 const b=await page.locator('.hd-card[data-material=major] .hd-surface').evaluate(x=>getComputedStyle(x).backgroundImage);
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
test('Combustion progressive, suppression et persistance',async({page},info)=>{
 await seed35(page);await page.locator('[data-group=classic]').click();await page.locator('[data-card="qa-ivory"]').click();
 await page.getByRole('button',{name:'Options',exact:true}).click();
 await page.locator('#delete').click();
 await expect(page.locator('.effect-running35 .effect-copy35')).toBeVisible();
 await expect(page.locator('.effect-running35 canvas.fx20')).toBeVisible();
 await page.screenshot({path:info.outputPath('suppression.png')});
 await expect(page.locator('#modal')).not.toHaveAttribute('open','',{timeout:10000});
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).missions.map(m=>m.id),key)).toEqual(['qa-gold','qa-poly']);
 expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).history.length,key)).toBe(0);
 await page.reload();await page.locator('[data-group=classic]').click();await expect(page.locator('[data-card="qa-ivory"]')).toHaveCount(0);
});
test('Animations désactivées et sauvegarde des réglages',async({page})=>{
 await seed35(page);await page.locator('#options23').click();await page.locator('#anim').uncheck();
 await page.locator('#back34').click();await page.locator('[data-group=major]').click();
 const texture=()=>page.evaluate(()=>document.body.style.getPropertyValue('--poly35'));
 await expect(page.locator('body')).not.toHaveClass(/motion-on/);
 const a=await texture();await page.waitForTimeout(500);expect(await texture()).toBe(a);
 await page.reload();expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).settings.anim,key)).toBe(false);
});
