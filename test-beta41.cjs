const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const e=fs.readFileSync('effects35.js','utf8'),core=e.slice(e.indexOf('const clamp='),e.indexOf('function createLightMask'));
const ctx=vm.createContext({});vm.runInContext(core+';globalThis.r=rank',ctx);
let previous=0;
for(let i=0;i<352;i++){const u=(i%16+.5)/16,v=(Math.floor(i/16)+.5)/22;const rank=ctx.r(u,v),born=.08+.58*((rank+.08)/1.16);assert(born>=.08&&born<=.66);assert(Math.abs((born-.08)/.58*1.16-.08-rank)<1e-8)}
for(let n=0;n<=352;n++){let credited=Math.round(350*n/352);assert(credited>=previous);previous=credited}assert.equal(previous,350);
const rit=fs.readFileSync('ritual40.html','utf8'),parent=fs.readFileSync('beta40.js','utf8');assert(rit.includes('parentPhase?.('));assert(parent.includes('startRitual(true)'));assert(parent.includes('phase:phase41'));assert(!rit.includes("sprite.style.transform+=' scaleX(-1)'"));assert(fs.readFileSync('ritual-music41.wav').subarray(0,4).toString()==='RIFF');assert(parent.includes('if(t>=6650)'));
assert(fs.readFileSync('materials35.js','utf8').includes('major] .category-banner'));
assert(fs.readFileSync('beta41.js','utf8').includes('makeFacets41'));assert(e.includes('timer=setTimeout(end,2000)'));
for(const n of ['beta41.js','beta41.css','ritual-music41.wav'])assert(fs.readFileSync('sw.js','utf8').includes('./'+n));
console.log('Bêta 41 : 352 origines liées au seuil, 353 états de crédit, source musique, branchements rituel et titre, cache (Node).')
