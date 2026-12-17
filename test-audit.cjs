const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({localStorage:{getItem:()=>null,setItem(){}},alert(){},console});
vm.runInContext(fs.readFileSync('app.js','utf8').split('function homeStats')[0]+`\nglobalThis.t={seed,migrate,base,bonus,period,available,reward,suit,day,set(v){s=v}}`,ctx);
const t=ctx.t;let checks=0;function eq(a,b){assert.equal(a,b);checks++}function rejects(f){assert.throws(f);checks++}
const mission=(extra={})=>({id:'a',title:'Audit',type:'classic',effort:'Très facile',xp:50,requires:[],...extra});
for(const [effort,xp] of [['Très facile',50],['Tranquille',100],['Chiant',200],['Ultra chiant',350]])for(const old of [false,true])eq(t.base(mission({effort,old})),xp+(old?150:0));
for(const [xp,suit] of [[0,'♣'],[99,'♣'],[100,'♦'],[199,'♦'],[200,'♥'],[299,'♥'],[300,'♠']])eq(t.suit(mission({xp})),suit);
eq(t.suit(mission({old:true,effort:'Ultra chiant'})),'🔥');
for(const mode of ['session','contact'])eq(t.suit(mission({mode,unit:100,xp:2000})),'♦');
const state=(missions,extra={})=>({...t.seed(),missions,...extra});
for(const ms of [[mission(),mission()],[mission({requires:['missing']})],[mission({requires:['a']})],[mission({xp:-1})],[mission({type:'unknown'})]])rejects(()=>t.migrate(state(ms)));
let s=t.migrate(state([mission({xp:999}),mission({id:'b',done:true,xp:999})],{version:1,settings:{goal:2500}}));eq(s.missions[0].xp,50);eq(s.missions[0].previousXP,999);eq(s.missions[1].xp,999);eq(s.settings.goal,2500);eq(s.version,2);
for(const frequency of [1,7,14,30]){const m=mission({type:'permanent',frequency,quota:1,bonus:30,period:t.period({frequency})-2,periodCount:1});eq(t.bonus(m),20);eq(t.reward(m),60);eq(t.bonus({...m,free:true}),0);eq(t.bonus({...m,periodCount:0}),10);t.set(state([m],{history:[{id:m.id,date:t.day(),kind:'complete',xp:50}]}));eq(t.available(m),false);}
console.log(`${checks} assertions supplémentaires réussies`);
