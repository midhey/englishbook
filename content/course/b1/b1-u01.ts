import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b1-u1",
  title: "Life experience. Жизненный опыт",
  description: "Учимся рассказывать о своём опыте и достижениях: Present Perfect или Past Simple, Present Perfect Continuous, for и since.",
  lessons: [
    {
      id: "b1-u1-l1",
      title: "Have you ever...? Present Perfect или Past Simple",
      topic: "Present Perfect vs Past Simple",
      grammarRef: "present-perfect",
      theory: "С Present Perfect ты уже знаком. Теперь главное — уверенно выбирать между ним и Past Simple. В русском в обоих случаях одно прошедшее время («я был в Риме»), поэтому выбор приходится делать по смыслу.\n\n**Past Simple** — действие закончилось в законченный период. Время названо или понятно из контекста: yesterday, last summer, in 2015, two years ago, when I was a child. Вопрос **When...?** — всегда Past Simple.\n\n**Present Perfect** (have/has + V3) — есть связь с настоящим:\n\n- опыт за жизнь без указания времени: I've climbed a volcano;\n- период ещё не закончился: today, this week, so far, in my life;\n- результат важен сейчас: I've lost my keys, I can't get in.\n\nОбычная схема разговора: начинаем с Present Perfect, а подробности рассказываем в Past Simple.\n\n- Have you ever been to Georgia? — Yes, I have. I **went** there in 2019. It **was** amazing.\n\n**Типичная ошибка:** ставить Present Perfect рядом с точным временем. Неверно: I have seen him yesterday. Верно: **I saw him yesterday.** Слова ago, last, yesterday, in + год — сигнал Past Simple.\n\nЕщё одна ловушка — **for** с законченным периодом: I **lived** in Portugal for a year (больше там не живу) — Past Simple. А I**'ve lived** here for a year — живу до сих пор.\n\nПосле **This is the first time...** всегда Present Perfect: This is the first time I've tried oysters.",
      examples: [
        ["Have you ever been to Georgia?", "Ты когда-нибудь был в Грузии?"],
        ["Yes, I went there two years ago.", "Да, я ездил туда два года назад."],
        ["I've visited four new cities so far this year.", "В этом году я уже побывал в четырёх новых городах."],
        ["She lived in Portugal for a year after university.", "После университета она год жила в Португалии."],
        ["When did you learn to swim?", "Когда ты научился плавать?"],
        ["This is the first time I've tried oysters.", "Я впервые пробую устриц."],
        ["We haven't seen each other since school.", "Мы не виделись со школы."]
      ],
      vocab: [
        { word: "experience", ipa: "/ɪkˈspɪriəns/", translation: "опыт; случай, впечатление", example: "Living in a dorm was a great experience." },
        { word: "abroad", ipa: "/əˈbrɔːd/", translation: "за границей; за границу", example: "Have you ever worked abroad?" },
        { word: "adventure", ipa: "/ədˈventʃər/", translation: "приключение", example: "Our trip to the mountains was a real adventure." },
        { word: "memorable", ipa: "/ˈmemərəbəl/", translation: "запоминающийся", example: "It was the most memorable day of my life." },
        { word: "unforgettable", ipa: "/ˌʌnfərˈɡetəbəl/", translation: "незабываемый", example: "We had an unforgettable week in Altai." },
        { word: "once", ipa: "/wʌns/", translation: "один раз; однажды", example: "I've been on a plane only once." },
        { word: "twice", ipa: "/twaɪs/", translation: "дважды", example: "She has failed her driving test twice." },
        { word: "recently", ipa: "/ˈriːsəntli/", translation: "недавно, в последнее время", example: "Have you read any good books recently?" },
        { word: "so far", ipa: "/soʊ ˈfɑːr/", translation: "пока что, на данный момент", example: "So far, everything has gone well." },
        { word: "lifetime", ipa: "/ˈlaɪftaɪm/", translation: "(вся) жизнь", example: "It was the trip of a lifetime." },
        { word: "try something new", ipa: "/ˌtraɪ ˌsʌmθɪŋ ˈnuː/", translation: "попробовать что-то новое", example: "I want to try something new this summer." }
      ],
      dialogue: {
        title: "Have you ever lived abroad?",
        context: "Лена и Маркус знакомятся на курсах фотографии и болтают в перерыве.",
        lines: [
          { speaker: "Marcus", text: "So, Lena, have you ever lived abroad?", translation: "Лена, а ты когда-нибудь жила за границей?" },
          { speaker: "Lena", text: "Yes, I have. I lived in Portugal for a year after university.", translation: "Да. После университета я год жила в Португалии." },
          { speaker: "Marcus", text: "Really? What did you do there?", translation: "Правда? И чем ты там занималась?" },
          { speaker: "Lena", text: "I worked at a small hotel near the ocean. It was an unforgettable year.", translation: "Работала в маленьком отеле у океана. Это был незабываемый год." },
          { speaker: "Marcus", text: "I've never lived abroad, but I've traveled a lot recently.", translation: "Я никогда не жил за границей, но в последнее время много путешествую." },
          { speaker: "Lena", text: "Where have you been this year?", translation: "Где ты побывал в этом году?" },
          { speaker: "Marcus", text: "I've been to Turkey and Armenia so far. I went to Yerevan in May.", translation: "Пока что в Турции и Армении. В Ереван я ездил в мае." },
          { speaker: "Lena", text: "Did you like it?", translation: "Тебе понравилось?" },
          { speaker: "Marcus", text: "I loved it! I tried so many new dishes there.", translation: "Очень! Я попробовал там столько новых блюд." },
          { speaker: "Lena", text: "Lucky you. I haven't traveled anywhere this year.", translation: "Везёт тебе. А я в этом году никуда не ездила." }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "We ___ to Kazan three years ago.",
          options: ["have moved", "moved", "have been moving"],
          answer: 1,
          explanation: "Three years ago — точное время в прошлом, поэтому Past Simple."
        },
        {
          id: "e2", type: "choice",
          prompt: "So far this year, Nadia ___ four books in Spanish.",
          options: ["has finished", "finished", "was finishing"],
          answer: 0,
          explanation: "So far this year — период ещё идёт, нужен Present Perfect."
        },
        {
          id: "e3", type: "gap",
          prompt: "When ___ you start working here?",
          answers: ["did"],
          hint: "вспомогательный глагол",
          explanation: "Вопрос с When всегда в Past Simple: When did you start...?"
        },
        {
          id: "e4", type: "gap",
          prompt: "Kevin ___ never seen the ocean, but he wants to go next summer.",
          answers: ["has"],
          hint: "have или has?",
          explanation: "Опыт до сих пор, подлежащее he — has never seen."
        },
        {
          id: "e5", type: "gap",
          prompt: "I ___ my arm when I was nine.",
          answers: ["broke"],
          hint: "break",
          explanation: "When I was nine — законченный момент в прошлом: Past Simple, broke."
        },
        {
          id: "e6", type: "choice",
          prompt: "— Have you ever eaten durian? — Yes, I ___ it last spring in Thailand.",
          options: ["have tried", "tried", "was trying"],
          answer: 1,
          explanation: "Ответ про опыт начинается с Present Perfect, но подробности с last spring — уже Past Simple."
        },
        {
          id: "e7", type: "choice",
          prompt: "This is the first time I ___ a cake myself.",
          options: ["have baked", "baked", "bake"],
          answer: 0,
          explanation: "После This is the first time... всегда Present Perfect."
        },
        {
          id: "e8", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["abroad", "за границей"],
            ["memorable", "запоминающийся"],
            ["so far", "пока что"],
            ["twice", "дважды"],
            ["adventure", "приключение"]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери вопрос.",
          answer: "Have you ever been to Mexico?",
          distractors: ["went"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери предложение.",
          answer: "I haven't seen her since Monday.",
          distractors: ["didn't"]
        },
        {
          id: "e11", type: "listen",
          audio: "Have I ever worked abroad? Yes, I have. After university I spent two years in Canada. I taught English to teenagers there, and I really loved it.",
          prompt: "What did the speaker do in Canada?",
          options: ["Studied at university", "Taught English", "Worked at a hotel"],
          answer: 1
        },
        {
          id: "e12", type: "dictation",
          audio: "She has never flown in a small plane."
        },
        {
          id: "e13", type: "speak",
          phrase: "I've been to Spain, but I haven't seen Madrid.",
          translation: "Я был в Испании, но Мадрид не видел."
        },
        {
          id: "e14", type: "reading",
          title: "A year of firsts",
          passage: "Last January, Sofia made a promise to herself: one new experience every month. Twelve months later, she has kept it. \"I have done more this year than in the previous five,\" she laughs. In February she took a pottery class, and in April she went camping alone for the first time. The summer was the busiest part. She learned to paddleboard on a lake near her town and volunteered at a music festival. Not everything went well. In October she tried rock climbing and fell on her first day, so her knee still hurts sometimes. \"That was the only real disaster,\" she says. So far, her favorite experience has been a night train across the country, because she met people from all over the world. Has she finished? Not quite. December has just started, and she hasn't decided what to do yet. Her friends have suggested ice skating, but Sofia wants something more unusual. \"I've never sung on a stage,\" she says. \"Maybe that's next.\"",
          questions: [
            { prompt: "What did Sofia do in April?", options: ["She took a pottery class", "She went camping alone", "She tried rock climbing"], answer: 1 },
            { prompt: "What has been her favorite experience so far?", options: ["Paddleboarding on a lake", "A night train trip", "Singing on a stage"], answer: 1 },
            { prompt: "What is true about December?", options: ["She has already chosen an activity", "She hasn't decided yet", "She has gone ice skating"], answer: 1 }
          ]
        }
      ],
      summary: [
        "Точное время в прошлом (yesterday, ago, last, in 2019) или вопрос When...? — Past Simple.",
        "Опыт без времени, незаконченный период (today, so far, this year) — Present Perfect: have/has + V3.",
        "Разговор начинаем с Present Perfect, детали рассказываем в Past Simple.",
        "This is the first time + Present Perfect."
      ]
    },
    {
      id: "b1-u1-l2",
      title: "I've been waiting for ages! Present Perfect Continuous",
      topic: "Present Perfect Continuous",
      grammarRef: "present-perfect-continuous",
      theory: "**Present Perfect Continuous** — have/has + been + глагол с -ing. Это время показывает действие, которое началось в прошлом и продолжается до сих пор или только что закончилось, и видны его следы.\n\n- I've been learning Spanish for two years. — Я учу испанский два года (и продолжаю).\n- You're out of breath! Have you been running? — Ты что, бегал?\n\nВ русском здесь обычно настоящее время: «Я жду тебя уже час». **Типичная ошибка** — перевести дословно: I am waiting for you for an hour. Если в русской фразе есть «уже час», «с утра», «давно» — в английском нужен Perfect: **I've been waiting for you for an hour.**\n\nОтрицание и вопрос:\n\n- I haven't been sleeping well lately.\n- How long have you been working here?\n\n**Continuous или простой Present Perfect?**\n\n- Continuous — процесс и длительность (How long?): I've been painting the kitchen all day. Руки в краске, и работа, может быть, ещё не закончена.\n- Simple — результат и количество (How many? How much?): I've painted two rooms. Готово.\n\nГлаголы состояния — know, like, want, believe, own, have в значении «иметь» — в Continuous не ставим: I've known Tom for ten years (не have been knowing).",
      examples: [
        ["I've been waiting for you for an hour!", "Я жду тебя уже час!"],
        ["How long have you been learning the guitar?", "Сколько ты уже учишься играть на гитаре?"],
        ["It's been raining since the morning.", "Дождь идёт с самого утра."],
        ["Your eyes are red. Have you been crying?", "У тебя красные глаза. Ты плакал?"],
        ["We've been renovating the kitchen all month.", "Мы весь месяц ремонтируем кухню."],
        ["I've written three emails this morning.", "Сегодня утром я написал три письма."],
        ["I've known Asel since we were kids.", "Я знаю Асель с детства."]
      ],
      vocab: [
        { word: "lately", ipa: "/ˈleɪtli/", translation: "в последнее время", example: "I've been feeling tired lately." },
        { word: "exhausted", ipa: "/ɪɡˈzɔːstɪd/", translation: "вымотанный, без сил", example: "After the move we were completely exhausted." },
        { word: "practice", ipa: "/ˈpræktɪs/", translation: "упражняться, репетировать", example: "She practices the piano every evening." },
        { word: "renovate", ipa: "/ˈrenəveɪt/", translation: "ремонтировать (дом, квартиру)", example: "They are renovating an old house in the village." },
        { word: "train", ipa: "/treɪn/", translation: "тренироваться", example: "He trains at the pool three times a week." },
        { word: "for ages", ipa: "/fər ˈeɪdʒɪz/", translation: "целую вечность, очень долго", example: "I haven't seen you for ages!" },
        { word: "all morning", ipa: "/ˌɔːl ˈmɔːrnɪŋ/", translation: "всё утро", example: "The baby has been crying all morning." },
        { word: "sore", ipa: "/sɔːr/", translation: "больной, ноющий (о мышцах, горле)", example: "My legs are sore after the hike." },
        { word: "mess", ipa: "/mes/", translation: "беспорядок, бардак", example: "Sorry about the mess in the hall." },
        { word: "out of breath", ipa: "/ˌaʊt əv ˈbreθ/", translation: "запыхавшийся", example: "I ran up the stairs and was out of breath." },
        { word: "get used to", ipa: "/ˌɡet ˈjuːst tə/", translation: "привыкать к", example: "I'm slowly getting used to the new schedule." }
      ],
      dialogue: {
        title: "You look exhausted!",
        context: "Таня встречает в парке соседа Раджа, который явно только что пробежал много километров.",
        lines: [
          { speaker: "Tanya", text: "Hi, Raj! You look exhausted. What have you been doing?", translation: "Привет, Радж! Ты весь вымотанный. Чем ты занимался?" },
          { speaker: "Raj", text: "I've been training for a half marathon. I've just come back from a long run.", translation: "Готовлюсь к полумарафону. Только что вернулся с длинной пробежки." },
          { speaker: "Tanya", text: "Wow! How long have you been running today?", translation: "Ого! И сколько ты сегодня бежал?" },
          { speaker: "Raj", text: "About two hours. And I've been training like this for three months.", translation: "Около двух часов. И тренируюсь так уже три месяца." },
          { speaker: "Tanya", text: "No wonder your legs are sore.", translation: "Неудивительно, что у тебя болят ноги." },
          { speaker: "Raj", text: "Yes, and I haven't been sleeping well lately.", translation: "Да, и сплю я в последнее время плохо." },
          { speaker: "Tanya", text: "Maybe you've been doing too much.", translation: "Может, ты перестарался?" },
          { speaker: "Raj", text: "Maybe. But the race is on Sunday, so I can't stop now.", translation: "Может быть. Но забег уже в воскресенье, так что сейчас останавливаться нельзя." }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "I ___ Mark since we were at school.",
          options: ["have been knowing", "have known", "am knowing"],
          answer: 1,
          explanation: "Know — глагол состояния, в Continuous не ставится: have known."
        },
        {
          id: "e2", type: "choice",
          prompt: "Your eyes are red. ___ crying?",
          options: ["Have you been", "Did you been", "Are you been"],
          answer: 0,
          explanation: "Видны следы недавнего действия — Present Perfect Continuous: Have you been crying?"
        },
        {
          id: "e3", type: "gap",
          prompt: "We've been ___ for the bus for twenty minutes.",
          answers: ["waiting"],
          hint: "wait",
          explanation: "После have been — глагол с -ing."
        },
        {
          id: "e4", type: "gap",
          prompt: "How long have you ___ learning the piano?",
          answers: ["been"],
          explanation: "Форма вопроса: How long + have you + been + V-ing?"
        },
        {
          id: "e5", type: "choice",
          prompt: "I've ___ three emails this morning, so I can take a break now.",
          options: ["been writing", "written", "writing"],
          answer: 1,
          explanation: "Названо количество (три письма) — результат, поэтому простой Present Perfect."
        },
        {
          id: "e6", type: "choice",
          prompt: "She's tired because she ___ since eight o'clock.",
          options: ["has been studying", "is studying", "have been studying"],
          answer: 0,
          explanation: "Действие длится с восьми утра до сих пор — has been studying (she — has)."
        },
        {
          id: "e7", type: "gap",
          prompt: "I have ___ Anna for ages. We met at kindergarten.",
          answers: ["known"],
          hint: "know",
          explanation: "Know не употребляется в Continuous, поэтому have known."
        },
        {
          id: "e8", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["lately", "в последнее время"],
            ["exhausted", "без сил"],
            ["sore", "ноющий, больной"],
            ["mess", "беспорядок"],
            ["for ages", "целую вечность"]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери вопрос.",
          answer: "How long have you been living here?",
          distractors: ["are"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери вопрос.",
          answer: "Why have you been ignoring my messages?",
          distractors: ["did"]
        },
        {
          id: "e11", type: "listen",
          audio: "Sorry I'm late! Have you been waiting long? — Not really, only about ten minutes. I've been reading the menu. The mushroom soup looks good.",
          prompt: "How long has the person been waiting?",
          options: ["About ten minutes", "About an hour", "Since the morning"],
          answer: 0
        },
        {
          id: "e12", type: "dictation",
          audio: "I haven't been sleeping well lately."
        },
        {
          id: "e13", type: "speak",
          phrase: "We've been renovating our apartment since spring.",
          translation: "Мы ремонтируем квартиру с весны."
        },
        {
          id: "e14", type: "reading",
          title: "Notes from a noisy apartment",
          passage: "Oleg and his wife, Dina, have been renovating their old apartment since March. \"It has been the longest spring of my life,\" Oleg writes on his blog. They have been sleeping in the living room for six weeks because the bedroom is full of boxes and paint. Dina has been working on the kitchen. She has painted the walls twice, and she has been looking for the right tiles for almost a month. Oleg has been fixing the bathroom, but it hasn't been easy. \"I've watched about fifty videos online, and I still don't understand the pipes,\" he says. Their neighbors haven't been happy either. Someone has been leaving angry notes on the door because of the noise. Last week Oleg finally called a professional plumber, who fixed the problem in an hour. \"I've been doing it the hard way,\" Oleg admits. The couple are exhausted, but the apartment is starting to look great. They hope to finish by the end of June.",
          questions: [
            { prompt: "How long have Oleg and Dina been sleeping in the living room?", options: ["For six weeks", "Since last week", "For a year"], answer: 0 },
            { prompt: "What has Dina been looking for?", options: ["A plumber", "The right tiles", "A new apartment"], answer: 1 },
            { prompt: "Who solved the problem with the pipes?", options: ["Oleg", "A neighbor", "A plumber"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Present Perfect Continuous: have/has + been + V-ing — действие длится до сих пор или только что закончилось.",
        "«Я жду уже час» — I've been waiting for an hour, а не I am waiting.",
        "Процесс и How long? — Continuous; результат и How many? — простой Present Perfect.",
        "Know, like, want, believe в Continuous не ставим."
      ]
    },
    {
      id: "b1-u1-l3",
      title: "For, since и достижения",
      topic: "for и since, достижения",
      grammarRef: "present-perfect-continuous",
      theory: "Когда говоришь, как долго что-то длится до сих пор, нужны **for** и **since**.\n\n- **for** + отрезок времени: for three years, for a long time, for ages, for a week;\n- **since** + точка отсчёта: since 2018, since Monday, since my birthday, since I moved here.\n\nПроверка простая: если можно спросить «сколько?» — for; если «с какого момента?» — since.\n\nПосле since может стоять целое предложение в Past Simple: I've worked here **since I left** school.\n\nПолезная конструкция: **It's been** two years **since** I last saw her. — Прошло два года с тех пор, как я её видел.\n\n**Типичные ошибки русскоговорящих:**\n\n- I work here for three years. — неверно: «работаю уже три года» по-английски **I've worked / I've been working** here for three years.\n- since three years — неверно: с отрезком времени только **for**.\n\nКогда говоришь о достижениях, помни разницу:\n\n- результат, количество — Present Perfect: I've run three marathons. I've raised $500.\n- сколько времени уходит на дело — Continuous: I've been training for a year.\n\nИ помни: **for** с Past Simple — законченный период: I studied in Tomsk for five years (учёба уже закончилась).",
      examples: [
        ["I've had this bike since 2017.", "Этот велосипед у меня с 2017 года."],
        ["They've been married for twenty years.", "Они женаты двадцать лет."],
        ["She's been volunteering since she moved here.", "Она работает волонтёром с тех пор, как переехала сюда."],
        ["It's been ages since we last met.", "Мы сто лет не виделись."],
        ["I've finally achieved my goal: I've run a marathon!", "Я наконец достиг цели: пробежал марафон!"],
        ["He studied in Tomsk for five years.", "Он пять лет учился в Томске."]
      ],
      vocab: [
        { word: "achievement", ipa: "/əˈtʃiːvmənt/", translation: "достижение", example: "Learning to swim at sixty is a real achievement." },
        { word: "achieve", ipa: "/əˈtʃiːv/", translation: "достигать", example: "She has achieved a lot in a short time." },
        { word: "goal", ipa: "/ɡoʊl/", translation: "цель", example: "My goal is to read twenty books this year." },
        { word: "award", ipa: "/əˈwɔːrd/", translation: "награда, премия", example: "Their team won an award for the best design." },
        { word: "degree", ipa: "/dɪˈɡriː/", translation: "учёная степень, диплом", example: "He has a degree in chemistry." },
        { word: "volunteer", ipa: "/ˌvɑːlənˈtɪr/", translation: "волонтёр; работать волонтёром", example: "I volunteer at a dog shelter on weekends." },
        { word: "raise money", ipa: "/ˌreɪz ˈmʌni/", translation: "собирать деньги (на благое дело)", example: "We're raising money for the local library." },
        { word: "be proud of", ipa: "/bi ˈpraʊd əv/", translation: "гордиться", example: "I'm really proud of my little sister." },
        { word: "succeed", ipa: "/səkˈsiːd/", translation: "добиться успеха, суметь", example: "He succeeded on his third try." },
        { word: "effort", ipa: "/ˈefərt/", translation: "усилие, старание", example: "It took a lot of effort, but we did it." },
        { word: "milestone", ipa: "/ˈmaɪlstoʊn/", translation: "важный этап, веха", example: "Her first salary was an important milestone." },
        { word: "give up", ipa: "/ˌɡɪv ˈʌp/", translation: "сдаться, бросить", example: "Don't give up, you're almost there!" }
      ],
      dialogue: {
        title: "Long time no see!",
        context: "Ольга и Павел учились вместе и случайно встретились в аэропорту спустя несколько лет.",
        lines: [
          { speaker: "Olga", text: "Pavel! I haven't seen you since graduation! What have you been doing?", translation: "Павел! Я тебя не видела с выпускного! Чем ты занимаешься?" },
          { speaker: "Pavel", text: "Lots of things! I've been working as an engineer for five years now.", translation: "Много чем! Уже пять лет работаю инженером." },
          { speaker: "Olga", text: "Congratulations! Do you still live in Samara?", translation: "Поздравляю! Ты всё ещё живёшь в Самаре?" },
          { speaker: "Pavel", text: "No, I've lived in Kazan since 2021. What about you?", translation: "Нет, с 2021 года живу в Казани. А ты?" },
          { speaker: "Olga", text: "I got my master's degree last year, and I've been volunteering at a language school since then.", translation: "В прошлом году я получила магистерский диплом и с тех пор волонтёрю в языковой школе." },
          { speaker: "Pavel", text: "That's great. You should be proud of yourself.", translation: "Здорово. Можешь собой гордиться." },
          { speaker: "Olga", text: "I am! And I've finally achieved my big goal: I've run a marathon.", translation: "Горжусь! И я наконец достигла большой цели: пробежала марафон." },
          { speaker: "Pavel", text: "Wow. I've been trying to start running for ages, but I always give up after a week.", translation: "Ничего себе. А я целую вечность пытаюсь начать бегать, но через неделю всегда бросаю." }
        ]
      },
      exercises: [
        {
          id: "e1", type: "gap",
          prompt: "I've had this bike ___ 2017.",
          answers: ["since"],
          hint: "for или since?",
          explanation: "2017 — точка отсчёта, поэтому since."
        },
        {
          id: "e2", type: "gap",
          prompt: "They have been married ___ twenty years.",
          answers: ["for"],
          hint: "for или since?",
          explanation: "Twenty years — отрезок времени, поэтому for."
        },
        {
          id: "e3", type: "choice",
          prompt: "Mila has been volunteering at the animal shelter ___ she moved to Perm.",
          options: ["for", "since", "during"],
          answer: 1,
          explanation: "После since может стоять предложение в Past Simple: since she moved."
        },
        {
          id: "e4", type: "choice",
          prompt: "How long ___ here?",
          options: ["do you work", "have you worked", "are you working"],
          answer: 1,
          explanation: "Вопрос «сколько уже?» о периоде до сих пор — Present Perfect, а не Present Simple."
        },
        {
          id: "e5", type: "choice",
          prompt: "It's been five years ___ I last saw my cousin.",
          options: ["since", "for", "ago"],
          answer: 0,
          explanation: "Конструкция It's been + срок + since + Past Simple."
        },
        {
          id: "e6", type: "gap",
          prompt: "I ___ in Moscow for two years, but then I moved to Kazan.",
          answers: ["lived"],
          hint: "live",
          explanation: "Период закончился (потом переехал) — Past Simple, даже с for."
        },
        {
          id: "e7", type: "match",
          prompt: "Составь словосочетания.",
          pairs: [
            ["raise", "money for charity"],
            ["run", "your own business"],
            ["win", "a scholarship"],
            ["set", "a new record"],
            ["be proud", "of yourself"]
          ]
        },
        {
          id: "e8", type: "order",
          prompt: "Собери предложение.",
          answer: "She has been working here since she graduated.",
          distractors: ["for"]
        },
        {
          id: "e9", type: "listen",
          audio: "My grandmother started painting when she was seventy. She has been painting for eleven years now, and last month she won her first award at a local art show.",
          prompt: "How old is the grandmother now?",
          options: ["Seventy", "Seventy-seven", "Eighty-one"],
          answer: 2
        },
        {
          id: "e10", type: "dictation",
          audio: "I have been saving money since January."
        },
        {
          id: "e11", type: "speak",
          phrase: "I've been learning English for three years.",
          translation: "Я учу английский три года."
        },
        {
          id: "e12", type: "reading",
          title: "Never too late",
          passage: "Amira has worked as an accountant for twenty years, but her friends know her for something else. Three years ago she could not run for more than five minutes. Then her doctor told her to exercise more, and she joined a beginners' running club. \"At first I wanted to give up every week,\" she remembers. She has been running with the club since then, and she has achieved more than she ever expected. She has completed six half marathons, and last October she finished her first full marathon in just under five hours. She has also raised over three thousand dollars for a children's hospital. \"The money for the hospital is my real achievement,\" she says. For about a year now, Amira has been training new members of the club. She tells them to set small goals and to be proud of every step. Her next milestone? \"I've always wanted to run in the mountains,\" she says. \"I've been looking at races in Colorado.\"",
          questions: [
            { prompt: "Why did Amira start running?", options: ["Her doctor told her to exercise more", "Her friends invited her", "She wanted to raise money"], answer: 0 },
            { prompt: "How long has she been running with the club?", options: ["For about a year", "For about three years", "Since last October"], answer: 1 },
            { prompt: "What does Amira call her real achievement?", options: ["Her first full marathon", "The money for the hospital", "Training new members"], answer: 1 }
          ]
        }
      ],
      summary: [
        "For + отрезок (for two years), since + точка отсчёта (since 2018, since I moved).",
        "«Работаю уже три года» — I've worked / I've been working here for three years.",
        "Достижения и количество — Present Perfect (I've run three marathons), длительность усилий — Continuous.",
        "It's been + срок + since...: It's been ages since we met."
      ]
    }
  ]
};
export default unit;
