const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({localStorage:{getItem:()=>null,setItem(){}},alert(){},console});
vm.runInContext(fs.readFileSync('app.js','utf8').split('function homeStats')[0]+';globalThis.t={seed,migrate,bonus,reward,nextBonus,period}',ctx);
const t=ctx.t,now=t.period({frequency:7}),m={id:'a',title:'Test',type:'permanent',effort:'Chiant',xp:200,requires:[],frequency:7,quota:1,period:now,periodCount:1};
assert.equal(t.seed().settings.goal,1000);
for(let b=0;b<=50;b+=5){const x=Math.min(b,20);assert.equal(t.nextBonus(b,true),Math.min(x+5,20));assert.equal(t.nextBonus(b,false),x);assert.equal(t.bonus({...m,bonus:b}),x);assert.equal(t.reward({...m,bonus:b}),Math.round(200*(1+x/100)))}
assert.equal(t.bonus({...m,bonus:20,period:now-2}),15);assert.equal(t.bonus({...m,bonus:20,period:now-2,periodCount:0}),10);assert.equal(t.bonus({...m,bonus:20,period:now-8}),0);assert.equal(t.bonus({...m,free:true,bonus:20}),0);
let s=t.seed();s.settings.goal=2400;s.missions=[{...m,bonus:50}];s.history=[{id:'historical',date:'2026-12-10',xp:300}];const old=JSON.stringify(s.history);const result=t.migrate(s);assert.equal(result.missions[0].bonus,20);assert.equal(JSON.stringify(result.history),old);assert.equal(result.settings.goal,2400);assert.equal(result.missions[0].xp,200);assert.equal(t.migrate(result).missions[0].bonus,20);
console.log('Bêta 42 : progression, plafond, pénalités, historique, migration idempotente et objectif personnalisé préservés (Node).');
