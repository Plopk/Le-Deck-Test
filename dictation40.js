/* Local French interpretation. No auto-save, no remote parser. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.DeckDictation40=api})(typeof globalThis==='object'?globalThis:this,()=>{
const words={un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,quinze:15,vingt:20,trente:30};
const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const N='(?:\\d+|'+Object.keys(words).join('|')+')',num=x=>words[x]||Number(x);
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const months=['janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre','decembre'];
function parse(input,now=new Date()){
 const raw=String(input||'').trim().split(/\n|;/)[0],q=norm(raw),r={title:'',type:'classic',effort:'Très facile',urgent:false,old:false,deadline:'',frequency:1,quota:1,mode:'',steps:[],illustration:'',warnings:[]};if(!q)return r;
 r.effort=/\bultra chiant\b/.test(q)?'Ultra chiant':/\bchiant\b/.test(q)?'Chiant':/\btranquille\b/.test(q)?'Tranquille':'Très facile';
 r.urgent=/\burgent[e]?\b/.test(q)&&!/(?:pas|non) urgent|sans urgence/.test(q);
 r.old=/\bancien(ne)?\b|traine(?: depuis longtemps)?|depuis longtemps/.test(q)&&!/(?:pas|non) ancien/.test(q);
 let freq=q.match(new RegExp('('+N+') fois par (jour|semaine|mois)'));
 if(/\bchantier\b|mission de fond|\betapes\b|\bseances\b|\bcontacts\b/.test(q))r.type='major';
 else if(freq||/recurrent|hebdomadaire|quotidien|mensuel|tous les jours|chaque semaine|chaque mois/.test(q))r.type='permanent';
 if(r.type==='permanent'){r.frequency=/mois|mensuel/.test(q)?30:/semaine|hebdomadaire/.test(q)?7:1;if(freq){r.quota=num(freq[1]);r.frequency={jour:1,semaine:7,mois:30}[freq[2]];}if(/mode libre|sans quota/.test(q))r.frequency=0;if(r.quota>Math.max(1,r.frequency)&&r.frequency!==0)r.warnings.push('Quota supérieur au nombre de jours de la période.');}
 if(r.type==='major'){r.mode=/\betapes?\b/.test(q)?'steps':/\bseances?\b/.test(q)?'session':/\bcontacts?\b/.test(q)?'contact':'';let st=raw.match(/(?:^|[\s,])étapes?\s*[:：]?\s*(.+)$/i);if(st)r.steps=st[1].split(/,|\s+et\s+/i).map(x=>x.trim()).filter(Boolean);if(r.mode==='steps'&&!r.steps.length)r.warnings.push('Préciser les étapes.');}
 const d=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);let dt=q.match(new RegExp('(?:pour |avant |au plus tard |echeance )?(apres-demain|demain|aujourd.hui)\\b'));let rel=q.match(new RegExp('(?:dans|d.ici) ('+N+') (jours?|semaines?|mois)\\b'));let abs=q.match(new RegExp('(?:pour |avant |echeance |au plus tard )?(?:le )?(\\d{1,2}) ('+months.join('|')+')(?: (\\d{4}))?\\b'));let isoDate=q.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
 if(dt){d.setDate(d.getDate()+({'apres-demain':2,demain:1}[dt[1]]||0));r.deadline=iso(d)}
 else if(rel){let n=num(rel[1]);if(rel[2]==='mois'){let date=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(date,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))}else d.setDate(d.getDate()+n*(rel[2].startsWith('semaine')?7:1));r.deadline=iso(d)}
 else if(abs||isoDate){let y=isoDate?+isoDate[1]:abs[3]?+abs[3]:d.getFullYear(),m=isoDate?+isoDate[2]-1:months.indexOf(abs[2]),n=isoDate?+isoDate[3]:+abs[1],a=new Date(y,m,n,12);if(!isoDate&&!abs[3]&&a<d){y++;a=new Date(y,m,n,12)}if(a.getDate()===n&&a.getMonth()===m)r.deadline=iso(a);else r.warnings.push('Date invalide.');}
 let title=raw.split(',')[0].replace(/^\s*(?:ajouter|créer)\s+(?:une carte\s+)?/i,'').replace(/^\s*(?:chantier|mission de fond|récurrente?|classique)\s*[: ]+/i,'');
 // Trim recognized metadata in the first segment, preserving the original spelling.
 const nt=norm(title);let cut=nt.length;for(const pat of [/(?:\s+(?:pour|avant)\s+(?:demain|apres-demain|aujourd.hui|le \d))/i,new RegExp('\\s+('+N+') fois par '),new RegExp("\\s+(?:dans|d.ici) "+N+" (?:jours?|semaines?|mois)"), /\s+ca traine|\s+pas urgent|\s+ultra chiant|\s+chiant$|\s+tranquille$|\s+urgent$/]){let match=nt.match(pat);if(match)cut=Math.min(cut,match.index)}r.title=title.slice(0,cut).trim();if(!r.title)r.warnings.push('Titre manquant.');
 const ill=raw.match(/(?:illustration|icône|icone)\s*[: ]\s*([^,;]+)/i);if(ill)r.illustration=norm(ill[1].trim());
 return r;
}
return {parse,norm}
});
