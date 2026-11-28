import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a2-u6",
  title: "Experiences. Опыт и впечатления",
  description: "Рассказываем о жизненном опыте, недавних делах и поездках с помощью Present Perfect: ever, never, just, already, yet.",
  lessons: [
    {
      id: "a2-u6-l1",
      title: "Have you ever…?",
      topic: "Present Perfect: ever, never",
      grammarRef: "present-perfect",
      theory: "**Present Perfect** = have / has + третья форма глагола (V3). У правильных глаголов V3 оканчивается на -ed: visit → visited. Неправильные берём из третьей колонки таблицы: be → been, see → seen, eat → eaten, go → gone, ride → ridden, fly → flown.\n\nВ этом уроке Present Perfect рассказывает об **опыте**: что ты делал или не делал **за всю жизнь**, без указания, когда именно.\n\n- I have (I've) been to Georgia. — Я был в Грузии.\n- She has never tried sushi. — Она никогда не пробовала суши.\n- Have you ever ridden a horse? — Yes, I have. / No, I haven't.\n\n**ever** — «когда-нибудь», обычно в вопросах, стоит перед V3. **never** — «никогда», уже содержит отрицание: I have never seen snow (а не «I haven't never»).\n\n**been to или gone to?** He has been to Rome — был там и вернулся. He has gone to Rome — уехал и сейчас там.\n\nКак только появляется **конкретное время** (yesterday, last summer, in 2020, when I was ten), переходим на Past Simple. Так и строится живой разговор: вопрос об опыте — в Present Perfect, подробности — в Past Simple.\n- Have you ever been to Kazan? — Yes, I went there last year.\n\n**Типичная ошибка:** «I have been to Kazan last year». В русском прошедшее время одно, а в английском «когда-то в жизни» и «в прошлом году» — разные времена.",
      examples: [
        ["I've been to Georgia twice.", "Я дважды был в Грузии."],
        ["Have you ever eaten Indian food?", "Ты когда-нибудь пробовал индийскую еду?"],
        ["My grandma has never flown on a plane.", "Моя бабушка ни разу не летала на самолёте."],
        ["We haven't seen this film.", "Мы не смотрели этот фильм."],
        ["Has Ivan ever won a prize? — Yes, he has.", "Иван когда-нибудь выигрывал приз? — Да, выигрывал."],
        ["I've ridden a camel. I did it in Egypt last year.", "Я катался на верблюде. Это было в Египте в прошлом году."]
      ],
      vocab: [
        { word: "ever", ipa: "/ˈevər/", translation: "когда-нибудь", example: "Have you ever seen a whale?" },
        { word: "never", ipa: "/ˈnevər/", translation: "никогда", example: "I've never played golf." },
        { word: "once", ipa: "/wʌns/", translation: "один раз, однажды", example: "I've been to Minsk once." },
        { word: "twice", ipa: "/twaɪs/", translation: "дважды", example: "She has read this book twice." },
        { word: "in my life", ipa: "/ɪn maɪ laɪf/", translation: "в жизни, за всю жизнь", example: "I've never seen so much snow in my life." },
        { word: "abroad", ipa: "/əˈbrɑːd/", translation: "за границей, за границу", example: "Have you ever lived abroad?" },
        { word: "ride a horse", ipa: "/raɪd ə hɔːrs/", translation: "кататься на лошади", example: "My kids have never ridden a horse." },
        { word: "try", ipa: "/traɪ/", translation: "пробовать", example: "Have you ever tried Korean food?" },
        { word: "win a prize", ipa: "/wɪn ə praɪz/", translation: "выиграть приз", example: "I've never won a prize in my life." },
        { word: "go skiing", ipa: "/ɡoʊ ˈskiːɪŋ/", translation: "кататься на лыжах", example: "We go skiing every winter." },
        { word: "go camping", ipa: "/ɡoʊ ˈkæmpɪŋ/", translation: "ходить в поход с палатками", example: "Have you ever gone camping?" },
        { word: "famous", ipa: "/ˈfeɪməs/", translation: "знаменитый", example: "Leila has met a famous singer." },
        { word: "fly", ipa: "/flaɪ/", translation: "летать (flew, flown)", example: "I've never flown in a helicopter." }
      ],
      dialogue: {
        title: "A game on the train",
        context: "Друзья Карина и Деннис едут в поезде и играют в «Have you ever…?».",
        lines: [
          { speaker: "Karina", text: "Let's play a game. Have you ever ridden a horse?", translation: "Давай сыграем. Ты когда-нибудь катался на лошади?" },
          { speaker: "Dennis", text: "Yes, I have. I rode a horse on my uncle's farm when I was ten.", translation: "Да. Катался на ферме у дяди, когда мне было десять." },
          { speaker: "Karina", text: "Cool! I've never done that.", translation: "Круто! А я ни разу." },
          { speaker: "Dennis", text: "My turn. Have you ever been abroad?", translation: "Моя очередь. Ты когда-нибудь была за границей?" },
          { speaker: "Karina", text: "Yes, I've been to Turkey and Armenia.", translation: "Да, я была в Турции и Армении." },
          { speaker: "Dennis", text: "When did you go to Armenia?", translation: "А когда ты ездила в Армению?" },
          { speaker: "Karina", text: "Two years ago. The food was great. Have you ever tried dolma?", translation: "Два года назад. Еда там отличная. Ты когда-нибудь пробовал долму?" },
          { speaker: "Dennis", text: "No, never. But I've eaten a lot of Georgian food!", translation: "Нет, ни разу. Зато я ел много грузинской еды!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "Have you ever ___ to Spain?", options: ["went", "been", "be"], answer: 1, explanation: "Опыт «бывал ли» — have been to." },
        { id: "e2", type: "choice", prompt: "My brother ___ never seen the sea.", options: ["have", "is", "has"], answer: 2, explanation: "He / she / it → has." },
        { id: "e3", type: "choice", prompt: "Ivan has been to Rome. Что это значит?", options: ["Иван сейчас в Риме.", "Иван бывал в Риме и вернулся.", "Иван собирается в Рим."], answer: 1, explanation: "has been to — был и вернулся; has gone to — уехал и сейчас там." },
        { id: "e4", type: "gap", prompt: "My sister has never ___ a horse.", answers: ["ridden"], hint: "ride", explanation: "ride — rode — ridden." },
        { id: "e5", type: "gap", prompt: "___ you ever tried Thai food?", answers: ["Have"], hint: "have / has", explanation: "Вопрос в Present Perfect начинается с have / has; you → have." },
        { id: "e6", type: "gap", prompt: "We ___ to Italy in 2019.", answers: ["went"], hint: "go", explanation: "Есть конкретное время (in 2019) — Past Simple: went." },
        { id: "e7", type: "order", prompt: "Собери вопрос.", answer: "Have you ever been abroad?", distractors: ["did"] },
        { id: "e8", type: "order", prompt: "Собери предложение.", answer: "She has never flown on a plane.", distractors: ["flew"] },
        { id: "e9", type: "match", prompt: "Сопоставь глагол и его третью форму.", pairs: [["be", "been"], ["eat", "eaten"], ["see", "seen"], ["fly", "flown"], ["ride", "ridden"], ["win", "won"]] },
        { id: "e10", type: "listen", audio: "I love trying new things. I've been skiing in the mountains, I've slept in a tent in the forest, and I've eaten a lot of strange food. But I've never flown on a plane. I'm scared of flying!", prompt: "What hasn't the speaker done?", options: ["Gone skiing", "Slept in a tent", "Flown on a plane", "Eaten strange food"], answer: 2 },
        { id: "e11", type: "dictation", audio: "Have you ever met a famous person?" },
        { id: "e12", type: "speak", phrase: "I've never been abroad, but I'd love to go.", translation: "Я никогда не был за границей, но очень хочу поехать." },
        {
          id: "e13",
          type: "reading",
          title: "My grandfather",
          passage: "My grandfather Viktor is seventy-five, and he has done more things than anyone I know. He has lived in four countries, and he has worked as a driver, a cook and a teacher. He has climbed Mount Elbrus twice! He has met a famous actress, and there is a photo of them on his wall. He has never used a smartphone, and he says he doesn't need one. Last summer he went camping with me and my brother. He cooked fish on a fire and told us stories all night. Once I asked him, 'Grandpa, what haven't you done?' He laughed and said, 'I've never been bored.'",
          questions: [
            { prompt: "How many countries has Viktor lived in?", options: ["Two", "Four", "Seventy-five"], answer: 1 },
            { prompt: "What has Viktor never done?", options: ["Used a smartphone", "Climbed a mountain", "Met a famous person"], answer: 0 },
            { prompt: "What did Viktor do last summer?", options: ["He climbed Mount Elbrus", "He worked as a cook", "He went camping with his grandsons"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Present Perfect = have / has + V3: I've been, she has seen.",
        "Опыт за всю жизнь: Have you ever…? — I've never…",
        "Есть конкретное время (yesterday, last year, in 2019) — только Past Simple.",
        "been to — был и вернулся; gone to — уехал и ещё там."
      ]
    },
    {
      id: "a2-u6-l2",
      title: "Just, already, yet",
      topic: "Present Perfect: just, already, yet",
      grammarRef: "present-perfect",
      theory: "Present Perfect часто рассказывает о **недавних делах, результат которых важен сейчас**. Три слова-помощника:\n\n- **just** — «только что»: I've just finished. Стоит между have и V3.\n- **already** — «уже» (раньше, чем ждали): She has already packed her bag. Тоже между have и V3.\n- **yet** — в вопросах «уже?», в отрицаниях «ещё (не)». Стоит **в конце** предложения: Have you called the hotel yet? — I haven't called them yet.\n\nСравни с русским: «уже» в утверждении — already, а «уже?» в вопросе — обычно yet. «Ещё не» — not … yet.\n\n- Have you done your homework yet? — Ты уже сделал домашку?\n- Not yet. / I haven't started yet. — Ещё нет. / Я ещё не начинал.\n- Yes, I've already done it. — Да, уже сделал.\n\n**Типичные ошибки:** yet в утвердительном предложении («I have finished yet» — так нельзя); already после V3 и дополнения в неправильном месте («I have done already it»). И не забывай has с he / she / it: He **has** just left.\n\nВ американском разговорном английском иногда слышно и Past Simple с этими словами (Did you eat yet?), но в этом уроке тренируем классический вариант с Present Perfect — он правильный везде.",
      examples: [
        ["I've just washed the dishes.", "Я только что помыл посуду."],
        ["Have you booked the tickets yet?", "Ты уже забронировал билеты?"],
        ["Lisa has already left.", "Лиза уже ушла."],
        ["We haven't packed yet.", "Мы ещё не собрали вещи."],
        ["The taxi has just arrived!", "Такси только что приехало!"],
        ["Has he paid the bill yet? — Not yet.", "Он уже оплатил счёт? — Ещё нет."]
      ],
      vocab: [
        { word: "just", ipa: "/dʒʌst/", translation: "только что", example: "I've just woken up." },
        { word: "already", ipa: "/ɑːlˈredi/", translation: "уже", example: "We've already had dinner." },
        { word: "yet", ipa: "/jet/", translation: "уже (в вопросе); ещё (в отрицании)", example: "Has the bus come yet?" },
        { word: "to-do list", ipa: "/təˈduː lɪst/", translation: "список дел", example: "My to-do list is very long today." },
        { word: "book", ipa: "/bʊk/", translation: "бронировать", example: "Have you booked a table?" },
        { word: "pack", ipa: "/pæk/", translation: "собирать вещи, упаковывать", example: "I haven't packed my bag yet." },
        { word: "do the laundry", ipa: "/duː ðə ˈlɑːndri/", translation: "постирать, устроить стирку", example: "I do the laundry on Sundays." },
        { word: "water the plants", ipa: "/ˈwɑːtər ðə plænts/", translation: "поливать цветы", example: "Can you water the plants while I'm away?" },
        { word: "feed the cat", ipa: "/fiːd ðə kæt/", translation: "кормить кота", example: "Has anyone fed the cat?" },
        { word: "take out the trash", ipa: "/teɪk aʊt ðə træʃ/", translation: "выносить мусор", example: "It's your turn to take out the trash." },
        { word: "pay the bills", ipa: "/peɪ ðə bɪlz/", translation: "оплачивать счета", example: "I've already paid the bills this month." },
        { word: "charge", ipa: "/tʃɑːrdʒ/", translation: "заряжать", example: "I need to charge my phone." },
        { word: "finish", ipa: "/ˈfɪnɪʃ/", translation: "заканчивать", example: "Have you finished your report?" }
      ],
      dialogue: {
        title: "Ready to go?",
        context: "Марта и Али уезжают на выходные и проверяют, всё ли сделано.",
        lines: [
          { speaker: "Marta", text: "The taxi is coming at six. Have you packed yet?", translation: "Такси будет в шесть. Ты уже собрал вещи?" },
          { speaker: "Ali", text: "Yes, I've already packed. My bag is by the door.", translation: "Да, уже собрал. Сумка у двери." },
          { speaker: "Marta", text: "Great. Have you watered the plants?", translation: "Отлично. А цветы полил?" },
          { speaker: "Ali", text: "I've just done it. And I've fed the cat.", translation: "Только что полил. И кота покормил." },
          { speaker: "Marta", text: "Thanks. I haven't charged my phone yet. Where's the charger?", translation: "Спасибо. А я ещё не зарядила телефон. Где зарядка?" },
          { speaker: "Ali", text: "On the kitchen table. Have you taken out the trash?", translation: "На кухонном столе. А мусор ты вынесла?" },
          { speaker: "Marta", text: "Oh no, not yet! I'll do it now.", translation: "Ой, ещё нет! Сейчас вынесу." },
          { speaker: "Ali", text: "Hurry! The taxi has just arrived.", translation: "Быстрее! Такси только что приехало." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "Have you finished your report ___?", options: ["already", "yet", "just"], answer: 1, explanation: "В вопросе в конце предложения — yet («уже?»)." },
        { id: "e2", type: "choice", prompt: "I'm not hungry. I've ___ had lunch.", options: ["yet", "just", "ever"], answer: 1, explanation: "«Только что пообедал» — just, между have и V3." },
        { id: "e3", type: "choice", prompt: "Выбери правильное предложение.", options: ["I yet haven't paid the bills.", "I haven't paid the bills yet.", "I have paid yet the bills."], answer: 1, explanation: "yet обычно стоит в конце отрицания или вопроса." },
        { id: "e4", type: "gap", prompt: "Has Tom fed the cat ___?", answers: ["yet"], hint: "«уже?» в вопросе", explanation: "В вопросе «уже?» — yet в конце." },
        { id: "e5", type: "gap", prompt: "The film has ___ started. Come quickly!", answers: ["just"], hint: "«только что»", explanation: "just = только что." },
        { id: "e6", type: "gap", prompt: "I have already ___ the tickets.", answers: ["booked"], hint: "book", explanation: "Правильный глагол: V3 = booked." },
        { id: "e7", type: "gap", prompt: "She ___ watered the plants yet.", answers: ["hasn't", "has not"], hint: "have / has + not", explanation: "she → has; с yet — отрицание: hasn't." },
        { id: "e8", type: "order", prompt: "Собери вопрос.", answer: "Have you done the laundry yet?", distractors: ["already"] },
        { id: "e9", type: "order", prompt: "Собери предложение.", answer: "He has just left the office.", distractors: ["yet"] },
        { id: "e10", type: "match", prompt: "Сопоставь домашние дела и перевод.", pairs: [["do the laundry", "постирать"], ["water the plants", "полить цветы"], ["feed the cat", "покормить кота"], ["take out the trash", "вынести мусор"], ["pay the bills", "оплатить счета"], ["charge your phone", "зарядить телефон"]] },
        { id: "e11", type: "listen", audio: "Hi, Mom! Don't worry, I'm ready for the trip. I've packed my bag, and I've charged my phone. I haven't bought snacks yet, but I'll do it at the station.", prompt: "What hasn't she done yet?", options: ["Packed her bag", "Charged her phone", "Bought snacks"], answer: 2 },
        { id: "e12", type: "dictation", audio: "We haven't paid the bills yet." },
        { id: "e13", type: "speak", phrase: "Have you booked the hotel yet?", translation: "Ты уже забронировал гостиницу?" },
        {
          id: "e14",
          type: "reading",
          title: "A note on the fridge",
          passage: "Jen, I've gone to the airport to meet my cousin. We'll be back at about nine. Here is our list for tomorrow's party. I've already bought the drinks, and I've cleaned the living room. I've just called the pizza place, and they're going to bring the pizzas at seven. I haven't done the laundry yet, so the clean towels aren't ready. Can you do it? Oh, and the cat hasn't eaten yet. Her food is in the cupboard. Please don't forget the plants too. They look very sad! Thanks! Kate",
          questions: [
            { prompt: "Where has Kate gone?", options: ["To the shop", "To the airport", "To the pizza place"], answer: 1 },
            { prompt: "What has Kate already done?", options: ["Bought the drinks", "Done the laundry", "Fed the cat"], answer: 0 },
            { prompt: "What does Kate ask Jen to do?", options: ["Call the pizza place", "Buy the drinks", "Do the laundry and feed the cat"], answer: 2 }
          ]
        }
      ],
      summary: [
        "just — «только что», already — «уже»: оба между have / has и V3.",
        "yet — в вопросах «уже?» и в отрицаниях «ещё не», стоит в конце: I haven't finished yet.",
        "Короткие ответы: Not yet. — Ещё нет. Yes, I've already done it. — Да, уже сделал."
      ]
    },
    {
      id: "a2-u6-l3",
      title: "How was your trip?",
      topic: "Путешествия и впечатления",
      grammarRef: "present-perfect",
      theory: "Рассказ о поездке почти всегда строится по одной схеме: **общий опыт** — в Present Perfect, **подробности** — в Past Simple.\n\n- I've been to Uzbekistan. (опыт; когда — неважно)\n- I went there in May. We saw the old town of Bukhara. It was amazing! (когда, что делали, как было)\n\nВопросы тоже бывают двух видов. Have you ever been to…? — про опыт вообще. When did you go? Where did you stay? How was the food? — про конкретную поездку: она закончилась, значит Past Simple.\n\n**Как поделиться впечатлениями:**\n- It was amazing / unforgettable! — Было потрясающе / незабываемо!\n- The view was beautiful. — Вид был прекрасный.\n- It was very crowded. — Там было полно народу.\n- It was expensive, but it was worth it. — Дорого, но оно того стоило.\n- Try the street food! — Обязательно попробуй уличную еду!\n\n**Типичные ошибки:** о закончившейся поездке спрашиваем How was your trip?, а не «How has been your trip?». «I have visited Bukhara in May» — нельзя: есть in May, значит Past Simple: I visited Bukhara in May. Слово crowded часто переводят как «многолюдный», но в живой речи это скорее «там была толпа, не протолкнуться».",
      examples: [
        ["Have you ever been to Uzbekistan? — Yes, I went there last spring.", "Ты бывал в Узбекистане? — Да, ездил прошлой весной."],
        ["The view from the castle was unforgettable.", "Вид из замка был незабываемый."],
        ["The beach was very crowded in August.", "В августе на пляже было полно народу."],
        ["We took a tour with a local guide.", "Мы ходили на экскурсию с местным гидом."],
        ["It was expensive, but it was worth it.", "Было дорого, но оно того стоило."],
        ["I've never seen such a big waterfall!", "Никогда не видел такого огромного водопада!"]
      ],
      vocab: [
        { word: "amazing", ipa: "/əˈmeɪzɪŋ/", translation: "потрясающий", example: "The concert was amazing." },
        { word: "unforgettable", ipa: "/ˌʌnfərˈɡetəbəl/", translation: "незабываемый", example: "It was an unforgettable trip." },
        { word: "sightseeing", ipa: "/ˈsaɪtsiːɪŋ/", translation: "осмотр достопримечательностей", example: "We did a lot of sightseeing in Rome." },
        { word: "view", ipa: "/vjuː/", translation: "вид", example: "Our room had a great view of the sea." },
        { word: "local", ipa: "/ˈloʊkəl/", translation: "местный", example: "We ate at a small local café." },
        { word: "souvenir", ipa: "/ˌsuːvəˈnɪr/", translation: "сувенир", example: "I bought a souvenir for my mom." },
        { word: "guide", ipa: "/ɡaɪd/", translation: "гид, экскурсовод", example: "Our guide spoke three languages." },
        { word: "crowded", ipa: "/ˈkraʊdɪd/", translation: "переполненный, где полно народу", example: "The museum was very crowded." },
        { word: "experience", ipa: "/ɪkˈspɪriəns/", translation: "опыт; впечатление, событие", example: "Sleeping in the desert was a great experience." },
        { word: "waterfall", ipa: "/ˈwɑːtərfɑːl/", translation: "водопад", example: "We swam near the waterfall." },
        { word: "castle", ipa: "/ˈkæsəl/", translation: "замок", example: "The old castle is on a hill." },
        { word: "street food", ipa: "/striːt fuːd/", translation: "уличная еда", example: "The street food in Bangkok is famous." },
        { word: "worth it", ipa: "/wɜːrθ ɪt/", translation: "оно того стоит", example: "The tickets were expensive, but it was worth it." }
      ],
      dialogue: {
        title: "Back from Vietnam",
        context: "Саша вернулся из отпуска, коллега Прия расспрашивает его.",
        lines: [
          { speaker: "Priya", text: "Welcome back, Sasha! How was your trip?", translation: "С возвращением, Саша! Как съездил?" },
          { speaker: "Sasha", text: "Amazing! It was my first time in Vietnam.", translation: "Потрясающе! Я первый раз был во Вьетнаме." },
          { speaker: "Priya", text: "I've never been there. What did you do?", translation: "Я там ни разу не была. Что делали?" },
          { speaker: "Sasha", text: "We did a lot of sightseeing in Hanoi, and then we took a boat trip. The views were unforgettable.", translation: "Много гуляли по Ханою, смотрели достопримечательности, а потом поплыли на лодке. Виды незабываемые." },
          { speaker: "Priya", text: "And the food?", translation: "А еда?" },
          { speaker: "Sasha", text: "The street food was the best part. We ate with local people every evening.", translation: "Уличная еда — лучшее, что там было. Каждый вечер ели вместе с местными." },
          { speaker: "Priya", text: "Was it crowded?", translation: "Туристов было много?" },
          { speaker: "Sasha", text: "In the city, yes. But it was worth it. Look, I've brought you a souvenir!", translation: "В городе да. Но оно того стоило. Смотри, я привёз тебе сувенир!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "How ___ your holiday in Spain?", options: ["has been", "was", "did"], answer: 1, explanation: "Отпуск закончился — Past Simple: How was…?" },
        { id: "e2", type: "choice", prompt: "We ___ to Prague last October.", options: ["have been", "went", "have gone"], answer: 1, explanation: "Есть last October — только Past Simple." },
        { id: "e3", type: "choice", prompt: "There were too many people on the beach. It was very ___.", options: ["local", "worth it", "crowded"], answer: 2, explanation: "crowded — где полно народу." },
        { id: "e4", type: "gap", prompt: "I've never ___ such a beautiful waterfall.", answers: ["seen"], hint: "see", explanation: "Present Perfect: have + V3; see — saw — seen." },
        { id: "e5", type: "gap", prompt: "The hotel was expensive, but it was ___ it.", answers: ["worth"], hint: "«оно того стоило»", explanation: "Устойчивое выражение: it was worth it." },
        { id: "e6", type: "gap", prompt: "We bought ___ for our friends: magnets and a small plate.", answers: ["souvenirs"], hint: "сувениры", explanation: "souvenir — сувенир, во множественном числе souvenirs." },
        { id: "e7", type: "order", prompt: "Собери предложение.", answer: "The view from the hill was amazing.", distractors: ["were"] },
        { id: "e8", type: "order", prompt: "Собери предложение.", answer: "We did a lot of sightseeing in Rome.", distractors: ["made"] },
        { id: "e9", type: "match", prompt: "Сопоставь слова и перевод.", pairs: [["amazing", "потрясающий"], ["crowded", "переполненный"], ["local", "местный"], ["guide", "экскурсовод"], ["castle", "замок"], ["view", "вид"]] },
        { id: "e10", type: "listen", audio: "Last summer I went to Norway with my brother. We didn't stay in hotels. We slept in a tent near the lakes. It rained a lot, but the views were unforgettable. I want to go back next year.", prompt: "Where did they sleep?", options: ["In a hotel", "In a tent", "With local people"], answer: 1 },
        { id: "e11", type: "dictation", audio: "It was expensive, but it was worth it." },
        { id: "e12", type: "speak", phrase: "The view from the castle was unforgettable.", translation: "Вид из замка был незабываемый." },
        {
          id: "e13",
          type: "reading",
          title: "Three days in Georgia",
          passage: "I've visited many countries, but I've never had a trip like this one. Last month I went to Tbilisi with two friends. On the first day we did a lot of sightseeing in the old town. It was very crowded, so one morning we got up at six and walked there again. The streets were quiet and beautiful. On the second day a local guide took us to the mountains. We saw an old church on a hill and a huge waterfall. The views were amazing! In the evening we tried the street food. My favorite was a hot bread with cheese. Was it worth it? Absolutely. I've already started planning my next trip there.",
          questions: [
            { prompt: "Who did the writer travel with?", options: ["Alone", "With two friends", "With a local family"], answer: 1 },
            { prompt: "Why did they go to the old town at six in the morning?", options: ["It was too crowded during the day", "The guide asked them to", "They wanted to see the waterfall"], answer: 0 },
            { prompt: "What did they see in the mountains?", options: ["A castle and a lake", "A church and a waterfall", "A market and a beach"], answer: 1 },
            { prompt: "What was the writer's favorite food?", options: ["Fish soup", "Sweet cakes", "Hot bread with cheese"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Опыт вообще — Present Perfect: I've been to Georgia. Подробности — Past Simple: I went there last month.",
        "О закончившейся поездке: How was your trip? Where did you stay?",
        "Впечатления: amazing, unforgettable, crowded, It was worth it."
      ]
    }
  ]
};

export default unit;
