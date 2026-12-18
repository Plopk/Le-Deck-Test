(function(g){
 'use strict';
 const DAY=86400000;
 function dateIndex(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;const t=Date.parse(value+'T00:00:00Z');if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==value)return null;return t/DAY}
 function localDay(now=new Date()){return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')}
 function urgency(m,now=new Date()){
  if(!m||m.done)return 0;let score=m.urgent?65:0;
  const end=dateIndex(m.deadline),today=dateIndex(localDay(now));if(end===null)return score;
  const start=dateIndex(m.created)??today,span=Math.max(1,end-start),window=Math.min(30,Math.max(2,span/6)),d=end-today;
  const time=(now.getHours()*3600+now.getMinutes()*60+now.getSeconds())/86400;
  if(d<=0)return 100;if(d===1)return Math.max(score,85+14*time);
  if(d===2)return Math.max(score,65+20*time);
  const remaining=d-time;const p=window<=2?0:Math.max(0,Math.min(1,(window-remaining)/(window-2)));
  return Math.max(score,Math.round(p*65));
 }
 function info(m,now=new Date()){const d=dateIndex(m?.deadline),t=dateIndex(localDay(now));if(d===null)return '';let n=d-t;if(n<0)return 'Échéance dépassée · '+(-n)+' j';if(n===0)return 'Échéance aujourd’hui';if(n===1)return 'Échéance demain';return 'Échéance dans '+n+' j'}
 function grade(n){return n>=100?5:n>=85?4:n>=65?3:n>=30?2:n>0?1:0}
 const api={dateIndex,localDay,urgency,info,grade};if(typeof module!=='undefined'&&module.exports)module.exports=api;else g.DeckDeadline39=api;
})(typeof globalThis==='undefined'?this:globalThis);
