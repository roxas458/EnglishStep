'use strict';
(function(){
const L=EnglishLearning,{units,words,vocab,grammar,dialogs,passed,best}=L;
const app=document.getElementById('app'),themeButton=document.getElementById('theme');
let screen='home',category='vocab',level='all',dictionaryMode='all',query='',unit=null,index=0,reveal=false,questions=[],answer=null,score=0,session=null,timer,typed=false;
function read(key,fallback){try{const v=localStorage.getItem('englishstep.'+key);return v===null?fallback:JSON.parse(v);}catch(e){return fallback;}}
function write(key,value){try{localStorage.setItem('englishstep.'+key,JSON.stringify(value));}catch(e){notify('Не удалось сохранить данные');}}
function obj(k){const v=read(k,{});return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}
function arr(k){const v=read(k,[]);return Array.isArray(v)?v.filter(x=>typeof x==='string'):[];}
let records=obj('progress'),favorites=arr('favorites'),mistakes=arr('mistakes'),activity=obj('activity'),theme=read('theme','light')==='dark'?'dark':'light';
function applyTheme(){document.documentElement.dataset.theme=theme;themeButton.textContent=theme==='dark'?'☀':'☾';}
function notify(message){const n=document.getElementById('notice');n.textContent=message;clearTimeout(timer);timer=setTimeout(()=>n.textContent='',3500);}
themeButton.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';applyTheme();write('theme',theme);});
function speak(word){if(window.AndroidVoice){window.AndroidVoice.speak(word);return;}if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){notify('Озвучивание недоступно. Используй подсказку.');return;}const voice=speechSynthesis.getVoices().find(v=>v.localService&&/^en([-_]|$)/i.test(v.lang));if(!voice){notify('Нет локального английского голоса. Используй подсказку.');return;}const msg=new SpeechSynthesisUtterance(word);msg.voice=voice;msg.lang=voice.lang;msg.rate=.85;msg.onerror=()=>notify('Не удалось воспроизвести фразу');speechSynthesis.cancel();speechSynthesis.speak(msg);}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function record(u){return best(records[u.id],0,u.total);}
function completed(){return units.filter(u=>passed(record(u),u.total));}
function progress(n,total){return '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="'+Math.max(total,1)+'" aria-valuenow="'+n+'"><span></span></div>';}
function heading(k,t,d){return '<div class="eyebrow">'+esc(k)+'</div><h1>'+esc(t)+'</h1><p>'+esc(d)+'</p>';}
function btn(label,action,kind='primary',extra=''){return '<button class="'+kind+'" data-action="'+esc(action)+'" '+extra+'>'+esc(label)+'</button>';}
function back(){return btn('← Назад','back','back');}
function pills(values,selected,action){return '<div class="filters">'+values.map(([v,label])=>btn(label,action+':'+v,'filter'+(selected===v?' active':''),'aria-pressed="'+(selected===v)+'"')).join('')+'</div>';}
const levelPills=()=>pills([['all','Все уровни'],['A1','A1 · Начальный'],['A2','A2 · Базовый']],level,'level');
function filtered(){return units.filter(u=>u.kind===category&&(level==='all'||u.level===level));}
function home(){const done=completed();return heading('ТВОЙ УЧЕБНЫЙ ПЛАН','Английский шаг за шагом','Выбери уровень и изучай язык в удобном темпе.')+'<section class="hero"><div class="hero-top"><div><p>ОБЩИЙ ПРОГРЕСС</p><h2>'+done.length+' из '+units.length+' уроков</h2><p>'+words.length+' слов · A1–A2</p></div><span class="hero-icon" aria-hidden="true">↗</span></div>'+progress(done.length,units.length)+'</section>'+levelPills()+pills([['vocab','Лексика'],['grammar','Грамматика'],['dialog','Диалоги']],category,'category')+'<h2>'+({vocab:'Тематические уроки',grammar:'Правила и упражнения',dialog:'Живые ситуации'}[category])+'</h2><div class="topics">'+filtered().map(u=>'<article class="panel topic"><div class="topic-head"><span class="num">'+(u.kind==='vocab'?esc(u.num):u.kind==='grammar'?'Aa':'↔')+'</span><div><h3>'+esc(u.title)+'</h3><p class="small">'+esc(u.en)+'</p></div><span class="level">'+u.level+'</span></div><p class="small">'+(u.kind==='vocab'?u.total+' слов':u.kind==='grammar'?u.total+' заданий':u.lines.length+' реплики · '+u.total+' вопроса')+(record(u)?' · '+record(u)+'/'+u.total:'')+'</p>'+(passed(record(u),u.total)?'<span class="pill">✓ Урок пройден</span>':'')+btn(record(u)?'Повторить':'Начать','lesson:'+u.id,'secondary')+'</article>').join('')+'</div>';}
function cards(){const w=unit.words[index],id=unit.id+':'+index,star=favorites.includes(id);return back()+heading(unit.level+' · '+unit.en,unit.title,'Карточка '+(index+1)+' из '+unit.total)+progress(index+1,unit.total)+'<section class="panel flash"><div class="card-top"><span class="eyebrow">АНГЛИЙСКИЙ</span>'+btn(star?'★':'☆','favorite:'+id,'icon','aria-label="Избранное" aria-pressed="'+star+'"')+'</div><div class="word">'+esc(w.en)+'</div><div class="translation">'+(reveal?esc(w.ru):'Вспомни перевод')+'</div>'+btn(reveal?'Скрыть перевод':'Показать перевод','reveal','secondary')+btn('♪ Прослушать','speak-card','plain')+'<div class="example"><div class="eyebrow">ПРИМЕР</div><p>'+esc(w.example)+'</p></div></section><div class="row">'+btn('Назад','prev','plain',index===0?'disabled':'')+btn(index===unit.total-1?'К тесту':'Далее','next')+'</div>'+btn('Начать тест','unit-quiz','secondary');}
function theory(){return back()+heading(unit.level+' · ГРАММАТИКА',unit.title,unit.en)+'<article class="panel"><div class="eyebrow">ПРАВИЛО</div><p class="rule">'+esc(unit.rule)+'</p></article><h2>Примеры</h2>'+unit.examples.map((x,i)=>'<article class="panel dict"><h3>'+esc(x)+'</h3>'+btn('♪','example:'+i,'icon','aria-label="Озвучить пример"')+'</article>').join('')+btn('Проверить себя','unit-quiz');}
function dialogue(){return back()+heading(unit.level+' · ДИАЛОГ',unit.title,unit.en)+'<div class="dialogue">'+unit.lines.map(([role,en,ru],i)=>'<article class="panel bubble '+(i%2?'alternate':'')+'"><div class="card-top"><span class="eyebrow">'+esc(role)+'</span>'+btn('♪','line:'+i,'icon','aria-label="Озвучить реплику"')+'</div><h3>'+esc(en)+'</h3><p>'+esc(ru)+'</p></article>').join('')+'</div>'+btn('Проверить понимание','unit-quiz');}
function practice(){return heading('ЗАКРЕПЛЕНИЕ','Практика','Повторяй слова и возвращайся к сложным заданиям.')+levelPills()+[
 ['Быстрый тест','10 случайных слов выбранного уровня.','mixed','Начать тест'],
 ['Аудирование','Прослушай слово и выбери перевод. Нужен локальный голос.','listen','Начать'],
 ['Письменный перевод','Введи английское слово по русскому переводу.','typing','Начать'],
 ['Работа над ошибками',mistakes.length+' заданий для повторения. Правильные ответы удаляют ошибки.','review','Повторить'],
 ['Избранное',favorites.length+' сохранённых слов. Тест на выбранных карточках.','fav-quiz','Тренировать']
 ].map(([t,d,a,b])=>'<article class="panel practice-card"><h3>'+t+'</h3><p>'+d+'</p>'+btn(b,a,'secondary',(a==='review'&&!mistakes.length||a==='fav-quiz'&&!favorites.length)?'disabled':'')+'</article>').join('');}
function test(){const q=questions[index],done=answer!==null,correct=done&&L.normalize(answer)===L.normalize(q.answer);
 let body=q.audio?'<div class="audio-prompt">'+btn('♪ Прослушать слово','audio','primary')+btn(reveal?'Скрыть подсказку':'Показать слово','reveal','plain')+(reveal||done?'<div class="word">'+esc(q.prompt)+'</div>':'')+'</div>':'<div class="word">'+esc(q.prompt)+'</div>';
 if(typed){body+='<form id="answerForm"><input id="typedAnswer" class="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Введи английское слово" aria-label="Твой перевод" '+(done?'disabled':'')+'><button class="primary" type="submit" '+(done?'disabled':'')+'>Проверить</button></form>';}
 else body+='<div class="options">'+q.options.map((v,i)=>btn(v,'answer:'+i,'option'+(done?(v===q.answer?' correct':v===answer?' wrong':''):''),done?'disabled':'')).join('')+'</div>';
 return back()+heading('ПРАКТИКА',session.title,'Вопрос '+(index+1)+' из '+questions.length)+progress(index+1,questions.length)+'<section class="panel"><div class="eyebrow">'+(q.audio?'ПОСЛУШАЙ':typed?'НАПИШИ ПО-АНГЛИЙСКИ':session.kind==='grammar'?'ВЫБЕРИ ФОРМУ':session.kind==='dialog'?'ОТВЕТЬ НА ВОПРОС':q.reverse?'ПЕРЕВЕДИ НА АНГЛИЙСКИЙ':'ВЫБЕРИ ПЕРЕВОД')+'</div>'+body+(done?'<div role="status" class="feedback '+(correct?'correct':'wrong')+'"><strong>'+ (correct?'✓ Правильно!':'Верный ответ: '+esc(q.answer))+'</strong><p>'+esc(q.explanation||'')+'</p></div>'+btn(index+1===questions.length?'Результат':'Следующий вопрос','advance'):'')+'</section>';}
function start(qs,s,isTyped=false){if(!qs.length){notify('Нет заданий для повторения');return;}questions=qs;session=s;typed=isTyped;index=0;answer=null;reveal=false;score=0;go('quiz');}
function respond(value){if(answer!==null||!String(value).trim())return;answer=String(value);const q=questions[index],ok=L.normalize(answer)===L.normalize(q.answer);if(ok)score++;mistakes=L.markAnswer(mistakes,q.id,ok);write('mistakes',mistakes);render(false);}
function finish(){if(session.unit){const u=units.find(x=>x.id===session.unit);records[u.id]=best(record(u),score,u.total);write('progress',records);}const day=L.dateKey();activity[day]=(Number(activity[day])||0)+questions.length;write('activity',activity);go('result');}
function result(){const ok=passed(score,questions.length);return heading('РЕЗУЛЬТАТ',ok?'Отличная работа!':'Есть что повторить',session.title)+'<section class="panel flash"><div class="score">'+score+' / '+questions.length+'</div><p>'+Math.round(score*100/questions.length)+'% правильных ответов</p>'+progress(score,questions.length)+'<p>'+(session.unit?'Порог прохождения — 75%. Лучший результат сохранён.':'Ошибки добавлены в список повторения.')+'</p></section>'+btn('Продолжить обучение','home')+'<div class="row">'+btn('Практика','practice','secondary')+btn('Повторить тест','retry','plain')+'</div>';}
function stats(){const done=completed(),count=k=>done.filter(u=>u.kind===k).length,today=Number(activity[L.dateKey()])||0;return heading('СТАТИСТИКА','Мой прогресс','Результаты хранятся локально на устройстве.')+'<div class="stats">'+[[done.length+'/'+units.length,'Уроков пройдено'],[count('vocab')+'/'+vocab.length,'Тем лексики'],[count('grammar')+'/'+grammar.length,'Тем грамматики'],[count('dialog')+'/'+dialogs.length,'Диалогов'],[mistakes.length,'Ошибок для повторения'],[favorites.length,'Избранных слов']].map(([n,t])=>'<section class="panel"><strong>'+n+'</strong><p>'+t+'</p></section>').join('')+'</div><section class="panel"><h3>Сегодня решено: '+today+' заданий</h3><p>Каждая завершённая тренировка учитывается в статистике.</p></section><h2>Результаты по уровням</h2>'+['A1','A2'].map(l=>{const list=units.filter(u=>u.level===l);const n=done.filter(u=>u.level===l).length;return '<article class="panel"><h3>'+l+'</h3><p>'+n+' / '+list.length+' уроков</p>'+progress(n,list.length)+'</article>';}).join('')+'<h2>Лучшие результаты</h2>'+units.map(u=>'<article class="panel compact"><div class="card-top"><h3>'+esc(u.title)+'</h3><span class="level">'+u.level+'</span></div><p>'+record(u)+' / '+u.total+' · '+(passed(record(u),u.total)?'Пройдено':'Не пройдено')+'</p>'+progress(record(u),u.total)+'</article>').join('');}
function dictRows(){const list=words.filter(w=>(level==='all'||w.level===level)&&(dictionaryMode==='all'||favorites.includes(w.id))&&[w.en,w.ru,w.topic].some(v=>L.normalize(v).includes(L.normalize(query))));return '<p class="small">Найдено: '+list.length+'</p>'+(list.length?list.map(w=>'<article class="panel dict"><div><h3>'+esc(w.en)+'</h3><p>'+esc(w.ru)+' · '+w.level+'</p><p class="small">'+esc(w.example)+'</p></div><div class="dict-actions">'+btn(favorites.includes(w.id)?'★':'☆','favorite:'+w.id,'icon','aria-label="Избранное" aria-pressed="'+favorites.includes(w.id)+'"')+btn('♪','say:'+w.id,'icon','aria-label="Прослушать слово"')+'</div></article>').join(''):'<p>Ничего не найдено.</p>');}
function dictionary(){return heading('СЛОВАРЬ','Все слова','Перевод, примеры и произношение.')+levelPills()+pills([['all','Все слова'],['favorites','Избранное']],dictionaryMode,'dictionary-mode')+'<input type="search" id="search" class="search" placeholder="Найти слово…" aria-label="Поиск слов"><div id="dictRows">'+dictRows()+'</div>';}
function render(scroll=true){app.innerHTML=({home,cards,theory,dialogue,quiz:test,result,progress:stats,dictionary,practice}[screen]||home)();app.querySelectorAll('.meter').forEach(m=>{m.firstElementChild.style.width=Math.round(Number(m.getAttribute('aria-valuenow'))*100/Number(m.getAttribute('aria-valuemax')))+'%';});document.querySelectorAll('[data-nav]').forEach(b=>{const active=b.dataset.nav===screen||b.dataset.nav==='home'&&['cards','theory','dialogue'].includes(screen)||b.dataset.nav==='practice'&&['quiz','result'].includes(screen)&&!session?.unit;if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});if(screen==='dictionary'){const field=document.getElementById('search');field.value=query;field.addEventListener('input',()=>{query=field.value;document.getElementById('dictRows').innerHTML=dictRows();});}if(screen==='quiz'&&typed){const form=document.getElementById('answerForm'),field=document.getElementById('typedAnswer');if(answer!==null)field.value=answer;form.addEventListener('submit',e=>{e.preventDefault();respond(field.value);});}if(scroll)window.scrollTo(0,0);}
function go(next){screen=next;render();}
function unitQuiz(){start(L.unitQuestions(unit),{title:unit.title,kind:unit.kind,unit:unit.id});}
function navBack(){if(screen==='quiz'&&session?.unit){index=0;reveal=false;go(unit.kind==='vocab'?'cards':unit.kind==='grammar'?'theory':'dialogue');}else if(screen==='quiz'||screen==='result')go('practice');else go('home');}
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(b)go(b.dataset.nav);});
app.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const [a,...parts]=b.dataset.action.split(':'),v=parts.join(':');switch(a){
case 'home':case 'practice':go(a);break;
case 'back':navBack();break;
case 'level':level=v;render(false);break;
case 'category':category=v;render(false);break;
case 'dictionary-mode':dictionaryMode=v;render(false);break;
case 'lesson':unit=units.find(u=>u.id===v);index=0;reveal=false;go(unit.kind==='vocab'?'cards':unit.kind==='grammar'?'theory':'dialogue');break;
case 'reveal':reveal=!reveal;render(false);break;
case 'favorite':favorites=favorites.includes(v)?favorites.filter(x=>x!==v):[...favorites,v];write('favorites',favorites);render(false);break;
case 'speak-card':speak(unit.words[index].en);break;
case 'say':{const w=words.find(w=>w.id===v);if(w)speak(w.en);break;}
case 'example':speak(unit.examples[Number(v)]);break;
case 'line':speak(unit.lines[Number(v)][1]);break;
case 'audio':speak(questions[index].prompt);break;
case 'prev':if(index>0){index--;reveal=false;render();}break;
case 'next':if(index+1===unit.total)unitQuiz();else{index++;reveal=false;render();}break;
case 'unit-quiz':unitQuiz();break;
case 'mixed':start(L.mixed(level),{title:'Быстрый тест',kind:'mixed'});break;
case 'listen':start(L.mixed(level,true),{title:'Аудирование',kind:'listen'});break;
case 'typing':start(L.shuffle(words.filter(w=>level==='all'||w.level===level)).slice(0,10).map(w=>L.wordQuestion(w,true)),{title:'Письменный перевод',kind:'typing'},true);break;
case 'review':start(L.reviewQuestions(mistakes),{title:'Работа над ошибками',kind:'review'});break;
case 'fav-quiz':start(L.reviewQuestions(favorites),{title:'Избранное',kind:'favorite'});break;
case 'answer':respond(questions[index].options[Number(v)]);break;
case 'advance':if(answer===null)break;if(index+1===questions.length)finish();else{index++;answer=null;reveal=false;render();}break;
case 'retry':if(session.unit)unitQuiz();else start(L.shuffle(questions.map(q=>({...q,options:L.shuffle(q.options)}))),session,typed);break;
}});
window.englishStepBack=()=>{if(screen==='home')return false;navBack();return true;};
applyTheme();render();
})();
