(function(root){
const extras=[
 {
  "id": "numbers",
  "title": "Числа и количество",
  "en": "Numbers",
  "level": "A1",
  "num": "07",
  "words": [
   {
    "en": "One",
    "ru": "Один",
    "example": "I have one pen."
   },
   {
    "en": "Two",
    "ru": "Два",
    "example": "We need two cups."
   },
   {
    "en": "Three",
    "ru": "Три",
    "example": "There are three books."
   },
   {
    "en": "Five",
    "ru": "Пять",
    "example": "I have five friends."
   },
   {
    "en": "Ten",
    "ru": "Десять",
    "example": "It costs ten dollars."
   },
   {
    "en": "Hundred",
    "ru": "Сто",
    "example": "There are a hundred pages."
   },
   {
    "en": "Many",
    "ru": "Много",
    "example": "Many people live here."
   },
   {
    "en": "Few",
    "ru": "Мало",
    "example": "Few shops are open."
   },
   {
    "en": "More",
    "ru": "Больше",
    "example": "I need more time."
   },
   {
    "en": "Less",
    "ru": "Меньше",
    "example": "Use less sugar."
   }
  ]
 },
 {
  "id": "time",
  "title": "Время и календарь",
  "en": "Time and dates",
  "level": "A1",
  "num": "08",
  "words": [
   {
    "en": "Today",
    "ru": "Сегодня",
    "example": "Today is Monday."
   },
   {
    "en": "Tomorrow",
    "ru": "Завтра",
    "example": "See you tomorrow."
   },
   {
    "en": "Yesterday",
    "ru": "Вчера",
    "example": "I was busy yesterday."
   },
   {
    "en": "Morning",
    "ru": "Утро",
    "example": "I study in the morning."
   },
   {
    "en": "Evening",
    "ru": "Вечер",
    "example": "We meet in the evening."
   },
   {
    "en": "Week",
    "ru": "Неделя",
    "example": "I work every week."
   },
   {
    "en": "Month",
    "ru": "Месяц",
    "example": "This month is cold."
   },
   {
    "en": "Year",
    "ru": "Год",
    "example": "Happy New Year!"
   },
   {
    "en": "Hour",
    "ru": "Час",
    "example": "It takes an hour."
   },
   {
    "en": "Minute",
    "ru": "Минута",
    "example": "Wait a minute."
   }
  ]
 },
 {
  "id": "colors",
  "title": "Цвета и формы",
  "en": "Colors and shapes",
  "level": "A1",
  "num": "09",
  "words": [
   {
    "en": "Red",
    "ru": "Красный",
    "example": "The bag is red."
   },
   {
    "en": "Blue",
    "ru": "Синий",
    "example": "The sky is blue."
   },
   {
    "en": "Green",
    "ru": "Зелёный",
    "example": "The grass is green."
   },
   {
    "en": "Yellow",
    "ru": "Жёлтый",
    "example": "I have a yellow shirt."
   },
   {
    "en": "Black",
    "ru": "Чёрный",
    "example": "My shoes are black."
   },
   {
    "en": "White",
    "ru": "Белый",
    "example": "The wall is white."
   },
   {
    "en": "Orange",
    "ru": "Оранжевый",
    "example": "The box is orange."
   },
   {
    "en": "Circle",
    "ru": "Круг",
    "example": "Draw a circle."
   },
   {
    "en": "Square",
    "ru": "Квадрат",
    "example": "This is a square."
   },
   {
    "en": "Triangle",
    "ru": "Треугольник",
    "example": "Draw a triangle."
   }
  ]
 },
 {
  "id": "home",
  "title": "Дом и мебель",
  "en": "Home and furniture",
  "level": "A1",
  "num": "10",
  "words": [
   {
    "en": "Room",
    "ru": "Комната",
    "example": "This room is small."
   },
   {
    "en": "Door",
    "ru": "Дверь",
    "example": "Close the door."
   },
   {
    "en": "Window",
    "ru": "Окно",
    "example": "Open the window."
   },
   {
    "en": "Table",
    "ru": "Стол",
    "example": "The book is on the table."
   },
   {
    "en": "Chair",
    "ru": "Стул",
    "example": "Sit on the chair."
   },
   {
    "en": "Bed",
    "ru": "Кровать",
    "example": "My bed is comfortable."
   },
   {
    "en": "Kitchen",
    "ru": "Кухня",
    "example": "I cook in the kitchen."
   },
   {
    "en": "Bathroom",
    "ru": "Ванная",
    "example": "The bathroom is upstairs."
   },
   {
    "en": "Floor",
    "ru": "Пол",
    "example": "The floor is clean."
   },
   {
    "en": "Garden",
    "ru": "Сад",
    "example": "We have a garden."
   }
  ]
 },
 {
  "id": "clothes",
  "title": "Одежда",
  "en": "Clothes",
  "level": "A1",
  "num": "11",
  "words": [
   {
    "en": "Shirt",
    "ru": "Рубашка",
    "example": "I wear a blue shirt."
   },
   {
    "en": "T-shirt",
    "ru": "Футболка",
    "example": "This T-shirt is new."
   },
   {
    "en": "Trousers",
    "ru": "Брюки",
    "example": "These trousers are black."
   },
   {
    "en": "Dress",
    "ru": "Платье",
    "example": "The dress is green."
   },
   {
    "en": "Coat",
    "ru": "Пальто",
    "example": "Put on your coat."
   },
   {
    "en": "Shoes",
    "ru": "Туфли",
    "example": "My shoes are comfortable."
   },
   {
    "en": "Socks",
    "ru": "Носки",
    "example": "I need clean socks."
   },
   {
    "en": "Hat",
    "ru": "Шляпа",
    "example": "He wears a hat."
   },
   {
    "en": "Jacket",
    "ru": "Куртка",
    "example": "Take your jacket."
   },
   {
    "en": "Scarf",
    "ru": "Шарф",
    "example": "She has a warm scarf."
   }
  ]
 },
 {
  "id": "weather",
  "title": "Погода и природа",
  "en": "Weather and nature",
  "level": "A1",
  "num": "12",
  "words": [
   {
    "en": "Sun",
    "ru": "Солнце",
    "example": "The sun is shining."
   },
   {
    "en": "Rain",
    "ru": "Дождь",
    "example": "I like the rain."
   },
   {
    "en": "Snow",
    "ru": "Снег",
    "example": "There is snow outside."
   },
   {
    "en": "Wind",
    "ru": "Ветер",
    "example": "The wind is cold."
   },
   {
    "en": "Cloud",
    "ru": "Облако",
    "example": "Look at that cloud."
   },
   {
    "en": "Hot",
    "ru": "Жаркий",
    "example": "It is hot today."
   },
   {
    "en": "Cold",
    "ru": "Холодный",
    "example": "The water is cold."
   },
   {
    "en": "Tree",
    "ru": "Дерево",
    "example": "There is a tall tree."
   },
   {
    "en": "River",
    "ru": "Река",
    "example": "We live near a river."
   },
   {
    "en": "Mountain",
    "ru": "Гора",
    "example": "The mountain is high."
   }
  ]
 },
 {
  "id": "animals",
  "title": "Животные",
  "en": "Animals",
  "level": "A1",
  "num": "13",
  "words": [
   {
    "en": "Cat",
    "ru": "Кошка",
    "example": "My cat is sleeping."
   },
   {
    "en": "Dog",
    "ru": "Собака",
    "example": "The dog likes to play."
   },
   {
    "en": "Bird",
    "ru": "Птица",
    "example": "A bird is singing."
   },
   {
    "en": "Fish",
    "ru": "Рыба",
    "example": "The fish is small."
   },
   {
    "en": "Horse",
    "ru": "Лошадь",
    "example": "The horse runs fast."
   },
   {
    "en": "Cow",
    "ru": "Корова",
    "example": "The cow eats grass."
   },
   {
    "en": "Rabbit",
    "ru": "Кролик",
    "example": "The rabbit has long ears."
   },
   {
    "en": "Bear",
    "ru": "Медведь",
    "example": "A bear lives in the forest."
   },
   {
    "en": "Duck",
    "ru": "Утка",
    "example": "The duck swims."
   },
   {
    "en": "Sheep",
    "ru": "Овца",
    "example": "The sheep is white."
   }
  ]
 },
 {
  "id": "school",
  "title": "Учёба",
  "en": "Education",
  "level": "A1",
  "num": "14",
  "words": [
   {
    "en": "Book",
    "ru": "Книга",
    "example": "Open your book."
   },
   {
    "en": "Pen",
    "ru": "Ручка",
    "example": "I write with a pen."
   },
   {
    "en": "Pencil",
    "ru": "Карандаш",
    "example": "Draw with a pencil."
   },
   {
    "en": "Teacher",
    "ru": "Учитель",
    "example": "My teacher is kind."
   },
   {
    "en": "Student",
    "ru": "Студент",
    "example": "I am a student."
   },
   {
    "en": "Lesson",
    "ru": "Урок",
    "example": "The lesson starts now."
   },
   {
    "en": "Question",
    "ru": "Вопрос",
    "example": "I have a question."
   },
   {
    "en": "Answer",
    "ru": "Ответ",
    "example": "Write your answer."
   },
   {
    "en": "Homework",
    "ru": "Домашнее задание",
    "example": "I do my homework."
   },
   {
    "en": "Classroom",
    "ru": "Класс",
    "example": "We are in the classroom."
   }
  ]
 },
 {
  "id": "hobbies",
  "title": "Хобби и отдых",
  "en": "Hobbies",
  "level": "A1",
  "num": "15",
  "words": [
   {
    "en": "Music",
    "ru": "Музыка",
    "example": "I listen to music."
   },
   {
    "en": "Movie",
    "ru": "Фильм",
    "example": "We watch a movie."
   },
   {
    "en": "Game",
    "ru": "Игра",
    "example": "This game is fun."
   },
   {
    "en": "Sport",
    "ru": "Спорт",
    "example": "I like sport."
   },
   {
    "en": "Draw",
    "ru": "Рисовать",
    "example": "I draw pictures."
   },
   {
    "en": "Dance",
    "ru": "Танцевать",
    "example": "They like to dance."
   },
   {
    "en": "Sing",
    "ru": "Петь",
    "example": "We sing together."
   },
   {
    "en": "Swim",
    "ru": "Плавать",
    "example": "I swim in summer."
   },
   {
    "en": "Travel",
    "ru": "Путешествовать",
    "example": "I want to travel."
   },
   {
    "en": "Photo",
    "ru": "Фотография",
    "example": "Take a photo."
   }
  ]
 },
 {
  "id": "shopping",
  "title": "Покупки",
  "en": "Shopping",
  "level": "A1",
  "num": "16",
  "words": [
   {
    "en": "Price",
    "ru": "Цена",
    "example": "What is the price?"
   },
   {
    "en": "Money",
    "ru": "Деньги",
    "example": "I have some money."
   },
   {
    "en": "Cash",
    "ru": "Наличные",
    "example": "Can I pay in cash?"
   },
   {
    "en": "Card",
    "ru": "Карта",
    "example": "I pay by card."
   },
   {
    "en": "Cheap",
    "ru": "Дешёвый",
    "example": "This shirt is cheap."
   },
   {
    "en": "Expensive",
    "ru": "Дорогой",
    "example": "The phone is expensive."
   },
   {
    "en": "Buy",
    "ru": "Покупать",
    "example": "I want to buy bread."
   },
   {
    "en": "Sell",
    "ru": "Продавать",
    "example": "They sell fruit."
   },
   {
    "en": "Size",
    "ru": "Размер",
    "example": "What size do you need?"
   },
   {
    "en": "Receipt",
    "ru": "Чек",
    "example": "Keep the receipt."
   }
  ]
 },
 {
  "id": "travel",
  "title": "Путешествия",
  "en": "Travel",
  "level": "A2",
  "num": "17",
  "words": [
   {
    "en": "Ticket",
    "ru": "Билет",
    "example": "I bought a train ticket."
   },
   {
    "en": "Airport",
    "ru": "Аэропорт",
    "example": "We arrived at the airport."
   },
   {
    "en": "Luggage",
    "ru": "Багаж",
    "example": "My luggage is heavy."
   },
   {
    "en": "Passport",
    "ru": "Паспорт",
    "example": "Here is my passport."
   },
   {
    "en": "Journey",
    "ru": "Поездка",
    "example": "It was a long journey."
   },
   {
    "en": "Hotel",
    "ru": "Отель",
    "example": "We stayed at a hotel."
   },
   {
    "en": "Booking",
    "ru": "Бронирование",
    "example": "I checked my booking."
   },
   {
    "en": "Departure",
    "ru": "Отправление",
    "example": "Check the departure time."
   },
   {
    "en": "Arrival",
    "ru": "Прибытие",
    "example": "The arrival is at noon."
   },
   {
    "en": "Map",
    "ru": "Карта",
    "example": "Look at the map."
   }
  ]
 },
 {
  "id": "directions",
  "title": "Маршруты и транспорт",
  "en": "Directions",
  "level": "A2",
  "num": "18",
  "words": [
   {
    "en": "Turn",
    "ru": "Поворачивать",
    "example": "Turn right at the corner."
   },
   {
    "en": "Straight",
    "ru": "Прямо",
    "example": "Go straight ahead."
   },
   {
    "en": "Across",
    "ru": "Через",
    "example": "Walk across the street."
   },
   {
    "en": "Behind",
    "ru": "Позади",
    "example": "The park is behind the school."
   },
   {
    "en": "Between",
    "ru": "Между",
    "example": "The shop is between two cafes."
   },
   {
    "en": "Crossing",
    "ru": "Переход",
    "example": "Use the pedestrian crossing."
   },
   {
    "en": "Platform",
    "ru": "Платформа",
    "example": "The train leaves from platform two."
   },
   {
    "en": "Traffic",
    "ru": "Дорожное движение",
    "example": "There is heavy traffic today."
   },
   {
    "en": "Entrance",
    "ru": "Вход",
    "example": "Meet me at the entrance."
   },
   {
    "en": "Exit",
    "ru": "Выход",
    "example": "Where is the exit?"
   }
  ]
 },
 {
  "id": "work",
  "title": "Работа и профессии",
  "en": "Work",
  "level": "A2",
  "num": "19",
  "words": [
   {
    "en": "Job",
    "ru": "Работа",
    "example": "She has a new job."
   },
   {
    "en": "Office",
    "ru": "Офис",
    "example": "He works in an office."
   },
   {
    "en": "Meeting",
    "ru": "Встреча",
    "example": "We have a meeting at ten."
   },
   {
    "en": "Manager",
    "ru": "Менеджер",
    "example": "Ask the manager for help."
   },
   {
    "en": "Colleague",
    "ru": "Коллега",
    "example": "My colleague is friendly."
   },
   {
    "en": "Schedule",
    "ru": "Расписание",
    "example": "Check your schedule."
   },
   {
    "en": "Task",
    "ru": "Задача",
    "example": "I finished the task."
   },
   {
    "en": "Salary",
    "ru": "Зарплата",
    "example": "The salary is paid monthly."
   },
   {
    "en": "Experience",
    "ru": "Опыт",
    "example": "I have some work experience."
   },
   {
    "en": "Interview",
    "ru": "Собеседование",
    "example": "My interview is tomorrow."
   }
  ]
 },
 {
  "id": "communication",
  "title": "Общение",
  "en": "Communication",
  "level": "A2",
  "num": "20",
  "words": [
   {
    "en": "Message",
    "ru": "Сообщение",
    "example": "I sent a message."
   },
   {
    "en": "Reply",
    "ru": "Отвечать",
    "example": "Please reply to my email."
   },
   {
    "en": "Explain",
    "ru": "Объяснять",
    "example": "Can you explain this?"
   },
   {
    "en": "Agree",
    "ru": "Соглашаться",
    "example": "I agree with you."
   },
   {
    "en": "Invite",
    "ru": "Приглашать",
    "example": "We invited our friends."
   },
   {
    "en": "Discuss",
    "ru": "Обсуждать",
    "example": "Let's discuss the plan."
   },
   {
    "en": "Advice",
    "ru": "Совет",
    "example": "Thank you for your advice."
   },
   {
    "en": "Opinion",
    "ru": "Мнение",
    "example": "What is your opinion?"
   },
   {
    "en": "Understand",
    "ru": "Понимать",
    "example": "I understand the problem."
   },
   {
    "en": "Remember",
    "ru": "Помнить",
    "example": "Remember my name."
   }
  ]
 },
 {
  "id": "feelings",
  "title": "Эмоции и состояния",
  "en": "Feelings",
  "level": "A2",
  "num": "21",
  "words": [
   {
    "en": "Happy",
    "ru": "Счастливый",
    "example": "I feel happy today."
   },
   {
    "en": "Sad",
    "ru": "Грустный",
    "example": "She looks sad."
   },
   {
    "en": "Tired",
    "ru": "Уставший",
    "example": "I am tired after work."
   },
   {
    "en": "Excited",
    "ru": "Взволнованный",
    "example": "We are excited about the trip."
   },
   {
    "en": "Worried",
    "ru": "Обеспокоенный",
    "example": "He is worried about the test."
   },
   {
    "en": "Calm",
    "ru": "Спокойный",
    "example": "Try to stay calm."
   },
   {
    "en": "Surprised",
    "ru": "Удивлённый",
    "example": "I was surprised by the news."
   },
   {
    "en": "Proud",
    "ru": "Гордый",
    "example": "She is proud of her work."
   },
   {
    "en": "Bored",
    "ru": "Скучающий",
    "example": "I feel bored at home."
   },
   {
    "en": "Confused",
    "ru": "Растерянный",
    "example": "I am confused by the instructions."
   }
  ]
 },
 {
  "id": "health",
  "title": "Здоровье",
  "en": "Health",
  "level": "A2",
  "num": "22",
  "words": [
   {
    "en": "Doctor",
    "ru": "Врач",
    "example": "I need to see a doctor."
   },
   {
    "en": "Appointment",
    "ru": "Запись на приём",
    "example": "I have an appointment today."
   },
   {
    "en": "Headache",
    "ru": "Головная боль",
    "example": "I have a headache."
   },
   {
    "en": "Rest",
    "ru": "Отдых",
    "example": "You need some rest."
   },
   {
    "en": "Healthy",
    "ru": "Здоровый",
    "example": "We try to stay healthy."
   },
   {
    "en": "Medicine",
    "ru": "Лекарство",
    "example": "Ask your doctor about medicine."
   },
   {
    "en": "Temperature",
    "ru": "Температура",
    "example": "The nurse checked my temperature."
   },
   {
    "en": "Exercise",
    "ru": "Физические упражнения",
    "example": "Walking is good exercise."
   },
   {
    "en": "Feel",
    "ru": "Чувствовать",
    "example": "I feel better today."
   },
   {
    "en": "Help",
    "ru": "Помощь",
    "example": "Please ask for help."
   }
  ]
 },
 {
  "id": "internet",
  "title": "Интернет и технологии",
  "en": "Internet",
  "level": "A2",
  "num": "23",
  "words": [
   {
    "en": "Website",
    "ru": "Веб-сайт",
    "example": "I visit the website every day."
   },
   {
    "en": "Browser",
    "ru": "Браузер",
    "example": "Open your browser."
   },
   {
    "en": "Download",
    "ru": "Скачивать",
    "example": "Download the document."
   },
   {
    "en": "Upload",
    "ru": "Загружать",
    "example": "Upload your homework."
   },
   {
    "en": "Account",
    "ru": "Учётная запись",
    "example": "Create an account."
   },
   {
    "en": "Search",
    "ru": "Искать",
    "example": "Search for the information."
   },
   {
    "en": "Device",
    "ru": "Устройство",
    "example": "Connect your device."
   },
   {
    "en": "Update",
    "ru": "Обновление",
    "example": "The app has a new update."
   },
   {
    "en": "Settings",
    "ru": "Настройки",
    "example": "Open the settings menu."
   },
   {
    "en": "Connection",
    "ru": "Соединение",
    "example": "Check the internet connection."
   }
  ]
 },
 {
  "id": "plans",
  "title": "Планы и цели",
  "en": "Plans and goals",
  "level": "A2",
  "num": "24",
  "words": [
   {
    "en": "Plan",
    "ru": "План",
    "example": "We have a plan for tomorrow."
   },
   {
    "en": "Goal",
    "ru": "Цель",
    "example": "My goal is to learn English."
   },
   {
    "en": "Improve",
    "ru": "Улучшать",
    "example": "I want to improve my English."
   },
   {
    "en": "Practice",
    "ru": "Практиковаться",
    "example": "Practice a little every day."
   },
   {
    "en": "Prepare",
    "ru": "Готовиться",
    "example": "We prepare for the exam."
   },
   {
    "en": "Decide",
    "ru": "Решать",
    "example": "I decided to study abroad."
   },
   {
    "en": "Finish",
    "ru": "Заканчивать",
    "example": "Finish the lesson first."
   },
   {
    "en": "Continue",
    "ru": "Продолжать",
    "example": "Continue reading the book."
   },
   {
    "en": "Choose",
    "ru": "Выбирать",
    "example": "Choose the correct answer."
   },
   {
    "en": "Succeed",
    "ru": "Добиваться успеха",
    "example": "You can succeed with practice."
   }
  ]
 }
];
const grammar=[
 {
  "id": "g-be",
  "level": "A1",
  "title": "Глагол to be",
  "en": "am / is / are",
  "rule": "I → am, he/she/it → is, you/we/they → are. В отрицании добавляется not. В вопросе глагол ставится перед подлежащим.",
  "examples": [
   "I am a student.",
   "She is not tired.",
   "Are they at home?"
  ],
  "questions": [
   {
    "prompt": "I ___ ready.",
    "answer": "am",
    "options": [
     "am",
     "is",
     "are",
     "be"
    ],
    "reverse": false
   },
   {
    "prompt": "She ___ my friend.",
    "answer": "is",
    "options": [
     "is",
     "am",
     "are",
     "be"
    ],
    "reverse": false
   },
   {
    "prompt": "They ___ at school.",
    "answer": "are",
    "options": [
     "are",
     "is",
     "am",
     "be"
    ],
    "reverse": false
   },
   {
    "prompt": "___ you happy?",
    "answer": "Are",
    "options": [
     "Are",
     "Is",
     "Am",
     "Be"
    ],
    "reverse": false
   },
   {
    "prompt": "He ___ not busy.",
    "answer": "is",
    "options": [
     "is",
     "are",
     "am",
     "be"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-articles",
  "level": "A1",
  "title": "Артикли a / an / the",
  "en": "Articles",
  "rule": "A/an употребляются перед исчисляемым существительным в единственном числе, когда предмет не определён. An ставится перед гласным звуком. The — когда понятно, о каком предмете речь.",
  "examples": [
   "I have a pen.",
   "She eats an apple.",
   "Close the door, please."
  ],
  "questions": [
   {
    "prompt": "I see ___ dog for the first time.",
    "answer": "a",
    "options": [
     "a",
     "an",
     "am",
     "are"
    ],
    "reverse": false
   },
   {
    "prompt": "She has ___ umbrella.",
    "answer": "an",
    "options": [
     "an",
     "a",
     "am",
     "are"
    ],
    "reverse": false
   },
   {
    "prompt": "Please close ___ only window in this room.",
    "answer": "the",
    "options": [
     "the",
     "an",
     "is",
     "are"
    ],
    "reverse": false
   },
   {
    "prompt": "He is ___ engineer.",
    "answer": "an",
    "options": [
     "an",
     "a",
     "am",
     "are"
    ],
    "reverse": false
   },
   {
    "prompt": "I bought ___ new book.",
    "answer": "a",
    "options": [
     "a",
     "an",
     "is",
     "are"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-pronouns",
  "level": "A1",
  "title": "Местоимения",
  "en": "Personal and possessive pronouns",
  "rule": "I, you, he, she, it, we, they — подлежащие. My, your, his, her, its, our, their показывают принадлежность.",
  "examples": [
   "She is my sister.",
   "They love their school.",
   "This is our house."
  ],
  "questions": [
   {
    "prompt": "Anna has a cat. ___ cat is white.",
    "answer": "Her",
    "options": [
     "Her",
     "His",
     "Our",
     "Their"
    ],
    "reverse": false
   },
   {
    "prompt": "Tom has a bike. ___ bike is red.",
    "answer": "His",
    "options": [
     "His",
     "Her",
     "Their",
     "My"
    ],
    "reverse": false
   },
   {
    "prompt": "My brother and I study here. ___ school is nearby.",
    "answer": "Our",
    "options": [
     "Our",
     "His",
     "Her",
     "Their"
    ],
    "reverse": false
   },
   {
    "prompt": "The children have bags. ___ bags are new.",
    "answer": "Their",
    "options": [
     "Their",
     "Her",
     "His",
     "Its"
    ],
    "reverse": false
   },
   {
    "prompt": "___ am a student.",
    "answer": "I",
    "options": [
     "I",
     "She",
     "They",
     "We"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-present",
  "level": "A1",
  "title": "Present Simple",
  "en": "Настоящее простое",
  "rule": "Описывает привычки и факты. С I/you/we/they используется основная форма глагола, с he/she/it добавляется -s/-es. Вопросы — do/does, отрицания — don't/doesn't.",
  "examples": [
   "I study every day.",
   "She reads books.",
   "Do you like tea?"
  ],
  "questions": [
   {
    "prompt": "He ___ English every day.",
    "answer": "studies",
    "options": [
     "studies",
     "study",
     "studying",
     "studied"
    ],
    "reverse": false
   },
   {
    "prompt": "We ___ music.",
    "answer": "like",
    "options": [
     "like",
     "likes",
     "liking",
     "is like"
    ],
    "reverse": false
   },
   {
    "prompt": "___ she work here?",
    "answer": "Does",
    "options": [
     "Does",
     "Do",
     "Is",
     "Are"
    ],
    "reverse": false
   },
   {
    "prompt": "I ___ like coffee.",
    "answer": "don't",
    "options": [
     "don't",
     "doesn't",
     "isn't",
     "aren't"
    ],
    "reverse": false
   },
   {
    "prompt": "My sister ___ TV on Sundays.",
    "answer": "watches",
    "options": [
     "watches",
     "watch",
     "watching",
     "watched"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-continuous",
  "level": "A1",
  "title": "Present Continuous",
  "en": "Настоящее длительное",
  "rule": "Действие происходит сейчас: am/is/are + глагол с -ing. В вопросе am/is/are ставятся перед подлежащим.",
  "examples": [
   "I am reading now.",
   "They are playing football.",
   "Is she working?"
  ],
  "questions": [
   {
    "prompt": "I am ___ a book now.",
    "answer": "reading",
    "options": [
     "reading",
     "read",
     "reads",
     "to read"
    ],
    "reverse": false
   },
   {
    "prompt": "They ___ playing now.",
    "answer": "are",
    "options": [
     "are",
     "is",
     "am",
     "be"
    ],
    "reverse": false
   },
   {
    "prompt": "She is ___ dinner.",
    "answer": "cooking",
    "options": [
     "cooking",
     "cook",
     "cooks",
     "cooked"
    ],
    "reverse": false
   },
   {
    "prompt": "___ he sleeping now?",
    "answer": "Is",
    "options": [
     "Is",
     "Are",
     "Do",
     "Does"
    ],
    "reverse": false
   },
   {
    "prompt": "We ___ not studying now.",
    "answer": "are",
    "options": [
     "are",
     "is",
     "am",
     "do"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-plural",
  "level": "A1",
  "title": "Множественное число",
  "en": "Plural nouns",
  "rule": "Обычно добавляется -s, после ряда окончаний — -es, consonant + y меняется на -ies. Есть неправильные формы: child → children, person → people.",
  "examples": [
   "One book, two books.",
   "One city, three cities.",
   "Two children are playing."
  ],
  "questions": [
   {
    "prompt": "Two ___ are on the desk.",
    "answer": "books",
    "options": [
     "books",
     "book",
     "bookes",
     "bookies"
    ],
    "reverse": false
   },
   {
    "prompt": "Three ___ are playing.",
    "answer": "children",
    "options": [
     "children",
     "childs",
     "childes",
     "child"
    ],
    "reverse": false
   },
   {
    "prompt": "Several ___ are here.",
    "answer": "people",
    "options": [
     "people",
     "persons are",
     "peoples is",
     "person"
    ],
    "reverse": false
   },
   {
    "prompt": "One city, two ___.",
    "answer": "cities",
    "options": [
     "cities",
     "citys",
     "cityes",
     "city"
    ],
    "reverse": false
   },
   {
    "prompt": "One box, five ___.",
    "answer": "boxes",
    "options": [
     "boxes",
     "boxs",
     "boxies",
     "box"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-past",
  "level": "A2",
  "title": "Past Simple",
  "en": "Прошедшее простое",
  "rule": "Для завершённых действий в прошлом. Правильные глаголы получают -ed, неправильные имеют особую форму. Вопросы и отрицания используют did + основную форму.",
  "examples": [
   "I watched a movie yesterday.",
   "She went home.",
   "Did you call me?"
  ],
  "questions": [
   {
    "prompt": "We ___ football yesterday.",
    "answer": "played",
    "options": [
     "played",
     "play",
     "plays",
     "playing"
    ],
    "reverse": false
   },
   {
    "prompt": "She ___ to school yesterday.",
    "answer": "went",
    "options": [
     "went",
     "go",
     "goes",
     "going"
    ],
    "reverse": false
   },
   {
    "prompt": "Did you ___ the book?",
    "answer": "read",
    "options": [
     "read",
     "reads",
     "reading",
     "to read"
    ],
    "reverse": false
   },
   {
    "prompt": "He ___ not call yesterday.",
    "answer": "did",
    "options": [
     "did",
     "does",
     "is",
     "has"
    ],
    "reverse": false
   },
   {
    "prompt": "I ___ a new bag last week.",
    "answer": "bought",
    "options": [
     "bought",
     "buy",
     "buys",
     "buying"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-future",
  "level": "A2",
  "title": "Future Simple",
  "en": "Будущее простое",
  "rule": "Will + основная форма глагола выражает прогнозы, обещания и решения. Отрицание — will not / won't. Вопрос начинается с will.",
  "examples": [
   "I will help you.",
   "It won't rain tomorrow.",
   "Will you come?"
  ],
  "questions": [
   {
    "prompt": "I will ___ you tomorrow.",
    "answer": "call",
    "options": [
     "call",
     "calls",
     "called",
     "calling"
    ],
    "reverse": false
   },
   {
    "prompt": "___ you help me?",
    "answer": "Will",
    "options": [
     "Will",
     "Does",
     "Are",
     "Did"
    ],
    "reverse": false
   },
   {
    "prompt": "She will not ___ late.",
    "answer": "be",
    "options": [
     "be",
     "is",
     "was",
     "being"
    ],
    "reverse": false
   },
   {
    "prompt": "They ___ arrive soon.",
    "answer": "will",
    "options": [
     "will",
     "are",
     "did",
     "does"
    ],
    "reverse": false
   },
   {
    "prompt": "It ___ rain tomorrow.",
    "answer": "won't",
    "options": [
     "won't",
     "doesn't to",
     "isn't to",
     "don't to"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-can",
  "level": "A1",
  "title": "Модальный глагол can",
  "en": "Ability and permission",
  "rule": "Can + основная форма глагола выражает умение или разрешение. Can не изменяется по лицам. Отрицание — cannot / can't.",
  "examples": [
   "I can swim.",
   "She can't drive.",
   "Can you help me?"
  ],
  "questions": [
   {
    "prompt": "She can ___ English.",
    "answer": "speak",
    "options": [
     "speak",
     "speaks",
     "speaking",
     "spoke"
    ],
    "reverse": false
   },
   {
    "prompt": "___ you swim?",
    "answer": "Can",
    "options": [
     "Can",
     "Does",
     "Is",
     "Are"
    ],
    "reverse": false
   },
   {
    "prompt": "He ___ not play the piano.",
    "answer": "can",
    "options": [
     "can",
     "cans",
     "does can",
     "is can"
    ],
    "reverse": false
   },
   {
    "prompt": "We can ___ here.",
    "answer": "sit",
    "options": [
     "sit",
     "sits",
     "sat",
     "sitting"
    ],
    "reverse": false
   },
   {
    "prompt": "I ___ read this text.",
    "answer": "can",
    "options": [
     "can",
     "cans",
     "am can",
     "does can"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-prepositions",
  "level": "A1",
  "title": "Предлоги места",
  "en": "Prepositions of place",
  "rule": "In — внутри, on — на поверхности, under — под, next to — рядом, between — между.",
  "examples": [
   "The book is on the table.",
   "The cat is under the chair.",
   "The pen is in the bag."
  ],
  "questions": [
   {
    "prompt": "The keys are ___ the closed bag.",
    "answer": "in",
    "options": [
     "in",
     "on",
     "above",
     "next"
    ],
    "reverse": false
   },
   {
    "prompt": "The book lies ___ the table surface.",
    "answer": "on",
    "options": [
     "on",
     "in",
     "underneath the",
     "between"
    ],
    "reverse": false
   },
   {
    "prompt": "The cat is ___ the chair, below the seat.",
    "answer": "under",
    "options": [
     "under",
     "on",
     "in",
     "between"
    ],
    "reverse": false
   },
   {
    "prompt": "The shop is ___ two banks.",
    "answer": "between",
    "options": [
     "between",
     "on",
     "in",
     "under"
    ],
    "reverse": false
   },
   {
    "prompt": "The school is ___ to the park.",
    "answer": "next",
    "options": [
     "next",
     "in",
     "between",
     "under"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-comparative",
  "level": "A2",
  "title": "Степени сравнения",
  "en": "Comparatives and superlatives",
  "rule": "Короткие прилагательные: -er/-est, длинные: more/most. После сравнительной степени — than. Неправильные формы: good → better → best.",
  "examples": [
   "My bag is bigger than yours.",
   "This book is more interesting.",
   "She is the best student."
  ],
  "questions": [
   {
    "prompt": "This room is ___ than that room.",
    "answer": "bigger",
    "options": [
     "bigger",
     "big",
     "biggest",
     "more big"
    ],
    "reverse": false
   },
   {
    "prompt": "This task is ___ difficult than the last one.",
    "answer": "more",
    "options": [
     "more",
     "most",
     "many",
     "muchest"
    ],
    "reverse": false
   },
   {
    "prompt": "She is the ___ runner in the team.",
    "answer": "fastest",
    "options": [
     "fastest",
     "faster",
     "fast",
     "more fast"
    ],
    "reverse": false
   },
   {
    "prompt": "This book is ___ than that one.",
    "answer": "better",
    "options": [
     "better",
     "good",
     "best",
     "more good"
    ],
    "reverse": false
   },
   {
    "prompt": "My brother is taller ___ me.",
    "answer": "than",
    "options": [
     "than",
     "then",
     "that",
     "as"
    ],
    "reverse": false
   }
  ]
 },
 {
  "id": "g-perfect",
  "level": "A2",
  "title": "Present Perfect",
  "en": "Настоящее совершённое",
  "rule": "Have/has + третья форма глагола. Используется для опыта и результата, связанного с настоящим. С конкретным завершённым временем обычно используется Past Simple.",
  "examples": [
   "I have finished my homework.",
   "She has visited London.",
   "Have you ever tried sushi?"
  ],
  "questions": [
   {
    "prompt": "She has ___ her homework.",
    "answer": "finished",
    "options": [
     "finished",
     "finish",
     "finishes",
     "finishing"
    ],
    "reverse": false
   },
   {
    "prompt": "I ___ seen this movie before.",
    "answer": "have",
    "options": [
     "have",
     "has",
     "am",
     "did"
    ],
    "reverse": false
   },
   {
    "prompt": "___ you ever visited Paris?",
    "answer": "Have",
    "options": [
     "Have",
     "Has",
     "Do",
     "Are"
    ],
    "reverse": false
   },
   {
    "prompt": "He has ___ his keys.",
    "answer": "lost",
    "options": [
     "lost",
     "lose",
     "loses",
     "losing"
    ],
    "reverse": false
   },
   {
    "prompt": "They have not ___ yet.",
    "answer": "arrived",
    "options": [
     "arrived",
     "arrive",
     "arrives",
     "arriving"
    ],
    "reverse": false
   }
  ]
 }
];
const dialogs=[
 {
  "id": "d-cafe",
  "level": "A1",
  "title": "В кафе",
  "en": "At a cafe",
  "lines": [
   [
    "Waiter",
    "Good morning! What would you like?",
    "Доброе утро! Что бы вы хотели?"
   ],
   [
    "Customer",
    "A cup of tea, please.",
    "Чашку чая, пожалуйста."
   ],
   [
    "Waiter",
    "Anything else?",
    "Что-нибудь ещё?"
   ],
   [
    "Customer",
    "No, thank you.",
    "Нет, спасибо."
   ]
  ],
  "questions": [
   {
    "prompt": "Как заказать чашку чая?",
    "answer": "A cup of tea, please.",
    "options": [
     "A cup of tea, please.",
     "Where is the hotel?",
     "I am a student.",
     "See you tomorrow."
    ]
   },
   {
    "prompt": "Что значит Anything else?",
    "answer": "Что-нибудь ещё?",
    "options": [
     "Что-нибудь ещё?",
     "Сколько времени?",
     "Где выход?",
     "Как вас зовут?"
    ]
   }
  ]
 },
 {
  "id": "d-shop",
  "level": "A1",
  "title": "В магазине",
  "en": "At a shop",
  "lines": [
   [
    "Customer",
    "How much is this shirt?",
    "Сколько стоит эта рубашка?"
   ],
   [
    "Assistant",
    "It is ten dollars.",
    "Она стоит десять долларов."
   ],
   [
    "Customer",
    "Can I pay by card?",
    "Можно оплатить картой?"
   ],
   [
    "Assistant",
    "Yes, of course.",
    "Да, конечно."
   ]
  ],
  "questions": [
   {
    "prompt": "Как спросить цену?",
    "answer": "How much is this shirt?",
    "options": [
     "How much is this shirt?",
     "How old are you?",
     "Where do you live?",
     "What time is it?"
    ]
   },
   {
    "prompt": "Как спросить об оплате картой?",
    "answer": "Can I pay by card?",
    "options": [
     "Can I pay by card?",
     "Can I open the door?",
     "Can I have water?",
     "Can you swim?"
    ]
   }
  ]
 },
 {
  "id": "d-station",
  "level": "A2",
  "title": "На вокзале",
  "en": "At the station",
  "lines": [
   [
    "Traveler",
    "Excuse me, which platform is for London?",
    "Извините, какая платформа для поезда в Лондон?"
   ],
   [
    "Staff",
    "Platform three. The train leaves at ten.",
    "Третья платформа. Поезд отправляется в десять."
   ],
   [
    "Traveler",
    "Is the train on time?",
    "Поезд идёт по расписанию?"
   ],
   [
    "Staff",
    "Yes, it is.",
    "Да."
   ]
  ],
  "questions": [
   {
    "prompt": "На какой платформе поезд?",
    "answer": "Platform three",
    "options": [
     "Platform three",
     "Platform one",
     "Platform two",
     "Platform four"
    ]
   },
   {
    "prompt": "Когда отправляется поезд?",
    "answer": "At ten",
    "options": [
     "At ten",
     "At nine",
     "At eleven",
     "At noon"
    ]
   }
  ]
 },
 {
  "id": "d-work",
  "level": "A2",
  "title": "На работе",
  "en": "At work",
  "lines": [
   [
    "Colleague",
    "Have you finished the report?",
    "Ты закончил отчёт?"
   ],
   [
    "You",
    "Not yet. I will finish it this afternoon.",
    "Ещё нет. Я закончу его сегодня днём."
   ],
   [
    "Colleague",
    "Great. Please send it before five.",
    "Отлично. Отправь его до пяти, пожалуйста."
   ],
   [
    "You",
    "Of course.",
    "Конечно."
   ]
  ],
  "questions": [
   {
    "prompt": "Отчёт уже закончен?",
    "answer": "Not yet",
    "options": [
     "Not yet",
     "Yes, yesterday",
     "Yes, last week",
     "Yes, this morning"
    ]
   },
   {
    "prompt": "До какого времени нужно отправить отчёт?",
    "answer": "Before five",
    "options": [
     "Before five",
     "After six",
     "At noon",
     "Tomorrow"
    ]
   }
  ]
 }
];
const api={extras,grammar,dialogs};if(typeof module!=='undefined')module.exports=api;else root.EnglishCourse=api;
})(typeof globalThis!=='undefined'?globalThis:this);
