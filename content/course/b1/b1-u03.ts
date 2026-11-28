import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b1-u3",
  title: "The future. Будущее",
  description: "Говорим о планах, договорённостях и прогнозах, учимся строить фразы с when, as soon as, until и рассказывать о карьере.",
  lessons: [
    {
      id: "b1-u3-l1",
      title: "Will, going to или Present Continuous?",
      topic: "Future forms: will, going to, Present Continuous",
      grammarRef: "future-forms",
      theory: "В русском будущее одно: «я сделаю», «я буду делать». В английском форму выбираем по тому, **когда принято решение** и **насколько всё уже устроено**.\n\n**will** — решение прямо сейчас, обещание, предложение помощи, прогноз-мнение:\n\n- — The phone's ringing. — **I'll get** it!\n- Don't worry, **I'll help** you.\n- I think it **will be** cold tomorrow. (часто с think, probably, definitely)\n\n**be going to** — намерение, решённое заранее, и прогноз по тому, что видно сейчас:\n\n- **I'm going to learn** Italian this year. (уже решил)\n- Look at those clouds! **It's going to rain.** (видно по небу)\n\n**Present Continuous** — договорённость: есть время, место, другие люди, запись в календаре:\n\n- **I'm meeting** Anna at six.\n- **We're flying** to Sochi on Friday. (билеты куплены)\n\nА расписания (поезда, фильмы, уроки) — в Present Simple: The train **leaves** at 7:40.\n\n**Типичные ошибки русскоговорящих:**\n\n- «Я тебе помогу!» — не I help you, а **I'll help you**: настоящее время для обещаний не подходит.\n- «Что ты делаешь вечером?» о планах — **What are you doing tonight?**, а не What will you do tonight? Вопрос с will звучит, будто человек ещё ничего не решил.\n\nНе бойся ошибиться: going to и Present Continuous для планов часто взаимозаменяемы. Главное — не ставить will туда, где всё давно решено.",
      examples: [
        ["— We're out of bread. — I'll buy some on my way home.", "— Хлеб закончился. — Куплю по дороге домой."],
        ["I'm going to learn Italian this year.", "В этом году я собираюсь выучить итальянский."],
        ["Look at those clouds! It's going to rain.", "Посмотри на тучи! Сейчас пойдёт дождь."],
        ["I'm meeting Anna at six.", "В шесть я встречаюсь с Анной."],
        ["What are you doing on Saturday?", "Что ты делаешь в субботу?"],
        ["I think robots will do most of our housework one day.", "Думаю, когда-нибудь роботы будут делать почти всю работу по дому."],
        ["The train leaves at seven forty.", "Поезд отправляется в семь сорок."]
      ],
      vocab: [
        { word: "arrange", ipa: "/əˈreɪndʒ/", translation: "договориться, организовать", example: "I've arranged a meeting with the bank." },
        { word: "appointment", ipa: "/əˈpɔɪntmənt/", translation: "запись (к врачу), назначенная встреча", example: "I have a doctor's appointment on Tuesday." },
        { word: "book", ipa: "/bʊk/", translation: "бронировать", example: "We've booked a table for eight." },
        { word: "cancel", ipa: "/ˈkænsəl/", translation: "отменить", example: "They canceled the concert because of the storm." },
        { word: "postpone", ipa: "/poʊstˈpoʊn/", translation: "отложить, перенести", example: "Can we postpone the meeting until Friday?" },
        { word: "intend", ipa: "/ɪnˈtend/", translation: "намереваться", example: "I intend to finish this book by Sunday." },
        { word: "schedule", ipa: "/ˈskedʒuːl/", translation: "расписание, график", example: "My schedule is very busy this week." },
        { word: "forecast", ipa: "/ˈfɔːrkæst/", translation: "прогноз", example: "The forecast says it will be sunny." },
        { word: "definitely", ipa: "/ˈdefənətli/", translation: "точно, определённо", example: "I'll definitely come to your party." },
        { word: "probably", ipa: "/ˈprɑːbəbli/", translation: "вероятно, наверное", example: "She'll probably be late again." },
        { word: "look forward to", ipa: "/ˌlʊk ˈfɔːrwərd tə/", translation: "ждать с нетерпением", example: "I'm looking forward to the holidays." }
      ],
      dialogue: {
        title: "Plans for Saturday",
        context: "Амир хочет позвать коллегу Веру на концерт и узнаёт её планы на выходные.",
        lines: [
          { speaker: "Amir", text: "Are you doing anything on Saturday, Vera?", translation: "Вера, у тебя есть планы на субботу?" },
          { speaker: "Vera", text: "Yes, I'm meeting my cousin at the airport at ten. She's flying in from Minsk.", translation: "Да, в десять встречаю сестру в аэропорту. Она прилетает из Минска." },
          { speaker: "Amir", text: "Oh, nice. And in the afternoon?", translation: "О, здорово. А днём?" },
          { speaker: "Vera", text: "I'm going to clean the apartment. It's a mess! Why?", translation: "Собираюсь убраться в квартире. Там бардак! А что?" },
          { speaker: "Amir", text: "There's a jazz concert in the park. I'm going to buy tickets tonight.", translation: "В парке джазовый концерт. Я сегодня вечером собираюсь купить билеты." },
          { speaker: "Vera", text: "Sounds fun! But have you seen the forecast? It's going to rain all weekend.", translation: "Звучит здорово! Но ты видел прогноз? Все выходные будет дождь." },
          { speaker: "Amir", text: "Hmm, you're right. Then I'll look for an indoor concert.", translation: "Хм, точно. Тогда поищу концерт в помещении." },
          { speaker: "Vera", text: "Good idea. And I'll ask my cousin. I think she'll love it.", translation: "Хорошая мысль. А я спрошу сестру. Думаю, ей понравится." }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "— We've run out of milk. — Really? I ___ some on my way home.",
          options: ["will buy", "buy", "am buying"],
          answer: 0,
          explanation: "Человек решает прямо сейчас, узнав новость, — will."
        },
        {
          id: "e2", type: "choice",
          prompt: "Look at those dark clouds! It ___ soon.",
          options: ["is going to rain", "rains", "is raining"],
          answer: 0,
          explanation: "Прогноз по тому, что видно сейчас, — be going to."
        },
        {
          id: "e3", type: "choice",
          prompt: "I ___ the dentist at 4:15 tomorrow. I made the appointment last week.",
          options: ["am seeing", "see", "saw"],
          answer: 0,
          explanation: "Договорённость с точным временем — Present Continuous."
        },
        {
          id: "e4", type: "gap",
          prompt: "I've made a decision: I ___ learn to drive this year.",
          answers: ["am going to"],
          hint: "be going to",
          explanation: "Намерение, решённое заранее, — am going to."
        },
        {
          id: "e5", type: "gap",
          prompt: "— This bag is really heavy. — Don't worry, I ___ help you.",
          answers: ["will"],
          hint: "will или going to?",
          explanation: "Предложение помощи в момент речи — will."
        },
        {
          id: "e6", type: "choice",
          prompt: "What ___ tonight? Do you want to come to the cinema with us?",
          options: ["are you doing", "did you do", "do you do"],
          answer: 0,
          explanation: "О планах на вечер спрашиваем в Present Continuous."
        },
        {
          id: "e7", type: "choice",
          prompt: "I think robots ___ most of our housework in thirty years.",
          options: ["will do", "are doing", "do"],
          answer: 0,
          explanation: "Прогноз-мнение (I think) — will."
        },
        {
          id: "e8", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["cancel", "отменить"],
            ["postpone", "отложить"],
            ["appointment", "запись к врачу"],
            ["forecast", "прогноз"],
            ["book", "бронировать"]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери вопрос.",
          answer: "Are you doing anything this weekend?",
          distractors: ["will"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери предложение.",
          answer: "I'm going to start running next month.",
          distractors: ["will"]
        },
        {
          id: "e11", type: "listen",
          audio: "Hi, it's Olga. Just a quick message about tomorrow. I'm meeting some clients at nine, so I can't take Misha to school. Can you do it? I'll pick him up at four.",
          prompt: "What is Olga doing at nine tomorrow?",
          options: ["Taking Misha to school", "Meeting clients", "Picking Misha up"],
          answer: 1
        },
        {
          id: "e12", type: "dictation",
          audio: "Look at the sky. It's going to snow."
        },
        {
          id: "e13", type: "speak",
          phrase: "I'm meeting my sister at the station tonight.",
          translation: "Сегодня вечером я встречаю сестру на вокзале."
        },
        {
          id: "e14", type: "reading",
          title: "See you on Friday!",
          passage: "Hi Mira! Great news: I've finally booked my tickets! I'm flying to Kazan on Friday, and my plane lands at six in the evening. Don't worry about meeting me at the airport. My cousin is picking me up, and he's driving me to your place after dinner. On Saturday morning I'm going to visit the Kremlin, because last time I didn't have time. Do you want to come? In the afternoon I'm meeting an old colleague for coffee, but it won't take long. I've seen the forecast, and it's going to be cold and windy all weekend, so I'm going to bring my warmest coat. Oh, and I've got a surprise for you. I won't tell you what it is, but I think you'll love it! On Sunday my train leaves at ten past nine in the evening, so we'll have the whole day together. I'm really looking forward to it! Hugs, Sveta",
          questions: [
            { prompt: "How will Sveta get from the airport?", options: ["Mira is meeting her", "Her cousin is picking her up", "She's taking a taxi"], answer: 1 },
            { prompt: "What is Sveta going to do on Saturday morning?", options: ["Visit the Kremlin", "Meet a colleague", "Buy a warm coat"], answer: 0 },
            { prompt: "What does the forecast say?", options: ["It will be warm and sunny", "It will be cold and windy", "It will snow on Sunday"], answer: 1 }
          ]
        }
      ],
      summary: [
        "will — решение в момент речи, обещание, помощь, прогноз-мнение.",
        "be going to — заранее решённое намерение и прогноз по признакам.",
        "Present Continuous — договорённость с временем и людьми: I'm meeting Anna at six.",
        "Расписание — Present Simple: The train leaves at 7:40."
      ]
    },
    {
      id: "b1-u3-l2",
      title: "When I get there... when, as soon as, until",
      topic: "Future time clauses",
      grammarRef: "future-time-clauses",
      theory: "В русском будущее время стоит в обеих частях: «Когда **приеду**, **позвоню**». В английском после **when, as soon as, until, before, after** о будущем говорим в **Present Simple**, а will остаётся только в главной части:\n\n- **When I get** there, **I'll call** you.\n- **As soon as** the landlord **gives** us the keys, we**'ll move** in.\n- **Before** you **sign** the contract, read it carefully.\n\n**Типичная ошибка:** When I will get there... — так нельзя. Запомни: после этих слов will не ставим.\n\n**until** — «пока не», «до тех пор пока». В русском здесь есть «не», в английском — нет:\n\n- Подожди, пока я **не** вернусь. → Wait **until I come** back. (не until I don't come)\n\nЕсли важно, что действие **закончится**, можно взять Present Perfect: I'll call you as soon as I**'ve finished** the report.\n\nЗапятая: если придаточное идёт первым, ставим запятую. Если вторым — не нужна: I'll call you when I get there.\n\n**Осторожно с when в вопросе!** Когда when — вопросительное слово, will нормально: **When will** you be back? А вот в ответе: I'll be back when I **finish** work.",
      examples: [
        ["I'll call you when I get home.", "Я позвоню, когда приду домой."],
        ["As soon as we get the keys, we'll move in.", "Как только получим ключи, сразу въедем."],
        ["Don't leave until I come back.", "Не уходи, пока я не вернусь."],
        ["Before you sign the contract, read it carefully.", "Прежде чем подписать договор, внимательно его прочитай."],
        ["We'll buy a sofa after we move.", "Мы купим диван после переезда."],
        ["I'll text you as soon as I've finished.", "Напишу, как только закончу."],
        ["When will you be back?", "Когда ты вернёшься?"]
      ],
      vocab: [
        { word: "move", ipa: "/muːv/", translation: "переезжать", example: "We're moving to a bigger apartment." },
        { word: "pack", ipa: "/pæk/", translation: "упаковывать, собирать вещи", example: "Have you packed your suitcase yet?" },
        { word: "unpack", ipa: "/ʌnˈpæk/", translation: "распаковывать", example: "I still haven't unpacked all the boxes." },
        { word: "settle in", ipa: "/ˌsetəl ˈɪn/", translation: "обустроиться, освоиться", example: "Call us when you settle in." },
        { word: "sign", ipa: "/saɪn/", translation: "подписывать", example: "Please sign here." },
        { word: "deposit", ipa: "/dɪˈpɑːzɪt/", translation: "залог, депозит", example: "The deposit is one month's rent." },
        { word: "landlord", ipa: "/ˈlændlɔːrd/", translation: "арендодатель, хозяин квартиры", example: "Our landlord lives on the first floor." },
        { word: "neighborhood", ipa: "/ˈneɪbərhʊd/", translation: "район, округа", example: "It's a quiet neighborhood with lots of trees." },
        { word: "furniture", ipa: "/ˈfɜːrnɪtʃər/", translation: "мебель", example: "We need some furniture for the bedroom." },
        { word: "as soon as", ipa: "/əz ˈsuːn əz/", translation: "как только", example: "Text me as soon as you land." },
        { word: "until", ipa: "/ənˈtɪl/", translation: "пока не, до тех пор пока", example: "Stay here until the rain stops." },
        { word: "get the keys", ipa: "/ˌɡet ðə ˈkiːz/", translation: "получить ключи", example: "We get the keys on Monday." }
      ],
      dialogue: {
        title: "Moving day",
        context: "Даша спрашивает друга Игоря о переезде в новую квартиру.",
        lines: [
          { speaker: "Dasha", text: "When are you moving into the new apartment?", translation: "Когда вы переезжаете в новую квартиру?" },
          { speaker: "Igor", text: "On the fifteenth, as soon as the landlord gives us the keys.", translation: "Пятнадцатого, как только хозяин отдаст нам ключи." },
          { speaker: "Dasha", text: "Have you signed the contract yet?", translation: "Вы уже подписали договор?" },
          { speaker: "Igor", text: "Not yet. We'll sign it when we pay the deposit next week.", translation: "Ещё нет. Подпишем, когда на следующей неделе внесём залог." },
          { speaker: "Dasha", text: "Do you need help with the boxes?", translation: "Помочь вам с коробками?" },
          { speaker: "Igor", text: "Yes, please! But we can't start until the old tenants leave.", translation: "Да, пожалуйста! Но начать мы не сможем, пока не съедут старые жильцы." },
          { speaker: "Dasha", text: "No problem. Text me before you go, and I'll bring my car.", translation: "Не вопрос. Напиши перед выездом, и я подъеду на машине." },
          { speaker: "Igor", text: "Thanks! When we settle in, we'll have a housewarming party.", translation: "Спасибо! Когда обустроимся, устроим новоселье." }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "I'll call you when I ___ home.",
          options: ["get", "will get", "got"],
          answer: 0,
          explanation: "После when о будущем — Present Simple, а не will."
        },
        {
          id: "e2", type: "choice",
          prompt: "We can't start the meeting until Sergei ___.",
          options: ["arrives", "will arrive", "doesn't arrive"],
          answer: 0,
          explanation: "Until уже значит «пока не», отрицание не нужно; will после until не ставим."
        },
        {
          id: "e3", type: "gap",
          prompt: "As soon as I ___ a job, I'll rent my own place.",
          answers: ["find", "have found"],
          hint: "find",
          explanation: "После as soon as — Present Simple (или Present Perfect), но не will."
        },
        {
          id: "e4", type: "gap",
          prompt: "Please don't leave ___ I come back.",
          answers: ["until", "till"],
          hint: "пока не",
          explanation: "Until — «пока не», без отрицания после него."
        },
        {
          id: "e5", type: "choice",
          prompt: "When ___ the exam results?",
          options: ["will we know", "we will know", "we know"],
          answer: 0,
          explanation: "Здесь when — вопросительное слово, поэтому will можно; порядок слов вопросительный."
        },
        {
          id: "e6", type: "gap",
          prompt: "Before you ___ the contract, read it carefully.",
          answers: ["sign"],
          hint: "sign",
          explanation: "После before — Present Simple."
        },
        {
          id: "e7", type: "choice",
          prompt: "I ___ you a postcard as soon as I arrive in Rome.",
          options: ["will send", "send", "sent"],
          answer: 0,
          explanation: "Will — в главной части, Present Simple — после as soon as."
        },
        {
          id: "e8", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["when", "когда"],
            ["as soon as", "как только"],
            ["until", "пока не"],
            ["before", "перед тем как"],
            ["after", "после того как"]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери предложение.",
          answer: "I'll text you when I get there.",
          distractors: ["will"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери предложение.",
          answer: "We won't buy furniture until we move.",
          distractors: ["don't"]
        },
        {
          id: "e11", type: "listen",
          audio: "Attention, please. The train to Moscow is delayed. It will leave as soon as the technicians finish their work. Please stay on the platform until we make another announcement.",
          prompt: "When will the train leave?",
          options: ["In ten minutes", "When the technicians finish", "After another train leaves"],
          answer: 1
        },
        {
          id: "e12", type: "dictation",
          audio: "Call me as soon as you get the keys."
        },
        {
          id: "e13", type: "speak",
          phrase: "I'll unpack the boxes when I have time.",
          translation: "Разберу коробки, когда будет время."
        },
        {
          id: "e14", type: "reading",
          title: "A new start in Tbilisi",
          passage: "Next month Kirill is moving to Tbilisi for work, and he has a lot to do before he leaves. His company has found him a small apartment, but he won't see it until he arrives. \"I'm a bit nervous,\" he admits. \"When I get there, I'll check everything carefully before I sign the contract.\" The landlord wants a deposit, so Kirill will transfer the money as soon as he opens a local bank account. He is not taking much furniture with him. He is going to sell his sofa and his desk before he goes, and he'll buy new ones after he settles in. His cat, Bublik, is staying with his parents until Kirill finds a place with a garden. Kirill doesn't speak Georgian yet, but he has already downloaded an app. \"I'll start lessons as soon as I unpack,\" he says. \"Until then, I'll just smile a lot.\"",
          questions: [
            { prompt: "When will Kirill pay the deposit?", options: ["Before he leaves", "As soon as he opens a bank account", "When he sells his sofa"], answer: 1 },
            { prompt: "Where is Bublik staying for now?", options: ["With Kirill's parents", "In the new apartment", "With the landlord"], answer: 0 },
            { prompt: "What will Kirill do as soon as he unpacks?", options: ["Buy a desk", "Start Georgian lessons", "Look for a garden"], answer: 1 }
          ]
        }
      ],
      summary: [
        "После when, as soon as, until, before, after о будущем — Present Simple: When I get there, I'll call.",
        "Will — только в главной части предложения.",
        "Until = «пока не», но отрицание не нужно: Wait until I come back.",
        "When в вопросе — другое дело: When will you be back?"
      ]
    },
    {
      id: "b1-u3-l3",
      title: "Карьера и планы на жизнь",
      topic: "Планы на будущее: карьера",
      grammarRef: "future-time-clauses",
      theory: "Когда рассказываешь о карьере и жизненных планах, все формы будущего работают вместе:\n\n- решённые планы — **going to**: I'm going to apply for a master's program.\n- договорённости — **Present Continuous**: I'm starting a new job on Monday.\n- предположения — **will** + probably / definitely: I'll probably stay in this city.\n- условия во времени — **when, as soon as, until** + Present Simple: When I graduate, I'm going to travel.\n\n**Где ставить probably и definitely:** в утверждении — после will, в отрицании — перед won't.\n\n- I**'ll probably** change jobs next year.\n- I **probably won't** get a promotion this year. (не won't probably)\n\n**Типичная ошибка: «через».** «Через пять лет» о будущем — **in** five years, а не after five years:\n\n- In five years, I'll have my own business. — Через пять лет у меня будет свой бизнес.\n\nAfter five years значит «после пяти лет (чего-то)»: After five years at the bank, he left.\n\nДля мягких планов пригодятся фразы: **I'm hoping to** get an internship. **I'd like to** work abroad one day. **I plan to** retire early.",
      examples: [
        ["When I graduate, I'm going to take a gap year.", "Когда окончу университет, возьму год перерыва."],
        ["I'm starting a new job on Monday.", "В понедельник я выхожу на новую работу."],
        ["I'll probably stay in this company for a few years.", "Наверное, я останусь в этой компании на несколько лет."],
        ["She probably won't get a promotion this year.", "В этом году её, скорее всего, не повысят."],
        ["In five years, I'll have my own business.", "Через пять лет у меня будет свой бизнес."],
        ["I won't start a business until I have some experience.", "Я не начну свой бизнес, пока не наберусь опыта."],
        ["I'm hoping to get an internship this summer.", "Надеюсь летом попасть на стажировку."]
      ],
      vocab: [
        { word: "career", ipa: "/kəˈrɪr/", translation: "карьера", example: "She wants a career in medicine." },
        { word: "promotion", ipa: "/prəˈmoʊʃən/", translation: "повышение (по службе)", example: "He got a promotion after two years." },
        { word: "apply for", ipa: "/əˈplaɪ fɔːr/", translation: "подавать заявку на", example: "I'm going to apply for a visa." },
        { word: "qualification", ipa: "/ˌkwɑːləfɪˈkeɪʃən/", translation: "квалификация, диплом", example: "You need a teaching qualification for this job." },
        { word: "internship", ipa: "/ˈɪntɜːrnʃɪp/", translation: "стажировка", example: "She did an internship at a TV channel." },
        { word: "graduate", ipa: "/ˈɡrædʒueɪt/", translation: "окончить (вуз, школу)", example: "My brother graduates in June." },
        { word: "salary", ipa: "/ˈsæləri/", translation: "зарплата (оклад)", example: "The salary is good, but the hours are long." },
        { word: "ambition", ipa: "/æmˈbɪʃən/", translation: "заветная цель, стремление", example: "His ambition is to become a pilot." },
        { word: "start a business", ipa: "/ˌstɑːrt ə ˈbɪznəs/", translation: "открыть своё дело", example: "They started a business selling cakes." },
        { word: "retire", ipa: "/rɪˈtaɪər/", translation: "уйти на пенсию", example: "My dad is going to retire next year." },
        { word: "settle down", ipa: "/ˌsetəl ˈdaʊn/", translation: "остепениться, осесть", example: "He wants to travel before he settles down." },
        { word: "gap year", ipa: "/ˈɡæp jɪr/", translation: "год перерыва (между учёбой и работой)", example: "I spent my gap year working in Peru." }
      ],
      dialogue: {
        title: "After graduation",
        context: "Алина и Том заканчивают университет и обсуждают, что будут делать дальше.",
        lines: [
          { speaker: "Alina", text: "So, what are you going to do when you graduate?", translation: "Ну что, чем займёшься после выпуска?" },
          { speaker: "Tom", text: "I'm going to apply for an internship at a design studio. I'm meeting the director on Monday.", translation: "Собираюсь подать заявку на стажировку в дизайн-студию. В понедельник встречаюсь с директором." },
          { speaker: "Alina", text: "Good luck! Do you want to stay there?", translation: "Удачи! Хочешь там остаться?" },
          { speaker: "Tom", text: "Maybe. If they offer me a job, I'll probably stay for a couple of years.", translation: "Может быть. Если предложат работу, наверное, останусь на пару лет." },
          { speaker: "Alina", text: "And after that?", translation: "А потом?" },
          { speaker: "Tom", text: "My big ambition is to start my own business. But I won't do it until I have some experience.", translation: "Моя большая цель — открыть своё дело. Но не раньше, чем наберусь опыта." },
          { speaker: "Alina", text: "That's smart. I'm going to take a gap year first. I want to travel before I settle down.", translation: "Разумно. А я сначала возьму год перерыва. Хочу попутешествовать, прежде чем осесть." },
          { speaker: "Tom", text: "Where are you going?", translation: "Куда поедешь?" },
          { speaker: "Alina", text: "I'm flying to Vietnam in September. I'll look for a job as soon as I come back.", translation: "В сентябре лечу во Вьетнам. Работу начну искать, как только вернусь." },
          { speaker: "Tom", text: "Sounds like a plan!", translation: "Отличный план!" }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "I ___ get a promotion this year. My boss isn't very happy with me.",
          options: ["probably won't", "won't probably", "don't probably"],
          answer: 0,
          explanation: "В отрицании probably стоит перед won't."
        },
        {
          id: "e2", type: "choice",
          prompt: "«Через три года я получу диплом». — I'll get my degree ___ three years.",
          options: ["in", "after", "through"],
          answer: 0,
          explanation: "«Через» о будущем — in: in three years."
        },
        {
          id: "e3", type: "gap",
          prompt: "I won't start a business until I ___ enough money.",
          answers: ["save", "have saved"],
          hint: "save",
          explanation: "После until — Present Simple (или Present Perfect), не will."
        },
        {
          id: "e4", type: "gap",
          prompt: "She's going to ___ for a job at a bank.",
          answers: ["apply"],
          hint: "подать заявку",
          explanation: "Apply for a job — подать заявку на вакансию."
        },
        {
          id: "e5", type: "choice",
          prompt: "What ___ to do after you graduate?",
          options: ["are you going", "will you going", "do you going"],
          answer: 0,
          explanation: "Вопрос о намерениях: What are you going to do?"
        },
        {
          id: "e6", type: "gap",
          prompt: "My grandfather wants to ___ at sixty-five and move to the country.",
          answers: ["retire"],
          hint: "уйти на пенсию",
          explanation: "Retire — уйти на пенсию."
        },
        {
          id: "e7", type: "gap",
          prompt: "My cousin ___ a new job on Monday. He signed the contract yesterday.",
          answers: ["is starting"],
          hint: "start, договорённость — Present Continuous",
          explanation: "Всё уже договорено и подписано — Present Continuous: is starting."
        },
        {
          id: "e8", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["promotion", "повышение"],
            ["salary", "зарплата"],
            ["internship", "стажировка"],
            ["retire", "уйти на пенсию"],
            ["graduate", "окончить вуз"]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери вопрос.",
          answer: "What are you going to do after school?",
          distractors: ["will"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери предложение.",
          answer: "I'll look for a job when I graduate.",
          distractors: ["graduated"]
        },
        {
          id: "e11", type: "listen",
          audio: "When I finish my degree, I'm going to take a gap year. My parents aren't happy about it, but I want to work on a farm in New Zealand before I start my career.",
          prompt: "What does the speaker want to do before starting a career?",
          options: ["Work on a farm", "Get a second degree", "Live with her parents"],
          answer: 0
        },
        {
          id: "e12", type: "dictation",
          audio: "She hopes to get a promotion next year."
        },
        {
          id: "e13", type: "speak",
          phrase: "I'm going to apply for an internship in spring.",
          translation: "Весной я собираюсь подать заявку на стажировку."
        },
        {
          id: "e14", type: "reading",
          title: "Three plans for the future",
          passage: "Polina is twenty-one and studies law in St. Petersburg. She graduates next June, and she already has an internship at a big company. \"If everything goes well, they'll offer me a job,\" she says. \"I'm going to stay there until I get enough experience, and then I'll probably open my own office.\" Ruslan is thirty-four and has worked as a bank manager for ten years. He has a good salary, but he isn't happy. \"I've always wanted to cook,\" he says. He is starting a cooking course in September, and as soon as he finishes it, he is going to look for a job in a restaurant. \"My parents think I'm crazy. Maybe they're right!\" Galina is fifty-eight and teaches history at a school. She is going to retire in two years, but she has no plans to stay at home. \"When I retire, I'll finally have time for my dream,\" she says. She wants to travel around South America and write a blog about it. \"I'm not going to settle down. I'm going to start a new adventure.\"",
          questions: [
            { prompt: "What will Polina probably do after she gets enough experience?", options: ["Open her own office", "Study abroad", "Become a teacher"], answer: 0 },
            { prompt: "What is Ruslan doing in September?", options: ["Leaving the bank", "Starting a cooking course", "Opening a restaurant"], answer: 1 },
            { prompt: "What is Galina's dream?", options: ["To stay at home", "To travel and write a blog", "To teach in South America"], answer: 1 }
          ]
        }
      ],
      summary: [
        "Планы — going to, договорённости — Present Continuous, предположения — will probably / definitely.",
        "I'll probably..., но I probably won't...",
        "«Через пять лет» — in five years, а не after five years.",
        "После when, as soon as, until — Present Simple: When I graduate, I'll travel."
      ]
    }
  ]
};
export default unit;
