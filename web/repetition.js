(function(root){
const L=typeof module!=='undefined'?require('./learning.js'):root.EnglishLearning;
const ids=new Set(L.words.map(w=>w.id)),DAY=86400000,MAX=180;
const ratings=[['again','Не помню'],['hard','Трудно'],['good','Помню'],['easy','Легко']];
const validId=id=>ids.has(id);
function clean(v){if(!v||!Number.isFinite(v.due)||v.due<0||!Number.isFinite(v.interval)||v.interval<0||!Number.isFinite(v.reviews)||v.reviews<0)return null;return {due:v.due,interval:Math.min(MAX,v.interval),reviews:Math.floor(v.reviews),lapses:Number.isFinite(v.lapses)?Math.max(0,Math.floor(v.lapses)):0,last:Number.isFinite(v.last)?v.last:0};}
function sanitize(data){const out={};if(data&&typeof data==='object')for(const id of ids){const v=clean(data[id]);if(v)out[id]=v;}return out;}
function intervalLabel(n){return n===0?'10 мин':Math.round(n)+' дн.';}
function next(old,rating,now=Date.now()){
 if(!ratings.some(([r])=>r===rating))throw Error('Unknown rating');
 const v=clean(old)||{interval:0,reviews:0,lapses:0,last:0};
 let days=rating==='again'?0:rating==='hard'?Math.max(1,Math.round(v.interval*1.2)):rating==='good'?Math.max(2,Math.round(v.interval*2)):Math.max(4,Math.round(v.interval*3));
 days=Math.min(MAX,days);
 return {due:now+(days?days*DAY:600000),interval:days,reviews:v.reviews+1,lapses:v.lapses+(rating==='again'?1:0),last:now};
}
function track(data,id,now=Date.now()){if(!validId(id)||clean(data[id]))return data;return {...data,[id]:{due:now,interval:0,reviews:0,lapses:0,last:0}};}
function rate(data,id,rating,now=Date.now()){if(!validId(id))return data;return {...data,[id]:next(data[id],rating,now)};}
function fromAnswer(data,id,correct,now=Date.now()){
 if(!validId(id))return data;
 const v=clean(data[id]);if(!correct)return rate(data,id,'again',now);
 if(!v||v.due<=now)return rate(data,id,'good',now);
 return data;
}
function stage(v){v=clean(v);return !v?'new':v.reviews===0||v.interval<7?'learning':v.interval<21?'reviewing':'stable';}
function stats(data,now=Date.now()){const v=sanitize(data),values=Object.values(v);return {new:L.words.length-values.length,learning:values.filter(x=>stage(x)==='learning').length,reviewing:values.filter(x=>stage(x)==='reviewing').length,stable:values.filter(x=>stage(x)==='stable').length,due:values.filter(x=>x.due<=now).length,tracked:values.length,next:values.reduce((a,x)=>x.due>now&&(a===null||x.due<a)?x.due:a,null)};}
function queue(data,{limit=20,newLimit=5,level='all',now=Date.now(),preferred=[]}={}){
 const v=sanitize(data),eligible=L.words.filter(w=>level==='all'||w.level===level),due=eligible.filter(w=>v[w.id]&&v[w.id].due<=now).sort((a,b)=>v[a.id].due-v[b.id].due||v[b.id].lapses-v[a.id].lapses);
 const fresh=eligible.filter(w=>!v[w.id]).sort((a,b)=>Number(preferred.includes(b.unit))-Number(preferred.includes(a.unit)));
 return [...due.slice(0,limit),...fresh.slice(0,Math.min(newLimit,Math.max(0,limit-due.length)))];
}
const api={ratings,validId,sanitize,next,track,rate,fromAnswer,stage,stats,queue,intervalLabel};
if(typeof module!=='undefined')module.exports=api;else root.EnglishRepetition=api;
})(typeof globalThis!=='undefined'?globalThis:this);
