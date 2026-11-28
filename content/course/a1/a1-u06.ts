import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a1-u6",
  title: "Home. Дом",
  description: "Описываем дом и квартиру: there is / there are, предлоги места, комнаты и мебель.",
  lessons: [
    {
      id: "a1-u6-l1",
      title: "Что есть в доме: there is / there are",
      topic: "There is / there are",
      grammarRef: "there-is-there-are",
      theory: "Когда мы говорим, что где-то **есть** что-то, в английском используем **there is / there are**.\n\n- **There is** + один предмет: **There is** a balcony in my apartment. Коротко: **There's** a balcony.\n- **There are** + несколько предметов: **There are** three floors in our building.\n\n**Отрицание:** There **isn't** an elevator. There **aren't** any stores on my street. Со множественным числом в отрицании обычно добавляем **any** — «никаких».\n\n**Вопрос:** is / are выходят вперёд.\n\n- **Is there** a garage? — Yes, **there is**. / No, **there isn't**.\n- **Are there** any children in the building? — Yes, **there are**. / No, **there aren't**.\n\n**Порядок слов.** По-русски мы начинаем с места: «В доме есть лифт». В английском обычно сначала there is, потом что есть, а место — в конце: **There is** an elevator **in the building**. Можно начать и с места, но there is всё равно нужно: In my building **there is** an elevator.\n\n**Типичная ошибка:** In my house is a garage. Без there предложение по-английски не работает. Правильно: **There is** a garage in my house.\n\nИ не путай there is с it is: there is говорит, что предмет **есть**, а it is описывает его: There is a garden. **It is** small.",
      examples: [
        ["There's a balcony in my apartment.", "В моей квартире есть балкон."],
        ["There are three floors in our building.", "В нашем доме три этажа."],
        ["There isn't an elevator.", "Лифта нет."],
        ["There aren't any stores on my street.", "На моей улице нет магазинов."],
        ["Is there a garage? — Yes, there is.", "Гараж есть? — Да, есть."],
        ["Are there any children in the building? — No, there aren't.", "В доме есть дети? — Нет."]
      ],
      vocab: [
        { word: "house", ipa: "/haʊs/", translation: "дом (отдельный)", example: "They live in a big house." },
        { word: "apartment", ipa: "/əˈpɑːrtmənt/", translation: "квартира", example: "Our apartment has two rooms." },
        { word: "building", ipa: "/ˈbɪldɪŋ/", translation: "здание, многоквартирный дом", example: "The building is very old." },
        { word: "floor", ipa: "/flɔːr/", translation: "этаж; пол", example: "I live on the fourth floor." },
        { word: "balcony", ipa: "/ˈbælkəni/", translation: "балкон", example: "There are flowers on the balcony." },
        { word: "yard", ipa: "/jɑːrd/", translation: "двор, участок у дома", example: "The kids play in the yard." },
        { word: "garage", ipa: "/ɡəˈrɑːʒ/", translation: "гараж", example: "Dad's car is in the garage." },
        { word: "stairs", ipa: "/sterz/", translation: "лестница", example: "I always take the stairs." },
        { word: "elevator", ipa: "/ˈeləveɪtər/", translation: "лифт", example: "Is there an elevator in the building?" },
        { word: "neighbor", ipa: "/ˈneɪbər/", translation: "сосед, соседка", example: "Our neighbors are very nice." },
        { word: "rent", ipa: "/rent/", translation: "арендная плата; снимать (жильё)", example: "The rent is high in the city center." },
        { word: "quiet", ipa: "/ˈkwaɪət/", translation: "тихий", example: "We live on a quiet street." }
      ],
      dialogue: {
        title: "An apartment on Oak Street",
        context: "Надя звонит хозяину квартиры, которую хочет снять.",
        lines: [
          { speaker: "Nadia", text: "Hello! Is the apartment on Oak Street still free?", translation: "Здравствуйте! Квартира на Оук-стрит ещё свободна?" },
          { speaker: "Mr. Brooks", text: "Yes, it is.", translation: "Да, свободна." },
          { speaker: "Nadia", text: "Great. How many rooms are there?", translation: "Отлично. Сколько там комнат?" },
          { speaker: "Mr. Brooks", text: "There are two rooms and a big kitchen. There's a balcony, too.", translation: "Две комнаты и большая кухня. Ещё есть балкон." },
          { speaker: "Nadia", text: "What floor is it on?", translation: "На каком она этаже?" },
          { speaker: "Mr. Brooks", text: "The fifth floor.", translation: "На пятом." },
          { speaker: "Nadia", text: "Is there an elevator?", translation: "А лифт есть?" },
          { speaker: "Mr. Brooks", text: "Yes, there is. And there's a garage for your car.", translation: "Да, есть. И есть гараж для машины." },
          { speaker: "Nadia", text: "Are there any stores on the street?", translation: "А на улице есть магазины?" },
          { speaker: "Mr. Brooks", text: "Yes, there are two, and there's a nice park, too.", translation: "Да, два, и ещё есть хороший парк." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "There ___ two bedrooms in the apartment.",
          options: ["is", "are", "be"],
          answer: 1,
          explanation: "Две спальни — несколько предметов, значит there are."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["apartment", "квартира"],
            ["floor", "этаж"],
            ["elevator", "лифт"],
            ["stairs", "лестница"],
            ["neighbor", "сосед"],
            ["yard", "двор"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "___ there a balcony in your apartment?",
          answers: ["Is"],
          hint: "is / are",
          explanation: "Балкон один, поэтому вопрос начинается с Is there."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "There ___ any stores on our street.",
          answers: ["aren't", "are not"],
          hint: "отрицание: isn't / aren't",
          explanation: "Stores — множественное число, значит aren't."
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Как сказать «В нашем доме есть гараж»?",
          options: ["In our house is a garage.", "There is a garage in our house.", "There are a garage in our house."],
          answer: 1,
          explanation: "Нужно there is (гараж один), а место — в конце."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение: На кухне три окна.",
          answer: "There are three windows in the kitchen.",
          distractors: ["is"]
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Is there an elevator? — Yes, ___.",
          options: ["there is", "it is", "there are"],
          answer: 0,
          explanation: "Краткий ответ повторяет вопрос: Is there…? — Yes, there is."
        },
        {
          id: "e8",
          type: "listen",
          audio: "Our building is old. There are four floors, but there isn't an elevator, so we always take the stairs.",
          prompt: "Чего нет в доме?",
          options: ["Лестницы", "Лифта", "Четвёртого этажа"],
          answer: 1
        },
        {
          id: "e9",
          type: "dictation",
          audio: "There are two balconies in our apartment."
        },
        {
          id: "e10",
          type: "gap",
          prompt: "Are there any children in your building? — No, there ___.",
          answers: ["aren't", "are not"],
          hint: "краткий ответ",
          explanation: "На вопрос Are there…? отвечаем No, there aren't."
        },
        {
          id: "e11",
          type: "order",
          prompt: "Собери вопрос: В здании есть гараж?",
          answer: "Is there a garage in the building?",
          distractors: ["Are"]
        },
        {
          id: "e12",
          type: "reading",
          title: "Apartment for rent",
          passage: "Nice apartment for rent in a quiet building. It is on the third floor. There are two bedrooms, a living room and a big kitchen. There is a balcony, and there are flowers on it. There isn't an elevator, but the stairs are new and clean. There is a garage for one car. There aren't any noisy neighbors: the building is very quiet! There is a park and two stores on the street. The rent is nine hundred dollars a month.",
          questions: [
            {
              prompt: "What floor is the apartment on?",
              options: ["The first", "The third", "The fifth"],
              answer: 1
            },
            {
              prompt: "Is there an elevator?",
              options: ["Yes, there is.", "No, there isn't."],
              answer: 1
            },
            {
              prompt: "What is there on the street?",
              options: ["A park and two stores", "A school and a bank", "A garage and a cafe"],
              answer: 0
            }
          ]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "There's a balcony in my apartment.",
          translation: "В моей квартире есть балкон."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "Are there any stores on your street?",
          translation: "На твоей улице есть магазины?"
        }
      ],
      summary: [
        "There is (there's) + один предмет, there are + несколько.",
        "Отрицание: there isn't / there aren't any. Вопрос: Is there…? Are there…?",
        "Краткие ответы: Yes, there is. No, there aren't.",
        "Не «In my house is…», а «There is … in my house»."
      ]
    },
    {
      id: "a1-u6-l2",
      title: "Где это? Предлоги места",
      topic: "Предлоги места",
      grammarRef: "prepositions-of-place",
      theory: "Предлоги места отвечают на вопрос **Where?** — «Где?».\n\n- **in** — в, внутри: in the box, in the kitchen\n- **on** — на (на поверхности): on the table, on the wall, on the floor\n- **under** — под: under the bed\n- **above** — над (выше, не касаясь): above the door\n- **next to** — рядом с, вплотную: next to the window\n- **near** — около, недалеко: near the park\n- **between** — между (двумя): between the kitchen and the bedroom\n- **behind** — за, позади: behind the door\n- **in front of** — перед: in front of the house\n- **opposite** — напротив: opposite the bank\n\n**in front of или opposite?** In front of — прямо перед чем-то, с той же стороны: машина стоит перед домом. Opposite — напротив, через улицу или через стол: кафе напротив банка.\n\n**Где русский подводит:**\n\n- «на стене» — **on** the wall, но «в углу» — **in** the corner;\n- «на полке» — **on** the shelf, а «в шкафу» — **in** the closet;\n- «за дверью» (позади) — **behind** the door.\n\nПредлоги отлично работают вместе с there is: There's a cat **under** the bed. И с to be: My keys are **on** the shelf.\n\n**Типичная ошибка:** пропустить to в next to: The lamp is next the bed. Правильно: next **to** the bed. А вот near — без to: near the bed.",
      examples: [
        ["My keys are on the shelf.", "Мои ключи на полке."],
        ["The cat is under the bed.", "Кошка под кроватью."],
        ["There is a clock above the door.", "Над дверью висят часы."],
        ["The lamp is in the corner.", "Лампа стоит в углу."],
        ["The bathroom is between the kitchen and the bedroom.", "Ванная между кухней и спальней."],
        ["There's a tree in front of my window.", "Перед моим окном растёт дерево."]
      ],
      vocab: [
        { word: "under", ipa: "/ˈʌndər/", translation: "под", example: "My shoes are under the bed." },
        { word: "above", ipa: "/əˈbʌv/", translation: "над", example: "There's a lamp above the table." },
        { word: "next to", ipa: "/ˈnekst tə/", translation: "рядом с", example: "Sit next to me." },
        { word: "near", ipa: "/nɪr/", translation: "около, недалеко", example: "We live near the river." },
        { word: "between", ipa: "/bɪˈtwiːn/", translation: "между", example: "The cafe is between two banks." },
        { word: "behind", ipa: "/bɪˈhaɪnd/", translation: "за, позади", example: "The garden is behind the house." },
        { word: "in front of", ipa: "/ɪn ˈfrʌnt əv/", translation: "перед", example: "Wait in front of the school." },
        { word: "opposite", ipa: "/ˈɑːpəzɪt/", translation: "напротив", example: "The bank is opposite the station." },
        { word: "shelf", ipa: "/ʃelf/", translation: "полка", example: "The books are on the shelf." },
        { word: "wall", ipa: "/wɔːl/", translation: "стена", example: "There's a map on the wall." },
        { word: "corner", ipa: "/ˈkɔːrnər/", translation: "угол", example: "The TV is in the corner." },
        { word: "key", ipa: "/kiː/", translation: "ключ", example: "Where is my car key?" }
      ],
      dialogue: {
        title: "Where are my keys?",
        context: "Джейк опаздывает и не может найти ключи. Мама помогает искать.",
        lines: [
          { speaker: "Jake", text: "Mom, where are my keys?", translation: "Мам, где мои ключи?" },
          { speaker: "Linda", text: "Are they on the shelf in the hall?", translation: "Может, на полке в прихожей?" },
          { speaker: "Jake", text: "No, they aren't. There's only a hat.", translation: "Нет. Там только шапка." },
          { speaker: "Linda", text: "Look under the sofa. The cat often plays with keys.", translation: "Посмотри под диваном. Кот часто играет с ключами." },
          { speaker: "Jake", text: "Not under the sofa. Oh wait, my bag is behind the door!", translation: "Под диваном нет. О, подожди, моя сумка за дверью!" },
          { speaker: "Linda", text: "And are your keys in the bag?", translation: "И ключи в сумке?" },
          { speaker: "Jake", text: "No...", translation: "Нет..." },
          { speaker: "Linda", text: "Jake, what's that on the wall, next to the mirror?", translation: "Джейк, а что это на стене, рядом с зеркалом?" },
          { speaker: "Jake", text: "My keys! Thanks, Mom!", translation: "Мои ключи! Спасибо, мам!" }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "The picture is ___ the wall.",
          options: ["on", "in", "at"],
          answer: 0,
          explanation: "Картина висит на поверхности стены: on the wall."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини предлог и перевод.",
          pairs: [
            ["under", "под"],
            ["above", "над"],
            ["behind", "позади"],
            ["opposite", "напротив"],
            ["between", "между"],
            ["next to", "рядом с"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "My shoes are ___ the bed.",
          answers: ["under"],
          hint: "под"
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The bathroom is ___ the kitchen and the bedroom.",
          answers: ["between"],
          hint: "между"
        },
        {
          id: "e5",
          type: "choice",
          prompt: "Лампа стоит в углу комнаты. The lamp is ___ the corner of the room.",
          options: ["in", "on", "under"],
          answer: 0,
          explanation: "«В углу» комнаты — in the corner."
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение: Над дверью висят часы.",
          answer: "There is a clock above the door.",
          distractors: ["are"]
        },
        {
          id: "e7",
          type: "choice",
          prompt: "Перед домом стоит машина. There's a car ___ the house.",
          options: ["in front of", "opposite", "behind"],
          answer: 0,
          explanation: "Прямо перед домом — in front of. Opposite — напротив, через улицу; behind — позади."
        },
        {
          id: "e8",
          type: "listen",
          audio: "Your book? It's not on the desk. It's on the shelf, between the lamp and the clock.",
          prompt: "Где книга?",
          options: ["На письменном столе", "На полке между лампой и часами", "Под лампой"],
          answer: 1
        },
        {
          id: "e9",
          type: "dictation",
          audio: "My keys are next to the phone."
        },
        {
          id: "e10",
          type: "gap",
          prompt: "The bank is ___ the cafe.",
          answers: ["opposite", "across from"],
          hint: "напротив"
        },
        {
          id: "e11",
          type: "reading",
          title: "Tim's room",
          passage: "Tim's room is small but cozy. His bed is next to the window. Above the bed there is a poster of his favorite band. Tim's desk is opposite the bed, and his computer is on the desk. There is a big bookcase in the corner, and there is a guitar next to the door. Tim's dog, Biscuit, usually sleeps under the desk. Tim's school bag is often on the floor between the bed and the desk. His mom hates that!",
          questions: [
            {
              prompt: "Where is the poster?",
              options: ["Above the bed", "Under the desk", "Next to the door"],
              answer: 0
            },
            {
              prompt: "Where does Biscuit usually sleep?",
              options: ["On the bed", "Under the desk", "In the corner"],
              answer: 1
            },
            {
              prompt: "What is in the corner?",
              options: ["A desk", "A guitar", "A bookcase"],
              answer: 2
            }
          ]
        },
        {
          id: "e12",
          type: "order",
          prompt: "Собери вопрос: Кот под диваном?",
          answer: "Is the cat under the sofa?",
          distractors: ["Are"]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "The lamp is in the corner of the room.",
          translation: "Лампа стоит в углу комнаты."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "There is a big tree in front of my window.",
          translation: "Перед моим окном растёт большое дерево."
        }
      ],
      summary: [
        "in — внутри, on — на поверхности, under — под, above — над.",
        "next to, near, between, behind, in front of, opposite — рядом, около, между, позади, перед, напротив.",
        "on the wall, но in the corner; next to — всегда с to.",
        "Предлоги работают с there is и to be: There's a cat under the bed."
      ]
    },
    {
      id: "a1-u6-l3",
      title: "Комнаты и мебель",
      topic: "Комнаты и мебель",
      grammarRef: "there-is-there-are",
      theory: "В этом уроке собираем всё вместе: называем комнаты и мебель и описываем дом с помощью **there is / there are** и предлогов места.\n\n**Комнаты:** living room (гостиная), bedroom (спальня), kitchen (кухня), bathroom (ванная).\n\n**Главная ловушка — «на кухне».** По-русски мы говорим «на кухне», но кухня — это комната, а в комнате мы **in**: My grandma is **in the kitchen**. Так же in the bedroom, in the living room, in the bathroom. А вот «на балконе» — **on** the balcony, как и по-русски.\n\n**Мебель — furniture.** Это слово неисчисляемое: у него нет множественного числа и нельзя сказать a furniture. Правильно: Our **furniture is** old. Если нужен один предмет — называем его: a sofa, a desk, an armchair.\n\n**Американские слова.** Шкаф для одежды в американском английском чаще всего **closet** (обычно встроенный), квартира — **apartment**, холодильник в разговоре — **fridge**.\n\n**Как описать комнату:** сначала говорим, что есть, потом где.\n\n- **There is** a desk **next to** the window.\n- **There are** two armchairs **in** the living room.\n- **There isn't** a TV **in** my bedroom.\n\nКогда предмет уже назван, дальше говорим о нём с **it / they**: There is a rug on the floor. **It** is red.",
      examples: [
        ["My grandma is in the kitchen.", "Бабушка на кухне."],
        ["There is a big mirror in the bathroom.", "В ванной большое зеркало."],
        ["There are two armchairs in the living room.", "В гостиной два кресла."],
        ["The fridge is next to the window.", "Холодильник стоит у окна."],
        ["My clothes are in the closet.", "Моя одежда в шкафу."],
        ["Our furniture is old, but we love it.", "Мебель у нас старая, но мы её любим."]
      ],
      vocab: [
        { word: "living room", ipa: "/ˈlɪvɪŋ ˌruːm/", translation: "гостиная", example: "We watch movies in the living room." },
        { word: "bedroom", ipa: "/ˈbedruːm/", translation: "спальня", example: "My bedroom is upstairs." },
        { word: "kitchen", ipa: "/ˈkɪtʃən/", translation: "кухня", example: "Dad is in the kitchen." },
        { word: "bathroom", ipa: "/ˈbæθruːm/", translation: "ванная", example: "The bathroom is small." },
        { word: "sofa", ipa: "/ˈsoʊfə/", translation: "диван", example: "The cat sleeps on the sofa." },
        { word: "armchair", ipa: "/ˈɑːrmtʃer/", translation: "кресло", example: "Grandpa reads in his armchair." },
        { word: "closet", ipa: "/ˈklɑːzɪt/", translation: "шкаф (для одежды), встроенный шкаф", example: "My coat is in the closet." },
        { word: "desk", ipa: "/desk/", translation: "письменный стол", example: "There's a computer on my desk." },
        { word: "mirror", ipa: "/ˈmɪrər/", translation: "зеркало", example: "Look in the mirror." },
        { word: "fridge", ipa: "/frɪdʒ/", translation: "холодильник", example: "The milk is in the fridge." },
        { word: "rug", ipa: "/rʌɡ/", translation: "коврик, ковёр", example: "There's a soft rug on the floor." },
        { word: "bookcase", ipa: "/ˈbʊkkeɪs/", translation: "книжный шкаф", example: "The bookcase is full of books." },
        { word: "furniture", ipa: "/ˈfɜːrnɪtʃər/", translation: "мебель", example: "This furniture is very modern." }
      ],
      dialogue: {
        title: "Alice's new home",
        context: "Алиса переехала и рассказывает дедушке о новой квартире по видеосвязи.",
        lines: [
          { speaker: "Grandpa Joe", text: "So, Alice, tell me about your new home!", translation: "Ну, Алиса, рассказывай про новое жильё!" },
          { speaker: "Alice", text: "Well, it's small. There's a living room, a bedroom, a kitchen and a bathroom.", translation: "Оно небольшое. Гостиная, спальня, кухня и ванная." },
          { speaker: "Grandpa Joe", text: "Is there any furniture?", translation: "А мебель есть?" },
          { speaker: "Alice", text: "Yes, there's a sofa and an old armchair in the living room. And there's a nice rug on the floor.", translation: "Да, в гостиной диван и старое кресло. А на полу симпатичный коврик." },
          { speaker: "Grandpa Joe", text: "And where do you work?", translation: "А где ты работаешь?" },
          { speaker: "Alice", text: "My desk is in the bedroom, next to the window.", translation: "Мой стол в спальне, у окна." },
          { speaker: "Grandpa Joe", text: "Is the kitchen big?", translation: "Кухня большая?" },
          { speaker: "Alice", text: "No, it's tiny. There's a fridge, but there isn't a table. I eat on the sofa!", translation: "Нет, крошечная. Холодильник есть, а стола нет. Ем на диване!" },
          { speaker: "Grandpa Joe", text: "Oh, Alice! You need a table.", translation: "Ох, Алиса! Тебе нужен стол." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Как сказать «Мама на кухне»?",
          options: ["Mom is in the kitchen.", "Mom is on the kitchen.", "Mom is at kitchen."],
          answer: 0,
          explanation: "Кухня — комната, а в комнате мы in: in the kitchen."
        },
        {
          id: "e2",
          type: "match",
          prompt: "Соедини слово и перевод.",
          pairs: [
            ["closet", "шкаф для одежды"],
            ["armchair", "кресло"],
            ["rug", "коврик"],
            ["fridge", "холодильник"],
            ["mirror", "зеркало"],
            ["bookcase", "книжный шкаф"]
          ]
        },
        {
          id: "e3",
          type: "gap",
          prompt: "We sleep in the ___.",
          answers: ["bedroom"],
          hint: "спальня"
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Выбери правильное предложение.",
          options: ["Our furniture is new.", "Our furnitures are new.", "Our furniture are new."],
          answer: 0,
          explanation: "Furniture — неисчисляемое: без -s и с is."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "There ___ two armchairs in the living room.",
          answers: ["are"],
          hint: "is / are"
        },
        {
          id: "e6",
          type: "order",
          prompt: "Собери предложение: В ванной есть зеркало.",
          answer: "There is a mirror in the bathroom.",
          distractors: ["on"]
        },
        {
          id: "e7",
          type: "listen",
          audio: "In my bedroom there is a bed, a closet and a desk. There isn't a TV, and there isn't a mirror.",
          prompt: "Что есть в спальне?",
          options: ["Кровать, шкаф и письменный стол", "Кровать, телевизор и зеркало", "Только кровать"],
          answer: 0
        },
        {
          id: "e8",
          type: "dictation",
          audio: "The fridge is next to the door."
        },
        {
          id: "e9",
          type: "gap",
          prompt: "Are there any books in the bookcase? — Yes, there ___.",
          answers: ["are"],
          hint: "краткий ответ"
        },
        {
          id: "e10",
          type: "reading",
          title: "The summer house",
          passage: "My grandparents have got a small summer house in the country. There are three rooms: a kitchen, a living room and one bedroom. The kitchen is my favorite room. There is an old table in the middle and six chairs around it. There isn't a fridge, but there is a cold room under the floor for food. In the living room there is a sofa, two armchairs and a big bookcase with old books. There isn't a bathroom in the house. It is outside, behind the garden. We are there every summer, and I love it.",
          questions: [
            {
              prompt: "How many rooms are there in the house?",
              options: ["Two", "Three", "Six"],
              answer: 1
            },
            {
              prompt: "Is there a fridge in the kitchen?",
              options: ["Yes, there is.", "No, there isn't."],
              answer: 1
            },
            {
              prompt: "Where is the bathroom?",
              options: ["Next to the kitchen", "Behind the garden", "Under the floor"],
              answer: 1
            }
          ]
        },
        {
          id: "e11",
          type: "choice",
          prompt: "Where do you usually keep milk?",
          options: ["In the fridge", "In the closet", "In the bookcase"],
          answer: 0
        },
        {
          id: "e12",
          type: "order",
          prompt: "Собери вопрос: В твоей спальне есть письменный стол?",
          answer: "Is there a desk in your bedroom?",
          distractors: ["Are"]
        },
        {
          id: "e13",
          type: "speak",
          phrase: "There are two armchairs in the living room.",
          translation: "В гостиной два кресла."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "My clothes are in the closet.",
          translation: "Моя одежда в шкафу."
        }
      ],
      summary: [
        "«На кухне» — in the kitchen: в комнатах мы in. А на балконе — on the balcony.",
        "furniture — неисчисляемое: Our furniture is old (не furnitures).",
        "Описываем комнату: There is / There are + предмет + предлог места.",
        "Американские слова: apartment, closet, fridge."
      ]
    }
  ]
};
export default unit;
