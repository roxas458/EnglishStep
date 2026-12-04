(function(root){
const L=typeof module!=='undefined'?require('./learning.js'):root.EnglishLearning;
const DAY=86400000;
const milestones=[
 ['first','Первые шаги','Выполни хотя бы одно задание.',s=>s.total>=1],
 ['ten','Десять заданий','Выполни 10 заданий.',s=>s.total>=10],
 ['hundred','Сто заданий','Выполни 100 заданий.',s=>s.total>=100],
 ['five-hundred','Большой практикум','Выполни 500 заданий.',s=>s.total>=500],
 ['first-unit','Первый урок','Пройди один урок.',s=>s.completed>=1],
 ['five-units','Пять уроков','Пройди пять уроков.',s=>s.completed>=5],
 ['twenty-units','Половина курса','Пройди 20 уроков.',s=>s.completed>=20],
 ['all-units','Весь курс','Пройди все 40 уроков.',s=>s.completed>=L.units.length],
 ['grammar','Знаток грамматики','Пройди все уроки грамматики.',s=>s.grammar>=L.grammar.length],
 ['dialog','Собеседник','Пройди все диалоги.',s=>s.dialog>=L.dialogs.length],
 ['diagnostic','Мой маршрут','Заверши входную диагностику.',s=>s.diagnostic],
 ['goal','Цель дня','Достигни ежедневной цели.',s=>s.goalDays>=1],
 ['five-goals','Пять целей','Достигни цели в пять разных дней.',s=>s.goalDays>=5],
 ['three-days','Три активных дня','Занимайся в три разных дня, необязательно подряд.',s=>s.activeDays>=3],
 ['seven-days','Неделя практики','Занимайся в семь разных дней, необязательно подряд.',s=>s.activeDays>=7],
 ['review','Тренировка памяти','Оцени хотя бы 10 разных слов в расписании.',s=>s.reviewed>=10]
];
function dayNumber(key){if(typeof key!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(key))return null;const ms=Date.parse(key+'T00:00:00Z');return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===key?ms/DAY:null;}
function keyFor(n){return new Date(n*DAY).toISOString().slice(0,10);}
function cleanActivity(data,today=L.dateKey()){const out={},end=dayNumber(today);if(!data||typeof data!=='object')return out;for(const [k,v] of Object.entries(data)){const n=dayNumber(k);if(n!==null&&n<=end&&Number.isSafeInteger(v)&&v>0)out[k]=v;}return out;}
function cleanGoals(data,today=L.dateKey()){const out={},end=dayNumber(today);if(!data||typeof data!=='object')return out;for(const [k,v] of Object.entries(data)){const n=dayNumber(k);if(n!==null&&n<=end&&[5,10,15,20].includes(v))out[k]=v;}return out;}
function markGoal(goals,activity,target,today=L.dateKey()){const clean=cleanGoals(goals,today);if([5,10,15,20].includes(target)&&(cleanActivity(activity,today)[today]||0)>=target&&!clean[today])clean[today]=target;return clean;}
function streak(activity,today=L.dateKey()){const days=Object.keys(cleanActivity(activity,today)).map(dayNumber).sort((a,b)=>a-b);let longest=0,run=0,prev=null;for(const d of days){run=prev!==null&&d===prev+1?run+1:1;longest=Math.max(longest,run);prev=d;}const end=dayNumber(today);return {current:prev===end||prev===end-1?run:0,longest,activeDays:days.length};}
function week(activity,today=L.dateKey()){const a=cleanActivity(activity,today),end=dayNumber(today);return Array.from({length:7},(_,i)=>{const date=keyFor(end-6+i);return {date,count:a[date]||0};});}
function summarize({activity={},records={},goals={},deck={},diagnostic=false,today=L.dateKey()}={}){
 const a=cleanActivity(activity,today),s=streak(a,today),done=L.units.filter(u=>L.passed(L.best(records[u.id],0,u.total),u.total));
 const total=Object.values(a).reduce((sum,n)=>sum+n,0),xp=total*2+done.length*20+(diagnostic?20:0);
 return {...s,total,xp,level:Math.floor(xp/100)+1,levelXP:xp%100,nextXP:100,completed:done.length,grammar:done.filter(u=>u.kind==='grammar').length,dialog:done.filter(u=>u.kind==='dialog').length,diagnostic:!!diagnostic,goalDays:Object.keys(cleanGoals(goals,today)).length,reviewed:Object.values(deck).filter(v=>v&&v.reviews>0).length,today:a[today]||0,week:week(a,today)};
}
function unlock(previous,summary,today=L.dateKey()){const result={};for(const [id,,,test] of milestones){const old=previous&&previous[id];if(dayNumber(old)!==null&&dayNumber(old)<=dayNumber(today))result[id]=old;else if(test(summary))result[id]=today;}return result;}
const api={milestones,cleanActivity,cleanGoals,markGoal,streak,week,summarize,unlock};
if(typeof module!=='undefined')module.exports=api;else root.EnglishAchievements=api;
})(typeof globalThis!=='undefined'?globalThis:this);
