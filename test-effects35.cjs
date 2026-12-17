const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync('materials35.js','utf8');
const a=code.indexOf('const mat=Object.freeze'),b=code.indexOf('const out=document.createElement');
let part=code.slice(a,b).replace(/const w=65,h=88,base=document.createElement\('canvas'\);[\s\S]*?\/\/ CPU fallback/,'// CPU fallback');
const box=vm.createContext({});vm.runInContext(part+'\nglobalThis.test={mat,pixel}',box);
const {mat,pixel}=box.test;
assert.equal(mat.mode,3);assert.deepEqual([...mat.values],[.29,.7,.7,.72,.46]);
let changed=0;for(let x=0;x<65;x+=4)for(let y=0;y<88;y+=4){const c=pixel([214,165,169],x/65,y/88,0),d=pixel([214,165,169],x/65,y/88,3);assert(c.every(v=>Number.isInteger(v)&&v>=0&&v<=255));if(c.some((v,i)=>v!==d[i]))changed++}assert(changed>200);
const effect=fs.readFileSync('effects35.js','utf8');const core=effect.slice(effect.indexOf('const clamp='),effect.indexOf('function createLightMask'));
const maskBox=vm.createContext({});vm.runInContext(core+'\nglobalThis.rank=rank',maskBox);let r=maskBox.rank;
for(let x=0;x<1;x+=.05)for(let y=0;y<1;y+=.05){const v=r(x,y);assert(Number.isFinite(v)&&v>=0&&v<=1)}
// Every erosion cell is kept at f=0 and removed at f=1.
for(let x=0;x<1;x+=.05)for(let y=0;y<1;y+=.05){assert(r(x,y)-(-.08)>0);assert(r(x,y)-(1.16-.08)<0)}
assert(effect.includes('copy=original.cloneNode(true)'));assert(effect.includes("pixels=el=>runEffect(el,'burn'"));
const index=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');for(const file of ['materials35.js','beta35.js','effects35.js','beta35.css']){assert(index.includes(file));assert(sw.includes(file))}
console.log('Bêta 35 : paramètres historiques, calcul raster animé, bornes du masque, points de raccordement et cache : OK (Node, pas de GPU)');
