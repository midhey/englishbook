import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u2",
  title: "Looking ahead. Взгляд в будущее",
  description: "Future Continuous и Future Perfect: что ты будешь делать в определённый момент, что успеешь к сроку и как делать прогнозы о технологиях.",
  lessons: [
    {
      id: "b2-u2-l1",
      title: "This time tomorrow: Future Continuous",
      topic: "Future Continuous",
      grammarRef: "future-continuous-perfect",
      theory: "**Future Continuous** показывает действие, которое **будет в процессе** в определённый момент будущего.\n\n**Форма:** will be + глагол с -ing, одинаково для всех лиц: I'll be working, she'll be flying. Отрицание: won't be + -ing. Вопрос: Will you be using…?\n\nКогда он нужен:\n\n- действие в процессе в конкретный момент: **This time tomorrow** I'll be flying to Seoul. At eight, we'll be having dinner;\n- то, что произойдёт «само собой», по обычному ходу дел: I'll be passing the bank anyway — I can pay the bill for you;\n- вежливый вопрос о чужих планах, без давления: **Will you be using** the car tonight? (звучит мягче, чем Will you use…, которое похоже на просьбу).\n\nХорошая новость: русское «буду + несовершенный вид» («завтра в это время я буду лететь») очень похоже по смыслу. Типичная ошибка — сказать просто I will fly, когда важно, что действие будет **идти** в тот момент: At ten I'll be sleeping — «в десять я буду спать (уже буду в процессе)».\n\nДва напоминания:\n\n- после when, if, as soon as будущее не ставим: When you arrive, I'll be waiting at the exit (не when you will arrive);\n- глаголы состояния (know, own, believe) в эту форму не ставятся: I'll know the results tomorrow.",
      examples: [
        ["This time next week, I'll be lying on a beach.", "В это время на следующей неделе я буду лежать на пляже."],
        ["Don't call at seven — we'll be having dinner.", "Не звони в семь — мы будем ужинать."],
        ["Will you be using the printer this afternoon?", "Ты будешь пользоваться принтером сегодня днём?"],
        ["I'll be passing the pharmacy anyway, so I can get your medicine.", "Я всё равно буду проходить мимо аптеки, так что могу купить тебе лекарство."],
        ["When you land, I'll be waiting at the exit.", "Когда ты приземлишься, я буду ждать у выхода."],
        ["She won't be working on Friday — she's taking a day off.", "В пятницу она не будет работать — берёт выходной."]
      ],
      vocab: [
        { word: "this time tomorrow", ipa: "/ðɪs ˌtaɪm təˈmɑːroʊ/", translation: "завтра в это же время", example: "This time tomorrow, I'll be sitting on the plane." },
        { word: "commute", ipa: "/kəˈmjuːt/", translation: "ездить на работу; дорога на работу", example: "I'll be commuting by train from next month." },
        { word: "shift", ipa: "/ʃɪft/", translation: "смена (на работе)", example: "She'll be working the night shift all week." },
        { word: "layover", ipa: "/ˈleɪoʊvər/", translation: "пересадка (с ожиданием)", example: "We have a five-hour layover in Istanbul." },
        { word: "board", ipa: "/bɔːrd/", translation: "садиться (в самолёт, поезд)", example: "Passengers will be boarding in ten minutes." },
        { word: "deadline", ipa: "/ˈdedlaɪn/", translation: "крайний срок", example: "I'll be working late because of the deadline." },
        { word: "look forward to", ipa: "/ˌlʊk ˈfɔːrwərd tə/", translation: "ждать с нетерпением", example: "I'm looking forward to seeing you next week." },
        { word: "relocate", ipa: "/ˌriːˈloʊkeɪt/", translation: "переезжать (по работе)", example: "The company is relocating to Toronto." },
        { word: "jet lag", ipa: "/ˈdʒet ˌlæɡ/", translation: "сбой биоритмов после перелёта", example: "I'll probably be fighting jet lag all week." },
        { word: "itinerary", ipa: "/aɪˈtɪnəreri/", translation: "маршрут, план поездки", example: "I'll send you my itinerary tonight." },
        { word: "take over", ipa: "/ˌteɪk ˈoʊvər/", translation: "взять на себя (дела, обязанности)", example: "Marco will be taking over my projects." }
      ],
      dialogue: {
        title: "Finding time for a call",
        context: "Том и Прия работают вместе и пытаются найти время для созвона, пока Прия в командировке.",
        lines: [
          { speaker: "Tom", text: "Can we have a quick call on Friday morning?", translation: "Можем коротко созвониться в пятницу утром?" },
          { speaker: "Priya", text: "Friday morning won't work, I'm afraid. I'll be flying to Seoul.", translation: "Боюсь, утро пятницы не подойдёт. Я буду лететь в Сеул." },
          { speaker: "Tom", text: "Ah, right. What about the afternoon?", translation: "А, точно. А днём?" },
          { speaker: "Priya", text: "I'll be sitting at the airport in Doha. I have a six-hour layover.", translation: "Я буду сидеть в аэропорту Дохи. У меня пересадка на шесть часов." },
          { speaker: "Tom", text: "Six hours? That sounds awful.", translation: "Шесть часов? Ужас какой." },
          { speaker: "Priya", text: "It's fine. I'll be working on the report anyway, so I can call you from there.", translation: "Да ничего. Я всё равно буду работать над отчётом, так что могу позвонить оттуда." },
          { speaker: "Tom", text: "Perfect. Will you be using your work laptop?", translation: "Отлично. Ты будешь с рабочего ноутбука?" },
          { speaker: "Priya", text: "Yes. Send me the link, and I'll be waiting for your call at three.", translation: "Да. Пришли ссылку, и в три я буду ждать твоего звонка." },
          { speaker: "Tom", text: "Great. And good luck with the jet lag!", translation: "Супер. И удачи с акклиматизацией!" },
          { speaker: "Priya", text: "Thanks. This time next week I'll be exploring Seoul, so I won't complain.", translation: "Спасибо. Через неделю в это время я буду гулять по Сеулу, так что жаловаться не стану." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Don't call me at eight tonight — I ___ dinner with my parents.",
          options: ["will be having", "will having", "have been having", "am have"],
          answer: 0,
          explanation: "Действие будет в процессе в конкретный момент (at eight): will be + -ing."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which question is correct?",
          options: [
            "Will you using the car tonight?",
            "Will you be using the car tonight?",
            "Are you will use the car tonight?",
            "Do you be using the car tonight?"
          ],
          answer: 1,
          explanation: "Вопрос в Future Continuous: Will + подлежащее + be + -ing. Так вежливо спрашивают о чужих планах."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "This time tomorrow, we ___ over the Atlantic.",
          answers: ["will be flying", "are going to be flying"],
          hint: "fly, Future Continuous",
          explanation: "This time tomorrow — действие будет идти в этот момент: will be flying."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Don't worry, I ___ for you at the exit when you land.",
          answers: ["will be waiting", "am going to be waiting"],
          hint: "wait, Future Continuous",
          explanation: "К моменту твоего приземления я уже буду в процессе ожидания: will be waiting. После when — Present: when you land."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "From next month, Olivia ___ to work by train because her office is relocating.",
          answers: ["will be commuting"],
          hint: "commute, Future Continuous",
          explanation: "Будущее действие, которое будет происходить регулярно и «само собой»: will be commuting."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "___ you be needing the meeting room this afternoon?",
          answers: ["Will"],
          hint: "вспомогательный глагол",
          explanation: "Вежливый вопрос о планах: Will you be needing…?"
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери вопрос: «Ты будешь проходить мимо почты?»",
          answer: "Will you be passing the post office?",
          distractors: ["are", "pass"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Она не придёт на вечеринку».",
          answer: "She won't be coming to the party.",
          distractors: ["doesn't", "come"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь слово и перевод.",
          pairs: [
            ["layover", "пересадка"],
            ["board", "садиться в самолёт"],
            ["commute", "ездить на работу"],
            ["jet lag", "сбой биоритмов после перелёта"],
            ["itinerary", "план поездки"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "I'm sorry, I can't talk this afternoon. I'll be interviewing job candidates until five.",
          prompt: "What will the speaker be doing this afternoon?",
          options: ["Flying to London", "Visiting the dentist", "Interviewing candidates", "Packing for a trip"],
          answer: 2
        },
        {
          id: "e11",
          type: "dictation",
          audio: "This time next week, I'll be lying on a beach."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Will you be using the car this evening?",
          translation: "Ты будешь брать машину сегодня вечером?"
        },
        {
          id: "e13",
          type: "reading",
          title: "Moving to Toronto",
          passage: "Hi team,\n\nAs you know, I'll be relocating to our Toronto office at the end of the month, so here is how the next few weeks will look. Next week I'll be working from home on Monday and Tuesday because the movers will be packing up my apartment. On Wednesday I'll be visiting the warehouse with Marco, who will be taking over my projects while I settle in. Please send him your questions from now on. On the twenty-second I'll be flying to Toronto. It's a long journey with a layover in Frankfurt, so I won't be checking my email that day. For the first two weeks there, I'll be meeting new clients almost every day, and because of the time difference I'll still be sleeping when you start work. If something is urgent, call Marco rather than me. Don't worry, though: I'll still be joining our Friday video calls, even though for me they'll be starting at seven in the morning! Thank you all for three wonderful years. I'll really miss our coffee breaks.\n\nBest,\nHelen",
          questions: [
            {
              prompt: "Why will Helen work from home on Monday and Tuesday?",
              options: ["She will be ill.", "Movers will be packing her apartment.", "She will be flying.", "The office will be closed."],
              answer: 1
            },
            {
              prompt: "Who should the team contact if something is urgent?",
              options: ["Helen", "The new clients", "Marco", "The movers"],
              answer: 2
            },
            {
              prompt: "What won't Helen be doing on the day of her flight?",
              options: ["Checking her email", "Changing planes in Frankfurt", "Traveling", "Flying to Toronto"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Future Continuous = will be + -ing: действие будет в процессе в определённый момент будущего.",
        "Сигналы: this time tomorrow, at eight tonight, this time next week.",
        "Will you be using…? — вежливый способ спросить о чужих планах.",
        "После when, if, as soon as — Present: When you arrive, I'll be waiting."
      ]
    },
    {
      id: "b2-u2-l2",
      title: "By then it will be done: Future Perfect",
      topic: "Future Perfect",
      grammarRef: "future-continuous-perfect",
      theory: "**Future Perfect** показывает действие, которое **закончится до** определённого момента в будущем. Это как Past Perfect, только с точкой отсчёта в будущем.\n\n**Форма:** will have + V3: I'll have finished, they'll have left. Отрицание: won't have + V3. Вопрос: Will you have finished…?\n\nТипичные сигналы: **by** + время (by Friday, by 2030, by then — к пятнице, к тому времени), **by the time** + Present, in two years' time (через два года).\n\n- By Friday, I'**ll have sent** all the invitations. — К пятнице я уже разошлю все приглашения.\n- By the time you get here, we'**ll have eaten**. — Когда ты доберёшься, мы уже поедим.\n\nВ русском мы говорим просто «закончу, разошлю» (будущее совершенного вида), поэтому частая ошибка — By Friday I will finish. Носитель поймёт, но фраза звучит так, будто ты закончишь именно в пятницу, а не к пятнице. Ещё одна ловушка: после by the time будущее не ставится — by the time you **get** here, а не will get.\n\n**Future Perfect Continuous** (will have been + -ing) подчёркивает длительность к будущему моменту: In June, I'**ll have been working** here for ten years. Глаголы состояния и be — в простой форме: In May, we'**ll have been** married for five years.",
      examples: [
        ["By the end of the year, I'll have paid off my loan.", "К концу года я уже выплачу кредит."],
        ["By the time you wake up, I'll have left for the airport.", "Когда ты проснёшься, я уже уеду в аэропорт."],
        ["Will you have finished the report by Monday?", "Ты закончишь отчёт к понедельнику?"],
        ["Don't come at six — I won't have cleaned the apartment yet.", "Не приходи в шесть — я ещё не успею убраться."],
        ["In June, they'll have been together for ten years.", "В июне будет десять лет, как они вместе."],
        ["By May, she'll have been studying Italian for three years.", "К маю она будет учить итальянский уже три года."]
      ],
      vocab: [
        { word: "by then", ipa: "/baɪ ˈðen/", translation: "к тому времени", example: "Come in July. By then, we'll have finished the repairs." },
        { word: "pay off", ipa: "/ˌpeɪ ˈɔːf/", translation: "выплатить (долг) полностью", example: "We'll have paid off the mortgage in ten years." },
        { word: "save up", ipa: "/ˌseɪv ˈʌp/", translation: "накопить", example: "She's saving up for a new laptop." },
        { word: "graduate", ipa: "/ˈɡrædʒueɪt/", translation: "окончить (вуз, школу)", example: "He'll have graduated by next summer." },
        { word: "mortgage", ipa: "/ˈmɔːrɡɪdʒ/", translation: "ипотека", example: "They took out a mortgage to buy the house." },
        { word: "milestone", ipa: "/ˈmaɪlstoʊn/", translation: "важный этап, веха", example: "Finishing the first year was a real milestone." },
        { word: "achieve", ipa: "/əˈtʃiːv/", translation: "достичь", example: "By forty, I'll have achieved most of my goals." },
        { word: "retire", ipa: "/rɪˈtaɪər/", translation: "выйти на пенсию", example: "My dad will retire next spring." },
        { word: "fluent", ipa: "/ˈfluːənt/", translation: "свободно говорящий (на языке)", example: "I hope to be fluent in Spanish in two years." },
        { word: "anniversary", ipa: "/ˌænɪˈvɜːrsəri/", translation: "годовщина", example: "It's our tenth wedding anniversary next week." },
        { word: "goal", ipa: "/ɡoʊl/", translation: "цель", example: "My main goal this year is to run a marathon." }
      ],
      dialogue: {
        title: "Plans for next year",
        context: "Марта и Джона обсуждают планы на следующий год.",
        lines: [
          { speaker: "Marta", text: "So, any big goals for next year?", translation: "Ну что, есть большие цели на следующий год?" },
          { speaker: "Jonah", text: "Lots. By next December, I'll have paid off my student loan.", translation: "Куча. К следующему декабрю я уже выплачу студенческий кредит." },
          { speaker: "Marta", text: "Wow, that's a real milestone! How?", translation: "Ого, это серьёзный рубеж! Как тебе это удалось?" },
          { speaker: "Jonah", text: "I've been saving up for ages. And by the summer, I'll have finished my master's degree.", translation: "Я давно откладываю. А к лету я ещё и закончу магистратуру." },
          { speaker: "Marta", text: "Impressive. I'm hoping to be fluent in Italian by then.", translation: "Впечатляет. А я надеюсь к тому времени свободно говорить по-итальянски." },
          { speaker: "Jonah", text: "How long will you have been studying it by then?", translation: "А сколько ты к тому моменту уже будешь его учить?" },
          { speaker: "Marta", text: "Almost three years. And in June, Paolo and I will have been together for ten years.", translation: "Почти три года. А в июне будет десять лет, как мы с Паоло вместе." },
          { speaker: "Jonah", text: "Your tenth anniversary! Are you planning something special?", translation: "Десятая годовщина! Планируете что-то особенное?" },
          { speaker: "Marta", text: "A trip to Sicily. By the time we get there, I'll have learned enough Italian to order dinner, I hope.", translation: "Поездку на Сицилию. Надеюсь, к тому времени я выучу итальянский достаточно, чтобы заказать ужин." },
          { speaker: "Jonah", text: "I'm sure you will.", translation: "Уверен, что выучишь." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "By the end of the month, we ___ the whole house.",
          options: ["will painted", "have painted", "will have painted", "will be paint"],
          answer: 2,
          explanation: "By the end of the month — действие закончится до этого момента: will have + V3."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: [
            "By the time you get here, I'll have cooked dinner.",
            "By the time you will get here, I'll have cooked dinner.",
            "By the time you get here, I'll cooked dinner.",
            "By the time you'll have got here, I cook dinner."
          ],
          answer: 0,
          explanation: "После by the time — Present (you get), в главной части — will have + V3."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "By 2030, Lena ___ from university.",
          answers: ["will have graduated"],
          hint: "graduate, Future Perfect",
          explanation: "К 2030 году окончание вуза уже будет в прошлом: will have graduated."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Don't come at seven — I ___ work by then.",
          answers: ["won't have finished", "will not have finished"],
          hint: "not finish",
          explanation: "К семи работа ещё не будет закончена: won't have finished."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "In June, my parents ___ married for twenty-five years.",
          answers: ["will have been"],
          hint: "be",
          explanation: "Be — глагол состояния, поэтому простая форма: will have been married."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "By the time she retires, Ms. Novak ___ at the same school for forty years.",
          answers: ["will have been teaching"],
          hint: "teach, Future Perfect Continuous",
          explanation: "Длительность к будущему моменту: will have been + -ing."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери вопрос: «Ты закончишь отчёт к пятнице?»",
          answer: "Will you have finished the report by Friday?",
          distractors: ["are", "until"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «К тому времени мы накопим достаточно денег».",
          answer: "By then, we will have saved enough money.",
          distractors: ["until", "has"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь слово и перевод.",
          pairs: [
            ["pay off", "выплатить полностью"],
            ["save up", "накопить"],
            ["milestone", "важный этап"],
            ["retire", "выйти на пенсию"],
            ["anniversary", "годовщина"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "By the time the guests arrive, I'll have cleaned the apartment, but I won't have done the shopping.",
          prompt: "What will be done before the guests arrive?",
          options: ["The shopping", "The cleaning", "Nothing"],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "By next summer, I will have paid off my loan."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "By the time you read this, I'll have left.",
          translation: "Когда ты это прочитаешь, я уже уеду."
        },
        {
          id: "e13",
          type: "reading",
          title: "A letter to my future self",
          passage: "Dear Future Me,\n\nToday is my thirtieth birthday, and I'm writing this letter to open in ten years. I wonder how many of my plans will have come true by then. By the time you read this, I hope you'll have left this tiny apartment and moved somewhere with a garden. You'll probably have paid off the car loan, too — it only has three years to go. I really hope you'll have finally learned to play the piano. Don't laugh: Mom has been offering me her old piano for ages, and one day I'll say yes. At work, I'd love to have my own team. If everything goes well, you'll have been working at the same company for fourteen years, which sounds both impressive and a little scary. Or maybe you'll have changed careers completely. Most of all, I hope you'll have stayed close to the people who matter: Mom, my sister Jess, and my friends from college. If some of these things haven't happened, that's OK. Plans change. Just promise me one thing: don't stop being curious.\n\nLove,\nMe (at thirty)",
          questions: [
            {
              prompt: "When should the letter be opened?",
              options: ["Next year", "In three years", "In ten years", "In fourteen years"],
              answer: 2
            },
            {
              prompt: "How long has the writer been working at her company now?",
              options: ["About four years", "Fourteen years", "Ten years", "Three years"],
              answer: 0
            },
            {
              prompt: "What does the writer want most of all?",
              options: ["To live in a house with a garden", "To stay close to the important people in her life", "To learn the piano", "To change careers"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Future Perfect = will have + V3: действие закончится до момента в будущем.",
        "Сигналы: by Friday, by then, by the time + Present, in two years' time.",
        "By Friday I'll have finished — «к пятнице», а By Friday I'll finish звучит как «в пятницу».",
        "Длительность к будущему моменту — will have been + -ing; с be и глаголами состояния — will have been / will have known."
      ]
    },
    {
      id: "b2-u2-l3",
      title: "Tomorrow's world: making predictions",
      topic: "Прогнозы о будущем",
      grammarRef: "future-continuous-perfect",
      theory: "Говоря о будущем технологий, мы почти никогда не уверены на сто процентов. В английском есть удобная шкала уверенности.\n\n- **will definitely / will certainly** — точно: Prices will definitely go up.\n- **will probably / is likely to** — скорее всего: Robots are likely to do most of the cleaning.\n- **may / might / could** — возможно: Phones might disappear completely.\n- **probably won't / is unlikely to** — скорее всего, нет: Paper books are unlikely to vanish.\n- **I doubt (that)…** — сомневаюсь: I doubt that machines will ever feel emotions.\n\n**Порядок слов:** probably и definitely стоят **после will**, но **перед won't**: It will probably rain. It probably won't rain. Типичная ошибка — won't probably.\n\nЕщё одна особенность: где по-русски говорят «я думаю, что не…», англичане чаще переносят отрицание в начало: **I don't think** robots will replace teachers (а не I think robots won't…).\n\nДля прогнозов отлично работают формы этого юнита:\n\n- Future Continuous — что будет происходить: In twenty years, we'll be traveling in driverless cars;\n- Future Perfect — что уже случится к моменту: By 2050, cities will have banned private cars.\n\nLikely — прилагательное, поэтому нужен глагол be: Prices **are likely to** rise (а не prices likely to rise).",
      examples: [
        ["Driverless cars are likely to become common.", "Беспилотные машины, скорее всего, станут обычным делом."],
        ["Paper books probably won't disappear.", "Бумажные книги, скорее всего, не исчезнут."],
        ["I don't think robots will replace teachers.", "Не думаю, что роботы заменят учителей."],
        ["In twenty years, we'll be talking to our cars.", "Лет через двадцать мы будем разговаривать со своими машинами."],
        ["By 2040, scientists will have found new sources of energy.", "К 2040 году учёные найдут новые источники энергии."],
        ["I doubt that we'll ever live on Mars.", "Сомневаюсь, что мы когда-нибудь будем жить на Марсе."]
      ],
      vocab: [
        { word: "driverless", ipa: "/ˈdraɪvərləs/", translation: "беспилотный", example: "Driverless taxis are already being tested." },
        { word: "artificial intelligence", ipa: "/ˌɑːrtɪˌfɪʃəl ɪnˈtelɪdʒəns/", translation: "искусственный интеллект", example: "Artificial intelligence will change many jobs." },
        { word: "wearable", ipa: "/ˈwerəbəl/", translation: "носимый (гаджет)", example: "Wearable devices can track your sleep." },
        { word: "device", ipa: "/dɪˈvaɪs/", translation: "устройство", example: "How many devices do you use every day?" },
        { word: "replace", ipa: "/rɪˈpleɪs/", translation: "заменить", example: "Will tablets replace textbooks?" },
        { word: "widespread", ipa: "/ˌwaɪdˈspred/", translation: "широко распространённый", example: "Online shopping has become widespread." },
        { word: "outdated", ipa: "/ˌaʊtˈdeɪtɪd/", translation: "устаревший", example: "My laptop is completely outdated." },
        { word: "breakthrough", ipa: "/ˈbreɪkθruː/", translation: "прорыв (научный)", example: "Scientists have made a major breakthrough." },
        { word: "privacy", ipa: "/ˈpraɪvəsi/", translation: "частная жизнь, конфиденциальность", example: "Smart speakers raise questions about privacy." },
        { word: "rely on", ipa: "/rɪˈlaɪ ɑːn/", translation: "полагаться на", example: "We rely on our phones for almost everything." },
        { word: "forecast", ipa: "/ˈfɔːrkæst/", translation: "прогноз", example: "Most forecasts about the future turn out wrong." },
        { word: "likely", ipa: "/ˈlaɪkli/", translation: "вероятный", example: "It's likely to rain this afternoon." }
      ],
      dialogue: {
        title: "Will we still drive?",
        context: "Грейс и Омар записывают выпуск подкаста о технологиях будущего.",
        lines: [
          { speaker: "Grace", text: "Do you think we'll still be driving our own cars in twenty years?", translation: "Как думаешь, через двадцать лет мы ещё будем сами водить машины?" },
          { speaker: "Omar", text: "I doubt it. Driverless cars are likely to be widespread by then.", translation: "Сомневаюсь. К тому времени беспилотники, скорее всего, будут повсюду." },
          { speaker: "Grace", text: "Maybe, but I don't think people will trust them completely.", translation: "Может быть, но не думаю, что люди будут им полностью доверять." },
          { speaker: "Omar", text: "Why not? We already rely on machines for almost everything.", translation: "Почему нет? Мы и так почти во всём полагаемся на машины." },
          { speaker: "Grace", text: "True. My watch tells me when to sleep and when to drink water.", translation: "Это правда. Мои часы говорят мне, когда спать и когда пить воду." },
          { speaker: "Omar", text: "Exactly. Wearable devices will probably replace phones.", translation: "Вот именно. Носимые гаджеты, скорее всего, заменят телефоны." },
          { speaker: "Grace", text: "What worries me is privacy. Companies will know everything about us.", translation: "Меня беспокоит приватность. Компании будут знать о нас всё." },
          { speaker: "Omar", text: "They probably already do! But there might be stricter laws in the future.", translation: "Наверное, они и так уже знают! Но в будущем могут появиться более строгие законы." },
          { speaker: "Grace", text: "I hope so. By the time our kids grow up, today's gadgets will have become museum pieces.", translation: "Надеюсь. Когда наши дети вырастут, сегодняшние гаджеты станут музейными экспонатами." },
          { speaker: "Omar", text: "Just like my first phone. It's already hopelessly outdated.", translation: "Как мой первый телефон. Он уже безнадёжно устарел." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Robots ___ replace teachers completely.",
          options: ["won't probably", "probably won't", "don't probably", "probably don't will"],
          answer: 1,
          explanation: "Probably стоит перед won't, но после will: will probably / probably won't."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: [
            "Prices likely to rise next year.",
            "Prices are likely rise next year.",
            "Prices are like to rise next year.",
            "Prices are likely to rise next year."
          ],
          answer: 3,
          explanation: "Likely — прилагательное: be likely to + глагол."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "In ten years, most people ___ to work in driverless cars.",
          answers: ["will be traveling", "will be travelling", "will be going", "will be commuting"],
          hint: "travel, Future Continuous",
          explanation: "Что будет происходить в будущем периоде: will be + -ing."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "By 2040, scientists ___ a cure for many serious diseases.",
          answers: ["will have found", "will have discovered"],
          hint: "find, Future Perfect",
          explanation: "К 2040 году открытие уже будет сделано: will have found."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Phones are ___ to look completely different in twenty years.",
          answers: ["likely"],
          hint: "вероятно",
          explanation: "Be likely to + глагол — «скорее всего»."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Smartphones become ___ very quickly when new models appear.",
          answers: ["outdated", "obsolete"],
          hint: "устаревший",
          explanation: "Outdated — устаревший, «вышедший из моды»."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Носимые гаджеты, скорее всего, заменят смартфоны».",
          answer: "Wearable devices will probably replace smartphones.",
          alternatives: ["Wearable devices probably will replace smartphones."],
          distractors: ["won't", "likely"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Сомневаюсь, что машины когда-нибудь будут думать как люди».",
          answer: "I doubt that machines will ever think like humans.",
          distractors: ["never", "as"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь слово и определение.",
          pairs: [
            ["breakthrough", "an important new discovery"],
            ["privacy", "the right to keep your personal life to yourself"],
            ["widespread", "happening in many places or among many people"],
            ["forecast", "a statement about what will probably happen"],
            ["device", "a small machine made for a particular purpose"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Experts say that within fifteen years about half of all new cars will be electric, but driverless cars probably won't be common until much later.",
          prompt: "What does the speaker say about driverless cars?",
          options: [
            "They will be common very soon.",
            "Half of all new cars will be driverless.",
            "They probably won't be common for a long time.",
            "Experts don't believe in them at all."
          ],
          answer: 2
        },
        {
          id: "e11",
          type: "dictation",
          audio: "Wearable devices will probably replace our phones."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Driverless cars are likely to become widespread.",
          translation: "Беспилотные машины, скорее всего, станут повсеместными."
        },
        {
          id: "e13",
          type: "reading",
          title: "Life in 2050: three predictions",
          passage: "What will an ordinary day look like in 2050? We asked three experts. Dr. Amara Osei, who studies city transport, believes that most cities will have banned private cars from their centers by then. People will be traveling in small driverless shuttles that you call with an app, and many parking lots will have turned into parks. Tech journalist Ryan Molloy is less optimistic. He agrees that artificial intelligence will be everywhere, but he warns that we are likely to rely on it far too much. In his view, many people won't be able to read a map or remember a single phone number, and privacy will be the biggest political issue of the decade. Finally, Professor Lin Hu, a doctor, expects a medical breakthrough: wearable devices will be checking our health around the clock and will warn us about illnesses before we feel any symptoms. Of course, forecasts like these are often wrong. In the 1960s, many people were sure that we would all be flying to work by the year 2000. Still, all three experts agree on one thing: the technology itself is not the main question. What matters is how we decide to use it.",
          questions: [
            {
              prompt: "According to Dr. Osei, what will happen to many parking lots?",
              options: ["They will be more expensive.", "They will have become parks.", "They will be used by shuttles.", "They will move underground."],
              answer: 1
            },
            {
              prompt: "What is Ryan Molloy worried about?",
              options: ["Cars will be too expensive.", "Doctors will lose their jobs.", "People will depend on AI too much.", "Cities will be too crowded."],
              answer: 2
            },
            {
              prompt: "What do all three experts agree on?",
              options: ["How we use technology matters most.", "Forecasts are usually right.", "Private cars will disappear everywhere.", "Wearable devices are dangerous."],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Шкала уверенности: will definitely → will probably / be likely to → may, might → probably won't / be unlikely to → I doubt.",
        "Probably — после will, но перед won't: It will probably happen. It probably won't happen.",
        "Чаще говорят I don't think it will…, чем I think it won't…",
        "Для прогнозов: will be + -ing (что будет происходить) и will have + V3 (что уже случится к моменту)."
      ]
    }
  ]
};
export default unit;
