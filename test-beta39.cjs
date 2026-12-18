const assert=require('node:assert/strict'),fs=require('node:fs'),D=require('./deadline39');
const at=(y,m,d,h=0)=>new Date(y,m-1,d,h);
const m={created:'2026-01-01',deadline:'2026-07-01'};
assert.equal(D.urgency(m,at(2026,5,1)),0);
assert(D.urgency(m,at(2026,6,20))>D.urgency(m,at(2026,6,5)));
assert.equal(D.grade(D.urgency(m,at(2026,6,30))),4);
assert.equal(D.grade(D.urgency(m,at(2026,7,1))),5);
assert.equal(D.urgency({...m,done:true},at(2026,7,2)),0);
assert.equal(D.urgency({urgent:true},at(2026,7,2)),65);
assert.equal(D.urgency({},at(2026,7,2)),0);
assert.equal(D.dateIndex('2026-02-30'),null);
assert.equal(D.info(m,at(2026,7,2)),'Échéance dépassée · 1 j');
for(const k of ['forge','burn','reward']){const f='cue-'+k+'39.wav';assert(fs.readFileSync(f).subarray(0,4).toString()==='RIFF');assert(fs.readFileSync('sw.js','utf8').includes('./'+f))}
console.log('Bêta 39 : échéances, urgence, compatibilité ancienne et trois WAV OK (Node)');
