const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const b=fs.readFileSync('beta38.js','utf8'),q=vm.createContext({});
const prefix=b.slice(b.indexOf('const root='),b.indexOf('const colors=')).replace("const root=$('modal'),","const ");
const shape=b.slice(b.indexOf('function front('),b.indexOf('function resetTouch'));
vm.runInContext(prefix+shape+';globalThis.f={level,front,poly}',q);
assert.equal(q.f.level(50),0);assert.equal(q.f.level(100),1);assert.equal(q.f.level(1000),4);
assert.equal(q.f.poly(0),'inset(100% 0 0)');assert.equal(q.f.poly(1),'none');assert(q.f.poly(.5).startsWith('polygon('));
for(let x=0;x<=1;x+=.05)for(let p=0;p<=1;p+=.025){assert(q.f.front(p,x)>=0&&q.f.front(p,x)<=1);assert(q.f.front(p,x)<=q.f.front(Math.max(0,p-.025),x)+.015);}
const sw=fs.readFileSync('sw.js','utf8');for(const f of ['beta38.js','beta38.css'])assert(sw.includes('./'+f));assert(sw.includes('deck-test-beta38'));
console.log('Bêta 38 : progression, richesse XP, cache OK (Node)');
