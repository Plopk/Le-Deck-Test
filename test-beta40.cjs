const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {parse}=require('./dictation40'),now=new Date(2026,11,18,12);
let p=parse('Acheter un cadeau pour demain, classique, tranquille, urgent',now);
assert.equal(p.title,'Acheter un cadeau');assert.equal(p.deadline,'2026-12-19');assert.equal(p.urgent,true);assert.equal(p.effort,'Tranquille');
p=parse('Faire du renforcement trois fois par semaine, très facile',now);assert.equal(p.type,'permanent');assert.equal(p.frequency,7);assert.equal(p.quota,3);assert.equal(p.title,'Faire du renforcement');assert.equal(p.deadline,'');
p=parse('Chantier ranger le garage, chiant, pour le 15 janvier, étapes trier, jeter et nettoyer',now);assert.equal(p.type,'major');assert.equal(p.mode,'steps');assert.deepEqual(p.steps,['trier','jeter','nettoyer']);assert.equal(p.deadline,'2027-01-15');
p=parse('Appeler le plombier, ça traîne depuis longtemps, pas urgent',now);assert.equal(p.urgent,false);assert.equal(p.old,true);assert.equal(p.type,'classic');
p=parse('Faire un dossier dans deux semaines, illustration dossier administratif',now);assert.equal(p.deadline,'2027-01-01');assert.equal(p.title,'Faire un dossier');assert.equal(p.illustration,'dossier administratif');
assert.equal(parse('Test',now).effort,'Très facile');assert.equal(parse('Test pour le 31 février',now).deadline,'');assert.equal(parse('',now).title,'');
for(const n of ['painting','plumbing','laundry','recycle','petcare','watering','lock','folder','letter','printer','consult']){const f='art-'+n+'.png';assert(fs.readFileSync(f).subarray(1,4).toString()==='PNG');assert(fs.readFileSync('sw.js','utf8').includes('./'+f));}
const html=fs.readFileSync('ritual40.html','utf8');assert(html.includes('cards=[]'));assert(html.includes('cards.splice(0,cards.length,...data)'));assert(html.includes('realCallback'));assert(!html.includes('localStorage'));assert(!html.includes('phase===3)sprite.style.transform'));assert(html.includes('realEffects'));assert(html.includes('realMusic'));
for(const script of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(script[1]);
console.log('Bêta 40 : dictée française (5 scénarios), ressources 11 sprites et syntaxe/contrats statiques rituel OK (Node).');
