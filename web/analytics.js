(function(root){
const L=typeof module!=='undefined'?require('./learning.js'):root.EnglishLearning;
const kinds=['test','diagnostic','repetition'],skills=['vocab','grammar','dialog'],levels=['A1','A2'],modes=['vocab','grammar','dialog','mixed','listen','typing','review','favorite','diagnostic','repetition'];
const unitMap=new Map(L.units.map(u=>[u.id,u])),MAX=1000,DAY=86400000;
const num=v=>Number.isSafeInteger(v)&&v>=0?v:0;
function dayNumber(d){if(typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d))return null;const n=Date.parse(d+'T00:00:00Z');return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===d?n/DAY:null;}
const dayKey=n=>new Date(n*DAY).toISOString().slice(0,10);
function prefs(p={}){return {period:['7','30','all'].includes(p.period)?p.period:'30',history:['all',...kinds].includes(p.history)?p.history:'all',newCards:[0,5,10].includes(p.newCards)?p.newCards:5,reviewLimit:[10,20,30].includes(p.reviewLimit)?p.reviewLimit:20};}
function tally(){return {correct:0,total:0};}
function add(t,ok){t.total++;if(ok)t.correct++;}
function sum(a,b){a.total+=b.total;a.correct+=b.correct;}
function rate(t){return t.total?Math.round(t.correct*100/t.total):null;}
function cleanTally(v){const total=num(v&&v.total);return {total,correct:Math.min(total,num(v&&v.correct))};}
function questionUnit(q){if(!q||typeof q.id!=='string')return null;return unitMap.get(q.id.split(':')[0])||null;}
function assessment(qs,answers,meta={}){
 if(!Array.isArray(qs)||!Array.isArray(answers)||!qs.length||qs.length!==answers.length||!answers.every(x=>typeof x==='boolean'))return null;
 const byUnit={};const aggregate=tally();
 qs.forEach((q,i)=>{const u=questionUnit(q);if(!u)return;const t=byUnit[u.id]||(byUnit[u.id]=tally());add(t,answers[i]);add(aggregate,answers[i]);});
 if(aggregate.total!==qs.length)return null;
 return {kind:meta.kind==='diagnostic'?'diagnostic':'test',mode:meta.kind==='diagnostic'?'diagnostic':modes.includes(meta.mode)?meta.mode:'mixed',unit:unitMap.has(meta.unit)?meta.unit:null,day:meta.day||L.dateKey(),at:meta.at??Date.now(),total:aggregate.total,correct:aggregate.correct,byUnit};
}
function reviewEntry(ratings,day=L.dateKey(),at=Date.now()){const r=Object.fromEntries(['again','hard','good','easy'].map(k=>[k,num(ratings&&ratings[k])]));const total=Object.values(r).reduce((a,b)=>a+b,0);return total?{kind:'repetition',mode:'repetition',unit:null,day,at,total,ratings:r}:null;}
function clean(e){if(!e||!kinds.includes(e.kind)||dayNumber(e.day)===null||!Number.isFinite(e.at)||e.at<0||e.at>8640000000000000||!Number.isSafeInteger(e.total)||e.total<1||e.total>300)return null;
 const base={kind:e.kind,mode:modes.includes(e.mode)?e.mode:e.kind,unit:unitMap.has(e.unit)?e.unit:null,day:e.day,at:e.at,total:e.total};
 if(e.kind==='repetition'){const r=reviewEntry(e.ratings,e.day,e.at);return r&&r.total===e.total?r:null;}
 const byUnit={};const agg=tally();
 for(const u of L.units){const t=cleanTally(e.byUnit&&e.byUnit[u.id]);if(t.total){byUnit[u.id]=t;sum(agg,t);}}
 if(agg.total!==e.total||agg.correct!==e.correct)return null;
 return {...base,correct:agg.correct,byUnit};
}
function sanitize(data){return Array.isArray(data)?data.slice(-MAX).map(clean).filter(Boolean):[];}
function append(data,entry){const e=clean(entry);return e?[...sanitize(data),e].slice(-MAX):sanitize(data);}
function filter(data,period='30',today=L.dateKey()){const end=dayNumber(today);const start=period==='all'?-Infinity:end-(period==='7'?6:29);return sanitize(data).filter(e=>{const d=dayNumber(e.day);return d>=start&&d<=end;});}
function summarize(data,period='30',today=L.dateKey()){
 const rows=filter(data,period,today),total=tally(),bySkill=Object.fromEntries(skills.map(k=>[k,tally()])),byLevel=Object.fromEntries(levels.map(k=>[k,tally()])),byUnit={},diag=tally(),review={again:0,hard:0,good:0,easy:0},tests=rows.filter(x=>x.kind==='test');
 for(const e of rows){if(e.kind==='repetition'){for(const k of Object.keys(review))review[k]+=e.ratings[k];continue;}if(e.kind==='diagnostic'){sum(diag,e);continue;}sum(total,e);for(const [id,t] of Object.entries(e.byUnit)){const u=unitMap.get(id);sum(byUnit[id]||(byUnit[id]=tally()),t);sum(bySkill[u.kind],t);sum(byLevel[u.level],t);}}
 const topics=Object.entries(byUnit).map(([id,t])=>({id,title:unitMap.get(id).title,level:unitMap.get(id).level,...t,accuracy:rate(t)}));
 const weak=topics.filter(t=>t.total>=3&&t.correct*4<t.total*3).sort((a,b)=>a.accuracy-b.accuracy||b.total-a.total).slice(0,5);
 const strong=topics.filter(t=>t.total>=3&&t.correct*4>=t.total*3).sort((a,b)=>b.accuracy-a.accuracy||b.total-a.total).slice(0,5);
 return {rows,total,accuracy:rate(total),tests:tests.length,bySkill,byLevel,weak,strong,diagnostic:diag,review,reviewTotal:Object.values(review).reduce((a,b)=>a+b,0)};
}
function daily(activity,data,days=7,today=L.dateKey()){
 const end=dayNumber(today),count=days===30?30:7,rows=filter(data,count===7?'7':'30',today),agg={};
 for(const e of rows)if(e.kind==='test')sum(agg[e.day]||(agg[e.day]=tally()),e);
 return Array.from({length:count},(_,i)=>{const day=dayKey(end-count+1+i),t=agg[day]||tally();return {day,count:num(activity&&activity[day]),accuracy:rate(t),correct:t.correct,total:t.total};});
}
const api={prefs,assessment,reviewEntry,sanitize,append,filter,summarize,daily,rate,MAX};
if(typeof module!=='undefined')module.exports=api;else root.EnglishAnalytics=api;
})(typeof globalThis!=='undefined'?globalThis:this);
