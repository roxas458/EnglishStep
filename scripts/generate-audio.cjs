const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process'),A=require('../web/audio.js');
const root=path.resolve(__dirname,'../web');
let bytes=0,count=0;
for(const accent of A.accents){
 fs.mkdirSync(path.join(root,'audio',accent),{recursive:true});
 for(const phrase of A.phrases){
  const filename=path.join(root,A.file(phrase,accent));
  execFileSync('espeak-ng',['-v',accent==='us'?'en-us':'en-gb','-s','145','-w',filename,'--',phrase],{stdio:'pipe'});
  const b=fs.readFileSync(filename);
  if(b.length<1000||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WAVE')throw Error('Invalid audio: '+filename);
  bytes+=b.length;count++;
 }
}
console.log('PASS: '+count+' generated WAV recordings; '+bytes+' bytes ('+(bytes/1048576).toFixed(2)+' MiB).');
