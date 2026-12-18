const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
const colors=read('beta28.js'),part=colors.slice(colors.indexOf('const palettes='),colors.indexOf('function apply()'));
const box=vm.createContext({});vm.runInContext(part+';globalThis.p=palettes;globalThis.m=migrated',box);
assert.deepEqual(Object.keys(box.p).sort(),['amethyst','balatroArcade','balatroCasino','copper','ember','jade','mono']);
for(const [old,p] of Object.entries(box.m)){assert(!Object.hasOwn(box.p,old));assert(Object.hasOwn(box.p,p))}
const sw=read('sw.js'),html=read('index.html');
for(const f of ['beta36.js','beta36.css','todo-braise.png','music-veille.wav','music-prisme.wav']){assert(fs.existsSync(f));assert(sw.includes('./'+f));}
for(const m of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css|png|json))"/g))assert(fs.existsSync(m[1]),m[1]);
for(const m of sw.matchAll(/"\.\/([^"]+)"/g))assert(fs.existsSync(m[1]),m[1]);
assert(sw.includes('deck-test-beta39'));
for(const f of ['music-veille.wav','music-prisme.wav']){const b=fs.readFileSync(f);assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WAVE');assert.equal(b.readUInt16LE(22),2);assert.equal(b.readUInt32LE(24),22050);assert(b.length>1000000);assert(read('app.js').includes(f))}
const mat=read('materials35.js'),effect=read('effects35.js'),ui=read('beta36.js');
assert(!mat.includes('toDataURL'));assert(mat.includes('paintTargets()'));assert(effect.includes('drawImage(c,0,0)'));assert(effect.includes('async function rewardVisual'));assert(ui.includes('DeckEffects35.rewardVisual'));assert(ui.includes("pixels(root.querySelector('.mission'))"));assert(read('app.js').includes('deck-test-v2-beta16'));
console.log('Bêta 36 : palettes/migration, cache, assets audio, branchement test et matériau stable : OK (contrôles statiques, pas de test perceptif)');
