(function(root){
const L=typeof module!=='undefined'?require('./learning.js'):root.EnglishLearning;
const groups=['A1-vocab','A1-grammar','A2-vocab','A2-grammar'];
const goals={general:[],travel:['travel','directions','city','d-station','d-cafe','shopping','d-shop'],study:['school','daily','tech','internet','plans','g-present','g-past'],work:['work','tech','internet','communication','d-work','plans']};
const labels={general:'Общий английский',travel:'Путешествия',study:'Учёба и IT',work:'Работа и общение'};
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function preferences(p={}){return {goal:own(goals,p.goal)?p.goal:'general',daily:[5,10,15,20].includes(p.daily)?p.daily:10,level:['auto','A1','A2'].includes(p.level)?p.level:'auto'};}
function diagnostic(rng=Math.random){
 return groups.flatMap(group=>{const [level,kind]=group.split('-');const pool=L.shuffle(L.units.filter(u=>u.level===level&&u.kind===kind),rng).map(u=>L.unitQuestions(u,rng).map(q=>({...q,level,group,unit:u.id})));
 const out=[];for(let round=0;out.length<5&&pool.some(p=>p.length>round);round++){for(const p of pool){if(p[round]&&out.length<5)out.push(p[round]);}}return out;});
}
function assess(qs,answers,date=L.dateKey()){
 const stats=Object.fromEntries(groups.map(g=>[g,{correct:0,total:0}])),weak=[];let score=0;
 qs.forEach((q,i)=>{if(!stats[q.group])return;const s=stats[q.group];s.total++;if(typeof answers[i]==='string'&&L.normalize(answers[i])===L.normalize(q.answer)){s.correct++;score++;}else weak.push(q.unit);});
 const a1=stats['A1-vocab'].correct+stats['A1-grammar'].correct,a2=stats['A2-vocab'].correct+stats['A2-grammar'].correct;
 const complete=groups.every(g=>stats[g].total===5)&&answers.length===20&&qs.length===20;
 const recommended=a1>=8&&stats['A1-vocab'].correct>=3&&stats['A1-grammar'].correct>=3?'A2':'A1';
 return {complete,score,total:qs.length,stats,a1,a2,recommended,weak:[...new Set(weak)],date};
}
function valid(d){return !!(d&&d.complete===true&&d.total===20&&Number.isInteger(d.score)&&d.score>=0&&d.score<=20&&['A1','A2'].includes(d.recommended)&&groups.every(g=>d.stats&&d.stats[g]&&d.stats[g].total===5&&Number.isInteger(d.stats[g].correct)&&d.stats[g].correct>=0&&d.stats[g].correct<=5));}
function recommend(records={},mistakes=[],diagnosis=null,settings={}){
 const p=preferences(settings),has=valid(diagnosis),done=u=>L.passed(L.best(records[u.id],0,u.total),u.total);
 const a1=L.units.filter(u=>u.level==='A1');
 const level=p.level!=='auto'?p.level:a1.every(done)?'A2':has?diagnosis.recommended:'A1';
 const counts={};for(const id of new Set(mistakes)){if(typeof id!=='string')continue;const key=id.split(':')[0];if(L.units.some(u=>u.id===key))counts[key]=(counts[key]||0)+1;}
 const weak=new Set(has&&Array.isArray(diagnosis.weak)?diagnosis.weak:[]),interest=new Set(goals[p.goal]);
 const candidates=L.units.filter(u=>!done(u)||counts[u.id]).map((u,i)=>{
 const errors=counts[u.id]||0,attempt=own(records,u.id)&&!done(u);
 const rank=(u.level===level?100:0)+(errors?60+Math.min(errors,10)*2:0)+(weak.has(u.id)&&!done(u)?25:0)+(attempt?20:0)+(interest.has(u.id)?15:0);
 const reason=errors?'Есть ошибки для повторения':attempt?'Закрепи предыдущий результат':weak.has(u.id)&&!done(u)?'Тема требует практики по диагностике':interest.has(u.id)?'Соответствует твоей цели':'Следующая тема уровня '+u.level;
 return {unit:u,rank,reason,order:i};}).sort((a,b)=>b.rank-a.rank||a.order-b.order);
 const picks=[];while(picks.length<3&&candidates.length){let i=picks.length===1?candidates.findIndex(x=>x.unit.kind!==picks[0].unit.kind&&x.unit.level===picks[0].unit.level):-1;if(i<0)i=0;picks.push(candidates.splice(i,1)[0]);}
 return {level,picks,errors:Object.values(counts).reduce((a,b)=>a+b,0),allDone:L.units.every(done)};
}
const api={groups,goals,labels,preferences,diagnostic,assess,valid,recommend};
if(typeof module!=='undefined')module.exports=api;else root.EnglishPersonal=api;
})(typeof globalThis!=='undefined'?globalThis:this);
