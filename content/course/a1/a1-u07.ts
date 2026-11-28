import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u7",
  title: "In town. В городе",
  description: "Учимся спрашивать и объяснять дорогу, говорить, что можно и что мы умеем, и выбирать транспорт.",
  lessons: [
    {
      id: "a1-u7-l1",
      title: "Как пройти? Повелительное наклонение",
      topic: "Повелительное наклонение",
      grammarRef: "imperatives",
      theory: "Когда мы объясняем дорогу, даём инструкцию или просим что-то сделать, мы используем **повелительное наклонение** (imperative).\n\n**Как образовать:** берём глагол в начальной форме, без to и без подлежащего.\n\n- **Go** straight. — Иди(те) прямо.\n- **Turn** left at the bank. — У банка поверни(те) налево.\n- **Cross** the street. — Перейди(те) улицу.\n\nВ русском две формы — «поверни» и «поверните». В английском форма **одна** для всех: и для друга, и для незнакомого человека. Вежливость добавляем словом **please**: Turn right, **please**.\n\n**Отрицание — Don't + глагол:**\n\n- **Don't** cross here. — Не переходи здесь.\n- **Don't** turn left. — Не поворачивай налево.\n\n**Типичная ошибка:** No cross here или Not turn left. Отрицание повелительного наклонения всегда строится с **don't**.\n\n**Как спросить дорогу:** начни с **Excuse me** — «Извините»:\n\n- Excuse me, where is the post office?\n- Excuse me, is there a pharmacy near here?\n\n**Полезные фразы для ответа:** go straight (иди прямо), turn left / turn right (поверни налево / направо), at the traffic lights (на светофоре), two blocks (два квартала), on the left / on the right (слева / справа).",
      examples: [
        ["Go straight and turn left at the traffic lights.", "Иди прямо, а на светофоре поверни налево."],
        ["Turn right at the bank.", "У банка поверните направо."],
        ["Don't cross the street here.", "Не переходи улицу здесь."],
        ["Excuse me, where is the post office?", "Извините, где почта?"],
        ["The pharmacy is two blocks from here.", "Аптека в двух кварталах отсюда."],
        ["Walk past the museum. The library is on the left.", "Пройдите мимо музея. Библиотека будет слева."]
      ],
      vocab: [
        { word: "post office", ipa: "/ˈpoʊst ˌɔːfɪs/", translation: "почта", example: "The post office opens at nine." },
        { word: "pharmacy", ipa: "/ˈfɑːrməsi/", translation: "аптека", example: "Is there a pharmacy near here?" },
        { word: "supermarket", ipa: "/ˈsuːpərˌmɑːrkɪt/", translation: "супермаркет", example: "I buy food at the supermarket." },
        { word: "museum", ipa: "/mjuˈziːəm/", translation: "музей", example: "The museum is free on Sunday." },
        { word: "library", ipa: "/ˈlaɪbreri/", translation: "библиотека", example: "I study in the library." },
        { word: "hospital", ipa: "/ˈhɑːspɪtəl/", translation: "больница", example: "My aunt works at the hospital." },
        { word: "turn left", ipa: "/ˌtɜːrn ˈleft/", translation: "повернуть налево", example: "Turn left at the bank." },
        { word: "turn right", ipa: "/ˌtɜːrn ˈraɪt/", translation: "повернуть направо", example: "Turn right after the bridge." },
        { word: "go straight", ipa: "/ˌɡoʊ ˈstreɪt/", translation: "идти прямо", example: "Go straight for two blocks." },
        { word: "traffic lights", ipa: "/ˈtræfɪk ˌlaɪts/", translation: "светофор", example: "Stop at the traffic lights." },
        { word: "cross", ipa: "/krɔːs/", translation: "переходить (улицу)", example: "Cross the street here." },
        { word: "block", ipa: "/blɑːk/", translation: "квартал", example: "The school is three blocks away." }
      ],
      dialogue: {
        title: "The way to the museum",
        context: "Туристка Ханна спрашивает дорогу у прохожего на улице.",
        lines: [
          { speaker: "Hannah", text: "Excuse me, where is the history museum?", translation: "Извините, где исторический музей?" },
          { speaker: "Raj", text: "The museum? Go straight to the traffic lights.", translation: "Музей? Идите прямо до светофора." },
          { speaker: "Hannah", text: "OK, to the traffic lights.", translation: "Так, до светофора." },
          { speaker: "Raj", text: "Then turn left and walk two blocks.", translation: "Потом поверните налево и пройдите два квартала." },
          { speaker: "Hannah", text: "Is it far?", translation: "Это далеко?" },
          { speaker: "Raj", text: "No, not really. It's opposite the big library.", translation: "Нет, не очень. Он напротив большой библиотеки." },
          { speaker: "Hannah", text: "Thank you! And is there a pharmacy near the museum?", translation: "Спасибо! А рядом с музеем есть аптека?" },
          { speaker: "Raj", text: "Yes, next to the library. But don't cross at the corner. Cross at the lights.", translation: "Да, рядом с библиотекой. Только не переходите на углу. Переходите на светофоре." },
          { speaker: "Hannah", text: "Great, thanks a lot!", translation: "Отлично, большое спасибо!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Как сказать «Не переходи улицу здесь»?",
          options: ["Don't cross the street here.", "No cross the street here.", "Not cross the street here."],
          answer: 0,
          explanation: "Отрицание повелительного наклонения — Don't + глагол."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["pharmacy", "аптека"],
            ["post office", "почта"],
            ["library", "библиотека"],
            ["hospital", "больница"],
            ["traffic lights", "светофор"],
            ["block", "квартал"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "___ left at the bank.",
          answers: ["Turn"],
          hint: "поверни",
          explanation: "Повелительное наклонение — глагол без подлежащего: Turn left."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "___ walk on the grass, please.",
          answers: ["Don't", "Do not"],
          hint: "не (запрет)",
          explanation: "Запрет: Don't + глагол."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Excuse me, ___ is the supermarket?",
          options: ["where", "what", "who"],
          answer: 0,
          explanation: "Спрашиваем о месте — where, «где»."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение: Иди прямо и поверни направо у музея.",
          answer: "Go straight and turn right at the museum.",
          distractors: ["to"]
        },
        {
          id: "e7",
          type: "listen",
          audio: "Go straight for two blocks, then turn left. The pharmacy is next to the supermarket.",
          prompt: "Куда нужно повернуть через два квартала?",
          options: ["Направо", "Налево", "Никуда, идти прямо"],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "Turn right at the traffic lights."
        },
        {
          id: "e9",
          type: "choice",
          prompt: "Знак у дороги: «Cross the street at the traffic lights.» Что нужно сделать?",
          options: ["Перейти улицу на светофоре", "Не переходить улицу", "Повернуть у светофора"],
          answer: 0
        },
        {
          id: "e10",
          type: "gap",
          prompt: "The hospital is two ___ from here.",
          answers: ["blocks"],
          hint: "квартала"
        },
        {
          id: "e11",
          type: "reading",
          title: "A message from Ella",
          passage: "Hi, Marco! Here is the way to my house from the station. Go out of the station and turn right. Walk straight for two blocks. At the traffic lights, cross the street and turn left. There is a big supermarket on the corner. Don't go in: my fridge is full! Walk past the pharmacy and the post office. My house is the blue one opposite the library. My apartment is on the second floor. See you at six! Ella",
          questions: [
            {
              prompt: "What does Marco do at the traffic lights?",
              options: ["He turns right.", "He crosses the street and turns left.", "He goes into the supermarket."],
              answer: 1
            },
            {
              prompt: "What is opposite Ella's house?",
              options: ["The library", "The pharmacy", "The station"],
              answer: 0
            },
            {
              prompt: "What color is Ella's house?",
              options: ["Red", "Blue", "White"],
              answer: 1
            }
          ]
        },
        {
          id: "e12",
          type: "order",
          prompt: "Собери предложение: Не поворачивай налево у библиотеки.",
          answer: "Don't turn left at the library.",
          distractors: ["Not"]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "Excuse me, where is the post office?",
          translation: "Извините, где почта?"
        },
        {
          id: "e14",
          type: "speak",
          phrase: "Go straight and cross the street.",
          translation: "Идите прямо и перейдите улицу."
        }
      ],
      summary: [
        "Повелительное наклонение — глагол без подлежащего: Go straight. Turn left.",
        "Одна форма и для «ты», и для «вы»; вежливость — please.",
        "Запрет: Don't + глагол (не No cross и не Not turn).",
        "Спрашиваем дорогу: Excuse me, where is…?"
      ]
    },
    {
      id: "a1-u7-l2",
      title: "Что можно и что я умею: can / can't",
      topic: "can / can't",
      grammarRef: "can-could",
      theory: "Глагол **can** закрывает сразу три русских слова: «могу», «умею» и «можно».\n\n- **умею:** I **can** swim. — Я умею плавать.\n- **могу, есть возможность:** You **can** buy stamps at the post office. — На почте можно купить марки.\n- **разрешение:** **Can** I park here? — Здесь можно парковаться?\n\n**Как устроен can:**\n\n- форма одна для всех лиц: I can, she **can** (никаких cans!);\n- после can глагол без to: She can **swim** (не can to swim);\n- отрицание — **can't** (полная форма **cannot**, пишется слитно): I can't drive.\n- вопрос — can выходит вперёд: **Can** you help me? Краткие ответы: Yes, I **can**. / No, I **can't**.\n\n**Типичные ошибки:** He cans swim, I can to help you, Do you can…? Правильно: He can swim. I can help you. Can you…?\n\n**На слух.** В американском английском can в предложении звучит коротко и слабо — /kən/, а can't — чётко и с ударением: /kænt/. Если слышишь ясное, ударное «кэнт» — это отрицание. Не жди звука t в конце: его часто почти не слышно.\n\n**В городе** can очень нужен: Where **can** I buy bread? You **can't** park here. **Can** you tell me the way?",
      examples: [
        ["You can buy stamps at the post office.", "Марки можно купить на почте."],
        ["Can I park here? — No, you can't.", "Здесь можно парковаться? — Нет."],
        ["My son can swim, but he can't ride a bike.", "Мой сын умеет плавать, но не умеет кататься на велосипеде."],
        ["You can borrow books from the library for free.", "В библиотеке можно бесплатно брать книги."],
        ["Can you help me, please?", "Вы можете мне помочь?"],
        ["The bakery is closed on Sunday, so we can't buy fresh bread.", "По воскресеньям пекарня закрыта, так что свежего хлеба не купить."]
      ],
      vocab: [
        { word: "bakery", ipa: "/ˈbeɪkəri/", translation: "пекарня, булочная", example: "The bakery opens at seven." },
        { word: "bookstore", ipa: "/ˈbʊkstɔːr/", translation: "книжный магазин", example: "There's a small bookstore on Pine Street." },
        { word: "movie theater", ipa: "/ˈmuːvi ˌθiːətər/", translation: "кинотеатр", example: "The movie theater is next to the mall." },
        { word: "pool", ipa: "/puːl/", translation: "бассейн", example: "The kids are at the pool." },
        { word: "parking lot", ipa: "/ˈpɑːrkɪŋ ˌlɑːt/", translation: "парковка, стоянка", example: "The parking lot is full." },
        { word: "ATM", ipa: "/ˌeɪ tiː ˈem/", translation: "банкомат", example: "Is there an ATM here?" },
        { word: "stamp", ipa: "/stæmp/", translation: "почтовая марка", example: "I need a stamp for this letter." },
        { word: "ticket", ipa: "/ˈtɪkɪt/", translation: "билет", example: "Two tickets, please." },
        { word: "buy", ipa: "/baɪ/", translation: "покупать", example: "Where can I buy a map?" },
        { word: "borrow", ipa: "/ˈbɑːroʊ/", translation: "брать на время, одалживать", example: "Can I borrow your pen?" },
        { word: "open", ipa: "/ˈoʊpən/", translation: "открытый, открыто", example: "The store is open until nine." },
        { word: "closed", ipa: "/kloʊzd/", translation: "закрытый, закрыто", example: "The bank is closed today." },
        { word: "free", ipa: "/friː/", translation: "бесплатный; свободный", example: "Entry to the park is free." }
      ],
      dialogue: {
        title: "New in town",
        context: "Грейс только что переехала в новый город и расспрашивает соседа Педро.",
        lines: [
          { speaker: "Grace", text: "Hi, I'm new here. Can you help me?", translation: "Привет, я тут новенькая. Можешь мне помочь?" },
          { speaker: "Pedro", text: "Sure! What do you need?", translation: "Конечно! Что нужно?" },
          { speaker: "Grace", text: "Where can I buy fresh bread?", translation: "Где можно купить свежий хлеб?" },
          { speaker: "Pedro", text: "There's a great bakery on Pine Street. But it's closed on Mondays.", translation: "На Пайн-стрит есть отличная пекарня. Но по понедельникам она закрыта." },
          { speaker: "Grace", text: "OK. And is there an ATM near here?", translation: "Ясно. А банкомат тут поблизости есть?" },
          { speaker: "Pedro", text: "Yes, there's one in the supermarket.", translation: "Да, в супермаркете." },
          { speaker: "Grace", text: "Great. I love movies. Is there a movie theater in town?", translation: "Отлично. Я люблю кино. В городе есть кинотеатр?" },
          { speaker: "Pedro", text: "Yes, and on Tuesday you can buy two tickets for the price of one.", translation: "Есть, а по вторникам можно купить два билета по цене одного." },
          { speaker: "Grace", text: "Wow! Can you come with me on Tuesday?", translation: "Ух ты! Сходишь со мной во вторник?" },
          { speaker: "Pedro", text: "Sorry, I can't. I work late on Tuesday. But I can go on Wednesday!", translation: "Прости, не могу. По вторникам я работаю допоздна. А вот в среду могу!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "She ___ swim very well.",
          options: ["can", "cans", "can to"],
          answer: 0,
          explanation: "Can не меняется по лицам, и после него глагол без to."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["bakery", "пекарня"],
            ["bookstore", "книжный магазин"],
            ["movie theater", "кинотеатр"],
            ["pool", "бассейн"],
            ["parking lot", "парковка"],
            ["ATM", "банкомат"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "You ___ park here. Look at the sign.",
          answers: ["can't", "cannot"],
          hint: "нельзя",
          explanation: "Запрет — can't (cannot)."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Can you ride a bike? — Yes, ___.",
          options: ["I can", "I do", "I am"],
          answer: 0,
          explanation: "На вопрос с can отвечаем с can: Yes, I can."
        },
        {
          id: "e5",
          type: "order",
          prompt: "Собери вопрос: Можно взять эту книгу?",
          answer: "Can I borrow this book?",
          distractors: ["to"]
        },
        {
          id: "e6",
          type: "gap",
          prompt: "You can ___ stamps at the post office.",
          answers: ["buy", "get"],
          hint: "купить"
        },
        {
          id: "e7",
          type: "listen",
          audio: "I can play the guitar, but I can't sing.",
          prompt: "Что говорящий не умеет делать?",
          options: ["Играть на гитаре", "Петь", "Танцевать"],
          answer: 1
        },
        {
          id: "e8",
          type: "dictation",
          audio: "You can't park in front of the bank."
        },
        {
          id: "e9",
          type: "choice",
          prompt: "Как сказать «Здесь можно фотографировать»?",
          options: ["You can take photos here.", "You can to take photos here.", "You cans take photos here."],
          answer: 0,
          explanation: "После can — глагол без to, и can не получает -s."
        },
        {
          id: "e10",
          type: "gap",
          prompt: "The museum is ___ on Mondays, so you can't go in.",
          answers: ["closed"],
          hint: "закрыт"
        },
        {
          id: "e11",
          type: "reading",
          title: "Welcome to Riverside Library",
          passage: "Riverside Library is open from Tuesday to Saturday, from nine to six. It is closed on Sunday and Monday. Here you can borrow books, magazines and movies for free. You can take five books for three weeks. You can use our computers for one hour a day. Children can come to the story club on Saturday morning. Please remember: you can't eat in the library, but you can drink water. You can't talk on the phone in the reading room. There is a small cafe on the first floor.",
          questions: [
            {
              prompt: "When is the library closed?",
              options: ["On Saturday", "On Sunday and Monday", "On Tuesday"],
              answer: 1
            },
            {
              prompt: "How many books can you take?",
              options: ["Three", "Five", "Nine"],
              answer: 1
            },
            {
              prompt: "What can't you do in the library?",
              options: ["Drink water", "Eat", "Use computers"],
              answer: 1
            }
          ]
        },
        {
          id: "e12",
          type: "order",
          prompt: "Собери предложение: Моя бабушка не умеет пользоваться банкоматом.",
          answer: "My grandma can't use an ATM.",
          distractors: ["doesn't"]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "Can you help me, please?",
          translation: "Вы можете мне помочь?"
        },
        {
          id: "e14",
          type: "speak",
          phrase: "You can borrow books for free.",
          translation: "Книги можно брать бесплатно."
        }
      ],
      summary: [
        "can = умею, могу, можно; can't (cannot) = не умею, не могу, нельзя.",
        "Одна форма для всех: she can (не cans); после can — глагол без to.",
        "Вопрос: Can you…? — Yes, I can. / No, I can't.",
        "На слух: can звучит слабо /kən/, can't — ясно и с ударением /kænt/."
      ]
    },
    {
      id: "a1-u7-l3",
      title: "Транспорт: by bus, on foot",
      topic: "Транспорт: by bus, on foot",
      grammarRef: "can-could",
      theory: "Как сказать, на чём мы ездим? По-русски — «на автобусе», «на метро», «пешком». По-английски:\n\n- **by** + транспорт **без артикля**: by bus, by car, by train, by subway, by taxi, by plane, by bike;\n- **пешком** — **on foot**: I go to school on foot. Или просто глагол **walk**: I walk to school.\n\n**Типичная ошибка:** перевести «на автобусе» дословно — on bus. Правильно: **by bus**.\n\n**А если есть артикль или «мой»?** Тогда by уже не подходит:\n\n- **on** the bus, **on** the train, **on** the subway — в автобусе, в поезде, в метро;\n- **in** my car, **in** a taxi — в моей машине, в такси.\n\nНельзя сказать by my car — нужно **in my car**.\n\n**Глаголы:** take the bus / take a taxi (поехать на автобусе / на такси), **get on** (сесть в транспорт), **get off** (выйти): Get off at the next stop.\n\n**Вопрос о дороге:** How do you get to work? — Как ты добираешься до работы? Ответ: I go **by** subway. / I usually **walk**.\n\n**can с транспортом** — что возможно, а что нет: You **can** get to the airport by train. You **can't** drive in the old town. **Can** I get there on foot?",
      examples: [
        ["I go to work by subway.", "Я езжу на работу на метро."],
        ["She usually walks to school.", "Она обычно ходит в школу пешком."],
        ["We go to the beach on foot.", "На пляж мы ходим пешком."],
        ["Can I get to the airport by bus?", "До аэропорта можно доехать на автобусе?"],
        ["Get off at the third stop.", "Выходи на третьей остановке."],
        ["My dad can't drive, so he often takes a taxi.", "Папа не водит машину, поэтому часто ездит на такси."]
      ],
      vocab: [
        { word: "bus", ipa: "/bʌs/", translation: "автобус", example: "The bus is late again." },
        { word: "car", ipa: "/kɑːr/", translation: "машина, автомобиль", example: "We go to the lake by car." },
        { word: "train", ipa: "/treɪn/", translation: "поезд", example: "The train leaves at noon." },
        { word: "subway", ipa: "/ˈsʌbweɪ/", translation: "метро", example: "The subway is fast and cheap." },
        { word: "taxi", ipa: "/ˈtæksi/", translation: "такси", example: "Let's take a taxi." },
        { word: "plane", ipa: "/pleɪn/", translation: "самолёт", example: "They go to Spain by plane." },
        { word: "on foot", ipa: "/ɑːn ˈfʊt/", translation: "пешком", example: "The park is close, so we go on foot." },
        { word: "walk", ipa: "/wɔːk/", translation: "идти пешком, гулять", example: "I walk to work every day." },
        { word: "station", ipa: "/ˈsteɪʃən/", translation: "станция, вокзал", example: "Meet me at the train station." },
        { word: "bus stop", ipa: "/ˈbʌs ˌstɑːp/", translation: "автобусная остановка", example: "The bus stop is in front of the bank." },
        { word: "driver", ipa: "/ˈdraɪvər/", translation: "водитель", example: "The driver is very friendly." },
        { word: "get on", ipa: "/ˌɡet ˈɑːn/", translation: "садиться (в транспорт)", example: "Get on the bus at the front door." },
        { word: "get off", ipa: "/ˌɡet ˈɔːf/", translation: "выходить (из транспорта)", example: "We get off at the next stop." }
      ],
      dialogue: {
        title: "How do you get to work?",
        context: "Лео недавно пришёл на новую работу. Коллега Амира советует, как удобнее добираться.",
        lines: [
          { speaker: "Amira", text: "How do you get to work, Leo?", translation: "Лео, как ты добираешься до работы?" },
          { speaker: "Leo", text: "By bus. It's about forty minutes. And you?", translation: "На автобусе. Минут сорок. А ты?" },
          { speaker: "Amira", text: "I live near here, so I usually come on foot. On rainy days I take the subway.", translation: "Я живу рядом, так что обычно прихожу пешком. В дождь езжу на метро." },
          { speaker: "Leo", text: "Lucky you! Is there a subway station near Hill Road?", translation: "Везёт! А рядом с Хилл-роуд есть станция метро?" },
          { speaker: "Amira", text: "Yes, Green Square. Take the red line and get off at Central Park.", translation: "Да, «Грин-сквер». Садись на красную линию и выходи на «Сентрал-парк»." },
          { speaker: "Leo", text: "Can I get here in twenty minutes?", translation: "Сюда можно доехать за двадцать минут?" },
          { speaker: "Amira", text: "Yes, easily. And the subway is never late!", translation: "Да, легко. И метро никогда не опаздывает!" },
          { speaker: "Leo", text: "Great! I can try it tomorrow.", translation: "Отлично! Завтра попробую." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "I go to work ___ bus.",
          options: ["by", "on", "with"],
          answer: 0,
          explanation: "Транспорт без артикля — с by: by bus."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["subway", "метро"],
            ["on foot", "пешком"],
            ["plane", "самолёт"],
            ["driver", "водитель"],
            ["get off", "выходить из транспорта"],
            ["station", "станция"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "We usually go to the park ___ foot.",
          answers: ["on"],
          hint: "предлог",
          explanation: "«Пешком» — on foot, не by foot."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Как сказать «Я езжу в университет на поезде»?",
          options: ["I go to college by train.", "I go to college on train.", "I go to college by the train."],
          answer: 0,
          explanation: "by + транспорт без артикля: by train."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "___ off at the next stop.",
          answers: ["Get"],
          hint: "выходи"
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери вопрос: Как ты добираешься до работы?",
          answer: "How do you get to work?",
          distractors: ["by"]
        },
        {
          id: "e7",
          type: "listen",
          audio: "I don't have a car, and I can't ride a bike, so I take the bus to work every day.",
          prompt: "Как говорящий добирается до работы?",
          options: ["На машине", "На велосипеде", "На автобусе"],
          answer: 2
        },
        {
          id: "e8",
          type: "dictation",
          audio: "My sister goes to school on foot."
        },
        {
          id: "e9",
          type: "gap",
          prompt: "Can I get to the airport ___ taxi?",
          answers: ["by"],
          hint: "предлог"
        },
        {
          id: "e10",
          type: "reading",
          title: "Getting around Bayport",
          passage: "Bayport is a small city by the sea, and it is easy to get around. There is no subway, but there are lots of buses. Bus number five goes from the train station to the beach every fifteen minutes. You can buy a ticket from the driver. Taxis are expensive, so people don't often take them. The old town is very small: you can see it all on foot in two hours. You can't drive in the old town because cars are not allowed there. Many people ride bikes, and you can rent a bike at the station.",
          questions: [
            {
              prompt: "Is there a subway in Bayport?",
              options: ["Yes, there is.", "No, there isn't."],
              answer: 1
            },
            {
              prompt: "Where does bus number five go?",
              options: ["From the station to the beach", "From the beach to the airport", "Around the old town"],
              answer: 0
            },
            {
              prompt: "How can you see the old town?",
              options: ["By car", "On foot", "By taxi"],
              answer: 1
            }
          ]
        },
        {
          id: "e11",
          type: "choice",
          prompt: "Выбери правильное предложение.",
          options: ["I go to work by my car.", "I go to work in my car.", "I go to work on my car."],
          answer: 1,
          explanation: "С «моя машина» by не используется: in my car."
        },
        {
          id: "e12",
          type: "order",
          prompt: "Собери предложение: Туда можно добраться на метро.",
          answer: "You can get there by subway.",
          distractors: ["the"]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I usually go to work by bus.",
          translation: "Обычно я езжу на работу на автобусе."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "Get off at the third stop.",
          translation: "Выходи на третьей остановке."
        }
      ],
      summary: [
        "by + транспорт без артикля: by bus, by train, by subway, by taxi.",
        "Пешком — on foot или просто walk.",
        "С артиклем или «мой»: on the bus, in my car (не by my car).",
        "get on — сесть, get off — выйти; How do you get to work?"
      ]
    }
  ]
};
export default unit;
