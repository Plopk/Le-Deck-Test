const {test,expect}=require('@playwright/test');
const key='deck-test-v2-beta16';
test('Accueil, ressources, palettes et persistance',async({page},info)=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});await page.goto('/');await expect(page.locator('.category23')).toHaveCount(3);await page.screenshot({path:info.outputPath('accueil.png')});await page.locator('#options23').click();await expect(page.locator('.paletteChoice28')).toHaveCount(8);await expect(page.locator('#deck-version')).toHaveText('Deck Test — bêta 34');await expect(page.getByText('Thème de l’interface',{exact:true})).toHaveCount(0);await page.locator('[data-palette=balatroCasino]').click();await page.reload();await expect(page.locator('body')).toHaveAttribute('data-button-palette','balatroCasino');expect(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).settings.buttonPalette,key)).toBe('balatroCasino');expect(errors).toEqual([]);});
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
  const box=await page.locator('#back34').boundingBox();expect(box.y).toBeGreaterThan(500);
  await page.locator('#back34').click();
 }
 await page.locator('#add').click();await expect(page.locator('.title34 #quick')).toBeVisible();
 const title=await page.locator('#quick').boundingBox(),criteria=await page.locator('.form27').boundingBox();expect(title.y).toBeGreaterThan(criteria.y);
});
