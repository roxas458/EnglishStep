(function(root){
const L=typeof module!=='undefined'?require('./learning.js'):root.EnglishLearning;
const B=typeof module!=='undefined'?require('./reading.js'):root.EnglishReading;
const phrases=[...new Set([...L.words.flatMap(w=>[w.en,w.example]),...L.grammar.flatMap(g=>g.examples),...L.dialogs.flatMap(d=>d.lines.map(l=>l[1])),...B.lessons.map(u=>u.text)])];
const lookup=new Map(phrases.map((t,i)=>[t,i]));
const accents=['us','gb'];
function file(text,accent='us'){const i=lookup.get(text);return i===undefined?null:'audio/'+(accent==='gb'?'gb':'us')+'/'+String(i).padStart(4,'0')+'.wav';}
const api={phrases,accents,file};if(typeof module!=='undefined')module.exports=api;else root.EnglishAudio=api;
})(typeof globalThis!=='undefined'?globalThis:this);
