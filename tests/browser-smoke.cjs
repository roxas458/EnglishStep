const assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright-core');
const root=path.resolve(__dirname,'../web'),out=path.resolve(__dirname,'../screenshots');
fs.mkdirSync(out,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{const name=req.url==='/'?'index.html':req.url.slice(1);if(!(/^[a-z.]+$/.test(name)||/^audio\/(us|gb)\/\d{4}\.wav$/.test(name))||!fs.existsSync(path.join(root,name))){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':mime[path.extname(name)]||'application/octet-stream'});res.end(fs.readFileSync(path.join(root,name)));});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
 const url='http://127.0.0.1:'+server.address().port+'/';
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
 const page=await ctx.newPage(),errors=[],remote=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))remote.push(r.url());});
 const action=a=>page.locator('[data-action="'+a+'"]').first().click();
 const nav=a=>page.locator('[data-nav="'+a+'"]').click();
 const contains=async s=>assert((await page.locator('#app').innerText()).includes(s),s);
 const snap=async name=>{await page.screenshot({path:path.join(out,name+'.png'),animations:'disabled'});};
 const width=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow');
 await page.goto(url);await contains('Продолжить обучение');await width();await snap('01-home-mobile');
 await nav('course');await contains('Все уроки');await action('lesson:hello');await action('reveal');await contains('Привет');await action('favorite:hello:0');await snap('02-flashcard');
 const sound=page.waitForResponse(r=>/\/audio\/us\/\d{4}\.wav$/.test(r.url())&&r.ok());await action('speak-card');await sound;const phrase=page.waitForResponse(r=>/\/audio\/us\/\d{4}\.wav$/.test(r.url())&&r.ok());await action('card-example');await phrase;
 await action('unit-quiz');await snap('03-test');for(let i=0;i<8;i++){await action('answer:0');await action('advance');}await contains('правильных ответов');await snap('04-result');
 await nav('course');await action('category:grammar');await action('lesson:g-be');await contains('ПРАВИЛО');await snap('05-grammar');
 await nav('course');await action('category:dialog');await action('lesson:d-cafe');await contains('Good morning');await snap('06-dialog');
 await nav('dictionary');await page.locator('#search').fill('Hello');await contains('Hello');await width();await snap('07-dictionary');
 await nav('practice');await action('repetition');await action('repetition-start');await action('repetition-reveal');await snap('08-repetition');await action('repetition-rate:good');await action('back');
 await nav('progress');await action('analytics');await contains('История занятий');await snap('09-analytics');
 await nav('home');await action('diagnostic-intro');await action('diagnostic-start');for(let i=0;i<20;i++)await action('diagnostic-skip');await contains('Твой стартовый маршрут');await snap('10-diagnostic');
 await action('plan');await contains('Рекомендуемые занятия');await snap('11-plan');
 await page.locator('#theme').click();await nav('home');await snap('12-dark');await page.reload();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('englishstep.history')).length),2);
 await page.setViewportSize({width:1280,height:900});await width();await snap('13-desktop');await page.setViewportSize({width:320,height:700});await width();
 await page.setViewportSize({width:390,height:844});await nav('course');await action('reading');await contains('Чтение и аудирование');await snap('14-reading-library');
 await action('reading-open:r-morning');await action('reading-translation');await contains('Каждое утро');await snap('15-reading-text');
 const story=page.waitForResponse(r=>/\/audio\/us\/\d{4}\.wav$/.test(r.url())&&r.ok());await action('reading-play');await story;await action('reading-stop');await action('reading-mode:listen');await contains('Прослушай рассказ без текста');await action('reading-start');
 for(let i=0;i<3;i++){await action('reading-answer:0');await action('reading-next');}
 assert.equal(typeof await page.evaluate(()=>JSON.parse(localStorage.getItem('englishstep.readingProgress'))['r-morning']),'number');await snap('16-reading-result');
 await page.reload();await nav('course');await action('reading');await contains('Лучший результат');await width();
 assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);console.log('PASS: real Chromium UI, mobile/desktop, persistence and offline resources.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
