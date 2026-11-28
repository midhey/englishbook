import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u4",
  title: "My day. Мой день",
  description: "Рассказываем о своём распорядке: Present Simple, вопросы и отрицания с do / does, время и дни недели.",
  lessons: [
    {
      id: "a1-u4-l1",
      title: "Present Simple: I work, she works",
      topic: "Present Simple",
      grammarRef: "present-simple",
      theory: "**Present Simple** — время для того, что происходит **регулярно**: привычки, распорядок дня, работа, факты. По-русски это обычное настоящее время: «Я работаю в банке», «Она встаёт в семь».\n\nФорма простая — глагол без изменений: I **work**, you **work**, we **live**, they **cook**.\n\nНо с **he / she / it** глагол получает окончание **-s**: she **works**, he **lives**, it **starts**. Это главное правило урока, и его чаще всего забывают.\n\nОсобые случаи написания:\n\n- после s, sh, ch, x, o — **-es**: watch → watch**es**, finish → finish**es**, go → go**es**, do → do**es**;\n- согласная + y → **-ies**: study → stud**ies**; но гласная + y — просто -s: play → play**s**;\n- have → **has**.\n\nОкончание читается по-разному: [s] — works, [z] — lives, goes, [ɪz] — watches, finishes.\n\n**Типичные ошибки русскоговорящих:**\n\n- забыть -s: «She work» → **She works**;\n- добавить to be: «I am work» → **I work**. To be и обычный глагол вместе в этом времени не ставим.\n\nПолезные слова для распорядка: get up, take a shower, have breakfast, go to work, come home, go to bed. Обрати внимание: «завтракать, обедать, ужинать» по-английски чаще всего **have breakfast / lunch / dinner** — с глаголом have.",
      examples: [
        ["I get up at seven.", "Я встаю в семь."],
        ["She works in a bank.", "Она работает в банке."],
        ["We live in Kazan.", "Мы живём в Казани."],
        ["He watches TV in the evening.", "Вечером он смотрит телевизор."],
        ["My sister studies law.", "Моя сестра учится на юриста."],
        ["The shop opens at nine.", "Магазин открывается в девять."],
        ["Dad has breakfast and goes to work.", "Папа завтракает и идёт на работу."]
      ],
      vocab: [
        { word: "get up", ipa: "/ˌɡet ˈʌp/", translation: "вставать (с кровати)", example: "I get up at seven." },
        { word: "wake up", ipa: "/ˌweɪk ˈʌp/", translation: "просыпаться", example: "She wakes up very early." },
        { word: "take a shower", ipa: "/ˌteɪk ə ˈʃaʊər/", translation: "принимать душ", example: "He takes a shower every morning." },
        { word: "have breakfast", ipa: "/ˌhæv ˈbrekfəst/", translation: "завтракать", example: "We have breakfast together." },
        { word: "go to work", ipa: "/ˌɡoʊ tə ˈwɜːrk/", translation: "идти (ехать) на работу", example: "My mom goes to work by bus." },
        { word: "start", ipa: "/stɑːrt/", translation: "начинать(ся)", example: "My day starts at six." },
        { word: "finish", ipa: "/ˈfɪnɪʃ/", translation: "заканчивать(ся)", example: "She finishes work at five." },
        { word: "come home", ipa: "/ˌkʌm ˈhoʊm/", translation: "приходить домой", example: "Dad comes home late." },
        { word: "cook dinner", ipa: "/ˌkʊk ˈdɪnər/", translation: "готовить ужин", example: "I cook dinner for my family." },
        { word: "watch TV", ipa: "/ˌwɑːtʃ ˌtiːˈviː/", translation: "смотреть телевизор", example: "They watch TV in the evening." },
        { word: "go to bed", ipa: "/ˌɡoʊ tə ˈbed/", translation: "ложиться спать", example: "He goes to bed at eleven." },
        { word: "live", ipa: "/lɪv/", translation: "жить", example: "We live in a small town." },
        { word: "study", ipa: "/ˈstʌdi/", translation: "учиться, изучать", example: "My brother studies at college." }
      ],
      dialogue: {
        title: "Rita's day",
        context: "Короткий рассказ о дне пекаря Риты.",
        lines: [
          { speaker: "", text: "Rita is a baker. She lives in a small town near Lisbon.", translation: "Рита — пекарь. Она живёт в маленьком городке под Лиссабоном." },
          { speaker: "", text: "Her day starts very early.", translation: "Её день начинается очень рано." },
          { speaker: "", text: "She gets up, takes a shower and goes to the bakery.", translation: "Она встаёт, принимает душ и идёт в пекарню." },
          { speaker: "", text: "Her husband, Rui, works there too.", translation: "Её муж Руй тоже там работает." },
          { speaker: "", text: "They make bread, and Rui cooks breakfast for the team.", translation: "Они пекут хлеб, а Руй готовит завтрак для всей команды." },
          { speaker: "", text: "The bakery opens early, and people buy fresh bread on their way to work.", translation: "Пекарня открывается рано, и люди покупают свежий хлеб по дороге на работу." },
          { speaker: "", text: "Rita finishes work after lunch and comes home.", translation: "Рита заканчивает работу после обеда и приходит домой." },
          { speaker: "", text: "In the evening she watches TV or reads a book.", translation: "Вечером она смотрит телевизор или читает книгу." },
          { speaker: "", text: "And she goes to bed early, of course!", translation: "И ложится спать рано, конечно!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "She ___ in a bank.",
          options: ["work", "works", "is work"],
          answer: 1,
          explanation: "С she глагол получает -s: she works."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "I ___ up at seven every day.",
          options: ["get", "gets", "am get"],
          answer: 0,
          explanation: "С I глагол без изменений, to be не нужен."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "My brother ___ TV every evening. (watch)",
          answers: ["watches"],
          hint: "watch",
          explanation: "После ch добавляем -es: watches."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Lena ___ English at college. (study)",
          answers: ["studies"],
          hint: "study",
          explanation: "Согласная + y → -ies: studies."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "He ___ to bed very late. (go)",
          answers: ["goes"],
          hint: "go",
          explanation: "go → goes."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "We ___ in a small apartment. (live)",
          answers: ["live"],
          hint: "live",
          explanation: "С we окончание не нужно: we live."
        },
        {
          id: "e7",
          type: "match",
          prompt: "Соедини глагол и его форму с he / she.",
          pairs: [
            ["work", "works"],
            ["watch", "watches"],
            ["study", "studies"],
            ["play", "plays"],
            ["have", "has"],
            ["go", "goes"]
          ]
        },
        {
          id: "e8",
          type: "choice",
          prompt: "Как сказать «Я работаю в больнице»?",
          options: ["I am work in a hospital.", "I work in a hospital.", "I works in a hospital."],
          answer: 1,
          explanation: "В Present Simple to be не добавляем, а с I нет окончания -s."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Она принимает душ и завтракает».",
          answer: "She takes a shower and has breakfast.",
          distractors: ["have", "take"]
        },
        {
          id: "e10",
          type: "listen",
          audio: "My sister is a nurse. She works at night and sleeps in the day.",
          prompt: "Когда сестра работает?",
          options: ["Утром", "Днём", "Ночью"],
          answer: 2
        },
        {
          id: "e11",
          type: "dictation",
          audio: "He gets up and has breakfast."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "I get up, take a shower and go to work.",
          translation: "Я встаю, принимаю душ и иду на работу."
        },
        {
          id: "e13",
          type: "reading",
          title: "Two neighbors",
          passage: "Sam and Tara are neighbors, but their days are very different. Sam is a taxi driver. He works at night. He comes home in the morning, has breakfast and goes to bed. He gets up in the afternoon. Tara is a teacher. She gets up early, takes a shower and goes to school by bus. She finishes work at four and cooks dinner for her family. In the evening, Sam starts work and Tara watches TV. They only see each other at the door: one goes out, and the other comes in.",
          questions: [
            { prompt: "What is Sam's job?", options: ["A teacher", "A taxi driver", "A cook"], answer: 1 },
            { prompt: "Sam goes to bed…", options: ["in the morning", "in the afternoon", "at night"], answer: 0 },
            { prompt: "Tara goes to school…", options: ["by car", "on foot", "by bus"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Present Simple — привычки, распорядок, факты: I work, they live.",
        "С he / she / it — окончание -s: she works, he goes, it starts.",
        "watches, finishes, goes; studies, но plays; have → has.",
        "Не добавляй to be: I work, а не «I am work»."
      ]
    },
    {
      id: "a1-u4-l2",
      title: "do / does: вопросы и отрицания",
      topic: "Present Simple: вопросы и отрицания",
      grammarRef: "present-simple",
      theory: "С to be вопрос строится просто: Are you…? Но с обычными глаголами так нельзя — нужен **вспомогательный глагол do / does**. Он сам не переводится, просто «включает» вопрос или отрицание.\n\n**Вопрос:**\n\n- **Do** I / you / we / they work? — **Do** you **drive**?\n- **Does** he / she / it work? — **Does** she **live** here?\n\n**Отрицание:**\n\n- I / you / we / they **don't** (do not) work;\n- he / she / it **doesn't** (does not) work.\n\n**Важно:** окончание -s «переезжает» в does. Основной глагол после does и doesn't всегда в начальной форме: She **doesn't work** (а не «doesn't works»), **Does** he **like** tea? (а не «Does he likes»).\n\n**Краткие ответы:** Yes, I **do**. / No, I **don't**. Yes, she **does**. / No, she **doesn't**.\n\n**С вопросительным словом** порядок тот же, слово просто встаёт в начало: **Where do** you work? **What time does** she get up?\n\n**Типичные ошибки:**\n\n- задать вопрос интонацией, как по-русски: «You like coffee?» → **Do you like coffee?**\n- смешать с to be: «Are you work?» → **Do you work?**\n- «She don't» → **She doesn't**.\n\nА **have** в американском варианте ведёт себя как обычный глагол: **Do you have** a car? — No, I **don't**.",
      examples: [
        ["Do you drive?", "Ты водишь машину?"],
        ["No, I don't. I walk.", "Нет. Я хожу пешком."],
        ["Does your brother work here?", "Твой брат здесь работает?"],
        ["She doesn't drink coffee.", "Она не пьёт кофе."],
        ["Where do you have lunch?", "Где ты обедаешь?"],
        ["What time does the shop open?", "Во сколько открывается магазин?"],
        ["We don't know his phone number.", "Мы не знаем его номер телефона."]
      ],
      vocab: [
        { word: "office", ipa: "/ˈɑːfɪs/", translation: "офис", example: "Do you work in an office?" },
        { word: "drive", ipa: "/draɪv/", translation: "водить машину, ехать на машине", example: "She doesn't drive." },
        { word: "walk", ipa: "/wɔːk/", translation: "ходить пешком, гулять", example: "I walk to work." },
        { word: "have lunch", ipa: "/ˌhæv ˈlʌntʃ/", translation: "обедать", example: "Where do you have lunch?" },
        { word: "coffee", ipa: "/ˈkɑːfi/", translation: "кофе", example: "Do you drink coffee?" },
        { word: "tea", ipa: "/tiː/", translation: "чай", example: "He doesn't like tea." },
        { word: "early", ipa: "/ˈɜːrli/", translation: "рано; ранний", example: "Do you get up early?" },
        { word: "weekend", ipa: "/ˈwiːkend/", translation: "выходные", example: "What do you do on weekends?" },
        { word: "homework", ipa: "/ˈhoʊmwɜːrk/", translation: "домашнее задание", example: "Does he do his homework?" },
        { word: "like", ipa: "/laɪk/", translation: "нравиться, любить", example: "I like my job." },
        { word: "need", ipa: "/niːd/", translation: "нуждаться, «мне нужно»", example: "Do you need help?" },
        { word: "speak", ipa: "/spiːk/", translation: "говорить (на языке)", example: "Does she speak English?" },
        { word: "know", ipa: "/noʊ/", translation: "знать", example: "I don't know." }
      ],
      dialogue: {
        title: "New colleagues",
        context: "Мэй и Йонас недавно работают в одной компании. Они болтают у кофемашины.",
        lines: [
          { speaker: "Jonas", text: "Do you live near the office?", translation: "Ты живёшь рядом с офисом?" },
          { speaker: "Mei", text: "No, I don't. I live in Brookfield.", translation: "Нет. Я живу в Брукфилде." },
          { speaker: "Jonas", text: "Do you drive to work?", translation: "На работу ездишь на машине?" },
          { speaker: "Mei", text: "No, I don't drive. I take the train. And you?", translation: "Нет, я не вожу. Езжу на поезде. А ты?" },
          { speaker: "Jonas", text: "I walk. It's only ten minutes.", translation: "Я хожу пешком. Всего десять минут." },
          { speaker: "Mei", text: "Lucky you! Does your wife work here too?", translation: "Везёт! А твоя жена тоже здесь работает?" },
          { speaker: "Jonas", text: "No, she doesn't. She's a nurse. She works at the hospital.", translation: "Нет. Она медсестра, работает в больнице." },
          { speaker: "Mei", text: "Do you have lunch here?", translation: "Ты обедаешь здесь?" },
          { speaker: "Jonas", text: "Yes, I do. The café downstairs is nice, but the coffee isn't great.", translation: "Да. Кафе внизу хорошее, но кофе там так себе." },
          { speaker: "Mei", text: "That's OK. I don't drink coffee. I like tea.", translation: "Ничего страшного. Я не пью кофе. Я люблю чай." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "___ you speak French?",
          options: ["Do", "Does", "Are"],
          answer: 0,
          explanation: "С you — do. To be с обычным глаголом не используем."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "___ she live near you?",
          options: ["Do", "Does", "Is"],
          answer: 1,
          explanation: "С she — does."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Какое предложение правильное?",
          options: ["He doesn't works on weekends.", "He don't work on weekends.", "He doesn't work on weekends."],
          answer: 2,
          explanation: "С he — doesn't, а после него глагол без -s."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "I ___ drink coffee. (Я не пью кофе.)",
          answers: ["don't"],
          hint: "отрицание",
          explanation: "С I — don't (do not)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "My dad ___ like tea. (Папа не любит чай.)",
          answers: ["doesn't"],
          hint: "отрицание",
          explanation: "my dad = he, поэтому doesn't."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Where ___ your sister work?",
          answers: ["does"],
          hint: "do или does",
          explanation: "your sister = she, поэтому does. Глагол work — без -s."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "— Do you have lunch at work? — Yes, I ___.",
          answers: ["do"],
          hint: "краткий ответ",
          explanation: "Вопрос с do — ответ Yes, I do."
        },
        {
          id: "e8",
          type: "match",
          prompt: "Подбери краткий ответ к вопросу.",
          pairs: [
            ["Do you drive?", "Yes, I do."],
            ["Does she walk to work?", "Yes, she does."],
            ["Do they speak English?", "No, they don't."],
            ["Does he need help?", "No, he doesn't."],
            ["Do we know them?", "No, we don't."]
          ]
        },
        {
          id: "e9",
          type: "choice",
          prompt: "Как спросить «Ты работаешь в офисе?»",
          options: ["Are you work in an office?", "Do you work in an office?", "You work in an office?"],
          answer: 1,
          explanation: "Вопрос с обычным глаголом строим через do."
        },
        {
          id: "e10",
          type: "order",
          prompt: "Собери вопрос: «Что ты делаешь по выходным?»",
          answer: "What do you do on weekends?",
          distractors: ["does", "are"]
        },
        {
          id: "e11",
          type: "order",
          prompt: "Собери предложение: «Он не делает домашнее задание».",
          answer: "He doesn't do his homework.",
          distractors: ["does", "don't"]
        },
        {
          id: "e12",
          type: "listen",
          audio: "I don't drive. I usually walk to work, but on rainy days I take the bus.",
          prompt: "Как говорящий обычно добирается до работы?",
          options: ["На машине", "Пешком", "На такси"],
          answer: 1
        },
        {
          id: "e13",
          type: "dictation",
          audio: "Does she know your phone number?"
        },
        {
          id: "e14",
          type: "speak",
          phrase: "Do you like coffee or tea?",
          translation: "Ты любишь кофе или чай?"
        },
        {
          id: "e15",
          type: "reading",
          title: "A note for a new roommate",
          passage: "Hi, Lucas! Welcome to the apartment! Here are some notes about me. I'm a student, and I study at night, so I don't get up early. I don't eat meat, but I cook a lot, so take my food. I don't mind! I don't have a car, but I've got a bike. It's in the yard. Our neighbor, Mrs. Hill, doesn't like noise after ten. And the cat? She isn't mine. She lives next door, but she visits us every day! Ines",
          questions: [
            { prompt: "Does Ines get up early?", options: ["Yes, she does.", "No, she doesn't."], answer: 1 },
            { prompt: "What has Ines got?", options: ["A car", "A bike", "A cat"], answer: 1 },
            { prompt: "Who doesn't like noise after ten?", options: ["Lucas", "The cat", "Mrs. Hill"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Вопрос: Do you…? Does she…? Отрицание: don't / doesn't.",
        "После does и doesn't глагол без -s: Does he work? She doesn't work.",
        "Краткие ответы: Yes, I do. / No, she doesn't.",
        "Не говори «Are you work?» — только Do you work?"
      ]
    },
    {
      id: "a1-u4-l3",
      title: "Время и дни недели: at, on, in",
      topic: "Предлоги времени at, on, in",
      grammarRef: "prepositions-of-time",
      theory: "Русские «в», «во», «по» в выражениях времени переводятся тремя разными предлогами.\n\n**at** — точное время и короткие моменты:\n\n- **at** seven, **at** half past eight, **at** noon;\n- **at night** — ночью.\n\n**on** — дни:\n\n- **on** Monday, **on** Friday evening;\n- **on weekends** — по выходным (американский вариант).\n\n**in** — части суток (и более длинные периоды: месяцы, годы):\n\n- **in the morning**, **in the afternoon**, **in the evening**.\n\nЗапомни пару-исключение: **in the evening**, но **at night**.\n\n**Без предлога:** перед every, this, next, tomorrow, today: I work **every day**. See you **tomorrow**. I'm free **this evening**.\n\n**Как сказать время:**\n\n- 7:00 — **seven o'clock**;\n- 7:30 — **half past seven** или просто **seven thirty**;\n- 7:15 — **a quarter past seven** или **seven fifteen**;\n- 7:45 — **a quarter to eight** или **seven forty-five**.\n\nСпросить: **What time is it?** — «Который час?» и **What time do you get up?** — «Во сколько ты встаёшь?»\n\nДни недели всегда с **большой буквы**: Monday, Tuesday…\n\n**Типичные ошибки:** «in Monday» → **on Monday**, «at the morning» → **in the morning**, «in night» → **at night**.",
      examples: [
        ["I get up at seven o'clock.", "Я встаю в семь часов."],
        ["We have English on Tuesday.", "У нас английский во вторник."],
        ["She works in the evening.", "Она работает вечером."],
        ["He doesn't sleep at night.", "Он не спит по ночам."],
        ["The shop opens at half past nine.", "Магазин открывается в половине десятого."],
        ["What time is it? It's a quarter to six.", "Который час? Без четверти шесть."],
        ["I go to the gym every Friday.", "Я хожу в спортзал каждую пятницу."]
      ],
      vocab: [
        { word: "Monday", ipa: "/ˈmʌndeɪ/", translation: "понедельник", example: "I start work on Monday." },
        { word: "Tuesday", ipa: "/ˈtuːzdeɪ/", translation: "вторник", example: "We have English on Tuesday." },
        { word: "Wednesday", ipa: "/ˈwenzdeɪ/", translation: "среда", example: "She's free on Wednesday." },
        { word: "Thursday", ipa: "/ˈθɜːrzdeɪ/", translation: "четверг", example: "I go to the gym on Thursday." },
        { word: "Friday", ipa: "/ˈfraɪdeɪ/", translation: "пятница", example: "See you on Friday!" },
        { word: "Saturday", ipa: "/ˈsætərdeɪ/", translation: "суббота", example: "We don't work on Saturday." },
        { word: "Sunday", ipa: "/ˈsʌndeɪ/", translation: "воскресенье", example: "On Sunday I visit my parents." },
        { word: "o'clock", ipa: "/əˈklɑːk/", translation: "ровно (о времени: «… часов»)", example: "It's three o'clock." },
        { word: "half past", ipa: "/ˈhæf ˌpæst/", translation: "половина (… часа), «тридцать минут»", example: "The film starts at half past eight." },
        { word: "quarter", ipa: "/ˈkwɔːrtər/", translation: "четверть (пятнадцать минут)", example: "It's a quarter past six." },
        { word: "morning", ipa: "/ˈmɔːrnɪŋ/", translation: "утро", example: "I drink tea in the morning." },
        { word: "afternoon", ipa: "/ˌæftərˈnuːn/", translation: "день, время после полудня", example: "He sleeps in the afternoon." },
        { word: "evening", ipa: "/ˈiːvnɪŋ/", translation: "вечер", example: "We watch films in the evening." },
        { word: "at night", ipa: "/ət ˈnaɪt/", translation: "ночью", example: "She works at night." }
      ],
      dialogue: {
        title: "When are you free?",
        context: "Ольга и Кевин учат языки друг у друга и договариваются о встрече.",
        lines: [
          { speaker: "Kevin", text: "When are you free this week?", translation: "Когда ты свободна на этой неделе?" },
          { speaker: "Olga", text: "I work every day, but on Wednesday I finish at five.", translation: "Я работаю каждый день, но в среду заканчиваю в пять." },
          { speaker: "Kevin", text: "Hmm, I have a class on Wednesday evening. What about Thursday?", translation: "Хм, у меня в среду вечером занятие. А в четверг?" },
          { speaker: "Olga", text: "On Thursday I go to the gym at six.", translation: "В четверг я в шесть иду в спортзал." },
          { speaker: "Kevin", text: "OK. Do you work on Saturday?", translation: "Ладно. А в субботу ты работаешь?" },
          { speaker: "Olga", text: "No, I don't. On Saturday I'm free in the morning.", translation: "Нет. В субботу утром я свободна." },
          { speaker: "Kevin", text: "Great! Coffee at ten?", translation: "Отлично! Кофе в десять?" },
          { speaker: "Olga", text: "Ten is a bit early. What about half past eleven?", translation: "В десять рановато. Может, в половине двенадцатого?" },
          { speaker: "Kevin", text: "Perfect. See you on Saturday at half past eleven!", translation: "Идеально. Увидимся в субботу в половине двенадцатого!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I have English ___ Monday.",
          options: ["at", "on", "in"],
          answer: 1,
          explanation: "С днями недели — on."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "The film starts ___ eight o'clock.",
          options: ["at", "on", "in"],
          answer: 0,
          explanation: "С точным временем — at."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "She reads ___ the evening.",
          options: ["at", "on", "in"],
          answer: 2,
          explanation: "Части суток — in the morning / afternoon / evening."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "I don't work ___ night.",
          answers: ["at"],
          hint: "at, on или in",
          explanation: "Исключение: in the evening, но at night."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "We visit Grandma ___ Sunday.",
          answers: ["on"],
          hint: "at, on или in",
          explanation: "С днями недели — on."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "He drinks coffee ___ the morning.",
          answers: ["in"],
          hint: "at, on или in",
          explanation: "in the morning — утром."
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Какое предложение правильное?",
          options: ["I see him every day.", "I see him at every day.", "I see him in every day."],
          answer: 0,
          explanation: "Перед every предлог не нужен."
        },
        {
          id: "e8",
          type: "match",
          prompt: "Соедини день недели и перевод.",
          pairs: [
            ["Monday", "понедельник"],
            ["Tuesday", "вторник"],
            ["Wednesday", "среда"],
            ["Thursday", "четверг"],
            ["Friday", "пятница"],
            ["Saturday", "суббота"]
          ]
        },
        {
          id: "e9",
          type: "listen",
          audio: "The museum is open from Tuesday to Sunday. On Monday it's closed.",
          prompt: "В какой день музей закрыт?",
          options: ["В понедельник", "Во вторник", "В воскресенье"],
          answer: 0
        },
        {
          id: "e10",
          type: "listen",
          audio: "My train leaves at a quarter past seven.",
          prompt: "Во сколько уходит поезд?",
          options: ["6:45", "7:15", "7:45"],
          answer: 1
        },
        {
          id: "e11",
          type: "order",
          prompt: "Собери предложение: «Я встаю в семь часов».",
          answer: "I get up at seven o'clock.",
          distractors: ["in", "on"]
        },
        {
          id: "e12",
          type: "dictation",
          audio: "We meet on Friday evening."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "See you on Saturday at half past eleven.",
          translation: "Увидимся в субботу в половине двенадцатого."
        },
        {
          id: "e14",
          type: "reading",
          title: "Nora's week",
          passage: "Hi, I'm Nora, and I'm a nurse. My week is busy! On Monday, Tuesday and Wednesday I work in the day. I start at seven in the morning and finish at three in the afternoon. On Thursday I don't work. I sleep late, and in the afternoon I go to the pool. On Friday and Saturday I work at night. I start at eight in the evening and finish at seven in the morning. On Sunday I visit my parents. My mom cooks a big lunch, and we eat in the yard.",
          questions: [
            { prompt: "When does Nora go to the pool?", options: ["On Friday evening", "On Thursday afternoon", "On Sunday morning"], answer: 1 },
            { prompt: "What time does Nora start work on Friday?", options: ["At seven in the morning", "At three in the afternoon", "At eight in the evening"], answer: 2 },
            { prompt: "What does Nora do on Sunday?", options: ["She visits her parents.", "She works at night.", "She goes to the pool."], answer: 0 }
          ]
        }
      ],
      summary: [
        "at — точное время: at seven, at half past six, at night.",
        "on — дни: on Monday, on Friday evening.",
        "in — части суток: in the morning, in the afternoon, in the evening.",
        "Без предлога: every day, this morning, tomorrow."
      ]
    }
  ]
};

export default unit;
