const assert=require('node:assert/strict'),U=require('../web/ui.js');
for(const id of ['home','book','practice','dictionary','chart','sun','moon','arrow','back','volume','star','target','trophy','grammar','dialog','search','spark','repeat','pencil','headphones']){const s=U.icon(id);assert(s.includes('aria-hidden="true"'));assert(s.includes('viewBox="0 0 24 24"'));assert(s.endsWith('</svg>'));}
for(const s of ['home','plan','diagnostic','diagnosticIntro','diagnosticResult'])assert.equal(U.navSection(s,false),'home');
for(const s of ['course','cards','theory','dialogue'])assert.equal(U.navSection(s,false),'course');
for(const s of ['practice','repetition','repetitionStudy','repetitionResult','quiz','result'])assert.equal(U.navSection(s,false),'practice');
assert.equal(U.navSection('quiz',true),'course');assert.equal(U.navSection('result',true),'course');assert.equal(U.navSection('dictionary',false),'dictionary');assert.equal(U.navSection('achievements',false),'progress');
console.log('PASS: local SVG icons and navigation mapping.');
