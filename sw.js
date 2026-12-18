const C='deck-test-beta42';const A=["./beta41.js","./beta41.css","./ritual-music41.wav","./beta40.css", "./beta40.js", "./dictation40.js", "./ritual40.html", "./ritual-room40.png", "./ritual-hearth40.png", "./ritual-occlusion40.png", "./art-recycle.png", "./art-letter.png", "./art-plumbing.png", "./art-folder.png", "./art-painting.png", "./art-lock.png", "./art-watering.png", "./art-laundry.png", "./art-petcare.png", "./art-consult.png", "./art-printer.png"].concat(["./deadline39.js","./audio39.js","./beta39.js","./beta39.css","./cue-forge39.wav","./cue-reward39.wav","./cue-burn39.wav","./beta38.js","./beta38.css","./beta37.js","./beta37.css","./beta36.css","./beta36.js","./todo-braise.png","./music-veille.wav","./music-prisme.wav","./beta35.css","./materials35.js","./beta35.js","./effects35.js","./beta34.js","./beta34.css","./logo34.png","./music-previous.wav","./beta33-reward.js","./beta28.js","./beta28.css","./beta27.js","./beta27.css","./beta26.js","./beta25.js","./beta24.js","./beta24.css","./beta23.js","./beta23.css","./beta20.js","./beta20.css","./configuration-effets.json","./direction.js","./direction.css","./beta18.js","./studio18.js","./art-social.png","./art-misc.png","./beta17.js","./beta15.js","./sound-lab.html", "./music-original.wav", "./KENNEY-LICENSE.txt", "./cards-pack-open-1.wav", "./card-place-1.wav", "./card-slide-2.wav", "./card-place-2.wav", "./card-slide-8.wav", "./card-fan-1.wav", "./card-shove-1.wav", "./card-slide-5.wav", "./cards-pack-take-out-1.wav", "./card-shove-4.wav", "./card-slide-4.wav", "./card-place-3.wav", "./card-slide-3.wav", "./card-shove-2.wav", "./card-fan-2.wav", "./card-shuffle.wav", "./cards-pack-open-2.wav", "./card-slide-6.wav", "./card-slide-7.wav", "./card-slide-1.wav", "./cards-pack-take-out-2.wav", "./card-place-4.wav", "./card-shove-3.wav"]).concat(["./art-house.png","./art-plant.png","./art-tool.png","./art-storage.png","./art-clean.png","./art-med.png","./art-paper.png","./art-billing.png","./art-phone.png","./art-computer.png","./art-car.png","./art-dog.png","./art-bag.png","./art-food.png","./art-money.png","./art-gift.png","./art-box.png","./art-health.png","./art-dumb.png","./art-sport.png","./art-card.png","./emerald.js","./laboratory.js","./motion.js","./pattern.png","./art-card.png", "./app.js", "./suit0.svg", "./suit4.svg", "./art-gift.png", "./suit1.svg", "./art.js", "./manifest.json", "./ART-LICENSE.txt", "./art-dumb.png", "./music.wav", "./art-plant.png", "./art-tree.png", "./suit2.svg", "./art-guitar.png", "./suit0.svg", "./AUDIO-LICENSE.txt", "./art-paper.png", "./art-chair.png", "./suit3.svg", "./art-house.png", "./polish.js", "./art-paint.png", "./art-bolt.png", "./art-moto.png", "./art-bag.png", "./art-food.png", "./art-money.png", "./Apache-2.0.txt", "./art-shoe.png", "./pixel-engine.js", "./art-box.png", "./art-phone.png", "./style.css", "./art-med.png", "./art-car.png", "./icon.png", "./icon512.png", "./art-tool.png", "./index.html"]);
// Une version complète est mise en cache avant activation. L'ancien worker
// reste actif tant que ses fenêtres sont ouvertes, sans mélange de versions.
const urls=[...new Set(A)].map(p=>new URL(p,self.registration.scope).href);
const index=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(C);
 try {await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));}
 catch(err){await caches.delete(C);throw err;}
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>/^deck-test-beta/.test(k)&&k!==C).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(C);
 if(r.mode==='navigate'&&(u.href===self.registration.scope||u.pathname===new URL(index).pathname)){
   return (await c.match(index))||fetch(r);
 }
 return (await c.match(r))||fetch(r);
 })());
});
