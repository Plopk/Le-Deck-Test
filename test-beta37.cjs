const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const effect=fs.readFileSync('effects35.js','utf8');let q=vm.createContext({});vm.runInContext(effect.slice(effect.indexOf('function maskGeometry'),effect.indexOf('function cloneVisible'))+';globalThis.fn=maskGeometry',q);
const a=new Uint8ClampedArray(4*4*4);assert.equal(q.fn(a,4,4,240,336),'inset(100%)');for(let i=3;i<a.length;i+=4)a[i]=255;assert.equal(q.fn(a,4,4,240,336),'path("M0 0H240V336H0Z")');a[3]=0;assert(q.fn(a,4,4,240,336).includes('M60 0H240V84H60Z'));assert(!effect.includes('toDataURL'));
const sw=fs.readFileSync('sw.js','utf8');for(const f of ['beta37.js','beta37.css'])assert(sw.includes('./'+f));assert(sw.includes('deck-test-beta42'));
console.log('Bêta 37 : masque vide/plein/partiel, absence de PNG dynamique et cache : OK (Node)');
