(function(root){
const base=typeof module!=='undefined'?require('./data.js'):root.EnglishData;
const course=typeof module!=='undefined'?require('./course.js'):root.EnglishCourse;
const {shuffle,passed,best}=base;
const vocab=[...base.topics.map(t=>({...t,level:'A1'})),...course.extras];
const grammar=course.grammar,dialogs=course.dialogs;
const units=[...vocab.map(t=>({...t,kind:'vocab',total:t.words.length})),...grammar.map(t=>({...t,kind:'grammar',total:t.questions.length})),...dialogs.map(t=>({...t,kind:'dialog',total:t.questions.length}))];
const words=vocab.flatMap(t=>t.words.map((w,i)=>({...w,id:t.id+':'+i,topic:t.title,level:t.level,unit:t.id,index:i})));
function wordQuestion(w,reverse=false,audio=false,rng=Math.random){
 const field=reverse?'en':'ru';const answer=w[field];
 const t=vocab.find(t=>t.id===w.unit);
 const options=shuffle([...new Set(t.words.map(x=>x[field]).filter(x=>x!==answer))],rng).slice(0,3);
 return {kind:'vocab',id:w.id,prompt:w[reverse?'ru':'en'],answer,options:shuffle([answer,...options],rng),reverse,audio,explanation:w.en+' — '+w.ru+' · '+w.example};
}
function unitQuestions(u,rng=Math.random){
 if(u.kind==='vocab')return shuffle(words.filter(w=>w.unit===u.id),rng).map((w,i)=>wordQuestion(w,i%2===1,false,rng));
 return shuffle(u.questions.map((q,i)=>({...q,kind:u.kind,id:u.id+':'+i,explanation:u.kind==='grammar'?u.rule:'Смотри перевод диалога.',options:shuffle(q.options,rng)})),rng);
}
function validQuestionId(id){if(typeof id!=='string'||!/^[-\w]+:(0|[1-9]\d*)$/.test(id))return false;const [key,i]=id.split(':');const u=units.find(x=>x.id===key);return !!u&&Number(i)<u.total;}
function reviewQuestions(ids,rng=Math.random){
 const valid=[...new Set(ids)].filter(validQuestionId).map(id=>{
  const w=words.find(w=>w.id===id);if(w)return wordQuestion(w,rng()>.5,false,rng);
  const [key,index]=id.split(':');const u=units.find(x=>x.id===key&&x.kind!=='vocab');const q=u&&u.questions[Number(index)];return q?{...q,kind:u.kind,id,explanation:u.kind==='grammar'?u.rule:'Смотри перевод диалога.',options:shuffle(q.options,rng)}:null;
 }).filter(Boolean);
 return shuffle(valid,rng).slice(0,20);
}
function mixed(level,audio=false,rng=Math.random){return shuffle(words.filter(w=>level==='all'||w.level===level),rng).slice(0,10).map((w,i)=>wordQuestion(w,!audio&&i%2===1,audio,rng));}
function dateKey(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function normalize(s){return String(s).trim().replace(/\s+/g,' ').toLocaleLowerCase();}
function markAnswer(mistakes,id,correct){const set=new Set(mistakes);if(correct)set.delete(id);else set.add(id);return [...set];}
const api={vocab,grammar,dialogs,units,words,shuffle,passed,best,wordQuestion,unitQuestions,reviewQuestions,mixed,dateKey,normalize,markAnswer,validQuestionId};
if(typeof module!=='undefined')module.exports=api;else root.EnglishLearning=api;
})(typeof globalThis!=='undefined'?globalThis:this);
