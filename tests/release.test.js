const assert=require('node:assert/strict'),L=require('../web/learning.js'),S=require('../web/analytics.js');
for(const u of L.units){for(let i=0;i<u.total;i++)assert(L.validQuestionId(u.id+':'+i));assert(!L.validQuestionId(u.id+':'+u.total));}
for(const bad of [null,3,'hello','hello:','hello:-1','hello:00','hello:0:1','fake:0','g-be:999']){assert(!L.validQuestionId(bad));assert.equal(L.reviewQuestions([bad]).length,0);}
const q=L.unitQuestions(L.units.find(u=>u.id==='hello'))[0],qs=Array.from({length:200},()=>q),result=S.assessment(qs,qs.map((_,i)=>i<149),{day:'2026-12-05',at:1});
assert.equal(S.summarize([result],'all','2026-12-05').weak.length,1);
console.log('PASS: invalid saved identifiers, course coverage, exact accuracy threshold.');
