import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u2",
  title: "Things around me. Вещи вокруг",
  description: "Называем вещи вокруг себя: a и an, множественное число, this и that, цвета и что лежит в сумке.",
  lessons: [
    {
      id: "a1-u2-l1",
      title: "a / an и множественное число",
      topic: "a / an, множественное число",
      grammarRef: "plural-nouns",
      theory: "В русском нет артиклей, поэтому их легко забыть. Но в английском перед исчисляемым предметом в единственном числе почти всегда что-то стоит. Самый простой вариант — **a / an** («один, какой-то»): **It's a book.** — «Это книга».\n\n**a или an** — решает первый **звук** следующего слова, а не буква:\n\n- **a** перед согласным звуком: a pen, a key, **a university** (звучит «ю»);\n- **an** перед гласным звуком: an apple, an umbrella, **an hour** (h не читается).\n\n**Множественное число** обычно образуется окончанием **-s**: a book → books, a key → keys. С множественным числом **a / an не ставим**: «a books» — ошибка.\n\nОсобые случаи:\n\n- после s, ss, sh, ch, x — **-es**: box → boxes, watch → watches;\n- согласная + y → **-ies**: dictionary → dictionaries; но гласная + y — просто -s: key → keys;\n- неправильные формы, их надо запомнить: man → **men**, woman → **women**, child → **children**, person → **people**, foot → **feet**, tooth → **teeth**.\n\nОкончание -es после s, sh, ch, x читается как отдельный слог: boxes — «боксиз».\n\n**Типичная ошибка:** «It's pen», «I'm student» — без артикля. Правильно: **It's a pen. I'm a student.**",
      examples: [
        ["It's a pen.", "Это ручка."],
        ["It's an umbrella.", "Это зонт."],
        ["They're keys.", "Это ключи."],
        ["Two boxes, please.", "Две коробки, пожалуйста."],
        ["The children are at school.", "Дети в школе."],
        ["Three people are here.", "Здесь три человека."]
      ],
      vocab: [
        { word: "book", ipa: "/bʊk/", translation: "книга", example: "It's a good book." },
        { word: "pen", ipa: "/pen/", translation: "ручка", example: "Is this a pen?" },
        { word: "pencil", ipa: "/ˈpensəl/", translation: "карандаш", example: "Two pencils, please." },
        { word: "notebook", ipa: "/ˈnoʊtbʊk/", translation: "тетрадь, блокнот", example: "It's a new notebook." },
        { word: "key", ipa: "/kiː/", translation: "ключ", example: "Where are the keys?" },
        { word: "umbrella", ipa: "/ʌmˈbrelə/", translation: "зонт", example: "It's an umbrella." },
        { word: "watch", ipa: "/wɑːtʃ/", translation: "наручные часы", example: "It's a nice watch." },
        { word: "box", ipa: "/bɑːks/", translation: "коробка", example: "The boxes are big." },
        { word: "dictionary", ipa: "/ˈdɪkʃəneri/", translation: "словарь", example: "It's an old dictionary." },
        { word: "eraser", ipa: "/ɪˈreɪsər/", translation: "ластик", example: "Is that an eraser?" },
        { word: "child", ipa: "/tʃaɪld/", translation: "ребёнок (мн. children)", example: "The children are happy." },
        { word: "person", ipa: "/ˈpɜːrsən/", translation: "человек (мн. people)", example: "She's a nice person." }
      ],
      dialogue: {
        title: "Ready for school",
        context: "Утро. Мама собирает сына Лео в школу.",
        lines: [
          { speaker: "Emma", text: "Leo, are you ready for school?", translation: "Лео, ты готов к школе?" },
          { speaker: "Leo", text: "Almost. Two books, a notebook and a pencil.", translation: "Почти. Две книги, тетрадь и карандаш." },
          { speaker: "Emma", text: "And an eraser?", translation: "А ластик?" },
          { speaker: "Leo", text: "Yes, an eraser too.", translation: "Да, и ластик." },
          { speaker: "Emma", text: "Where's the dictionary?", translation: "А где словарь?" },
          { speaker: "Leo", text: "It's here. Oh no, it's very big!", translation: "Вот он. Ой, он такой большой!" },
          { speaker: "Emma", text: "It's OK. And the keys?", translation: "Ничего. А ключи?" },
          { speaker: "Leo", text: "Here they are: two keys.", translation: "Вот они: два ключа." },
          { speaker: "Emma", text: "Good. And an umbrella. It's cold and wet today.", translation: "Хорошо. И зонт. Сегодня холодно и сыро." },
          { speaker: "Leo", text: "Mom! Two umbrellas?", translation: "Мам! Два зонта?" },
          { speaker: "Emma", text: "One for you and one for Sam.", translation: "Один тебе, другой Сэму." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "It's ___ umbrella.",
          options: ["a", "an"],
          answer: 1,
          explanation: "umbrella начинается с гласного звука — значит, an."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "She's a student at ___ university.",
          options: ["a", "an"],
          answer: 0,
          explanation: "university звучит как «юниверсити» — первый звук согласный [j], поэтому a."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "It's ___ old watch.",
          answers: ["an"],
          hint: "a или an",
          explanation: "old начинается с гласного звука, поэтому an."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Two ___, please. (box)",
          answers: ["boxes"],
          hint: "множественное число от box",
          explanation: "После x добавляем -es: boxes."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Three ___ are at the door. (child)",
          answers: ["children"],
          hint: "множественное число от child",
          explanation: "child → children — неправильная форма, её нужно запомнить."
        },
        {
          id: "e6",
          type: "match",
          prompt: "Соедини единственное и множественное число.",
          pairs: [
            ["man", "men"],
            ["woman", "women"],
            ["person", "people"],
            ["foot", "feet"],
            ["dictionary", "dictionaries"],
            ["key", "keys"]
          ]
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Как правильно сказать «Это книги»?",
          options: ["They're a books.", "They're books.", "They're bookes."],
          answer: 1,
          explanation: "С множественным числом a не ставим, а book просто получает -s."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Это ключ, а не ручка».",
          answer: "It's a key, not a pen.",
          distractors: ["an"]
        },
        {
          id: "e9",
          type: "listen",
          audio: "Here are my things: a pen, two notebooks and an umbrella.",
          prompt: "Сколько тетрадей?",
          options: ["Одна", "Две", "Три"],
          answer: 1
        },
        {
          id: "e10",
          type: "dictation",
          audio: "It is an old dictionary."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "An apple, an umbrella and a book.",
          translation: "Яблоко, зонт и книга."
        },
        {
          id: "e12",
          type: "reading",
          title: "The lost and found box",
          passage: "Today the lost and found box at our school is full. What's in it? Three umbrellas, two watches, five pencils and an old dictionary. Oh, and a key! The umbrellas are blue and green. The watches are from two children in class B. The dictionary is very old, and the pages are yellow. The key is a mystery. Is it a key for a car or for a house? We're not sure.",
          questions: [
            { prompt: "How many umbrellas are in the box?", options: ["Two", "Three", "Five"], answer: 1 },
            { prompt: "What is very old?", options: ["A watch", "The key", "The dictionary"], answer: 2 },
            { prompt: "Who are the watches from?", options: ["Two children", "A teacher", "A car driver"], answer: 0 }
          ]
        }
      ],
      summary: [
        "a — перед согласным звуком, an — перед гласным: a pen, an apple, a university.",
        "С множественным числом a / an не ставим: books, keys.",
        "-es после s, sh, ch, x; -ies после согласной + y.",
        "Запомни: men, women, children, people, feet, teeth."
      ]
    },
    {
      id: "a1-u2-l2",
      title: "this, that, these, those",
      topic: "this / that / these / those",
      grammarRef: "demonstratives",
      theory: "Эти слова показывают на предмет. Выбор зависит от двух вещей: **близко или далеко** и **один или несколько**.\n\n- **this** — этот (один, рядом): this cup;\n- **these** — эти (несколько, рядом): these cups;\n- **that** — тот (один, далеко): that window;\n- **those** — те (несколько, далеко): those windows.\n\nПо-русски мы часто говорим «это» про всё подряд: «Это мои туфли». В английском слово должно совпадать по числу: **These are my shoes**, а не «This is my shoes».\n\nВ вопросах **What's this? / What's that?** отвечаем через **it**: **It's a lamp.** А на **What are these? / What are those?** — через **they**: **They're plates.**\n\nThat is в разговоре сокращают до **that's**. А вот «this's» не бывает — только **this is**.\n\n**Произношение:** в this звук короткий [ɪ], в these — долгий [iː]: /ðɪs/ — /ðiːz/. Если не тянуть звук, тебя поймут неправильно. Звук [ð] — кончик языка между зубами, с голосом.\n\n**Типичная ошибка:** «These is», «This are». Помни: this / that + **is**, these / those + **are**.",
      examples: [
        ["This is my sofa.", "Это мой диван."],
        ["That lamp is very old.", "Та лампа очень старая."],
        ["These cups are new.", "Эти чашки новые."],
        ["Those plants are from my mom.", "Те растения — от мамы."],
        ["What's that? It's a picture.", "Что это там? Это картина."],
        ["What are these? They're plates.", "Что это? Это тарелки."]
      ],
      vocab: [
        { word: "chair", ipa: "/tʃer/", translation: "стул", example: "This chair is new." },
        { word: "table", ipa: "/ˈteɪbəl/", translation: "стол", example: "That table is very big." },
        { word: "window", ipa: "/ˈwɪndoʊ/", translation: "окно", example: "Those windows are dirty." },
        { word: "door", ipa: "/dɔːr/", translation: "дверь", example: "Is that door open?" },
        { word: "lamp", ipa: "/læmp/", translation: "лампа, светильник", example: "This lamp is cheap." },
        { word: "picture", ipa: "/ˈpɪktʃər/", translation: "картина, картинка", example: "That's a beautiful picture." },
        { word: "cup", ipa: "/kʌp/", translation: "чашка", example: "These cups are from Italy." },
        { word: "plate", ipa: "/pleɪt/", translation: "тарелка", example: "Those plates are old." },
        { word: "shoes", ipa: "/ʃuːz/", translation: "туфли, обувь", example: "These are my shoes." },
        { word: "jacket", ipa: "/ˈdʒækɪt/", translation: "куртка, пиджак", example: "Is this jacket new?" },
        { word: "sofa", ipa: "/ˈsoʊfə/", translation: "диван", example: "This sofa is very comfortable." },
        { word: "plant", ipa: "/plænt/", translation: "растение (комнатное)", example: "That plant is tall." },
        { word: "cheap", ipa: "/tʃiːp/", translation: "дешёвый", example: "These shoes are cheap." },
        { word: "new", ipa: "/nuː/", translation: "новый", example: "That's a new lamp." }
      ],
      dialogue: {
        title: "At the flea market",
        context: "Марко на блошином рынке. Он спрашивает продавщицу Айви о вещах.",
        lines: [
          { speaker: "Marco", text: "Excuse me, what's this?", translation: "Простите, что это?" },
          { speaker: "Ivy", text: "It's a lamp. It's old, but it's very nice.", translation: "Это лампа. Старая, но очень красивая." },
          { speaker: "Marco", text: "And those? Are those cups?", translation: "А вон те? Это чашки?" },
          { speaker: "Ivy", text: "Yes, they are. And these plates are from Italy.", translation: "Да. А эти тарелки — из Италии." },
          { speaker: "Marco", text: "How much is that picture?", translation: "Сколько стоит та картина?" },
          { speaker: "Ivy", text: "That picture? It's twenty dollars.", translation: "Та картина? Двадцать долларов." },
          { speaker: "Marco", text: "Hmm. And this jacket?", translation: "Хм. А эта куртка?" },
          { speaker: "Ivy", text: "That's five dollars. It's cheap!", translation: "Пять долларов. Дёшево!" },
          { speaker: "Marco", text: "Great. And are these shoes new?", translation: "Отлично. А эти туфли новые?" },
          { speaker: "Ivy", text: "Yes, they are. And they're only ten dollars.", translation: "Да, новые. И всего десять долларов." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "(Ты держишь одну чашку.) ___ is my cup.",
          options: ["This", "These", "Those"],
          answer: 0,
          explanation: "Один предмет рядом — this."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "(Несколько окон в доме напротив.) ___ windows are big.",
          options: ["This", "That", "Those"],
          answer: 2,
          explanation: "Несколько предметов далеко — those."
        },
        {
          id: "e3",
          type: "gap",
          prompt: "___ are my shoes. (они рядом с тобой)",
          answers: ["These"],
          hint: "несколько, рядом",
          explanation: "shoes — множественное число, они рядом: these."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Is ___ your jacket? (одна куртка, далеко на вешалке)",
          answers: ["that"],
          hint: "один, далеко",
          explanation: "Один предмет далеко — that."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "— What are these? — ___ plates.",
          options: ["It's", "They're", "This is"],
          answer: 1,
          explanation: "На вопрос о нескольких предметах отвечаем через they: They're plates."
        },
        {
          id: "e6",
          type: "match",
          prompt: "Соедини с переводом.",
          pairs: [
            ["this lamp", "эта лампа"],
            ["that lamp", "та лампа"],
            ["these lamps", "эти лампы"],
            ["those lamps", "те лампы"]
          ]
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Эти стулья новые».",
          answer: "These chairs are new.",
          distractors: ["is", "this"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери вопрос: «Тот диван дешёвый?»",
          answer: "Is that sofa cheap?",
          distractors: ["those"]
        },
        {
          id: "e9",
          type: "gap",
          prompt: "Those plants ___ very tall.",
          answers: ["are"],
          hint: "to be",
          explanation: "those + are."
        },
        {
          id: "e10",
          type: "listen",
          audio: "This cup is new, but those plates are very old.",
          prompt: "Что старое?",
          options: ["Чашка", "Тарелки", "Лампа"],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "These shoes are new and cheap."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Excuse me, how much is this lamp?",
          translation: "Простите, сколько стоит эта лампа?"
        },
        {
          id: "e13",
          type: "reading",
          title: "My new room",
          passage: "This is my new room. It's small, but I'm happy here. This is my bed, and that is my desk. The window is big. These pictures are from my sister. They're pictures of the sea. That plant is from my mom. It's tall and green. Those boxes near the door aren't empty. My books are in them! The sofa is old, but it's very comfortable. And this is my cat, Pepper. She's a happy cat.",
          questions: [
            { prompt: "Who are the pictures from?", options: ["Mom", "A sister", "A friend"], answer: 1 },
            { prompt: "Are the boxes empty?", options: ["Yes, they are.", "No, they aren't."], answer: 1 },
            { prompt: "What is old?", options: ["The bed", "The plant", "The sofa"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Рядом: this (один), these (несколько). Далеко: that (один), those (несколько).",
        "this / that + is, these / those + are.",
        "What's this? — It's… What are these? — They're…",
        "this /ðɪs/ — коротко, these /ðiːz/ — долго."
      ]
    },
    {
      id: "a1-u2-l3",
      title: "Цвета и вещи в сумке",
      topic: "Цвета; a / an / the",
      grammarRef: "articles",
      theory: "**Прилагательное** (например, цвет) стоит **перед** существительным: **a red bag**, **black shoes**.\n\nВ отличие от русского, английское прилагательное **никогда не меняется**: «красная сумка», «красные сумки» — но **a red bag**, **red bags**. Сказать «reds bags» — ошибка.\n\n**a или an** зависит от слова, которое идёт сразу после артикля. Если это прилагательное — смотрим на него:\n\n- **an** umbrella → **a** black umbrella;\n- **a** wallet → **an** orange wallet, **an** old wallet.\n\n**a / an или the?**\n\n- **a / an** — «один, какой-то», говорим о предмете впервые: It's **a** wallet.\n- **the** — «тот самый», понятно, о каком именно речь: It's a wallet. **The** wallet is brown.\n\nПо-русски эту разницу передают интонацией или словами «один», «этот», а в английском — артиклем.\n\n**Как спросить про цвет:** **What color is it?** — «Какого он цвета?» Порядок как в обычном вопросе с to be: What color **is** your bag? — а не «What color your bag is?»\n\nПиши в американском варианте: **color, gray**. В британском — colour, grey.",
      examples: [
        ["It's a black wallet.", "Это чёрный кошелёк."],
        ["My headphones are white.", "Мои наушники белые."],
        ["It's an orange water bottle.", "Это оранжевая бутылка для воды."],
        ["It's a bag. The bag is green.", "Это сумка. Сумка зелёная."],
        ["What color is your phone?", "Какого цвета твой телефон?"],
        ["Pink sunglasses? Cool!", "Розовые очки? Круто!"]
      ],
      vocab: [
        { word: "red", ipa: "/red/", translation: "красный", example: "It's a red bag." },
        { word: "blue", ipa: "/bluː/", translation: "синий, голубой", example: "My jacket is blue." },
        { word: "green", ipa: "/ɡriːn/", translation: "зелёный", example: "The water bottle is green." },
        { word: "yellow", ipa: "/ˈjeloʊ/", translation: "жёлтый", example: "It's a yellow notebook." },
        { word: "black", ipa: "/blæk/", translation: "чёрный", example: "Black shoes are classic." },
        { word: "white", ipa: "/waɪt/", translation: "белый", example: "The headphones are white." },
        { word: "brown", ipa: "/braʊn/", translation: "коричневый", example: "It's a brown wallet." },
        { word: "gray", ipa: "/ɡreɪ/", translation: "серый", example: "Gray is my color." },
        { word: "pink", ipa: "/pɪŋk/", translation: "розовый", example: "Her phone is pink." },
        { word: "wallet", ipa: "/ˈwɑːlɪt/", translation: "кошелёк, бумажник", example: "Is that your wallet?" },
        { word: "charger", ipa: "/ˈtʃɑːrdʒər/", translation: "зарядка, зарядное устройство", example: "Where's my phone charger?" },
        { word: "headphones", ipa: "/ˈhedfoʊnz/", translation: "наушники", example: "These headphones are new." },
        { word: "water bottle", ipa: "/ˈwɑːtər ˌbɑːtəl/", translation: "бутылка для воды", example: "It's a blue water bottle." },
        { word: "sunglasses", ipa: "/ˈsʌnɡlæsɪz/", translation: "солнечные очки", example: "My sunglasses are black." }
      ],
      dialogue: {
        title: "A lost bag",
        context: "Аэропорт, стойка потерянного багажа. Роза описывает свою сумку.",
        lines: [
          { speaker: "Agent", text: "Hello. What color is the bag?", translation: "Здравствуйте. Какого цвета сумка?" },
          { speaker: "Rosa", text: "It's black, with a white star.", translation: "Чёрная, с белой звездой." },
          { speaker: "Agent", text: "Is it big or small?", translation: "Большая или маленькая?" },
          { speaker: "Rosa", text: "It's small.", translation: "Маленькая." },
          { speaker: "Agent", text: "What's in the bag?", translation: "Что в сумке?" },
          { speaker: "Rosa", text: "A brown wallet, a phone charger, pink headphones and a green water bottle.", translation: "Коричневый кошелёк, зарядка для телефона, розовые наушники и зелёная бутылка для воды." },
          { speaker: "Agent", text: "Any sunglasses?", translation: "Солнечные очки есть?" },
          { speaker: "Rosa", text: "Yes, gray sunglasses.", translation: "Да, серые." },
          { speaker: "Agent", text: "Is this the bag?", translation: "Это ваша сумка?" },
          { speaker: "Rosa", text: "Yes, it is! Thank you so much!", translation: "Да, она! Огромное спасибо!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "match",
          prompt: "Соедини цвет и перевод.",
          pairs: [
            ["red", "красный"],
            ["yellow", "жёлтый"],
            ["green", "зелёный"],
            ["brown", "коричневый"],
            ["gray", "серый"],
            ["pink", "розовый"]
          ]
        },
        {
          id: "e2",
          type: "choice",
          prompt: "It's ___ orange wallet.",
          options: ["a", "an"],
          answer: 1,
          explanation: "Сразу после артикля стоит orange — гласный звук, значит an."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Как правильно сказать «две чёрные сумки»?",
          options: ["two blacks bags", "two black bags", "two bags blacks"],
          answer: 1,
          explanation: "Прилагательное стоит перед существительным и не получает -s."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "It's a black umbrella, not ___ white umbrella.",
          answers: ["a"],
          hint: "a или an",
          explanation: "После артикля стоит white — согласный звук, поэтому a."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Look, it's a wallet! ___ wallet is brown.",
          answers: ["The"],
          hint: "артикль: a, an или the",
          explanation: "О кошельке уже сказали, понятно, о каком речь, — the."
        },
        {
          id: "e6",
          type: "choice",
          prompt: "Как спросить «Какого цвета твой кошелёк?»",
          options: ["What color is your wallet?", "What color your wallet is?", "Which color your wallet?"],
          answer: 0,
          explanation: "Как в любом вопросе с to be: What color is…?"
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Мои наушники белые».",
          answer: "My headphones are white.",
          distractors: ["is"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Это синяя бутылка для воды».",
          answer: "It's a blue water bottle.",
          distractors: ["an"]
        },
        {
          id: "e9",
          type: "listen",
          audio: "My bag is red, my wallet is brown, and my headphones are black.",
          prompt: "Какого цвета наушники?",
          options: ["Красные", "Коричневые", "Чёрные"],
          answer: 2
        },
        {
          id: "e10",
          type: "dictation",
          audio: "The sunglasses are gray and pink.",
          alternatives: ["The sunglasses are grey and pink."]
        },
        {
          id: "e11",
          type: "speak",
          phrase: "What color is your water bottle?",
          translation: "Какого цвета твоя бутылка для воды?"
        },
        {
          id: "e12",
          type: "reading",
          title: "In my bag",
          passage: "Hi, I'm Jake. I'm a bike courier, and my bag is my office! It's a big yellow bag. What's in it? A phone and a charger: they're very important. A black wallet with a little money. Two water bottles, a blue bottle and a green bottle. An apple and a banana. A white notebook and a pen. And sunglasses, of course. The sunglasses are old, but they're my favorite. Headphones? No, not at work. It isn't safe on a bike.",
          questions: [
            { prompt: "What color is Jake's bag?", options: ["Black", "Yellow", "Blue"], answer: 1 },
            { prompt: "How many water bottles are in the bag?", options: ["Two", "One", "Three"], answer: 0 },
            { prompt: "Are headphones in the bag?", options: ["Yes, they are.", "No, they aren't."], answer: 1 }
          ]
        }
      ],
      summary: [
        "Цвет стоит перед существительным и не меняется: a red bag, red bags.",
        "a / an выбираем по следующему слову: an umbrella, но a black umbrella.",
        "a / an — впервые, «какой-то»; the — понятно, какой именно.",
        "What color is it? — Какого это цвета?"
      ]
    }
  ]
};

export default unit;
