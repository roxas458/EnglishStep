(function(root){
const lessons=[
 {
  "id": "r-morning",
  "level": "A1",
  "title": "Моё утро",
  "en": "My morning",
  "theme": "home",
  "text": "I get up at seven every morning. First I open the window and make my bed. I go to the kitchen, where my mother makes breakfast. I eat bread with cheese and drink a cup of tea. My brother gets up later because his lessons start at nine. At eight I put my books in my bag and walk to school. The school is near our house, so the walk takes ten minutes.",
  "ru": "Каждое утро я встаю в семь. Сначала открываю окно и заправляю кровать. Иду на кухню, где мама готовит завтрак. Ем хлеб с сыром и пью чай. Брат встаёт позже, потому что его занятия начинаются в девять. В восемь кладу книги в сумку и иду в школу. Школа рядом с домом, поэтому дорога занимает десять минут.",
  "questions": [
   {
    "prompt": "When do I get up?",
    "answer": "At seven",
    "options": [
     "At seven",
     "At six",
     "At nine",
     "At ten"
    ]
   },
   {
    "prompt": "What do I drink?",
    "answer": "Tea",
    "options": [
     "Tea",
     "Milk",
     "Juice",
     "Coffee"
    ]
   },
   {
    "prompt": "How long is the walk?",
    "answer": "Ten minutes",
    "options": [
     "Ten minutes",
     "One hour",
     "Five minutes",
     "Thirty minutes"
    ]
   }
  ]
 },
 {
  "id": "r-family",
  "level": "A1",
  "title": "Семейное воскресенье",
  "en": "Sunday with my family",
  "theme": "home",
  "text": "There are four people in my family: my mother, my father, my sister and me. On Sundays we have breakfast together. My father makes pancakes and my mother cuts fruit. My sister helps with the dishes. After breakfast we visit our grandmother. She lives in a small house with a beautiful garden. We sit outside when the weather is warm and talk about our week. In the evening we watch a film.",
  "ru": "В семье четыре человека: мама, папа, сестра и я. По воскресеньям завтракаем вместе. Папа готовит блины, мама нарезает фрукты. Сестра помогает мыть посуду. После завтрака навещаем бабушку. Она живёт в маленьком доме с красивым садом. В тёплую погоду сидим на улице и говорим о прошедшей неделе. Вечером смотрим фильм.",
  "questions": [
   {
    "prompt": "How many people are in the family?",
    "answer": "Four",
    "options": [
     "Four",
     "Three",
     "Five",
     "Six"
    ]
   },
   {
    "prompt": "Who makes pancakes?",
    "answer": "Father",
    "options": [
     "Father",
     "Mother",
     "Sister",
     "Grandmother"
    ]
   },
   {
    "prompt": "What do they do in the evening?",
    "answer": "Watch a film",
    "options": [
     "Watch a film",
     "Go to school",
     "Visit a shop",
     "Play football"
    ]
   }
  ]
 },
 {
  "id": "r-room",
  "level": "A1",
  "title": "Моя комната",
  "en": "My room",
  "theme": "home",
  "text": "My room is small, but I like it. There is a bed next to the window and a desk near the door. On the desk I have a computer, a lamp and a notebook. My books are on a shelf above the desk. There is also a green chair. I do my homework here every afternoon. In the evening I read or listen to music. On Saturday I clean my room and put everything in its place.",
  "ru": "Моя комната маленькая, но мне нравится. Рядом с окном кровать, у двери письменный стол. На столе компьютер, лампа и тетрадь. Книги на полке над столом. Есть зелёный стул. После обеда я делаю здесь домашнее задание. Вечером читаю или слушаю музыку. В субботу убираю комнату и раскладываю всё по местам.",
  "questions": [
   {
    "prompt": "Where is the bed?",
    "answer": "Next to the window",
    "options": [
     "Next to the window",
     "Near the door",
     "Under the desk",
     "On the shelf"
    ]
   },
   {
    "prompt": "What color is the chair?",
    "answer": "Green",
    "options": [
     "Green",
     "Blue",
     "Red",
     "Black"
    ]
   },
   {
    "prompt": "When do I clean the room?",
    "answer": "Saturday",
    "options": [
     "Saturday",
     "Monday",
     "Friday",
     "Tuesday"
    ]
   }
  ]
 },
 {
  "id": "r-market",
  "level": "A1",
  "title": "На рынке",
  "en": "At the market",
  "theme": "food",
  "text": "On Saturday morning Ben goes to the market with his mother. They need apples, potatoes, eggs and bread. A woman sells fresh fruit near the entrance. Ben chooses six red apples. His mother buys a bag of potatoes and twelve eggs. They pay for the food and walk to a small bakery. The bread smells wonderful. Ben carries the shopping bag home. His mother makes soup for lunch and Ben helps her wash the vegetables.",
  "ru": "В субботу утром Бен идёт на рынок с мамой. Им нужны яблоки, картофель, яйца и хлеб. У входа женщина продаёт свежие фрукты. Бен выбирает шесть красных яблок. Мама покупает пакет картофеля и двенадцать яиц. Они расплачиваются и идут в пекарню. Хлеб чудесно пахнет. Бен несёт покупки домой. Мама готовит суп, а Бен помогает мыть овощи.",
  "questions": [
   {
    "prompt": "How many apples does Ben choose?",
    "answer": "Six",
    "options": [
     "Six",
     "Two",
     "Ten",
     "Twelve"
    ]
   },
   {
    "prompt": "Where do they buy bread?",
    "answer": "At a bakery",
    "options": [
     "At a bakery",
     "At school",
     "At a library",
     "At a station"
    ]
   },
   {
    "prompt": "What does his mother make?",
    "answer": "Soup",
    "options": [
     "Soup",
     "Cake",
     "Salad",
     "Pancakes"
    ]
   }
  ]
 },
 {
  "id": "r-library",
  "level": "A1",
  "title": "В библиотеке",
  "en": "At the library",
  "theme": "study",
  "text": "Emma goes to the library after school. It is a quiet place with large windows and many shelves. She wants to find a book about animals. The librarian shows her a shelf near the back of the room. Emma finds a book about birds and sits at a table to read it. She writes three new English words in her notebook. Before she leaves, she borrows the book for one week. She will bring it back next Friday.",
  "ru": "Эмма ходит в библиотеку после школы. Там тихо, большие окна и много полок. Она хочет найти книгу о животных. Библиотекарь показывает полку в дальней части комнаты. Эмма находит книгу о птицах и садится читать. Записывает три новых английских слова в тетрадь. Перед уходом берёт книгу на неделю. Вернёт её в следующую пятницу.",
  "questions": [
   {
    "prompt": "What is the book about?",
    "answer": "Birds",
    "options": [
     "Birds",
     "Cars",
     "Cooking",
     "Music"
    ]
   },
   {
    "prompt": "How many new words does she write?",
    "answer": "Three",
    "options": [
     "Three",
     "Five",
     "Ten",
     "Two"
    ]
   },
   {
    "prompt": "When will she return it?",
    "answer": "Next Friday",
    "options": [
     "Next Friday",
     "Tomorrow",
     "Next Monday",
     "Tonight"
    ]
   }
  ]
 },
 {
  "id": "r-park",
  "level": "A1",
  "title": "День в парке",
  "en": "A day in the park",
  "theme": "nature",
  "text": "It is a sunny afternoon and Tom meets his friends in the park. They bring a ball, bottles of water and sandwiches. First they play football on the grass. Then they sit under a large tree and eat lunch. A small dog runs past them and two birds land near the path. Tom takes a photo of the flowers by the lake. At five o'clock the friends go home. They want to meet again next weekend.",
  "ru": "Стоит солнечный день, и Том встречается с друзьями в парке. Они приносят мяч, воду и бутерброды. Сначала играют в футбол на траве. Затем садятся под большим деревом и обедают. Мимо пробегает маленькая собака, две птицы садятся у дорожки. Том фотографирует цветы у озера. В пять друзья идут домой. Хотят встретиться снова в следующие выходные.",
  "questions": [
   {
    "prompt": "What sport do they play?",
    "answer": "Football",
    "options": [
     "Football",
     "Tennis",
     "Basketball",
     "Swimming"
    ]
   },
   {
    "prompt": "Where do they eat?",
    "answer": "Under a tree",
    "options": [
     "Under a tree",
     "In a cafe",
     "At home",
     "On a bus"
    ]
   },
   {
    "prompt": "What does Tom photograph?",
    "answer": "Flowers",
    "options": [
     "Flowers",
     "Cars",
     "Buildings",
     "Books"
    ]
   }
  ]
 },
 {
  "id": "r-bus",
  "level": "A1",
  "title": "Поездка на автобусе",
  "en": "Taking the bus",
  "theme": "travel",
  "text": "Leo lives far from his school, so he takes the bus every weekday. He leaves home at half past seven and walks to the bus stop. The number twelve bus arrives at quarter to eight. Leo shows his travel card and finds a seat near the window. He sometimes reads a short story during the ride. The bus stops near the school at eight fifteen. Leo gets off, meets a friend and walks to his classroom.",
  "ru": "Лео живёт далеко от школы, поэтому ездит на автобусе каждый будний день. Выходит в половине восьмого и идёт к остановке. Автобус номер двенадцать приезжает без четверти восемь. Лео показывает проездной и садится возле окна. Иногда читает короткий рассказ в дороге. Автобус останавливается у школы в восемь пятнадцать. Лео выходит, встречает друга и идёт в класс.",
  "questions": [
   {
    "prompt": "Which bus does Leo take?",
    "answer": "Number twelve",
    "options": [
     "Number twelve",
     "Number seven",
     "Number twenty",
     "Number five"
    ]
   },
   {
    "prompt": "Where does he sit?",
    "answer": "Near the window",
    "options": [
     "Near the window",
     "Near the driver",
     "At the back",
     "By the door"
    ]
   },
   {
    "prompt": "When does he arrive near school?",
    "answer": "At eight fifteen",
    "options": [
     "At eight fifteen",
     "At seven",
     "At nine",
     "At eight forty-five"
    ]
   }
  ]
 },
 {
  "id": "r-pet",
  "level": "A1",
  "title": "Новый питомец",
  "en": "A new pet",
  "theme": "nature",
  "text": "Lucy has a new cat called Mimi. Mimi is white with a small black spot on her nose. She likes sleeping on the sofa and looking out of the window. Every morning Lucy gives her fresh water and cat food. After school they play with a toy mouse. Mimi runs around the room and tries to catch it. Lucy's father built a small bed for the cat, but Mimi often sleeps on a chair instead.",
  "ru": "У Люси новая кошка Мими. Она белая с чёрным пятном на носу. Любит спать на диване и смотреть в окно. Каждое утро Люси даёт ей воду и корм. После школы играют игрушечной мышкой. Мими бегает по комнате и пытается её поймать. Папа сделал кошке маленькую кроватку, но Мими часто спит на стуле.",
  "questions": [
   {
    "prompt": "What is Mimi?",
    "answer": "A cat",
    "options": [
     "A cat",
     "A dog",
     "A rabbit",
     "A bird"
    ]
   },
   {
    "prompt": "What toy do they use?",
    "answer": "A toy mouse",
    "options": [
     "A toy mouse",
     "A ball",
     "A robot",
     "A doll"
    ]
   },
   {
    "prompt": "Where does Mimi often sleep?",
    "answer": "On a chair",
    "options": [
     "On a chair",
     "In the garden",
     "On a shelf",
     "Under the table"
    ]
   }
  ]
 },
 {
  "id": "r-cafe",
  "level": "A1",
  "title": "Обед в кафе",
  "en": "Lunch at a cafe",
  "theme": "food",
  "text": "Mia and Jack meet at a small cafe near the college. They look at the menu. Mia orders tomato soup and a glass of water. Jack wants a cheese sandwich and orange juice. The waiter brings their food after ten minutes. They talk about their English lessons and make plans for the afternoon. Jack pays for his sandwich and Mia pays for her soup. Before leaving, they thank the waiter and decide to come back next week.",
  "ru": "Миа и Джек встречаются в кафе рядом с колледжем. Смотрят меню. Миа заказывает томатный суп и воду. Джек хочет бутерброд с сыром и апельсиновый сок. Официант приносит еду через десять минут. Они обсуждают уроки английского и планы на день. Джек платит за бутерброд, Миа за суп. Перед уходом благодарят официанта и решают вернуться на следующей неделе.",
  "questions": [
   {
    "prompt": "What does Mia order?",
    "answer": "Tomato soup",
    "options": [
     "Tomato soup",
     "A cheese sandwich",
     "Rice",
     "A pizza"
    ]
   },
   {
    "prompt": "What does Jack drink?",
    "answer": "Orange juice",
    "options": [
     "Orange juice",
     "Water",
     "Tea",
     "Milk"
    ]
   },
   {
    "prompt": "When does the waiter bring the food?",
    "answer": "After ten minutes",
    "options": [
     "After ten minutes",
     "After an hour",
     "At midnight",
     "After two minutes"
    ]
   }
  ]
 },
 {
  "id": "r-snow",
  "level": "A1",
  "title": "Снежный день",
  "en": "A snowy day",
  "theme": "nature",
  "text": "It is winter and snow covers the streets. Nina looks outside and sees children playing in the yard. She puts on a warm coat, boots, a hat and gloves. Her friend is waiting near the door. They go to the park and make a snowman. They use two small stones for its eyes and a carrot for its nose. After an hour they return home. Nina makes warm tea and her friend tells a funny story.",
  "ru": "Зима, снег покрывает улицы. Нина смотрит в окно и видит детей во дворе. Надевает тёплое пальто, сапоги, шапку и перчатки. Друг ждёт у двери. Они идут в парк и лепят снеговика. Два камня служат глазами, морковь — носом. Через час возвращаются домой. Нина готовит чай, а друг рассказывает смешную историю.",
  "questions": [
   {
    "prompt": "What season is it?",
    "answer": "Winter",
    "options": [
     "Winter",
     "Summer",
     "Spring",
     "Autumn"
    ]
   },
   {
    "prompt": "What is the snowman's nose?",
    "answer": "A carrot",
    "options": [
     "A carrot",
     "A stone",
     "An apple",
     "A leaf"
    ]
   },
   {
    "prompt": "What does Nina make at home?",
    "answer": "Tea",
    "options": [
     "Tea",
     "Soup",
     "Coffee",
     "Bread"
    ]
   }
  ]
 },
 {
  "id": "r-birthday",
  "level": "A1",
  "title": "День рождения",
  "en": "A birthday surprise",
  "theme": "home",
  "text": "It is Daniel's birthday today. His friends come to his house at three in the afternoon. They bring a small cake, colorful balloons and a card. Daniel is happy to see them. They listen to music, play board games and take photos together. His sister puts candles on the cake. After the party Daniel opens his card and reads the kind messages from his friends. He thanks everyone and helps his parents clean the living room.",
  "ru": "Сегодня день рождения Даниэля. Друзья приходят к нему в три часа дня. Приносят торт, разноцветные шары и открытку. Даниэль рад их видеть. Они слушают музыку, играют в настольные игры и фотографируются. Сестра ставит свечи на торт. После праздника Даниэль читает добрые пожелания друзей в открытке. Благодарит всех и помогает родителям убрать гостиную.",
  "questions": [
   {
    "prompt": "When do the friends arrive?",
    "answer": "At three",
    "options": [
     "At three",
     "At six",
     "At noon",
     "At nine"
    ]
   },
   {
    "prompt": "Who puts candles on the cake?",
    "answer": "His sister",
    "options": [
     "His sister",
     "His father",
     "His teacher",
     "His friend"
    ]
   },
   {
    "prompt": "What does Daniel read?",
    "answer": "A birthday card",
    "options": [
     "A birthday card",
     "A newspaper",
     "A textbook",
     "A menu"
    ]
   }
  ]
 },
 {
  "id": "r-hobby",
  "level": "A1",
  "title": "Новое хобби",
  "en": "A new hobby",
  "theme": "study",
  "text": "Oliver likes drawing pictures in his free time. He has a small sketchbook and three pencils. On Monday he draws a tree outside his window. On Wednesday he draws a cup on his desk. At the weekend he goes to a quiet place near the river and draws the houses on the other side. He does not always like his pictures, but he keeps them in his book. Every month he looks at his old drawings and sees his progress.",
  "ru": "Оливер любит рисовать в свободное время. У него маленький альбом и три карандаша. В понедельник рисует дерево за окном. В среду чашку на столе. В выходные идёт к реке и рисует дома на другом берегу. Ему не всегда нравятся рисунки, но он хранит их в альбоме. Каждый месяц смотрит старые работы и замечает прогресс.",
  "questions": [
   {
    "prompt": "What is Oliver's hobby?",
    "answer": "Drawing",
    "options": [
     "Drawing",
     "Dancing",
     "Swimming",
     "Singing"
    ]
   },
   {
    "prompt": "What does he draw on Wednesday?",
    "answer": "A cup",
    "options": [
     "A cup",
     "A tree",
     "A bird",
     "A car"
    ]
   },
   {
    "prompt": "How often does he review old drawings?",
    "answer": "Every month",
    "options": [
     "Every month",
     "Every hour",
     "Every year",
     "Never"
    ]
   }
  ]
 },
 {
  "id": "r-train",
  "level": "A2",
  "title": "Поездка на поезде",
  "en": "A train journey",
  "theme": "travel",
  "text": "Last month Sophie travelled by train to visit her cousin. She booked her ticket online and checked the departure time the night before. When she arrived at the station, she discovered that the train was delayed by twenty minutes. Instead of worrying, she bought a cup of tea and waited on the platform. During the journey she read a novel and watched the countryside through the window. Her cousin met her at the destination, and they walked to a nearby cafe. Sophie was glad that she had chosen the train.",
  "ru": "В прошлом месяце Софи поехала на поезде навестить двоюродную сестру. Забронировала билет онлайн и накануне проверила время отправления. На вокзале выяснилось, что поезд задерживается на двадцать минут. Вместо волнения она купила чай и подождала на платформе. В пути читала роман и смотрела в окно. Сестра встретила её на месте, и они пошли в кафе. Софи была рада, что выбрала поезд.",
  "questions": [
   {
    "prompt": "How long was the delay?",
    "answer": "Twenty minutes",
    "options": [
     "Twenty minutes",
     "Five minutes",
     "Two hours",
     "One day"
    ]
   },
   {
    "prompt": "What did Sophie read?",
    "answer": "A novel",
    "options": [
     "A novel",
     "A menu",
     "A letter",
     "A map"
    ]
   },
   {
    "prompt": "Who met her?",
    "answer": "Her cousin",
    "options": [
     "Her cousin",
     "Her teacher",
     "Her colleague",
     "Her father"
    ]
   }
  ]
 },
 {
  "id": "r-project",
  "level": "A2",
  "title": "Учебный проект",
  "en": "A college project",
  "theme": "study",
  "text": "Our class recently started a project about local history. We divided the work into three parts: finding information, taking photographs and preparing a presentation. I was responsible for collecting photographs, while my friend wrote descriptions of the places we visited. At first we had difficulty organizing our files, so we created a shared folder with clear names. We met twice a week to discuss our progress. By the end of the month, we had completed the presentation. Our teacher liked the clear structure.",
  "ru": "Недавно класс начал проект о местной истории. Разделили работу на поиск информации, фотографирование и подготовку презентации. Я отвечал за фотографии, друг писал описания посещённых мест. Сначала было трудно организовать файлы, поэтому создали общую папку с понятными названиями. Дважды в неделю встречались для обсуждения прогресса. К концу месяца презентация была готова. Учителю понравилась структура.",
  "questions": [
   {
    "prompt": "What was the project about?",
    "answer": "Local history",
    "options": [
     "Local history",
     "Space travel",
     "English grammar",
     "Cooking"
    ]
   },
   {
    "prompt": "What did the narrator collect?",
    "answer": "Photographs",
    "options": [
     "Photographs",
     "Tickets",
     "Books",
     "Money"
    ]
   },
   {
    "prompt": "How often did the group meet?",
    "answer": "Twice a week",
    "options": [
     "Twice a week",
     "Every morning",
     "Once a month",
     "Never"
    ]
   }
  ]
 },
 {
  "id": "r-hotel",
  "level": "A2",
  "title": "В гостинице",
  "en": "A hotel stay",
  "theme": "travel",
  "text": "When Alex arrived at his hotel, he showed his booking confirmation to the receptionist. He had reserved a single room for three nights. The receptionist explained that breakfast was served between seven and ten in the morning. Alex asked for a city map because he wanted to explore the area on foot. His room was comfortable and had a desk where he could work. Later he noticed that the lamp was not working. He reported the problem politely, and a member of staff replaced it.",
  "ru": "Когда Алекс приехал в отель, показал администратору подтверждение бронирования. Он забронировал одноместный номер на три ночи. Администратор объяснил, что завтрак с семи до десяти. Алекс попросил карту города, чтобы исследовать район пешком. В удобном номере был стол для работы. Позже заметил, что лампа не работает. Вежливо сообщил о проблеме, сотрудник заменил лампу.",
  "questions": [
   {
    "prompt": "How many nights had Alex booked?",
    "answer": "Three",
    "options": [
     "Three",
     "Two",
     "Five",
     "Seven"
    ]
   },
   {
    "prompt": "Why did he ask for a map?",
    "answer": "To explore on foot",
    "options": [
     "To explore on foot",
     "To find his passport",
     "To book another room",
     "To buy breakfast"
    ]
   },
   {
    "prompt": "What was not working?",
    "answer": "The lamp",
    "options": [
     "The lamp",
     "The door",
     "The shower",
     "The television"
    ]
   }
  ]
 },
 {
  "id": "r-online",
  "level": "A2",
  "title": "Онлайн-обучение",
  "en": "Studying online",
  "theme": "study",
  "text": "During a busy semester, Ella decided to study English online. She created a simple timetable and chose short lessons that she could finish between classes. At first she tried to learn too many new words at once, but soon noticed that she forgot many of them. She changed her method: she studied fewer words and reviewed them regularly. She also listened to short recordings and wrote example sentences. After several weeks, she could understand more messages in her online course. Her progress was gradual, but the new routine was easier to maintain.",
  "ru": "Во время напряжённого семестра Элла решила учить английский онлайн. Составила расписание и выбрала короткие уроки между занятиями. Сначала пыталась учить слишком много новых слов и заметила, что многие забывает. Изменила метод: стала учить меньше и регулярно повторять. Слушала записи и писала примеры предложений. Через несколько недель понимала больше сообщений в курсе. Прогресс был постепенным, но новый режим легче соблюдать.",
  "questions": [
   {
    "prompt": "What did Ella create?",
    "answer": "A timetable",
    "options": [
     "A timetable",
     "A video game",
     "A restaurant menu",
     "A travel map"
    ]
   },
   {
    "prompt": "Why did she change her method?",
    "answer": "She forgot many words",
    "options": [
     "She forgot many words",
     "She lost her computer",
     "She finished the course",
     "She moved abroad"
    ]
   },
   {
    "prompt": "What did she write?",
    "answer": "Example sentences",
    "options": [
     "Example sentences",
     "Shopping lists",
     "Train tickets",
     "Letters to a hotel"
    ]
   }
  ]
 },
 {
  "id": "r-interview",
  "level": "A2",
  "title": "Собеседование",
  "en": "A job interview",
  "theme": "work",
  "text": "Max applied for a part-time job at a local bookstore. Before the interview, he read about the shop and prepared answers to common questions. He arrived ten minutes early and brought a copy of his resume. The manager asked about his experience, his availability and his favorite books. Max explained that he was a student and could work on weekends. He also asked how new employees were trained. After the interview, he thanked the manager for her time. Two days later, he received an email inviting him to a trial shift.",
  "ru": "Макс подал заявку на работу с частичной занятостью в книжном магазине. Перед собеседованием прочитал о магазине и подготовил ответы на частые вопросы. Пришёл на десять минут раньше и принёс резюме. Менеджер спросила об опыте, свободном времени и любимых книгах. Макс объяснил, что учится и может работать в выходные. Спросил об обучении новых сотрудников. Поблагодарил менеджера. Через два дня получил письмо с приглашением на пробную смену.",
  "questions": [
   {
    "prompt": "Where did Max apply?",
    "answer": "A bookstore",
    "options": [
     "A bookstore",
     "A hotel",
     "A hospital",
     "A bakery"
    ]
   },
   {
    "prompt": "When could he work?",
    "answer": "On weekends",
    "options": [
     "On weekends",
     "Only Mondays",
     "Every night",
     "Only in summer"
    ]
   },
   {
    "prompt": "What happened two days later?",
    "answer": "He was invited to a trial shift",
    "options": [
     "He was invited to a trial shift",
     "He bought a book",
     "He missed the interview",
     "He started college"
    ]
   }
  ]
 },
 {
  "id": "r-museum",
  "level": "A2",
  "title": "Посещение музея",
  "en": "A museum visit",
  "theme": "study",
  "text": "Our group visited a small science museum on Friday. A guide explained how different machines had changed everyday life. We saw early telephones, old cameras and a model of a steam engine. One room contained interactive exhibits, where visitors could try simple experiments. I enjoyed the section about electricity because the explanations were easy to follow. We spent almost two hours inside and then bought postcards in the gift shop. On the way home, we discussed which exhibits had been the most interesting.",
  "ru": "В пятницу группа посетила музей науки. Экскурсовод объяснил, как машины изменили повседневную жизнь. Мы увидели первые телефоны, старые фотоаппараты и модель парового двигателя. В одной комнате были интерактивные экспонаты с простыми экспериментами. Мне понравился раздел об электричестве из-за понятных объяснений. Провели внутри почти два часа, купили открытки. По дороге домой обсуждали самые интересные экспонаты.",
  "questions": [
   {
    "prompt": "What kind of museum was it?",
    "answer": "A science museum",
    "options": [
     "A science museum",
     "An art gallery",
     "A sports museum",
     "A music school"
    ]
   },
   {
    "prompt": "Which section did the narrator like?",
    "answer": "Electricity",
    "options": [
     "Electricity",
     "Cooking",
     "Painting",
     "Gardening"
    ]
   },
   {
    "prompt": "What did they buy?",
    "answer": "Postcards",
    "options": [
     "Postcards",
     "Cameras",
     "Phones",
     "Train tickets"
    ]
   }
  ]
 },
 {
  "id": "r-repair",
  "level": "A2",
  "title": "Проблема с компьютером",
  "en": "A computer problem",
  "theme": "work",
  "text": "Julia was preparing a presentation when her computer suddenly stopped responding. She waited for a minute, but the program did not recover. Fortunately, she had saved a copy of the file earlier that day. She restarted the computer and opened the document again. Only a few sentences were missing. After finishing the presentation, she created a backup on an external drive. She also enabled automatic saving in her writing program. The incident taught her a useful lesson: regular backups can prevent a small technical problem from becoming a serious inconvenience.",
  "ru": "Юлия готовила презентацию, когда компьютер перестал отвечать. Подождала минуту, но программа не восстановилась. К счастью, ранее сохранила копию файла. Перезагрузила компьютер и открыла документ. Отсутствовало несколько предложений. Закончив презентацию, сделала резервную копию на внешнем накопителе. Включила автосохранение. Случай научил её, что резервные копии помогают избежать серьёзных неудобств.",
  "questions": [
   {
    "prompt": "What stopped responding?",
    "answer": "Her computer",
    "options": [
     "Her computer",
     "Her telephone",
     "Her printer",
     "Her television"
    ]
   },
   {
    "prompt": "Why was most of her work safe?",
    "answer": "She had saved a copy",
    "options": [
     "She had saved a copy",
     "She had printed everything",
     "A friend wrote it",
     "She had no files"
    ]
   },
   {
    "prompt": "What did she enable?",
    "answer": "Automatic saving",
    "options": [
     "Automatic saving",
     "A game",
     "A new password",
     "A camera"
    ]
   }
  ]
 },
 {
  "id": "r-event",
  "level": "A2",
  "title": "Обмен книгами",
  "en": "A book exchange",
  "theme": "study",
  "text": "A group of students decided to organize a small book exchange at their college. They asked the administration for permission to use a classroom after lessons. Each student brought books that they no longer needed. Volunteers prepared signs, arranged the tables and explained the rules to visitors. People could choose a book and leave another one in return. At first only a few people came, but the room became busy later in the afternoon. By the end of the event, many books had found new readers. The students planned to repeat the exchange next month.",
  "ru": "Студенты решили организовать обмен книгами в колледже. Попросили разрешения использовать аудиторию после занятий. Каждый принёс ненужные книги. Волонтёры подготовили таблички, расставили столы и объяснили правила. Можно было выбрать книгу и оставить другую взамен. Сначала пришло мало людей, но позже аудитория заполнилась. Многие книги нашли читателей. Студенты запланировали повторить обмен в следующем месяце.",
  "questions": [
   {
    "prompt": "What did students organize?",
    "answer": "A book exchange",
    "options": [
     "A book exchange",
     "A football match",
     "A concert",
     "A language exam"
    ]
   },
   {
    "prompt": "Where did it take place?",
    "answer": "In a classroom",
    "options": [
     "In a classroom",
     "At a train station",
     "In a park",
     "At a cafe"
    ]
   },
   {
    "prompt": "When did they plan the next exchange?",
    "answer": "Next month",
    "options": [
     "Next month",
     "Tomorrow morning",
     "Next year",
     "Never"
    ]
   }
  ]
 },
 {
  "id": "r-trip",
  "level": "A2",
  "title": "Поездка на выходные",
  "en": "A weekend trip",
  "theme": "travel",
  "text": "My friends and I wanted to spend a weekend in a nearby town. We compared train times and accommodation prices before making a decision. We chose a small guesthouse close to the town center, so we would not need public transport very often. On Saturday we explored the market, visited a historic building and tried a local dish. The weather changed suddenly in the afternoon, so we spent an hour in a cafe while it rained. On Sunday we packed our bags and returned home. The trip was simple, affordable and enjoyable.",
  "ru": "Мы с друзьями хотели провести выходные в соседнем городе. Сравнили расписание поездов и цены на жильё. Выбрали гостевой дом недалеко от центра, чтобы реже пользоваться транспортом. В субботу посетили рынок, историческое здание и попробовали местное блюдо. После обеда погода изменилась, поэтому час провели в кафе, пока шёл дождь. В воскресенье собрали вещи и вернулись домой. Поездка была простой, недорогой и приятной.",
  "questions": [
   {
    "prompt": "What did they compare?",
    "answer": "Train times and prices",
    "options": [
     "Train times and prices",
     "School subjects",
     "Phone models",
     "Recipes"
    ]
   },
   {
    "prompt": "Why did they choose a central guesthouse?",
    "answer": "To use transport less",
    "options": [
     "To use transport less",
     "To go swimming",
     "To visit an airport",
     "To buy a car"
    ]
   },
   {
    "prompt": "Where did they wait during the rain?",
    "answer": "In a cafe",
    "options": [
     "In a cafe",
     "In a museum",
     "At home",
     "On a train"
    ]
   }
  ]
 },
 {
  "id": "r-garden",
  "level": "A2",
  "title": "Сад для соседей",
  "en": "Helping the community",
  "theme": "nature",
  "text": "Several neighbors wanted to improve the small garden between their buildings. They met on Saturday morning and agreed on a plan. Some people collected rubbish, while others planted flowers in empty containers. A local shop donated a few bags of soil. The children helped make colorful signs with the names of the plants. Everyone brought their own gloves and worked together for two hours. When the work was finished, they sat on a bench and talked about future ideas. They agreed to look after the garden together.",
  "ru": "Несколько соседей захотели улучшить сад между домами. Встретились в субботу утром и согласовали план. Одни собирали мусор, другие сажали цветы. Местный магазин пожертвовал мешки земли. Дети сделали цветные таблички с названиями растений. Все принесли перчатки и работали два часа. Затем сели на скамейку и обсудили будущие идеи. Договорились вместе ухаживать за садом.",
  "questions": [
   {
    "prompt": "What did they improve?",
    "answer": "A garden",
    "options": [
     "A garden",
     "A computer room",
     "A railway station",
     "A hotel"
    ]
   },
   {
    "prompt": "What did the shop donate?",
    "answer": "Soil",
    "options": [
     "Soil",
     "Books",
     "Chairs",
     "Tickets"
    ]
   },
   {
    "prompt": "How long did they work?",
    "answer": "Two hours",
    "options": [
     "Two hours",
     "One minute",
     "All night",
     "Three days"
    ]
   }
  ]
 },
 {
  "id": "r-recipe",
  "level": "A2",
  "title": "Новый рецепт",
  "en": "Trying a new recipe",
  "theme": "food",
  "text": "Last Sunday Sam decided to cook a vegetable soup for his family. He found a recipe, checked the ingredients and made a shopping list. At the market he bought carrots, onions, potatoes and tomatoes. At home he washed the vegetables and cut them into small pieces. He followed the recipe carefully, but added a little extra water because the soup seemed too thick. When the meal was ready, his family tasted it and suggested adding fresh herbs next time. Sam wrote down their advice and saved the recipe in his notebook.",
  "ru": "В воскресенье Сэм решил приготовить овощной суп для семьи. Нашёл рецепт, проверил ингредиенты и составил список. На рынке купил морковь, лук, картофель и помидоры. Дома вымыл овощи и нарезал. Следовал рецепту, но добавил немного воды, поскольку суп был густым. Семья попробовала суп и предложила в следующий раз добавить зелень. Сэм записал совет и сохранил рецепт в тетради.",
  "questions": [
   {
    "prompt": "What did Sam cook?",
    "answer": "Vegetable soup",
    "options": [
     "Vegetable soup",
     "Pancakes",
     "A cake",
     "Fried rice"
    ]
   },
   {
    "prompt": "Why did he add water?",
    "answer": "The soup was too thick",
    "options": [
     "The soup was too thick",
     "It was too cold",
     "He lost the recipe",
     "He had no vegetables"
    ]
   },
   {
    "prompt": "What did his family suggest?",
    "answer": "Fresh herbs",
    "options": [
     "Fresh herbs",
     "More sugar",
     "More bread",
     "Cold milk"
    ]
   }
  ]
 },
 {
  "id": "r-language",
  "level": "A2",
  "title": "Разговор на английском",
  "en": "A language exchange",
  "theme": "study",
  "text": "I recently joined a language exchange at our college. At the first meeting, I felt nervous because I was not used to speaking English with other students. We worked in pairs and asked simple questions about our interests. My partner was patient and helped me find the words I needed. When we made mistakes, we corrected them kindly and continued the conversation. Afterwards I wrote down three expressions that I wanted to remember. I did not speak perfectly, but I enjoyed the activity and decided to attend the next meeting.",
  "ru": "Недавно я присоединился к языковому обмену в колледже. На первой встрече нервничал, поскольку не привык говорить по-английски с другими студентами. Работали в парах и задавали простые вопросы об интересах. Собеседник был терпелив и помогал находить слова. Ошибки исправляли доброжелательно и продолжали разговор. Потом записал три выражения для запоминания. Говорил не идеально, но занятие понравилось, и я решил прийти снова.",
  "questions": [
   {
    "prompt": "How did students work?",
    "answer": "In pairs",
    "options": [
     "In pairs",
     "Alone",
     "In silence",
     "In teams of ten"
    ]
   },
   {
    "prompt": "How did they correct mistakes?",
    "answer": "Kindly",
    "options": [
     "Kindly",
     "Angrily",
     "Never",
     "Only in writing"
    ]
   },
   {
    "prompt": "How many expressions did the narrator write down?",
    "answer": "Three",
    "options": [
     "Three",
     "One",
     "Ten",
     "Five"
    ]
   }
  ]
 }
];
const byId=id=>lessons.find(x=>x.id===id);
function best(old,current){const safe=n=>Number.isInteger(n)?Math.max(0,Math.min(3,n)):0;return Math.max(safe(old),safe(current));}
function clean(data){const out={};for(const u of lessons)if(data&&Object.prototype.hasOwnProperty.call(data,u.id))out[u.id]=best(0,data[u.id]);return out;}
function questions(id,shuffle){const u=byId(id);return u?shuffle(u.questions.map(q=>({...q,options:shuffle(q.options)}))):[];}
const api={lessons,byId,best,clean,questions};if(typeof module!=='undefined')module.exports=api;else root.EnglishReading=api;
})(typeof globalThis!=='undefined'?globalThis:this);
