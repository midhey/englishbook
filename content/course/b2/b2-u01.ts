import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u1",
  title: "Narratives. Рассказываем истории",
  description: "Past Perfect, Past Perfect Continuous и все повествовательные времена вместе — чтобы рассказывать истории ясно и живо.",
  lessons: [
    {
      id: "b2-u1-l1",
      title: "It had already happened: Past Perfect",
      topic: "Past Perfect",
      grammarRef: "past-perfect",
      theory: "**Past Perfect** — это «прошлое в прошлом». Мы уже рассказываем о прошлом и хотим показать, что какое-то действие случилось **ещё раньше**.\n\n**Форма:** had + третья форма глагола (V3), одинаково для всех лиц: I had left, she had left, they had left. Отрицание: hadn't + V3. Вопрос: Had you seen…?\n\nКогда он нужен:\n\n- два события в прошлом, и важно, какое было раньше: When we arrived, the film **had started** — фильм начался до нашего прихода. Сравни: When we arrived, the film **started** — фильм начался, когда мы пришли;\n- причина прошлой ситуации: He was tired because he **hadn't slept** all night;\n- со словами by the time, already, just, never … before: By the time she called, I **had gone** to bed.\n\nВ русском отдельного «предпрошедшего» времени нет: мы говорим «уже ушёл» или просто «ушёл», а порядок понятен из контекста. Поэтому типичная ошибка — оставить Past Simple там, где мы «отматываем назад»: I realized I **had lost** my keys звучит точнее, чем I realized I lost my keys.\n\nОбратная ошибка — ставить Past Perfect «для солидности». Если события идут по порядку (I got up, had breakfast and left), хватает Past Simple. Had + V3 нужен, только когда рассказ возвращается к более раннему моменту.\n\nПредставь линию времени с двумя точками в прошлом: had + V3 ставится у той, что раньше.",
      examples: [
        ["By the time we reached the gate, the plane had taken off.", "Когда мы добрались до выхода, самолёт уже взлетел."],
        ["I realized I had left my charger at the hotel.", "Я понял, что забыл зарядку в гостинице."],
        ["She had never been abroad before that trip.", "До той поездки она ни разу не была за границей."],
        ["They were hungry because they hadn't eaten since morning.", "Они проголодались, потому что ничего не ели с утра."],
        ["Had you met Carlos before the wedding?", "Ты был знаком с Карлосом до свадьбы?"],
        ["The concert had been canceled, but nobody had told us.", "Концерт отменили, но нам никто не сказал."]
      ],
      vocab: [
        { word: "oversleep", ipa: "/ˌoʊvərˈsliːp/", translation: "проспать", example: "I overslept and missed the first lesson." },
        { word: "set off", ipa: "/ˌset ˈɔːf/", translation: "отправиться в путь", example: "We set off before sunrise to avoid the traffic." },
        { word: "run out of", ipa: "/ˌrʌn ˈaʊt əv/", translation: "израсходовать до конца, остаться без", example: "We had run out of water by noon." },
        { word: "turn out", ipa: "/ˌtɜːrn ˈaʊt/", translation: "оказаться", example: "It turned out that the shop had closed years ago." },
        { word: "by the time", ipa: "/baɪ ðə ˈtaɪm/", translation: "к тому времени как", example: "By the time I arrived, everyone had gone home." },
        { word: "make it", ipa: "/ˈmeɪk ɪt/", translation: "успеть, добраться", example: "We made it to the station just in time." },
        { word: "delay", ipa: "/dɪˈleɪ/", translation: "задержка; задерживать", example: "There was a two-hour delay because of the fog." },
        { word: "check-in desk", ipa: "/ˈtʃek ɪn ˌdesk/", translation: "стойка регистрации", example: "The check-in desk had already closed." },
        { word: "realize", ipa: "/ˈriːəlaɪz/", translation: "осознать, понять", example: "She suddenly realized she had taken the wrong bag." },
        { word: "stranded", ipa: "/ˈstrændɪd/", translation: "застрявший (без возможности уехать)", example: "Hundreds of passengers were stranded at the airport." },
        { word: "cancel", ipa: "/ˈkænsəl/", translation: "отменить", example: "The airline canceled all evening flights." }
      ],
      dialogue: {
        title: "A trip that went wrong",
        context: "Лео рассказывает подруге Наде, как летал в Лиссабон.",
        lines: [
          { speaker: "Leo", text: "You won't believe what happened on my trip to Lisbon.", translation: "Ты не поверишь, что случилось, когда я летал в Лиссабон." },
          { speaker: "Nadia", text: "Oh no. What went wrong?", translation: "Ой-ой. Что пошло не так?" },
          { speaker: "Leo", text: "I overslept, and by the time I got to the airport, the check-in desk had closed.", translation: "Я проспал, и когда добрался до аэропорта, стойка регистрации уже закрылась." },
          { speaker: "Nadia", text: "Seriously? Hadn't you set an alarm?", translation: "Серьёзно? Ты что, не ставил будильник?" },
          { speaker: "Leo", text: "I had, but my phone had run out of battery during the night.", translation: "Ставил, но телефон за ночь разрядился." },
          { speaker: "Nadia", text: "So you missed the flight?", translation: "То есть ты опоздал на рейс?" },
          { speaker: "Leo", text: "No, that's the funny part. It turned out the flight had been delayed by two hours.", translation: "Нет, в этом-то и прикол. Оказалось, что рейс задержали на два часа." },
          { speaker: "Nadia", text: "Lucky you! So you made it in the end.", translation: "Повезло! Значит, в итоге ты успел." },
          { speaker: "Leo", text: "I did. But when I landed, I realized I had left my jacket on the plane.", translation: "Успел. Но когда приземлился, понял, что оставил куртку в самолёте." },
          { speaker: "Nadia", text: "That's so typical of you.", translation: "Как это на тебя похоже." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "When Olga got to the gate, the plane ___ already taken off.",
          options: ["had", "has", "was", "did"],
          answer: 0,
          explanation: "Самолёт взлетел раньше, чем Ольга пришла: had + V3 (had taken off)."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: [
            "I was nervous because I had never flown before.",
            "I was nervous because I never had flown before.",
            "I was nervous because I had never fly before.",
            "I was nervous because I did never fly before."
          ],
          answer: 0,
          explanation: "Never стоит между had и V3; третья форма fly — flown."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "By the time we reached the platform, the last train ___.",
          answers: ["had left", "had gone", "had departed"],
          hint: "leave",
          explanation: "By the time подсказывает: поезд ушёл раньше нашего прихода — had left."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Tim couldn't pay for his coffee because he ___ his wallet at home.",
          answers: ["had forgotten", "had left"],
          hint: "forget, Past Perfect",
          explanation: "Забыл кошелёк раньше, чем пришёл платить: had forgotten (forget – forgot – forgotten)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "I was starving because I ___ anything since breakfast.",
          answers: ["hadn't eaten", "had not eaten"],
          hint: "not eat",
          explanation: "Since breakfast + момент в прошлом → отрицательная форма Past Perfect: hadn't eaten."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "___ you ever been to Prague before you moved to Vienna?",
          answers: ["Had"],
          hint: "вспомогательный глагол",
          explanation: "Вопрос в Past Perfect начинается с Had: Had you ever been…?"
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Рейс отменили из-за шторма».",
          answer: "The flight had been canceled because of the storm.",
          distractors: ["has", "cancel"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Никто не предупредил нас о задержке».",
          answer: "Nobody had told us about the delay.",
          distractors: ["have", "said"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь выражение и перевод.",
          pairs: [
            ["set off", "отправиться в путь"],
            ["turn out", "оказаться"],
            ["make it", "успеть, добраться"],
            ["run out of", "остаться без"],
            ["stranded", "застрявший"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "When Ben finally got to the hotel, he discovered that someone had already taken his room.",
          prompt: "What had happened before Ben arrived?",
          options: [
            "Someone had taken his room.",
            "He had canceled his booking.",
            "The hotel had closed.",
            "He had lost his key."
          ],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "We had already boarded when the storm began."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "I realized I had left my phone on the train.",
          translation: "Я понял, что оставил телефон в поезде."
        },
        {
          id: "e13",
          type: "reading",
          title: "A long way home",
          passage: "Last winter, Daniel was flying home from a conference in Denver. He had booked the cheapest ticket he could find, with a short stop in Chicago. Everything seemed fine until he reached the airport and saw the departures board: his first flight had been delayed by three hours because of heavy snow. By the time the plane finally landed in Chicago, his connecting flight had already left. The airline offered him a seat on the next morning's flight and a voucher for a hotel. Daniel was annoyed, but he decided to make the best of it. Unfortunately, the hotel had run out of rooms, so he spent the night on a bench near gate twelve. At about two in the morning, he realized that he had left his charger on the first plane, and his phone was almost dead. He couldn't even call his wife. When he got home the next afternoon, tired and hungry, he found a note on the kitchen table: she had gone to her sister's for the weekend. It turned out she had prepared a surprise dinner for the evening before, and he had missed it completely. Daniel just laughed.",
          questions: [
            {
              prompt: "Why was Daniel's first flight late?",
              options: ["Because of heavy snow", "Because of a technical problem", "Because of a strike", "Because the pilot was ill"],
              answer: 0
            },
            {
              prompt: "Why did Daniel spend the night on a bench?",
              options: ["The hotel had no free rooms.", "He had lost his voucher.", "He wanted to save money.", "His next flight left at night."],
              answer: 0
            },
            {
              prompt: "What did Daniel find when he got home?",
              options: ["His wife waiting for him", "A note from his wife", "His charger on the table", "A hot dinner"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Past Perfect = had + V3: действие произошло раньше другого прошлого действия или момента.",
        "Типичные сигналы: by the time, already, never … before, когда объясняем причину в прошлом.",
        "Сравни: When we arrived, the film started (в момент прихода) и the film had started (уже до прихода).",
        "Если события просто идут по порядку, достаточно Past Simple — Past Perfect не нужен."
      ]
    },
    {
      id: "b2-u1-l2",
      title: "How long had it been going on? Past Perfect Continuous",
      topic: "Past Perfect Continuous",
      grammarRef: "past-perfect",
      theory: "**Past Perfect Continuous** показывает **процесс**, который длился какое-то время до определённого момента в прошлом (и, может быть, ещё продолжался в тот момент).\n\n**Форма:** had been + глагол с -ing: I had been waiting, she had been working. Отрицание: hadn't been + -ing. Вопрос: How long had you been waiting?\n\nКогда он нужен:\n\n- сколько длилось действие до прошлого момента (for, since, how long): We **had been waiting** for an hour when the bus finally came;\n- видимый результат длительного процесса в прошлом: She was out of breath because she **had been running**.\n\nВ русском здесь обычно простое прошедшее время несовершенного вида: «Мы ждали уже час, когда пришёл автобус». Поэтому русскоговорящие часто говорят I waited for an hour when… или I was waiting for an hour when… Обе фразы звучат неправильно: если есть «уже сколько-то времени» до момента в прошлом, нужен had been + -ing.\n\n**Сравни с Past Perfect:**\n\n- had been + -ing — процесс и длительность: He had been writing reports all morning (подчёркиваем, чем он был занят);\n- had + V3 — результат и количество: He had written three reports by noon (сколько сделано).\n\nГлаголы состояния (know, believe, own, like) в длительной форме не употребляются: I **had known** him for years, а не had been knowing.",
      examples: [
        ["We had been waiting for forty minutes when the doors opened.", "Мы ждали уже сорок минут, когда открылись двери."],
        ["Her eyes were red because she had been crying.", "У неё были красные глаза, потому что она плакала."],
        ["How long had you been living there before you moved?", "Сколько ты прожил там до переезда?"],
        ["The road was wet. It had been raining all night.", "Дорога была мокрой: всю ночь шёл дождь."],
        ["I hadn't been sleeping well, so I took a few days off.", "Я плохо спал, поэтому взял несколько выходных."],
        ["They had known each other for years before they got married.", "Они были знакомы много лет, прежде чем поженились."]
      ],
      vocab: [
        { word: "exhausted", ipa: "/ɪɡˈzɔːstɪd/", translation: "измотанный, без сил", example: "She was exhausted because she had been working nonstop." },
        { word: "soaked", ipa: "/soʊkt/", translation: "промокший насквозь", example: "We came home soaked after the walk." },
        { word: "out of breath", ipa: "/ˌaʊt əv ˈbreθ/", translation: "запыхавшийся", example: "He was out of breath because he had been running." },
        { word: "rehearse", ipa: "/rɪˈhɜːrs/", translation: "репетировать", example: "The band had been rehearsing for weeks." },
        { word: "renovate", ipa: "/ˈrenəveɪt/", translation: "делать ремонт, обновлять", example: "They had been renovating the kitchen all summer." },
        { word: "leak", ipa: "/liːk/", translation: "протекать; течь", example: "The roof had been leaking for days before anyone noticed." },
        { word: "work overtime", ipa: "/ˌwɜːrk ˈoʊvərtaɪm/", translation: "работать сверхурочно", example: "I had been working overtime, so I was really tired." },
        { word: "mess", ipa: "/mes/", translation: "беспорядок, бардак", example: "The kids had been playing, and the room was a mess." },
        { word: "take a nap", ipa: "/ˌteɪk ə ˈnæp/", translation: "вздремнуть", example: "Grandpa had been taking a nap when the phone rang." },
        { word: "wait in line", ipa: "/ˌweɪt ɪn ˈlaɪn/", translation: "стоять в очереди", example: "We had been waiting in line for an hour." },
        { word: "dust", ipa: "/dʌst/", translation: "пыль", example: "Everything was covered in dust after the repairs." }
      ],
      dialogue: {
        title: "A tough week",
        context: "Элла и Сэм работают вместе. Элла спрашивает, что случилось с Сэмом вчера.",
        lines: [
          { speaker: "Ella", text: "You looked exhausted at the meeting yesterday. Are you OK?", translation: "Ты вчера на совещании выглядел совсем измотанным. Всё в порядке?" },
          { speaker: "Sam", text: "I'm fine now. I'd been working overtime all week, and I hadn't slept much.", translation: "Сейчас уже нормально. Я всю неделю работал сверхурочно и почти не спал." },
          { speaker: "Ella", text: "And why was your shirt soaked when you came in?", translation: "А почему у тебя рубашка была мокрая насквозь, когда ты пришёл?" },
          { speaker: "Sam", text: "I'd been waiting for the bus in the rain for twenty minutes. It never came.", translation: "Я двадцать минут ждал автобус под дождём. Он так и не пришёл." },
          { speaker: "Ella", text: "Oh no! So how did you get to the office?", translation: "Ну ты даёшь! И как ты добрался до офиса?" },
          { speaker: "Sam", text: "I ran. That's why I was out of breath.", translation: "Бегом. Поэтому я и запыхался." },
          { speaker: "Ella", text: "But you looked so calm during the presentation.", translation: "Но на презентации ты выглядел таким спокойным." },
          { speaker: "Sam", text: "We'd been rehearsing it for days, so I knew every word.", translation: "Мы репетировали её несколько дней, так что я знал каждое слово." },
          { speaker: "Ella", text: "Well, it worked. The client loved it.", translation: "Ну, это сработало. Клиенту очень понравилось." },
          { speaker: "Sam", text: "Great. Then all that rehearsing was worth it.", translation: "Отлично. Значит, все репетиции были не зря." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Kate's eyes were red because she ___.",
          options: ["had been crying", "has been crying", "was cry", "had been cried"],
          answer: 0,
          explanation: "Видимый результат длительного процесса в прошлом: had been + -ing."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: [
            "I had been knowing him for years before we became friends.",
            "I had known him for years before we became friends.",
            "I had been know him for years before we became friends.",
            "I have been knowing him for years before we became friends."
          ],
          answer: 1,
          explanation: "Know — глагол состояния, в длительной форме не употребляется: had known."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "We ___ for over an hour when the doors finally opened.",
          answers: ["had been waiting"],
          hint: "wait, Past Perfect Continuous",
          explanation: "Длительность (for over an hour) до момента в прошлом: had been waiting."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The kitchen floor was wet because the dishwasher ___ all night.",
          answers: ["had been leaking"],
          hint: "leak, Past Perfect Continuous",
          explanation: "Процесс шёл всю ночь, а результат (мокрый пол) виден в прошлом: had been leaking."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "How long ___ you been living in Madrid before you moved to Berlin?",
          answers: ["had"],
          hint: "вспомогательный глагол",
          explanation: "Вопрос в Past Perfect Continuous: How long had you been + -ing?"
        },
        {
          id: "e6",
          type: "gap",
          prompt: "By noon, Leo ___ three reports, so he took a break.",
          answers: ["had written", "had finished", "had completed"],
          hint: "write — важно, сколько сделано",
          explanation: "Количество готового (three reports) — это результат, поэтому Past Perfect: had written."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Они несколько месяцев делали ремонт в доме».",
          answer: "They had been renovating the house for months.",
          distractors: ["have", "renovated"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери вопрос: «Сколько она учила испанский?»",
          answer: "How long had she been studying Spanish?",
          distractors: ["did", "has"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь результат и причину.",
          pairs: [
            ["His hands were covered in paint.", "He had been decorating the bedroom."],
            ["The grass was wet.", "It had been raining."],
            ["She was out of breath.", "She had been running for the bus."],
            ["The actors knew every line.", "They had been rehearsing for weeks."],
            ["The furniture was covered in dust.", "Nobody had been cleaning the house."]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "When the police arrived, the neighbors had been arguing for almost two hours.",
          prompt: "How long had the neighbors been arguing?",
          options: ["About half an hour", "Almost two hours", "All night", "Since the morning"],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "She had been working there for years."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "I had been waiting for ages when the bus finally came.",
          translation: "Я ждал целую вечность, когда автобус наконец пришёл."
        },
        {
          id: "e13",
          type: "reading",
          title: "The quiet neighbor",
          passage: "For almost a year, the people on Maple Street had been wondering about Mr. Hale. He was a quiet retired teacher who had moved into number fourteen the previous spring. Every evening, strange noises came from his garage: hammering, sawing, sometimes loud music. Nobody had been invited inside, and the rumors grew. Some neighbors were sure he had been building a secret workshop; others thought he had been hiding something illegal. One Saturday in June, the garage door finally opened. Mr. Hale, covered in sawdust, was standing next to a beautiful wooden sailboat. He had been building it by hand for eleven months. He explained that he had been dreaming of sailing since he was a boy, but he had never had the time while he was working. The neighbors, who had been gossiping about him all year, felt a little embarrassed. A week later, half the street came to the lake to watch the boat's first trip. Mr. Hale had been worrying that it would sink, but it floated perfectly, and everyone cheered.",
          questions: [
            {
              prompt: "What had Mr. Hale been doing in his garage?",
              options: ["Repairing cars", "Building a boat", "Teaching music", "Hiding stolen goods"],
              answer: 1
            },
            {
              prompt: "How long had he been working on the project?",
              options: ["About a month", "Eleven months", "Several years", "Since he was a boy"],
              answer: 1
            },
            {
              prompt: "How did the neighbors feel when they learned the truth?",
              options: ["Angry", "A little embarrassed", "Bored", "Frightened"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Past Perfect Continuous = had been + -ing: процесс длился до момента в прошлом.",
        "Используй его с for, since, how long и чтобы объяснить видимый результат: She was out of breath because she had been running.",
        "Процесс и длительность — had been + -ing; результат и количество — had + V3.",
        "Глаголы состояния (know, believe, own) — только в Past Perfect: had known."
      ]
    },
    {
      id: "b2-u1-l3",
      title: "Telling a story: narrative tenses",
      topic: "Повествовательные времена",
      grammarRef: "past-perfect",
      theory: "Хорошая история на английском обычно держится на **четырёх прошедших временах**, и у каждого своя роль.\n\n- **Past Simple** — основные события, которые двигают сюжет: He opened the door and **saw** a dog.\n- **Past Continuous** — фон, «декорации»: что происходило в тот момент. It **was raining**, and we **were playing** cards.\n- **Past Perfect** — то, что случилось **раньше** основного сюжета: The dog **had escaped** from its owners.\n- **Past Perfect Continuous** — длительный процесс до момента рассказа: It **had been hiding** under the porch for hours.\n\nСюжет связывают слова-связки: when, while, as (в то время как), just as (как раз когда), as soon as (как только), meanwhile (тем временем), at first (сначала), all of a sudden (вдруг), eventually (в конце концов).\n\n**Типичные ошибки русскоговорящих:**\n\n- всё подряд в Past Simple — история становится плоской, непонятно, что фон, а что событие;\n- Past Continuous для законченного события: не I was opening the door and saw…, а I **opened** the door and saw…;\n- eventually = «в конце концов, в итоге», а не «возможно» (это ложный друг переводчика).\n\nСовет: перед рассказом спроси себя — это главное событие, фон или «предыстория»? От ответа зависит время.",
      examples: [
        ["It was getting dark, and we were looking for the path.", "Темнело, и мы искали тропинку."],
        ["All of a sudden, someone knocked on the window.", "Вдруг кто-то постучал в окно."],
        ["We had been walking for hours, so our legs hurt.", "Мы шли уже несколько часов, поэтому у нас болели ноги."],
        ["Just as I was leaving, the phone rang.", "Как раз когда я уходил, зазвонил телефон."],
        ["At first, nobody believed him.", "Сначала ему никто не поверил."],
        ["Eventually, we found out who had sent the letter.", "В конце концов мы выяснили, кто прислал письмо."]
      ],
      vocab: [
        { word: "all of a sudden", ipa: "/ˌɔːl əv ə ˈsʌdən/", translation: "вдруг, внезапно", example: "All of a sudden, the lights went out." },
        { word: "eventually", ipa: "/ɪˈventʃuəli/", translation: "в конце концов, в итоге", example: "Eventually, they found the missing key." },
        { word: "meanwhile", ipa: "/ˈmiːnwaɪl/", translation: "тем временем", example: "Meanwhile, his sister was calling the police." },
        { word: "at first", ipa: "/ət ˈfɜːrst/", translation: "сначала, поначалу", example: "At first, I thought it was a joke." },
        { word: "astonished", ipa: "/əˈstɑːnɪʃt/", translation: "поражённый, изумлённый", example: "We were astonished by the view." },
        { word: "glimpse", ipa: "/ɡlɪmps/", translation: "мельком увиденное; мельком увидеть", example: "I caught a glimpse of someone in the garden." },
        { word: "rush", ipa: "/rʌʃ/", translation: "мчаться, бросаться", example: "She rushed out of the room without a word." },
        { word: "whisper", ipa: "/ˈwɪspər/", translation: "шептать; шёпот", example: "Someone was whispering behind the door." },
        { word: "footsteps", ipa: "/ˈfʊtsteps/", translation: "шаги (звук)", example: "We heard footsteps on the stairs." },
        { word: "mysterious", ipa: "/mɪˈstɪriəs/", translation: "загадочный", example: "A mysterious letter arrived on Monday." },
        { word: "remote", ipa: "/rɪˈmoʊt/", translation: "отдалённый, глухой", example: "They stayed in a remote village in the mountains." },
        { word: "cabin", ipa: "/ˈkæbɪn/", translation: "домик, хижина", example: "My uncle has a small cabin by the lake." }
      ],
      dialogue: {
        title: "A visitor in the storm",
        context: "Кира рассказывает другу Максу историю, которая случилась с ней в домике дяди.",
        lines: [
          { speaker: "Kira", text: "Did I ever tell you about the night at my uncle's cabin?", translation: "Я тебе рассказывала про ночь в домике у дяди?" },
          { speaker: "Max", text: "No, never. What happened?", translation: "Нет, ни разу. А что случилось?" },
          { speaker: "Kira", text: "It was late, and we were playing cards by the fire. A storm had been building outside all evening.", translation: "Было поздно, мы играли в карты у камина. Весь вечер снаружи собиралась гроза." },
          { speaker: "Max", text: "Sounds like the start of a horror movie.", translation: "Звучит как начало фильма ужасов." },
          { speaker: "Kira", text: "Exactly. Then all of a sudden, we heard footsteps on the porch.", translation: "Вот именно. И вдруг мы услышали шаги на крыльце." },
          { speaker: "Max", text: "Footsteps? Were you expecting anyone?", translation: "Шаги? Вы кого-то ждали?" },
          { speaker: "Kira", text: "No! We had driven two hours to get to that remote place. Nobody knew we were there.", translation: "Нет! Мы два часа ехали до этого глухого места. Никто не знал, что мы там." },
          { speaker: "Max", text: "So who was it?", translation: "И кто это был?" },
          { speaker: "Kira", text: "My uncle opened the door, and a wet dog rushed in. It had been hiding under the porch.", translation: "Дядя открыл дверь, и внутрь влетела мокрая собака. Она пряталась под крыльцом." },
          { speaker: "Max", text: "So the mysterious visitor was a dog!", translation: "Так загадочным гостем оказалась собака!" },
          { speaker: "Kira", text: "Yes. Eventually we found its owners. They had been looking for it for days.", translation: "Да. В итоге мы нашли хозяев. Они искали её уже несколько дней." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I ___ along the beach when I noticed a bottle in the sand.",
          options: ["was walking", "have walked", "am walking", "had been walk"],
          answer: 0,
          explanation: "Фон (что происходило), на который «наложилось» событие: Past Continuous."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which tense usually describes the background of a story — what was going on at the time?",
          options: ["Past Simple", "Past Continuous", "Past Perfect", "Present Perfect"],
          answer: 1,
          explanation: "Фон и «декорации» истории — Past Continuous: It was raining, people were hurrying home."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "What does «eventually» mean?",
          options: ["возможно", "в конце концов", "иногда", "сразу же"],
          answer: 1,
          explanation: "Eventually — «в итоге, в конце концов». «Возможно» — это possibly или maybe."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "When I got home, I saw that someone ___ the kitchen window.",
          answers: ["had broken"],
          hint: "break; это случилось раньше, чем я пришёл",
          explanation: "Окно разбили до моего прихода — предыстория, Past Perfect: had broken."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "While we ___ dinner, the lights suddenly went out.",
          answers: ["were having", "were eating"],
          hint: "have, фон",
          explanation: "While + фон, который прервало событие: Past Continuous (were having)."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Anna was tired because she ___ in the garden all morning.",
          answers: ["had been working"],
          hint: "work, длительный процесс до момента в прошлом",
          explanation: "Процесс длился всё утро до момента рассказа: had been working."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "The thief ___ out of the window and disappeared into the night.",
          answers: ["jumped", "climbed"],
          hint: "jump, главное событие",
          explanation: "Главные события сюжета идут друг за другом — Past Simple: jumped… and disappeared."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Мы ехали уже несколько часов, когда заглох мотор».",
          answer: "We had been driving for hours when the engine stopped.",
          distractors: ["have", "was"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Тем временем полиция обыскивала лес».",
          answer: "Meanwhile, the police were searching the forest.",
          distractors: ["was", "searched"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Сопоставь слово и определение.",
          pairs: [
            ["glimpse", "a very quick look at something"],
            ["whisper", "to speak very quietly"],
            ["rush", "to move or go very quickly"],
            ["astonished", "extremely surprised"],
            ["remote", "far away from towns and people"]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "I was cycling home when it started to rain. I had forgotten my jacket, so by the time I got home, I was completely soaked.",
          prompt: "Why did the speaker get wet?",
          options: [
            "She had forgotten her jacket.",
            "She had fallen into a river.",
            "Her jacket was torn.",
            "She had decided to walk home."
          ],
          answer: 0
        },
        {
          id: "e12",
          type: "dictation",
          audio: "Meanwhile, someone was whispering behind the door."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "All of a sudden, we heard footsteps outside.",
          translation: "Вдруг мы услышали шаги снаружи."
        },
        {
          id: "e14",
          type: "reading",
          title: "The photograph",
          passage: "It was raining heavily when Irina finally found the little antique shop. She had been searching for it all afternoon, following an address that her grandmother had written on the back of an old envelope. Inside, an elderly man was polishing a clock. At first, he didn't look up. When Irina showed him the envelope, he put on his glasses and stared at it for a long time. Then he walked to a cabinet, opened a drawer and took out a faded photograph. It showed a young woman standing on a bridge and laughing. Irina was astonished: it was her grandmother at about twenty. The man explained that his father had owned the shop before him and had taken the picture himself. The young woman had been a regular customer, and the two of them had been writing letters to each other for years before she left the city. Nobody in Irina's family had known about this friendship. Irina asked if she could buy the photograph. The old man shook his head, smiled and simply handed it to her. She walked back to the station in the rain, holding the photo inside her coat as if it might disappear.",
          questions: [
            {
              prompt: "How had Irina found the shop's address?",
              options: ["On an old envelope", "On the internet", "From the shop owner", "On the back of a photograph"],
              answer: 0
            },
            {
              prompt: "Who had taken the photograph?",
              options: ["Irina's grandmother", "The shop owner's father", "The shop owner", "Irina"],
              answer: 1
            },
            {
              prompt: "What had nobody in Irina's family known about?",
              options: ["The friendship", "The bridge", "The clock", "The rain"],
              answer: 0
            },
            {
              prompt: "What did the old man do with the photograph?",
              options: ["He sold it to Irina.", "He gave it to Irina.", "He put it back in the drawer.", "He hung it on the wall."],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Past Simple — главные события, Past Continuous — фон, Past Perfect — предыстория, Past Perfect Continuous — долгий процесс до момента рассказа.",
        "Связки when, while, just as, meanwhile, at first, all of a sudden, eventually помогают вести сюжет.",
        "Законченное действие в сюжете — Past Simple: I opened the door, а не I was opening the door and saw.",
        "Eventually — «в конце концов», а не «возможно»."
      ]
    }
  ]
};
export default unit;
