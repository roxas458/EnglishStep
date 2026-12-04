const assert=require('node:assert/strict'),A=require('../web/audio.js'),L=require('../web/learning.js');
assert.equal(new Set(A.phrases).size,A.phrases.length);
assert(A.phrases.length>=490);for(const p of A.phrases)for(const a of A.accents)assert(new RegExp('^audio/'+a+'/[0-9]{4}\\.wav$').test(A.file(p,a)));
for(const w of L.words){assert(A.file(w.en));assert(A.file(w.example));}
assert.equal(A.file('unknown phrase'),null);assert.notEqual(A.file('Hello','gb'),A.file('Hello','us'));
console.log('PASS: '+A.phrases.length+' unique phrases, '+A.phrases.length*2+' accent recordings planned.');
