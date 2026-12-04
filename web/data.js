(function(root){
 const topics=[
 ['hello','Приветствия','Greetings','01',[
 ['Hello','Привет','Hello, Anna!'],['Good morning','Доброе утро','Good morning, everyone!'],['Goodbye','До свидания','Goodbye, see you tomorrow!'],['Please','Пожалуйста','Please sit down.'],['Thank you','Спасибо','Thank you for your help.'],['Sorry','Извините','Sorry, I am late.'],['Yes','Да','Yes, I understand.'],['No','Нет','No, thank you.']]],
 ['family','Семья','Family','02',[
 ['Mother','Мама','My mother is a teacher.'],['Father','Папа','My father likes music.'],['Sister','Сестра','My sister is at home.'],['Brother','Брат','My brother reads books.'],['Grandmother','Бабушка','My grandmother has a garden.'],['Grandfather','Дедушка','My grandfather likes tea.'],['Parents','Родители','My parents are here.'],['Friend','Друг','My friend speaks English.']]],
 ['food','Еда и напитки','Food and drinks','03',[
 ['Water','Вода','I drink water.'],['Bread','Хлеб','We buy bread.'],['Apple','Яблоко','This apple is green.'],['Milk','Молоко','I like milk.'],['Tea','Чай','Would you like tea?'],['Rice','Рис','We cook rice.'],['Cheese','Сыр','I want some cheese.'],['Soup','Суп','The soup is hot.']]],
 ['city','Город','Around town','04',[
 ['Street','Улица','This street is quiet.'],['School','Школа','The school is near my home.'],['Shop','Магазин','The shop is open.'],['Park','Парк','We walk in the park.'],['Bus','Автобус','I take the bus.'],['Station','Станция','Where is the station?'],['Library','Библиотека','I study at the library.'],['Hospital','Больница','The hospital is nearby.']]],
 ['daily','Повседневная жизнь','Daily activities','05',[
 ['Read','Читать','I read every day.'],['Write','Писать','We write in English.'],['Walk','Гулять','I walk in the evening.'],['Sleep','Спать','I sleep at night.'],['Study','Учиться','I study English.'],['Listen','Слушать','Listen to the music.'],['Speak','Говорить','Can you speak English?'],['Cook','Готовить','I cook dinner.']]],
 ['tech','IT и компьютеры','Digital skills','06',[
 ['Computer','Компьютер','I use a computer.'],['File','Файл','Open the file.'],['Keyboard','Клавиатура','This keyboard is new.'],['Screen','Экран','Look at the screen.'],['Password','Пароль','Choose a strong password.'],['Save','Сохранить','Save your work.'],['Code','Код','I write code.'],['Network','Сеть','Connect to the network.']]]
 ].map(([id,title,en,num,rows])=>({id,title,en,num,words:rows.map(([en,ru,example])=>({en,ru,example}))}));
 function shuffle(values,rng=Math.random){const a=values.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 function quiz(words,rng=Math.random){return shuffle(words,rng).map((w,i)=>{const reverse=i%2===1;const key=reverse?'en':'ru';const answer=w[key];const distractors=shuffle([...new Set(words.map(x=>x[key]).filter(x=>x!==answer))],rng).slice(0,3);return {prompt:w[reverse?'ru':'en'],answer,reverse,options:shuffle([answer,...distractors],rng)};});}
 function passed(n,total){return Number.isInteger(n)&&n>=0&&n<=total&&total>0&&n*4>=total*3;}
 function best(old,current,total){const clamp=n=>Number.isInteger(n)?Math.min(total,Math.max(0,n)):0;return Math.max(clamp(old),clamp(current));}
 const api={topics,shuffle,quiz,passed,best};if(typeof module!=='undefined')module.exports=api;else root.EnglishData=api;
})(typeof globalThis!=='undefined'?globalThis:this);
