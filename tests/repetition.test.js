const assert=require('node:assert/strict');
const R=require('../web/repetition.js'),L=require('../web/learning.js');
const now=1765000000000,D=86400000;
assert.equal(R.queue({}, {now}).length,5);
assert.equal(R.queue({}, {now,level:'A2'}).every(w=>w.level==='A2'),true);
assert.equal(R.next(null,'again',now).due,now+600000);
assert.equal(R.next(null,'hard',now).interval,1);
assert.equal(R.next(null,'good',now).interval,2);
assert.equal(R.next(null,'easy',now).interval,4);
assert.equal(R.next(R.next(null,'good',now),'good',now+2*D).interval,4);
let count=0;
for(const w of L.words){let deck=R.track({},w.id,now);assert.equal(R.stats(deck,now).due,1);assert.equal(R.queue(deck,{now})[0].id,w.id);assert.equal(R.track(deck,w.id,now+1),deck);
for(const [r] of R.ratings){const graded=R.rate(deck,w.id,r,now);assert.equal(graded[w.id].reviews,1);assert(graded[w.id].due>now);assert.equal(R.stats(graded,now).due,0);assert.equal(R.stats(graded,graded[w.id].due).due,1);count++;}
const learned=R.fromAnswer(deck,w.id,true,now);assert.equal(learned[w.id].interval,2);assert.equal(R.fromAnswer(learned,w.id,true,now+1000),learned);
const failed=R.fromAnswer(learned,w.id,false,now+1000);assert.equal(failed[w.id].interval,0);assert.equal(failed[w.id].lapses,1);assert.equal(R.sanitize(JSON.parse(JSON.stringify(failed)))[w.id].due,now+601000);
let item=learned[w.id];for(let i=0;i<10;i++)item=R.next(item,'easy',item.due);assert.equal(item.interval,180);assert.equal(R.stage(item),'stable');
}
const all=Object.fromEntries(L.words.map(w=>[w.id,R.next(null,'good',now)]));assert.equal(R.queue(all,{now}).length,0);assert.equal(R.queue(all,{now:now+2*D}).length,20);assert.equal(R.stats(all,now).new,0);
assert.deepEqual(R.sanitize({fake:{due:now,interval:2,reviews:1},'hello:0':{due:-1,interval:2,reviews:1}}),{});
assert.equal(R.fromAnswer({},'g-be:0',false,now)['g-be:0'],undefined);
console.log('PASS: '+count+' rating transitions across 228 words, queue, persistence, interval cap and test integration.');
