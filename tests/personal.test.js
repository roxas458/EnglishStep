const assert=require('node:assert/strict');
const P=require('../web/personal.js'),L=require('../web/learning.js');
for(let seed=1;seed<=100;seed++){let s=seed;const rng=()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
const qs=P.diagnostic(rng);assert.equal(qs.length,20);assert.equal(new Set(qs.map(q=>q.id)).size,20);
for(const g of P.groups){const group=qs.filter(q=>q.group===g);assert.equal(group.length,5);assert(new Set(group.map(q=>q.unit)).size>=4);}
for(const q of qs){assert.equal(q.options.length,4);assert(q.options.includes(q.answer));}
const perfect=P.assess(qs,qs.map(q=>q.answer),'2026-12-05');assert(P.valid(perfect));assert.equal(perfect.score,20);assert.equal(perfect.recommended,'A2');
const none=P.assess(qs,qs.map(()=>null));assert.equal(none.score,0);assert.equal(none.recommended,'A1');
assert.equal(P.assess(qs,qs.map(q=>q.level==='A1'?q.answer:null)).recommended,'A2');
assert.equal(P.assess(qs,qs.map(q=>q.level==='A2'?q.answer:null)).recommended,'A1');assert(!P.assess(qs,[]).complete);
}
assert.deepEqual(P.preferences({daily:99,goal:'x',level:'B2'}),{goal:'general',daily:10,level:'auto'});
let plan=P.recommend({},[],null,{goal:'travel',level:'A2'});assert.equal(plan.level,'A2');assert.equal(plan.picks.length,3);assert(P.goals.travel.includes(plan.picks[0].unit.id));
const full=Object.fromEntries(L.units.map(u=>[u.id,u.total]));assert.equal(P.recommend(full).picks.length,0);assert.equal(P.recommend(full).allDone,true);
plan=P.recommend(full,['hello:0'],null,{level:'A1'});assert.equal(plan.picks[0].unit.id,'hello');assert.equal(plan.errors,1);
assert.equal(P.recommend({},[],null,{level:'A2'}).level,'A2');assert.equal(P.recommend({},['fake:0'],null).errors,0);
console.log('PASS: 100 diagnostic scenarios, 2000 questions, scoring, recommendations, completion and error priority.');
