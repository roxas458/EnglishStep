const assert=require('node:assert/strict'),B=require('../web/reading.js'),A=require('../web/audio.js'),L=require('../web/learning.js');
assert.equal(B.lessons.length,24);assert.equal(new Set(B.lessons.map(u=>u.id)).size,24);
for(const level of ['A1','A2'])assert.equal(B.lessons.filter(u=>u.level===level).length,12);
for(const u of B.lessons){assert(u.text.split(/\s+/).length>=60);assert(u.ru.length>100);assert.equal(u.questions.length,3);for(const q of B.questions(u.id,L.shuffle)){assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));}for(const accent of A.accents)assert(A.file(u.text,accent));}
assert.equal(B.best(3,1),3);assert.equal(B.best(0,2),2);assert.deepEqual(B.clean({'r-morning':9,'fake':3}),{'r-morning':3});assert.equal(A.phrases.length,529);
console.log('PASS: 24 reading lessons, 72 questions, 48 story recordings, progress and audio mapping.');
