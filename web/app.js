'use strict';
(function(){
 const {topics,quiz,passed,best}=EnglishData;
 const app=document.getElementById('app'), themeButton=document.getElementById('theme');
 const all=topics.flatMap(t=>t.words.map(w=>({...w,topic:t.title})));
 let screen='home',topic=null,index=0,reveal=false,questions=[],answer=null,score=0,query='',timer;
 function read(key,fallback){try{const v=localStorage.getItem('englishstep.'+key);return v===null?fallback:JSON.parse(v);}catch(e){return fallback;}}
 function write(key,value){try{localStorage.setItem('englishstep.'+key,JSON.stringify(value));}catch(e){notify('Не удалось сохранить данные в этом браузере');}}
 let records=read('progress',{});if(!records||typeof records!=='object'||Array.isArray(records))records={};
 let theme=read('theme','light');
 function applyTheme(){document.documentElement.dataset.theme=theme;themeButton.textContent=theme==='dark'?'☀':'☾';}
 function notify(message){const n=document.getElementById('notice');n.textContent=message;clearTimeout(timer);timer=setTimeout(()=>n.textContent='',3000);}
 themeButton.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';applyTheme();write('theme',theme);});
 function speak(word){if(window.AndroidVoice){window.AndroidVoice.speak(word);return;}if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){notify('Озвучивание недоступно');return;}const voice=speechSynthesis.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang));if(!voice){notify('Нет локального английского голоса');return;}const msg=new SpeechSynthesisUtterance(word);msg.voice=voice;msg.lang=voice.lang;msg.rate=.85;msg.onerror=()=>notify('Не удалось воспроизвести слово');speechSynthesis.cancel();speechSynthesis.speak(msg);}
 function record(t){return best(records[t.id],0,t.words.length);}
 function completed(){return topics.filter(t=>passed(record(t),t.words.length));}
 const meter=(n,total)=>'<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'"><span style="width:'+Math.round(n*100/total)+'%"></span></div>';
 // CSP prohibits inline styles; set progress widths using DOM after markup insertion.
 function progress(n,total){return '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'"><span></span></div>';}
 function heading(k,t,d){return '<div class="eyebrow">'+k+'</div><h1>'+t+'</h1><p>'+d+'</p>';}
 function btn(label,action,kind='primary',extra=''){return '<button class="'+kind+'" data-action="'+action+'" '+extra+'>'+label+'</button>';}
 const back=()=>btn('← К урокам','home','back');
 function home(){const c=completed().length;return heading('УРОВЕНЬ A1','Английский шаг за шагом','Учись в своём темпе — небольшие уроки каждый день.')+'<section class="hero"><p>ТВОЙ ПРОГРЕСС</p><h2>'+c+' из '+topics.length+' тем</h2><p>Карточки, примеры и короткие тесты</p>'+progress(c,topics.length)+'</section><h2>Выбери тему</h2><div class="topics">'+topics.map(t=>'<article class="panel topic"><div class="topic-head"><span class="num">'+t.num+'</span><div><h3>'+t.title+'</h3><p class="small">'+t.en+' · '+t.words.length+' слов</p></div></div>'+(passed(record(t),t.words.length)?'<span class="pill">✓ Урок пройден</span>':'')+btn('Начать урок','lesson:'+t.id,'secondary')+'</article>').join('')+'</div>';}
 function cards(){const w=topic.words[index];return back()+heading(topic.en,topic.title,'Карточка '+(index+1)+' из '+topic.words.length)+progress(index+1,topic.words.length)+'<section class="panel flash"><div class="eyebrow">АНГЛИЙСКИЙ</div><div class="word">'+w.en+'</div><div class="translation">'+(reveal?w.ru:'Вспомни перевод')+'</div>'+btn(reveal?'Скрыть перевод':'Показать перевод','reveal','secondary')+btn('♪ Прослушать','voice','plain')+'<div class="example"><div class="eyebrow">ПРИМЕР</div><p>'+w.example+'</p></div></section><div class="row">'+btn('Назад','prev','plain',index===0?'disabled':'')+btn(index===topic.words.length-1?'К тесту':'Далее','next')+'</div>'+btn('Начать тест','quiz','secondary');}
 function test(){const q=questions[index];return back()+heading('ПРАКТИКА',topic.title,'Вопрос '+(index+1)+' из '+questions.length)+progress(index+1,questions.length)+'<section class="panel"><div class="eyebrow">'+(q.reverse?'ПЕРЕВЕДИ НА АНГЛИЙСКИЙ':'ПЕРЕВЕДИ НА РУССКИЙ')+'</div><div class="word">'+q.prompt+'</div><div class="options">'+q.options.map((v,i)=>btn(v,'answer:'+i,'option'+(answer!==null?(v===q.answer?' correct':v===answer?' wrong':''):''),answer!==null?'disabled':'')).join('')+'</div>'+(answer!==null?'<div role="status" class="feedback">'+(answer===q.answer?'✓ Правильно!':'Верный ответ: '+q.answer)+'</div>'+btn(index+1===questions.length?'Результат':'Следующий вопрос','advance'):'')+'</section>';}
 function result(){const ok=passed(score,questions.length);return back()+heading('РЕЗУЛЬТАТ',ok?'Урок пройден!':'Попробуй ещё раз',topic.title)+'<section class="panel flash"><div class="score">'+score+' / '+questions.length+'</div><p>'+Math.round(score*100/questions.length)+'% правильных ответов</p>'+progress(score,questions.length)+'<p>Порог прохождения — 75%. Лучший результат сохранён.</p></section>'+btn('На главную','home')+'<div class="row">'+btn('Повторить тест','quiz','secondary')+btn('Карточки','restart','plain')+'</div>';}
 function stats(){const done=completed();return heading('СТАТИСТИКА','Мой прогресс','Результаты сохраняются только на этом устройстве.')+'<div class="stats"><section class="panel"><strong>'+done.length+'/'+topics.length+'</strong><p>Тем пройдено</p></section><section class="panel"><strong>'+done.reduce((s,t)=>s+t.words.length,0)+'/'+all.length+'</strong><p>Слов в пройденных темах</p></section></div><h2>Лучшие результаты</h2>'+topics.map(t=>'<article class="panel"><h3>'+t.title+'</h3><p>'+record(t)+' / '+t.words.length+' · '+(passed(record(t),t.words.length)?'Пройдено':'Не пройдено')+'</p>'+progress(record(t),t.words.length)+'</article>').join('');}
 function dictRows(){const list=all.map((w,i)=>({w,i})).filter(({w})=>[w.en,w.ru,w.topic].some(v=>v.toLowerCase().includes(query.toLowerCase().trim())));return list.length?list.map(({w,i})=>'<article class="panel dict"><div><h3>'+w.en+'</h3><p>'+w.ru+' · '+w.topic+'</p><p class="small">'+w.example+'</p></div>'+btn('♪','say:'+i,'icon','aria-label="Прослушать слово"')+'</article>').join(''):'<p>Ничего не найдено.</p>';}
 function dictionary(){return heading('СЛОВАРЬ','Все слова','Поиск по английским словам, переводу или теме.')+'<input type="search" id="search" class="search" placeholder="Найти слово…" aria-label="Поиск слов"><div id="dictRows">'+dictRows()+'</div>';}
 function render(scroll=true){app.innerHTML=({home,cards,quiz:test,result,progress:stats,dictionary}[screen]||home)();app.querySelectorAll('.meter').forEach(m=>{m.firstElementChild.style.width=Math.round(Number(m.getAttribute('aria-valuenow'))*100/Number(m.getAttribute('aria-valuemax')))+'%';});document.querySelectorAll('[data-nav]').forEach(b=>{if(b.dataset.nav===screen)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});if(screen==='dictionary'){const field=document.getElementById('search');field.value=query;field.addEventListener('input',()=>{query=field.value;document.getElementById('dictRows').innerHTML=dictRows();});}if(scroll)window.scrollTo(0,0);}
 function go(next){screen=next;render();}
 function startQuiz(){questions=quiz(topic.words);index=0;answer=null;score=0;go('quiz');}
 document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(b)go(b.dataset.nav);});
 app.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const [a,v]=b.dataset.action.split(':');
 switch(a){
 case 'home':go('home');break;
 case 'lesson':topic=topics.find(t=>t.id===v);index=0;reveal=false;go('cards');break;
 case 'reveal':reveal=!reveal;render(false);break;
 case 'voice':speak(topic.words[index].en);break;
 case 'say':speak(all[Number(v)].en);break;
 case 'prev':if(index>0){index--;reveal=false;render();}break;
 case 'next':if(index+1===topic.words.length)startQuiz();else{index++;reveal=false;render();}break;
 case 'quiz':startQuiz();break;
 case 'restart':index=0;reveal=false;go('cards');break;
 case 'answer':if(answer===null){answer=questions[index].options[Number(v)];if(answer===questions[index].answer)score++;render(false);}break;
 case 'advance':if(answer===null)break;if(index+1===questions.length){records[topic.id]=best(record(topic),score,questions.length);write('progress',records);go('result');}else{index++;answer=null;render();}break;
 }});
 window.englishStepBack=()=>{if(screen==='home')return false;go('home');return true;};
 applyTheme();render();
})();
