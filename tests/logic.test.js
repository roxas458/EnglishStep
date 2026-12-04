const assert=require('node:assert/strict');
const L=require('../web/learning.js');
assert.equal(L.vocab.length,24);
assert.equal(L.words.length,228);
assert.equal(L.grammar.length,12);
assert.equal(L.dialogs.length,4);
assert.equal(L.units.length,40);
assert.equal(new Set(L.units.map(u=>u.id)).size,40);
assert.equal(new Set(L.words.map(w=>w.id)).size,228);
let count=0;
for(let seed=1;seed<=100;seed++){
 let s=seed;const rng=()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
 for(const u of L.units){
 const qs=L.unitQuestions(u,rng);assert.equal(qs.length,u.total);assert.equal(new Set(qs.map(q=>q.id)).size,qs.length);
 for(const q of qs){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.explanation);const r=L.reviewQuestions([q.id],rng);assert.equal(r.length,1);count++;}
 }
 for(const level of ['all','A1','A2']){assert.equal(L.mixed(level,false,rng).length,10);assert(L.mixed(level,true,rng).every(q=>q.audio&&!q.reverse));}
}
assert(L.passed(6,8));assert(!L.passed(5,8));assert(L.passed(8,10));assert(L.passed(4,5));assert(!L.passed(1,2));
assert.equal(L.best(8,2,10),8);assert.equal(L.normalize('  Good   MORNING '),'good morning');
assert.deepEqual(L.markAnswer(['a'],'a',false),['a']);assert.deepEqual(L.markAnswer(['a'],'a',true),[]);
assert.deepEqual(L.reviewQuestions(['unknown:2']),[]);
console.log('PASS: 40 lessons, 228 words, '+count+' generated questions, review, scoring and mixed practice.');
