import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u4",
  title: "Adding information. Добавляем подробности",
  description: "Неопределительные придаточные и причастные обороты — чтобы описывать людей, места и города подробно, в одном красивом предложении.",
  lessons: [
    {
      id: "b2-u4-l1",
      title: "By the way: non-defining relative clauses",
      topic: "Неопределительные придаточные",
      grammarRef: "relative-clauses",
      theory: "Ты уже знаешь придаточные с who, which, that, которые **уточняют**, о ком речь: The man who lives next door is a pilot (какой именно мужчина? тот, что живёт рядом). Это **определительные** придаточные, запятых в них нет.\n\n**Неопределительные** придаточные добавляют **дополнительную информацию** о том, что уже понятно. Их можно убрать, и смысл не пострадает: My brother, **who lives in Denver**, is a pilot. Это как замечание «кстати».\n\nПравила:\n\n- придаточное выделяется **запятыми** с двух сторон (или запятой и точкой в конце);\n- **that нельзя**: только who (люди), which (вещи), whose (чей), where (где), when (когда);\n- местоимение **нельзя опустить**: The hotel, which we booked online, … — which обязательно;\n- **which** может относиться ко всей предыдущей фразе: He forgot my birthday, **which** really upset me (и это меня расстроило).\n\nВ русском запятая перед «который» стоит всегда, поэтому разницу между двумя типами придаточных мы не чувствуем. Две типичные ошибки:\n\n- that после запятой: My sister, that is a nurse… Правильно: My sister, **who** is a nurse…;\n- what вместо which для всей фразы: He was late, what annoyed everyone. Правильно: **which** annoyed everyone.\n\nВ официальном стиле предлог ставят перед which: the town **in which** I was born; в разговорной речи проще: the town, **where** I was born.",
      examples: [
        ["My grandmother, who is ninety, still goes swimming.", "Моя бабушка, которой девяносто, до сих пор ходит плавать."],
        ["The cathedral, which was built in the 1700s, is closed for repairs.", "Собор, построенный в XVIII веке, закрыт на ремонт."],
        ["Mr. Brooks, whose daughter is in my class, is a dentist.", "Мистер Брукс, дочь которого учится в моём классе, — стоматолог."],
        ["We stopped in Porto, where we stayed for two nights.", "Мы остановились в Порту, где провели две ночи."],
        ["Come in August, when the weather is warm.", "Приезжай в августе, когда тепло."],
        ["The train was canceled, which ruined our plans.", "Поезд отменили, что испортило нам все планы."]
      ],
      vocab: [
        { word: "hometown", ipa: "/ˈhoʊmtaʊn/", translation: "родной город", example: "My hometown, which is near the sea, is very quiet." },
        { word: "located", ipa: "/ˈloʊkeɪtɪd/", translation: "расположенный", example: "The hotel is located in the city center." },
        { word: "founded", ipa: "/ˈfaʊndɪd/", translation: "основанный", example: "The town was founded by farmers." },
        { word: "landmark", ipa: "/ˈlændmɑːrk/", translation: "достопримечательность, ориентир", example: "The tower is the city's best-known landmark." },
        { word: "square", ipa: "/skwer/", translation: "площадь", example: "We met in the main square." },
        { word: "cathedral", ipa: "/kəˈθiːdrəl/", translation: "собор", example: "The cathedral has a famous bell." },
        { word: "architect", ipa: "/ˈɑːrkɪtekt/", translation: "архитектор", example: "The architect designed the whole street." },
        { word: "embankment", ipa: "/ɪmˈbæŋkmənt/", translation: "набережная", example: "We walked along the embankment at sunset." },
        { word: "statue", ipa: "/ˈstætʃuː/", translation: "статуя, памятник", example: "There's a statue of a poet in the park." },
        { word: "fountain", ipa: "/ˈfaʊntən/", translation: "фонтан", example: "Kids were playing near the fountain." },
        { word: "population", ipa: "/ˌpɑːpjəˈleɪʃən/", translation: "население", example: "The town has a population of about ten thousand." }
      ],
      dialogue: {
        title: "Photos from home",
        context: "Алина показывает другу Джошу фотографии своего родного города.",
        lines: [
          { speaker: "Josh", text: "Is this your hometown? It looks beautiful.", translation: "Это твой родной город? Очень красиво." },
          { speaker: "Alina", text: "Yes, that's the main square, which is where everyone meets on weekends.", translation: "Да, это главная площадь — там все встречаются по выходным." },
          { speaker: "Josh", text: "And the white building with the gold domes?", translation: "А белое здание с золотыми куполами?" },
          { speaker: "Alina", text: "That's the cathedral, which was built about three hundred years ago.", translation: "Это собор, его построили около трёхсот лет назад." },
          { speaker: "Josh", text: "Who's the man in this photo?", translation: "А кто этот мужчина на фото?" },
          { speaker: "Alina", text: "My grandfather, who used to work there as a guide. He knew every story about the town.", translation: "Мой дедушка, он когда-то работал там экскурсоводом. Знал все истории о городе." },
          { speaker: "Josh", text: "And this statue?", translation: "А эта статуя?" },
          { speaker: "Alina", text: "It's of an architect whose plans were used for half the old town.", translation: "Это архитектор, по чьим проектам построена половина старого города." },
          { speaker: "Josh", text: "Where was this one taken?", translation: "А это где снято?" },
          { speaker: "Alina", text: "On the embankment, where we used to walk every evening in summer.", translation: "На набережной, где мы летом гуляли каждый вечер." },
          { speaker: "Josh", text: "You really miss it, don't you?", translation: "Ты очень скучаешь по нему, да?" },
          { speaker: "Alina", text: "I do. I'm going back in August, when the town celebrates its birthday.", translation: "Да. Я поеду туда в августе, когда город празднует свой день рождения." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "My brother, ___ lives in Denver, is a pilot.",
          options: ["who", "which", "that", "whose"],
          answer: 0,
          explanation: "О человеке — who. That в неопределительных придаточных (с запятыми) не используется."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: [
            "Our teacher, that is from Ireland, is very funny.",
            "Our teacher who is from Ireland, is very funny.",
            "Our teacher, who is from Ireland, is very funny.",
            "Our teacher, who is from Ireland is very funny."
          ],
          answer: 2,
          explanation: "Придаточное выделяется запятыми с двух сторон, и после запятой нужен who, а не that."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "He forgot my birthday, ___ really upset me.",
          options: ["what", "which", "that", "who"],
          answer: 1,
          explanation: "Which относится ко всей предыдущей фразе: «и это меня расстроило»."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The hotel, ___ we stayed last summer, has closed down.",
          answers: ["where", "in which", "at which"],
          hint: "место",
          explanation: "О месте — where (или официальнее in which)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Ms. Grant, ___ son is in my class, is a doctor.",
          answers: ["whose"],
          hint: "чей",
          explanation: "Принадлежность — whose: «сын которой»."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "The old bridge, ___ was built over a century ago, is closed for repairs.",
          answers: ["which"],
          hint: "о предмете",
          explanation: "О предмете в неопределительном придаточном — which (не that)."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "I'll call you on Sunday, ___ I'm back from my trip.",
          answers: ["when"],
          hint: "время",
          explanation: "О времени — when."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Моя бабушка, которой девяносто, до сих пор плавает каждый день».",
          answer: "My grandmother, who is ninety, still swims every day.",
          distractors: ["that", "which"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Мы посетили замок, где родился король».",
          answer: "We visited the castle, where the king was born.",
          distractors: ["which", "that"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Соедини начало и конец предложения.",
          pairs: [
            ["My cousin Tom,", "who is only nineteen, is getting married."],
            ["The museum,", "which opens at ten, is free on Sundays."],
            ["The village,", "where my mother grew up, is tiny."],
            ["My old laptop,", "whose battery is dying, needs replacing."],
            ["Last summer,", "when we were in Spain, it was extremely hot."]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "My aunt Rosa, who lives in Chicago, is visiting us next week. Her husband, who is a chef, will cook for everyone.",
          prompt: "Who is a chef?",
          options: ["Aunt Rosa", "Rosa's husband", "The speaker", "The speaker's mother"],
          answer: 1
        },
        {
          id: "e12",
          type: "dictation",
          audio: "My sister, who lives in Miami, is a nurse."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "Our town, which is very old, has a beautiful square.",
          translation: "В нашем городе, очень старом, есть красивая площадь."
        },
        {
          id: "e14",
          type: "reading",
          title: "A town with two birthdays",
          passage: "Elmwood, which is a small town in the hills, is famous for one strange tradition: it celebrates its birthday twice a year. The town was founded in the spring of 1790 by a group of farmers, who built the first houses along the river. However, the official papers, which were sent to the state capital, didn't arrive until October, when the town was finally registered. Nobody could agree which date was the real birthday, so the people of Elmwood decided to celebrate both. In April, the main square, where a farmers' market is held every Saturday, fills with flowers and music. In October, there's a lantern parade along the river, which ends at the old stone bridge. The idea for the parade came from Edith Shaw, whose grandparents had brought the tradition from Scotland. She organized the first parade in the 1950s, when the town had fewer than eight hundred people. Today Elmwood's population is about five thousand, but on parade night it doubles, as visitors come from all over the region. \"We're a small town,\" the mayor likes to say, \"but we know how to throw a party. Twice.\"",
          questions: [
            {
              prompt: "Why does Elmwood have two birthdays?",
              options: ["It was founded in spring but officially registered in October.", "Two different towns joined together.", "The mayor likes parties.", "The first houses burned down."],
              answer: 0
            },
            {
              prompt: "Where does the lantern parade end?",
              options: ["In the main square", "At the farmers' market", "At the old stone bridge", "At the town hall"],
              answer: 2
            },
            {
              prompt: "Who came up with the idea of the parade?",
              options: ["The mayor", "Edith Shaw", "A group of farmers", "Visitors from Scotland"],
              answer: 1
            },
            {
              prompt: "What happens on parade night?",
              options: ["The market is closed.", "The number of people in town doubles.", "The river is lit with fireworks.", "The town gets new papers."],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Неопределительное придаточное добавляет информацию «кстати» и выделяется запятыми.",
        "В нём только who, which, whose, where, when — никакого that, и местоимение не опускается.",
        "Which может относиться ко всей фразе: He was late, which annoyed everyone (не what).",
        "Сравни: The man who lives next door (какой именно?) и My dad, who lives in Denver (дополнительная информация)."
      ]
    },
    {
      id: "b2-u4-l2",
      title: "Painted by hand: participle clauses",
      topic: "Причастные обороты",
      grammarRef: "participle-clauses",
      theory: "**Причастные обороты** помогают сократить предложение и сделать его стройнее. В русском есть похожее: причастия («сидящий», «построенный») и деепричастия («войдя», «гуляя»), так что идея тебе знакома.\n\n**1. Вместо придаточного с who / which:**\n\n- **-ing** — активное значение (кто делает): The woman **sitting** by the window = who is sitting — «сидящая у окна»;\n- **V3** — пассивное (с чем что-то делают): a bridge **built** in 1885 = which was built — «построенный».\n\n**2. Вместо придаточного времени или причины:**\n\n- **-ing** — одновременно: **Walking** home, I met Ann. = While I was walking…;\n- **Having + V3** — сначала одно, потом другое: **Having bought** the tickets, we went inside. = After we had bought…;\n- **V3** в начале — пассив: **Painted** in 1503, the portrait is priceless.\n\n**Главное правило:** подлежащее оборота и главного предложения — **одно и то же**. Walking into the gallery, **I** was amazed by the paintings — гулял я, и удивился тоже я. Фраза Walking into the gallery, the paintings amazed me звучит так, будто в галерею вошли картины. По-русски такая ошибка тоже считается ошибкой («Подъезжая к станции, у меня слетела шляпа»), но в английском её делают ещё чаще.\n\nВторая типичная путаница: -ing и V3. Картина, которую нарисовали, — painted, а не painting; художник, который рисует, — painting, а не painted.",
      examples: [
        ["The man standing by the door is the curator.", "Мужчина, стоящий у двери, — куратор."],
        ["This is a portrait painted by the artist's daughter.", "Это портрет, написанный дочерью художника."],
        ["Walking through the park, we found a tiny gallery.", "Гуляя по парку, мы нашли крошечную галерею."],
        ["Having seen the exhibition, we went for coffee.", "Посмотрев выставку, мы пошли пить кофе."],
        ["Built in 1902, the museum was once a railway station.", "Музей, построенный в 1902 году, когда-то был вокзалом."],
        ["Visitors wanting a guided tour should arrive at ten.", "Посетителям, которые хотят экскурсию, нужно прийти к десяти."]
      ],
      vocab: [
        { word: "exhibition", ipa: "/ˌeksɪˈbɪʃən/", translation: "выставка", example: "The exhibition opens on Friday." },
        { word: "painting", ipa: "/ˈpeɪntɪŋ/", translation: "картина; живопись", example: "The painting hanging in the hall is a copy." },
        { word: "sculpture", ipa: "/ˈskʌlptʃər/", translation: "скульптура", example: "The sculpture was made from old metal." },
        { word: "gallery", ipa: "/ˈɡæləri/", translation: "галерея", example: "The gallery is free on Sundays." },
        { word: "display", ipa: "/dɪˈspleɪ/", translation: "выставлять, демонстрировать; экспозиция", example: "The jewelry is displayed in glass cases." },
        { word: "masterpiece", ipa: "/ˈmæstərpiːs/", translation: "шедевр", example: "Many people call it his masterpiece." },
        { word: "portrait", ipa: "/ˈpɔːrtrət/", translation: "портрет", example: "She painted a portrait of her mother." },
        { word: "guided tour", ipa: "/ˌɡaɪdɪd ˈtʊr/", translation: "экскурсия с гидом", example: "We joined a guided tour at noon." },
        { word: "admission", ipa: "/ədˈmɪʃən/", translation: "вход; плата за вход", example: "Admission is free for children." },
        { word: "curator", ipa: "/ˈkjʊreɪtər/", translation: "куратор (выставки, музея)", example: "The curator chose every painting herself." },
        { word: "audio guide", ipa: "/ˈɔːdioʊ ˌɡaɪd/", translation: "аудиогид", example: "You can rent an audio guide at the entrance." },
        { word: "artwork", ipa: "/ˈɑːrtwɜːrk/", translation: "произведение искусства", example: "Please don't touch the artwork." }
      ],
      dialogue: {
        title: "At the gallery",
        context: "Ханна пришла в небольшую городскую галерею и разговаривает с экскурсоводом.",
        lines: [
          { speaker: "Guide", text: "Welcome to the Riverside Gallery. Opened in 1925, it was the first public gallery in the city.", translation: "Добро пожаловать в галерею «Риверсайд». Она открылась в 1925 году и стала первой публичной галереей в городе." },
          { speaker: "Hannah", text: "Who's the woman in that portrait over there?", translation: "А кто эта женщина на портрете вон там?" },
          { speaker: "Guide", text: "That's Clara Vance, the founder. Painted by her own daughter, it's one of our most popular works.", translation: "Это Клара Вэнс, основательница. Портрет написала её дочь, и это одна из самых популярных наших работ." },
          { speaker: "Hannah", text: "And the sculpture standing by the window?", translation: "А скульптура у окна?" },
          { speaker: "Guide", text: "It was made by a local artist using old bicycle parts.", translation: "Её сделал местный художник из старых велосипедных деталей." },
          { speaker: "Hannah", text: "Really? Looking at it from here, I can't see any bicycles.", translation: "Правда? Отсюда никаких велосипедов не видно." },
          { speaker: "Guide", text: "Walk around it and you'll see the wheels. Most visitors notice them only on their second look.", translation: "Обойдите её, и увидите колёса. Большинство посетителей замечают их только со второго раза." },
          { speaker: "Hannah", text: "Is the exhibition upstairs included in the ticket?", translation: "А выставка наверху входит в билет?" },
          { speaker: "Guide", text: "Yes, admission covers everything. Visitors wanting more details can also borrow an audio guide.", translation: "Да, билет даёт доступ ко всему. Кто хочет подробностей, может ещё взять аудиогид." },
          { speaker: "Hannah", text: "Great. But having walked around for two hours, I think I need the café first.", translation: "Отлично. Но после двух часов на ногах мне, кажется, сначала нужно в кафе." },
          { speaker: "Guide", text: "Good plan. It's next to the gift shop, on your left.", translation: "Хороший план. Оно рядом с сувенирным магазином, слева от вас." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "The man ___ next to the window is the curator.",
          options: ["stood", "standing", "stands", "is standing"],
          answer: 1,
          explanation: "The man standing = the man who is standing: активное значение, -ing."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "This bridge, ___ in 1885, is the oldest in the city.",
          options: ["building", "was built", "built", "having building"],
          answer: 2,
          explanation: "Мост построили (пассив): built = which was built."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: [
            "Walking into the gallery, the paintings amazed me.",
            "Walked into the gallery, I was amazed by the paintings.",
            "Having walk into the gallery, I was amazed by the paintings.",
            "Walking into the gallery, I was amazed by the paintings."
          ],
          answer: 3,
          explanation: "Подлежащее оборота и главного предложения совпадает: вошёл я, удивился тоже я."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Visitors ___ to take photos must buy a special ticket.",
          answers: ["wanting", "hoping", "planning", "wishing"],
          hint: "want, причастие",
          explanation: "Visitors wanting = visitors who want: активное значение, -ing."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Most of the paintings ___ in this room were donated by one family.",
          answers: ["displayed", "shown", "exhibited"],
          hint: "display, причастие",
          explanation: "Картины выставлены (пассив): displayed = which are displayed."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "___ finished the tour, we went to the café.",
          answers: ["Having"],
          hint: "одно слово",
          explanation: "Having + V3: сначала закончили экскурсию, потом пошли в кафе."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "The square was full of tourists ___ selfies.",
          answers: ["taking"],
          hint: "take, причастие",
          explanation: "Tourists taking = tourists who were taking: активное значение."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Портрет, висящий над камином, очень старый».",
          answer: "The portrait hanging above the fireplace is very old.",
          distractors: ["hung", "which"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Купив билеты, мы вошли внутрь».",
          answer: "Having bought the tickets, we went inside.",
          distractors: ["buying", "had"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Сопоставь причастный оборот и его полную форму.",
          pairs: [
            ["the woman sitting at the desk", "the woman who is sitting at the desk"],
            ["a novel written in 1920", "a novel that was written in 1920"],
            ["Feeling tired, she went home.", "Because she felt tired, she went home."],
            ["Having read the reviews, we booked tickets.", "After we had read the reviews, we booked tickets."],
            ["Opened last year, the café is already popular.", "The café, which was opened last year, is already popular."]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "Having waited in line for an hour, we finally entered the museum, only to find that the famous painting had been sent to an exhibition in Rome.",
          prompt: "Where was the famous painting?",
          options: ["In the museum shop", "In Rome", "In storage", "At the restorer's"],
          answer: 1
        },
        {
          id: "e12",
          type: "dictation",
          audio: "The woman sitting next to me was a famous artist."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "Painted five centuries ago, the portrait is priceless.",
          translation: "Этот портрет, написанный пять веков назад, бесценен."
        },
        {
          id: "e14",
          type: "reading",
          title: "Art in the dark",
          passage: "Built in 1902 as a railway station, the Westbrook Museum of Modern Art is now one of the most visited galleries in the country. Last year, looking for ways to attract younger visitors, the museum tried something new: night openings. Every Friday, from eight until midnight, visitors holding a special ticket can walk through the dark halls with a flashlight. The idea came from a young curator, Maya Brandt. Having worked in a theater before, she knew how much light changes the way we see things. \"Seen in the dark, a painting becomes a secret,\" she says. The project was an immediate success. Tickets, sold online only, usually disappear within an hour. Visitors, many of them students, say the experience feels like a detective game. Sculptures appear suddenly out of the shadows, and details hidden in famous paintings become visible when the light falls on them. Not everyone is happy, though. Some artists, worried about their works, have asked the museum to limit the number of people in each room. Following their complaints, the museum now lets in only twenty visitors at a time. Encouraged by the success, two other galleries in the city are planning similar evenings next year.",
          questions: [
            {
              prompt: "What was the museum building originally?",
              options: ["A theater", "A railway station", "A school", "A private house"],
              answer: 1
            },
            {
              prompt: "Why did Maya Brandt think the idea would work?",
              options: ["She had worked in a theater and understood light.", "She was a student herself.", "She had seen it in another country.", "The artists asked her to do it."],
              answer: 0
            },
            {
              prompt: "What changed after some artists complained?",
              options: ["The night openings stopped.", "Tickets became more expensive.", "Only twenty visitors are allowed in at a time.", "Flashlights are no longer allowed."],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "-ing — активное значение (the man standing = who is standing), V3 — пассивное (a bridge built = which was built).",
        "Walking home, I… = while I was walking; Having + V3 = after I had done.",
        "Подлежащее оборота и главного предложения должно совпадать: Walking in, I saw… (не Walking in, the paintings…).",
        "Картина painted (её нарисовали), художник painting (он рисует)."
      ]
    },
    {
      id: "b2-u4-l3",
      title: "Cities and culture: describing places",
      topic: "Описание городов",
      grammarRef: "participle-clauses",
      theory: "Когда мы описываем город, легко скатиться в цепочку коротких фраз: Lisbon is old. It is built on hills. It has trams. Это понятно, но звучит как список. Английский позволяет **упаковать** детали в одно предложение — с помощью всего, что ты прошёл в этом юните.\n\n- **Неопределительное придаточное:** Lisbon, **which is built on seven hills**, is full of steep streets.\n- **Причастный оборот:** **Built on seven hills**, Lisbon is full of steep streets. The trams **climbing** the hills are a symbol of the city.\n- **Приложение** — существительное через запятые, без who is / which is: Kyoto, **the former capital of Japan**, has hundreds of temples.\n- **with / full of:** a district **full of** tiny bars, a square **with** a fountain in the middle.\n\nПриложение — самый короткий способ: просто убираем which is или who is. В русском так тоже говорят («Казань, столица Татарстана, …»), так что конструкция привычна. Не забудь артикль: the capital, a small town.\n\nТипичные ошибки:\n\n- забытые запятые вокруг дополнительной информации;\n- that после запятой (Lisbon, that is…) — только which;\n- слишком длинная «гусеница» из придаточных. Одно-два дополнения на предложение — достаточно, иначе читатель потеряется.\n\nХорошее описание места — это конкретные детали: что видно, что слышно, чем пахнет, что делают местные жители.",
      examples: [
        ["Kyoto, the former capital of Japan, has hundreds of temples.", "В Киото, бывшей столице Японии, сотни храмов."],
        ["Built on a hill, the old town has amazing views.", "Из старого города, построенного на холме, открываются потрясающие виды."],
        ["We stayed in a district full of tiny cafés.", "Мы жили в районе, полном крошечных кафе."],
        ["The market, run by local farmers, opens at six.", "Рынок, которым управляют местные фермеры, открывается в шесть."],
        ["Locals avoid the main square, which is a tourist trap.", "Местные обходят главную площадь стороной: это ловушка для туристов."],
        ["It's a vibrant city with a rich cultural heritage.", "Это яркий город с богатым культурным наследием."]
      ],
      vocab: [
        { word: "neighborhood", ipa: "/ˈneɪbərhʊd/", translation: "район (жилой), окрестности", example: "We live in a quiet neighborhood." },
        { word: "vibrant", ipa: "/ˈvaɪbrənt/", translation: "яркий, полный жизни", example: "The city has a vibrant music scene." },
        { word: "heritage", ipa: "/ˈherɪtɪdʒ/", translation: "наследие", example: "The old town is part of the country's heritage." },
        { word: "cobblestone", ipa: "/ˈkɑːbəlstoʊn/", translation: "булыжник; мощённый булыжником", example: "We walked down a narrow cobblestone street." },
        { word: "street food", ipa: "/ˈstriːt ˌfuːd/", translation: "уличная еда", example: "The street food here is cheap and delicious." },
        { word: "skyline", ipa: "/ˈskaɪlaɪn/", translation: "силуэт города на фоне неба", example: "The skyline looks amazing at night." },
        { word: "tourist trap", ipa: "/ˈtʊrɪst ˌtræp/", translation: "ловушка для туристов (дорого и не очень)", example: "That restaurant is a real tourist trap." },
        { word: "off the beaten path", ipa: "/ˌɔːf ðə ˌbiːtən ˈpæθ/", translation: "вдали от туристических маршрутов", example: "We love finding places off the beaten path." },
        { word: "district", ipa: "/ˈdɪstrɪkt/", translation: "район (города)", example: "The harbor district has the best seafood." },
        { word: "atmosphere", ipa: "/ˈætməsfɪr/", translation: "атмосфера", example: "The café has a cozy atmosphere." },
        { word: "souvenir", ipa: "/ˌsuːvəˈnɪr/", translation: "сувенир", example: "I bought a small souvenir for my mom." },
        { word: "local", ipa: "/ˈloʊkəl/", translation: "местный; местный житель", example: "Ask a local where to eat." }
      ],
      dialogue: {
        title: "Our last day in Lisbon",
        context: "Хлоя и Иван путешествуют по Португалии и планируют последний день в Лиссабоне.",
        lines: [
          { speaker: "Chloe", text: "So, what's the plan for our last day in Lisbon?", translation: "Ну что, какой план на последний день в Лиссабоне?" },
          { speaker: "Ivan", text: "I'd like to explore Alfama, the oldest district in the city.", translation: "Я бы хотел погулять по Алфаме, самому старому району города." },
          { speaker: "Chloe", text: "Is that the area with the narrow cobblestone streets?", translation: "Это тот район с узкими булыжными улочками?" },
          { speaker: "Ivan", text: "Yes. Built on a hill and full of tiny restaurants, it has a great atmosphere at night.", translation: "Да. Он стоит на холме, там полно крошечных ресторанчиков, и вечером там отличная атмосфера." },
          { speaker: "Chloe", text: "Sounds great. But let's avoid the tourist traps near the main square.", translation: "Звучит здорово. Только давай обойдём туристические ловушки у главной площади." },
          { speaker: "Ivan", text: "Agreed. My friend Rui, who grew up here, gave me a list of places off the beaten path.", translation: "Согласен. Мой друг Руи, он здесь вырос, дал мне список мест не для туристов." },
          { speaker: "Chloe", text: "Perfect. Is there anywhere with a good view of the city?", translation: "Отлично. А есть место с хорошим видом на город?" },
          { speaker: "Ivan", text: "There's a viewpoint at the top of the hill, where people gather at sunset.", translation: "На вершине холма есть смотровая площадка, где все собираются на закате." },
          { speaker: "Chloe", text: "And I still need to buy souvenirs for my family.", translation: "А мне ещё нужно купить сувениры для семьи." },
          { speaker: "Ivan", text: "There's a small market run by local artists just around the corner from our hotel.", translation: "Прямо за углом от нашей гостиницы есть маленький рынок, где торгуют местные художники." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Kyoto, ___ former capital of Japan, is famous for its temples.",
          options: ["which", "the", "who", "where"],
          answer: 1,
          explanation: "Приложение: существительное с артиклем между запятыми, без which is."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "The farmers' market, ___ by local families, opens at six.",
          options: ["running", "runs", "run", "is run"],
          answer: 2,
          explanation: "Рынком управляют (пассив): run = which is run."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "What is a «tourist trap»?",
          options: [
            "A dangerous area of a city",
            "An overpriced place full of tourists",
            "A cheap hostel",
            "A guided tour for groups"
          ],
          answer: 1,
          explanation: "Tourist trap — место, где с туристов берут слишком много денег за не самое лучшее."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "We stayed in Alfama, ___ is the oldest part of Lisbon.",
          answers: ["which"],
          hint: "о месте как о предмете",
          explanation: "После запятой и перед глаголом is — which (where здесь не подходит: нужно подлежащее)."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "The old town, ___ with tourists all summer, is quiet in winter.",
          answers: ["packed", "crowded", "filled"],
          hint: "переполненный",
          explanation: "Причастие V3 с пассивным значением: packed / crowded = which is packed."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "I love finding places off the beaten ___.",
          answers: ["path", "track"],
          hint: "тропа",
          explanation: "Off the beaten path (брит. track) — вдали от туристических маршрутов."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "The city has a very ___ nightlife — there's always something going on.",
          answers: ["vibrant", "lively"],
          hint: "яркий, полный жизни",
          explanation: "Vibrant — яркий, энергичный, полный жизни."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Кафе, которым управляют две сестры, подаёт потрясающие торты».",
          answer: "The café, run by two sisters, serves amazing cakes.",
          distractors: ["running", "who"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Мы бродили по узким улочкам, полным крошечных магазинчиков».",
          answer: "We wandered through narrow streets full of tiny shops.",
          distractors: ["with", "which"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Сопоставь слово и перевод.",
          pairs: [
            ["heritage", "наследие"],
            ["skyline", "силуэт города"],
            ["district", "район"],
            ["souvenir", "сувенир"],
            ["cobblestone", "булыжник"]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "If you visit the city, skip the expensive restaurants on the main square, which are real tourist traps, and try the street food in the harbor district instead.",
          prompt: "What does the speaker recommend?",
          options: [
            "Eating on the main square",
            "Avoiding the harbor district",
            "Trying the street food in the harbor district",
            "Booking an expensive restaurant"
          ],
          answer: 2
        },
        {
          id: "e12",
          type: "dictation",
          audio: "The old town, built on a hill, is beautiful."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "Locals know the best places off the beaten path.",
          translation: "Местные знают лучшие места вдали от туристических троп."
        },
        {
          id: "e14",
          type: "reading",
          title: "My city, without the guidebook",
          passage: "When friends visit my city, I always tell them the same thing: forget the guidebook for a day. The historic center, which appears on every postcard, is beautiful, but it's also expensive and packed with tour groups from morning till night. Instead, I take my guests to three neighborhoods that most visitors never see. The first is the old harbor district, where fishermen still sell their catch straight from the boats. Rebuilt after a fire about sixty years ago, it's now full of small galleries and street food stalls run by local families. Next comes Hill Town, a maze of steep cobblestone streets and home to the city's oldest bakery. Arriving there early, you can buy bread still warm from the oven. Finally, in the evening, we go to the riverside, where students gather on the steps to play music and watch the sun go down behind the skyline. None of these places has a famous monument, and you won't find many souvenir shops. But walking through them, you get a sense of the city's real heritage: its people, its food and its slightly chaotic atmosphere. My friends, who usually arrive with long lists of sights, always say these are the places they remember best.",
          questions: [
            {
              prompt: "Why does the writer avoid the historic center?",
              options: ["It's dangerous at night.", "It's expensive and crowded.", "It's closed for repairs.", "There's nothing to see there."],
              answer: 1
            },
            {
              prompt: "What can you find in the harbor district?",
              options: ["Famous monuments", "Souvenir shops", "Galleries and street food stalls", "The oldest bakery"],
              answer: 2
            },
            {
              prompt: "When is the best time to visit Hill Town, according to the writer?",
              options: ["Early in the morning", "At lunchtime", "At sunset", "Late at night"],
              answer: 0
            },
            {
              prompt: "What does the writer mean by the city's «real heritage»?",
              options: ["Its museums and monuments", "Its people, food and atmosphere", "Its postcards and guidebooks", "Its history of fires"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Чтобы описание не звучало как список, упаковывай детали: which-придаточные, причастные обороты, приложения.",
        "Приложение — существительное между запятыми: Kyoto, the former capital of Japan, …",
        "Built on a hill, the town… / a market run by locals — V3 с пассивным значением.",
        "Одно-два дополнения на предложение достаточно; не забывай запятые вокруг дополнительной информации."
      ]
    }
  ]
};
export default unit;
