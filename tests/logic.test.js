const assert=require('node:assert/strict');
const {topics,quiz,passed,best}=require('../web/data.js');
assert.equal(topics.length,6);
assert.equal(topics.reduce((n,t)=>n+t.words.length,0),48);
assert.equal(new Set(topics.map(t=>t.id)).size,6);
let count=0;
for(const t of topics)for(let seed=1;seed<=100;seed++){
 let s=seed;const rng=()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
 const qs=quiz(t.words,rng);
 assert.equal(qs.length,8);assert.equal(new Set(qs.map(q=>q.prompt)).size,8);
 qs.forEach((q,i)=>{assert.equal(q.reverse,i%2===1);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(t.words.some(w=>q.reverse?w.ru===q.prompt&&w.en===q.answer:w.en===q.prompt&&w.ru===q.answer));count++;});
}
assert(passed(6,8));assert(!passed(5,8));assert(!passed(9,8));assert(!passed(0,0));assert.equal(best(7,3,8),7);assert.equal(best(3,8,8),8);
console.log('PASS: 48 words, '+count+' quiz questions, scoring and best results.');
