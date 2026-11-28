import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'a2-u3',
  title: 'Food and shopping. Еда и покупки',
  description: 'Считаем продукты, говорим «много», «мало» и «слишком», покупаем в супермаркете и читаем рецепты.',
  lessons: [
    {
      id: 'a2-u3-l1',
      title: 'Some, any, much, many',
      topic: 'Countable and uncountable nouns',
      grammarRef: 'countable-uncountable',
      theory:
        "Существительные бывают **исчисляемые** (их можно посчитать: an egg, three onions) и **неисчисляемые** (нельзя посчитать штуками: rice, butter, water, money). У неисчисляемых нет множественного числа и нет a / an.\n\n" +
        "Как сказать «немного / сколько-нибудь / много»:\n\n" +
        "- **some** — в утверждениях, а ещё в просьбах и предложениях: We need some eggs. Can I have some water?\n" +
        "- **any** — в отрицаниях и обычных вопросах: We don't have any butter. Is there any juice?\n" +
        "- **many** — с исчисляемыми: How many eggs? There aren't many onions.\n" +
        "- **much** — с неисчисляемыми: How much rice? We don't have much time.\n" +
        "- **a lot of / lots of** — с любыми, чаще в утверждениях: a lot of tomatoes, a lot of milk.\n\n" +
        "Неисчисляемое существительное согласуется с глаголом в единственном числе: The rice **is** ready. Money **isn't** everything.\n\n" +
        "**Ловушка для русскоговорящих:** некоторые слова в русском считаются, а в английском нет: **money** (деньги), **advice** (совет), **information** (информация), **news** (новости), **bread** (хлеб), **furniture** (мебель). Поэтому не «many money» и не «a bread», а **much money**, **some bread**.",
      examples: [
        ['We need some flour for the pancakes.', 'Нам нужна мука для блинов.'],
        ["There isn't any milk in the fridge.", 'В холодильнике нет молока.'],
        ['How many potatoes do you want?', 'Сколько картошки ты хочешь?'],
        ['How much juice is there?', 'Сколько там сока?'],
        ['She eats a lot of fruit.', 'Она ест много фруктов.'],
        ["We don't have much money this month.", 'В этом месяце у нас мало денег.'],
        ['Would you like some cheese?', 'Хочешь сыра?'],
      ],
      vocab: [
        { word: 'flour', ipa: '/ˈflaʊər/', translation: 'мука', example: 'We need flour for the cake.' },
        { word: 'sugar', ipa: '/ˈʃʊɡər/', translation: 'сахар', example: "I don't put sugar in my tea." },
        { word: 'butter', ipa: '/ˈbʌtər/', translation: 'сливочное масло', example: 'Is there any butter left?' },
        { word: 'rice', ipa: '/raɪs/', translation: 'рис', example: 'How much rice should I cook?' },
        { word: 'pasta', ipa: '/ˈpɑːstə/', translation: 'макароны, паста', example: 'We have a lot of pasta.' },
        { word: 'cheese', ipa: '/tʃiːz/', translation: 'сыр', example: 'Can I have some cheese on my pizza?' },
        { word: 'onion', ipa: '/ˈʌnjən/', translation: 'лук (луковица)', example: 'Cut two onions, please.' },
        { word: 'potato', ipa: '/pəˈteɪtoʊ/', translation: 'картофель (картофелина)', example: 'How many potatoes do we need?' },
        { word: 'juice', ipa: '/dʒuːs/', translation: 'сок', example: 'I drink orange juice every morning.' },
        { word: 'fridge', ipa: '/frɪdʒ/', translation: 'холодильник', example: "There's some cake in the fridge." },
        { word: 'cupboard', ipa: '/ˈkʌbərd/', translation: 'шкаф (кухонный)', example: 'The rice is in the cupboard.' },
        { word: 'shopping list', ipa: '/ˈʃɑːpɪŋ lɪst/', translation: 'список покупок', example: "Don't forget the shopping list!" },
      ],
      dialogue: {
        title: 'Before we go shopping',
        context: 'Соседи по квартире Хана и Маркус проверяют холодильник перед походом в магазин.',
        lines: [
          { speaker: 'Hana', text: "Let's make a shopping list. Do we have any eggs?", translation: 'Давай составим список покупок. У нас есть яйца?' },
          { speaker: 'Marcus', text: 'Yes, there are a lot of eggs. Twelve, I think.', translation: 'Да, яиц много. Штук двенадцать, кажется.' },
          { speaker: 'Hana', text: 'Good. And how much milk is there?', translation: 'Хорошо. А молока сколько?' },
          { speaker: 'Marcus', text: "Not much. And there isn't any butter.", translation: 'Немного. А масла нет совсем.' },
          { speaker: 'Hana', text: 'OK, milk and butter. What about vegetables?', translation: 'Так, молоко и масло. А овощи?' },
          { speaker: 'Marcus', text: "We have some potatoes, but we don't have many onions.", translation: 'Картошка есть, а вот лука мало.' },
          { speaker: 'Hana', text: "Let's buy some onions, then. Do we need any rice?", translation: 'Тогда купим лук. Рис нужен?' },
          { speaker: 'Marcus', text: "No, there's a big bag in the cupboard. But we need some chocolate!", translation: 'Нет, в шкафу большой пакет. Но нам нужен шоколад!' },
          { speaker: 'Hana', text: "Chocolate isn't food, Marcus.", translation: 'Шоколад — это не еда, Маркус.' },
          { speaker: 'Marcus', text: "It is for me!", translation: 'Для меня — еда!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Which word is uncountable?',
          options: ['onion', 'rice', 'potato'],
          answer: 1,
          explanation: 'Рис не считают штуками: some rice, much rice.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'How ___ eggs do we need?',
          options: ['much', 'many', 'any'],
          answer: 1,
          explanation: 'Eggs — исчисляемое во множественном числе: how many.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: "We don't have ___ butter.",
          options: ['some', 'many', 'any'],
          answer: 2,
          explanation: 'В отрицании — any. Many не подходит: butter неисчисляемое.',
        },
        {
          id: 'e4',
          type: 'choice',
          prompt: 'Can I have ___ water, please?',
          options: ['some', 'any', 'many'],
          answer: 0,
          explanation: 'В просьбе используем some, хотя это вопрос.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'How ___ money do you have?',
          answers: ['much'],
          explanation: 'Money в английском неисчисляемое: how much.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'There are a lot ___ tomatoes in the garden.',
          answers: ['of'],
          explanation: 'Полная форма — a lot of.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: "Money ___ everything. Be happy with what you have.",
          answers: ['is not', "isn't"],
          hint: 'not / to be',
          explanation: 'Money — неисчисляемое, глагол в единственном числе: isn’t.',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери предложение: «У нас нет молока».',
          answer: "We don't have any milk.",
          distractors: ['some', 'many'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Сколько сыра нам нужно?»',
          answer: 'How much cheese do we need?',
          distractors: ['many'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини слово с переводом.',
          pairs: [
            ['flour', 'мука'],
            ['butter', 'сливочное масло'],
            ['onion', 'лук'],
            ['fridge', 'холодильник'],
            ['cupboard', 'кухонный шкаф'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: "OK, let's check. We have a lot of pasta and some cheese, but there aren't any onions, and we don't have much butter.",
          prompt: 'Чего дома нет совсем?',
          options: ['Макарон', 'Сыра', 'Лука'],
          answer: 2,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: "There isn't any bread in the kitchen.",
        },
        {
          id: 'e13',
          type: 'reading',
          title: 'Party shopping',
          passage:
            "Leo and Mira are having a party on Saturday, and they're writing a shopping list. They want to make pizza, so they need some flour, some cheese and a lot of tomatoes.\n\n" +
            "Mira checks the cupboard. There's some flour, but there isn't much. \"We need more flour,\" she says. There aren't any tomatoes, and there isn't much cheese. Leo looks in the fridge. \"How much juice do we have?\" \"Not much. Only one bottle.\" They need lots of juice because twenty friends are coming.\n\n" +
            "Leo wants to buy a big chocolate cake too, but Mira says no: \"We don't have much money this month. Let's make a cake ourselves!\"",
          questions: [
            {
              prompt: 'What do they want to make for the party?',
              options: ['Pizza', 'Soup', 'Pasta'],
              answer: 0,
            },
            {
              prompt: "Which food don't they have at all?",
              options: ['Flour', 'Tomatoes', 'Cheese'],
              answer: 1,
            },
            {
              prompt: "Why don't they buy a chocolate cake?",
              options: ["Mira doesn't like chocolate.", 'The shop is closed.', "They don't have much money."],
              answer: 2,
            },
          ],
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: 'How much sugar do you take in your coffee?',
          translation: 'Сколько сахара ты кладёшь в кофе?',
        },
      ],
      summary: [
        'Неисчисляемые (rice, butter, money, bread) — без a / an и без множественного числа.',
        'Some — в утверждениях и просьбах, any — в отрицаниях и вопросах.',
        'How many + исчисляемые, how much + неисчисляемые; a lot of — с любыми.',
      ],
    },
    {
      id: 'a2-u3-l2',
      title: 'A little salt, a few eggs',
      topic: 'Quantifiers: a few, a little, too much, enough',
      grammarRef: 'quantifiers',
      theory:
        "Русское «немного» в английском бывает двух видов:\n\n" +
        "- **a few** — с исчисляемыми: **a few** eggs, **a few** minutes (несколько штук)\n" +
        "- **a little** — с неисчисляемыми: **a little** salt, **a little** time (немного)\n\n" +
        "«Слишком много» тоже зависит от слова:\n\n" +
        "- **too many** — с исчисляемыми: There are **too many** people here.\n" +
        "- **too much** — с неисчисляемыми: You put **too much** sugar in my tea.\n\n" +
        "**Enough** — «достаточно». Перед существительным: We have **enough** chairs. В отрицании «недостаточно, не хватает»: We don't have **enough** time. После прилагательного: The soup isn't hot **enough**.\n\n" +
        "Сравни: **too much** — больше, чем нужно (и это плохо), **a lot of** — просто много (нейтрально). I eat **a lot of** fruit — это хорошо. I eat **too much** chocolate — это уже проблема.\n\n" +
        "**Типичные ошибки:** «a little eggs» — нужно **a few** eggs; «too much people» — нужно **too many** people; «enough hot» — нужно hot **enough** (после прилагательного).",
      examples: [
        ['Add a little salt and pepper.', 'Добавь немного соли и перца.'],
        ['I need a few tomatoes for the salad.', 'Мне нужно несколько помидоров для салата.'],
        ['This curry has too much garlic.', 'В этом карри слишком много чеснока.'],
        ['There are too many cars in the city center.', 'В центре города слишком много машин.'],
        ["We don't have enough plates.", 'Нам не хватает тарелок.'],
        ["The tea isn't sweet enough.", 'Чай недостаточно сладкий.'],
      ],
      vocab: [
        { word: 'a few', ipa: '/ə ˈfjuː/', translation: 'несколько (с исчисляемыми)', example: 'I have a few questions.' },
        { word: 'a little', ipa: '/ə ˈlɪtl/', translation: 'немного (с неисчисляемыми)', example: 'Can I have a little milk?' },
        { word: 'enough', ipa: '/ɪˈnʌf/', translation: 'достаточно', example: 'Is there enough food for everyone?' },
        { word: 'salt', ipa: '/sɔːlt/', translation: 'соль', example: 'Pass me the salt, please.' },
        { word: 'pepper', ipa: '/ˈpepər/', translation: 'перец', example: 'I like a lot of black pepper.' },
        { word: 'oil', ipa: '/ɔɪl/', translation: 'растительное масло', example: 'Heat a little oil in the pan.' },
        { word: 'garlic', ipa: '/ˈɡɑːrlɪk/', translation: 'чеснок', example: 'This sauce needs more garlic.' },
        { word: 'spicy', ipa: '/ˈspaɪsi/', translation: 'острый (о еде)', example: "I don't eat spicy food." },
        { word: 'sweet', ipa: '/swiːt/', translation: 'сладкий', example: 'These grapes are very sweet.' },
        { word: 'snack', ipa: '/snæk/', translation: 'перекус, закуска', example: 'I always have a snack at four.' },
        { word: 'portion', ipa: '/ˈpɔːrʃn/', translation: 'порция', example: 'The portions here are huge.' },
        { word: 'taste', ipa: '/teɪst/', translation: 'пробовать на вкус; вкус', example: 'Taste the soup. Is it OK?' },
        { word: 'add', ipa: '/æd/', translation: 'добавлять', example: 'Add two eggs and mix.' },
      ],
      dialogue: {
        title: 'Cooking together',
        context: 'Сара и её папа Роберт варят суп на ужин.',
        lines: [
          { speaker: 'Sara', text: 'Dad, can you taste the soup? Is it OK?', translation: 'Пап, попробуй суп. Нормально?' },
          { speaker: 'Robert', text: "Hmm, it isn't salty enough. Add a little salt.", translation: 'Хм, недосолено. Добавь немного соли.' },
          { speaker: 'Sara', text: 'Just a little? OK. And pepper?', translation: 'Совсем немного? Ладно. А перец?' },
          { speaker: 'Robert', text: 'Yes, and a little garlic too.', translation: 'Да, и ещё немного чеснока.' },
          { speaker: 'Sara', text: "Oops! I think I put in too much garlic.", translation: 'Ой! Кажется, я положила слишком много чеснока.' },
          { speaker: 'Robert', text: "Don't worry, I love garlic. Do we have enough bread?", translation: 'Ничего страшного, я люблю чеснок. Хлеба нам хватит?' },
          { speaker: 'Sara', text: 'Only a few slices. I can go to the shop.', translation: 'Всего несколько кусочков. Могу сходить в магазин.' },
          { speaker: 'Robert', text: "Great. And don't buy too many snacks this time!", translation: 'Отлично. И не покупай в этот раз слишком много вкусностей!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'I need ___ eggs for this cake.',
          options: ['a few', 'a little', 'much'],
          answer: 0,
          explanation: 'Eggs — исчисляемые, поэтому a few.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Heat ___ oil in the pan.',
          options: ['a few', 'a little', 'many'],
          answer: 1,
          explanation: 'Oil — неисчисляемое, поэтому a little.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'This soup is very salty. You put ___ salt in it.',
          options: ['too much', 'too many', 'enough'],
          answer: 0,
          explanation: 'Суп пересолен — соли больше, чем нужно. Salt неисчисляемое: too much.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: "There are ___ many people here. Let's go to another café.",
          answers: ['too'],
          explanation: 'Too many — «слишком много» (с исчисляемыми).',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: "We don't have ___ chairs for everyone. We need two more.",
          answers: ['enough'],
          hint: 'достаточно',
          explanation: 'Not enough — не хватает.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'I ate too ___ cookies, and now I feel sick.',
          answers: ['many'],
          explanation: 'Cookies — исчисляемые: too many.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: "This coffee isn't sweet ___. Can I have some sugar?",
          answers: ['enough'],
          explanation: 'С прилагательным enough стоит после него: sweet enough.',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери предложение: «В этом чае недостаточно сахара».',
          answer: "There isn't enough sugar in this tea.",
          distractors: ['many'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Я купил немного вкусностей в дорогу».',
          answer: 'I bought a few snacks for the trip.',
          distractors: ['little'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини слово с переводом.',
          pairs: [
            ['spicy', 'острый'],
            ['sweet', 'сладкий'],
            ['garlic', 'чеснок'],
            ['portion', 'порция'],
            ['snack', 'перекус'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: "— How's the curry? — It's nice, but it's too spicy for me. Can I have a little water, please?",
          prompt: 'Что не так с карри?',
          options: ['Оно холодное', 'Оно слишком сладкое', 'Оно слишком острое'],
          answer: 2,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'Add a little salt and a few tomatoes.',
        },
        {
          id: 'e13',
          type: 'reading',
          title: "A student's fridge",
          passage:
            "Jamal is a student, and he lives alone for the first time. His mom is visiting him this weekend, and now she's looking in his fridge. \"Jamal, there are too many snacks in here! Chips, chocolate, cookies… and only a few vegetables.\" Jamal laughs. \"I have enough food, Mom!\" \"Food, yes. Vitamins, no.\"\n\n" +
            "On Saturday they go to the market together. Mom buys a lot of fruit, some carrots and a little cheese. In the evening she shows Jamal how to make a simple soup: you need a few potatoes, an onion, a little oil and some salt. \"Don't add too much salt,\" she says. The soup is delicious, and Jamal eats two portions. Maybe cooking isn't so hard after all.",
          questions: [
            {
              prompt: "What does Mom think about Jamal's fridge?",
              options: ['There are too many snacks.', 'There is too much fruit.', "It's empty."],
              answer: 0,
            },
            {
              prompt: 'What does Mom tell Jamal about the soup?',
              options: ['Add a lot of salt.', "Don't add too much salt.", "Don't add any oil."],
              answer: 1,
            },
            {
              prompt: 'How many portions of soup does Jamal eat?',
              options: ['One', 'Three', 'Two'],
              answer: 2,
            },
          ],
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: "There's too much sugar in this cake.",
          translation: 'В этом торте слишком много сахара.',
        },
      ],
      summary: [
        'A few + исчисляемые (a few eggs), a little + неисчисляемые (a little salt).',
        'Too many + исчисляемые, too much + неисчисляемые — «слишком много».',
        'Enough перед существительным (enough chairs), но после прилагательного (hot enough).',
      ],
    },
    {
      id: 'a2-u3-l3',
      title: 'At the supermarket',
      topic: 'Containers, recipes and shopping',
      grammarRef: 'countable-uncountable',
      theory:
        "Неисчисляемое нельзя посчитать штуками, но можно посчитать упаковками и порциями. Для этого есть слова-«счётчики»:\n\n" +
        "- **a bottle of** water, **a can of** tuna, **a carton of** milk / eggs\n" +
        "- **a jar of** jam, **a bag of** rice, **a loaf of** bread\n" +
        "- **a slice of** pizza, **a piece of** cake\n\n" +
        "Во множественном числе меняется только счётчик: two **bottles** of water, three **cans** of beans, two **loaves** of bread (loaf → loaves). Не «two breads» и не «two milks».\n\n" +
        "В супермаркете пригодятся фразы:\n\n" +
        "- Excuse me, where can I find the rice? — It's in **aisle** five.\n" +
        "- Do you need a bag? — No, thanks. Can I have the **receipt**?\n\n" +
        "**Рецепты** пишутся в повелительном наклонении: глагол в начальной форме без подлежащего. **Mix** the flour and the eggs. **Add** a little salt. **Don't** add sugar. Порядок шагов показывают слова **first, then, next, after that**.\n\n" +
        "**Типичная ошибка:** «a bread», «breads» — хлеб в английском неисчисляемый. Правильно: some bread, a loaf of bread, two slices of bread.",
      examples: [
        ['Could you get a carton of milk?', 'Можешь взять пакет молока?'],
        ['We need two loaves of bread.', 'Нам нужно две буханки хлеба.'],
        ['Frozen food is in aisle nine.', 'Замороженные продукты — в девятом ряду.'],
        ['First, mix the eggs and the sugar.', 'Сначала смешай яйца и сахар.'],
        ["Don't forget your receipt.", 'Не забудьте чек.'],
        ['Can I have a slice of pizza, please?', 'Можно мне кусок пиццы?'],
      ],
      vocab: [
        { word: 'a bottle of', ipa: '/ə ˈbɑːtl əv/', translation: 'бутылка (чего-то)', example: 'A bottle of water, please.' },
        { word: 'a can of', ipa: '/ə ˈkæn əv/', translation: 'банка (жестяная)', example: 'I bought three cans of beans.' },
        { word: 'a carton of', ipa: '/ə ˈkɑːrtn əv/', translation: 'пакет, упаковка (молока, яиц)', example: 'We need a carton of eggs.' },
        { word: 'a jar of', ipa: '/ə ˈdʒɑːr əv/', translation: 'банка (стеклянная)', example: 'There is a jar of honey on the shelf.' },
        { word: 'a loaf of', ipa: '/ə ˈloʊf əv/', translation: 'буханка, батон', example: 'Get a loaf of bread on your way home.' },
        { word: 'a slice of', ipa: '/ə ˈslaɪs əv/', translation: 'ломтик, кусок', example: 'I had a slice of cheese.' },
        { word: 'aisle', ipa: '/aɪl/', translation: 'проход, ряд (в магазине)', example: 'The pasta is in aisle three.' },
        { word: 'checkout', ipa: '/ˈtʃekaʊt/', translation: 'касса (в магазине)', example: 'There is a long line at the checkout.' },
        { word: 'cart', ipa: '/kɑːrt/', translation: 'тележка (в магазине)', example: 'Put the water in the cart.' },
        { word: 'receipt', ipa: '/rɪˈsiːt/', translation: 'чек', example: 'Keep the receipt.' },
        { word: 'frozen', ipa: '/ˈfroʊzn/', translation: 'замороженный', example: 'We often buy frozen vegetables.' },
        { word: 'recipe', ipa: '/ˈresəpi/', translation: 'рецепт', example: 'This is my grandma’s recipe.' },
        { word: 'ingredient', ipa: '/ɪnˈɡriːdiənt/', translation: 'ингредиент', example: 'You need only four ingredients.' },
        { word: 'mix', ipa: '/mɪks/', translation: 'смешивать', example: 'Mix the butter and the sugar.' },
      ],
      dialogue: {
        title: 'Where can I find…?',
        context: 'Мистер Гарсия в небольшом супермаркете спрашивает продавщицу, где найти продукты, и расплачивается у неё же.',
        lines: [
          { speaker: 'Mr. Garcia', text: 'Excuse me, where can I find flour?', translation: 'Извините, где у вас мука?' },
          { speaker: 'Assistant', text: "It's in aisle four, next to the sugar.", translation: 'В четвёртом ряду, рядом с сахаром.' },
          { speaker: 'Mr. Garcia', text: 'Thank you. And do you have any fresh bread?', translation: 'Спасибо. А свежий хлеб есть?' },
          { speaker: 'Assistant', text: "Yes, but there are only a few loaves left. They're by the door.", translation: 'Есть, но осталось всего несколько буханок. Они у входа.' },
          { speaker: 'Mr. Garcia', text: 'Great. Can I pay here?', translation: 'Отлично. Можно оплатить у вас?' },
          { speaker: 'Assistant', text: 'Sure. Do you need a bag?', translation: 'Конечно. Пакет нужен?' },
          { speaker: 'Mr. Garcia', text: 'No, thanks. I have one. How much is it?', translation: 'Нет, спасибо, у меня есть. Сколько с меня?' },
          { speaker: 'Assistant', text: "That's twelve dollars and forty cents.", translation: 'Двенадцать долларов сорок центов.' },
          { speaker: 'Mr. Garcia', text: 'Here you are. Can I have the receipt, please?', translation: 'Вот, пожалуйста. Можно чек?' },
          { speaker: 'Assistant', text: 'Of course. Have a nice day!', translation: 'Конечно. Хорошего дня!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'a ___ of bread',
          options: ['loaf', 'bottle', 'can'],
          answer: 0,
          explanation: 'Хлеб считают буханками: a loaf of bread.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'I bought a ___ of honey.',
          options: ['slice', 'jar', 'loaf'],
          answer: 1,
          explanation: 'Мёд продаётся в стеклянной банке: a jar of honey.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which is correct?',
          options: ['two breads', 'two loaves of bread', 'two bread'],
          answer: 1,
          explanation: 'Bread неисчисляемое, считаем буханками: loaf → loaves.',
        },
        {
          id: 'e4',
          type: 'match',
          prompt: 'Соедини упаковку с продуктом.',
          pairs: [
            ['a carton of', 'eggs'],
            ['a can of', 'tuna'],
            ['a bottle of', 'shampoo'],
            ['a jar of', 'jam'],
            ['a loaf of', 'bread'],
          ],
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: "— Where can I find frozen pizza? — It's in ___ seven.",
          answers: ['aisle'],
          hint: 'ряд в магазине',
          explanation: 'Ряды в супермаркете — aisles: in aisle seven.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'Can I have the ___, please? I want to check the prices.',
          answers: ['receipt'],
          hint: 'чек',
          explanation: 'Чек — receipt (p не читается).',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'First, ___ the flour and the eggs in a big bowl.',
          answers: ['mix'],
          hint: 'смешай',
          explanation: 'В рецептах — повелительное наклонение: глагол в начальной форме.',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: 'How ___ cans of tomatoes do we need for the soup?',
          answers: ['many'],
          explanation: 'Cans можно посчитать, поэтому how many — даже если внутри неисчисляемое.',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Нам нужно два пакета молока».',
          answer: 'We need two cartons of milk.',
          distractors: ['much', 'milks'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери вопрос: «Где я могу найти рис?»',
          answer: 'Where can I find the rice?',
          distractors: ['is'],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: 'Good afternoon, shoppers! Today all frozen vegetables are half price. You can find them in aisle twelve, next to the ice cream.',
          prompt: 'Что сегодня продаётся за полцены?',
          options: ['Мороженое', 'Замороженные овощи', 'Хлеб'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'Can you buy a loaf of bread on your way home?',
        },
        {
          id: 'e13',
          type: 'reading',
          title: 'Easy banana pancakes',
          passage:
            "Ingredients (for two people): two bananas, two eggs, a little flour, a little salt and some butter for the pan.\n\n" +
            "First, put the bananas in a big bowl and mash them with a fork. Then add the eggs and mix well. Add two spoons of flour and a little salt and mix again. You don't need any sugar: the bananas are sweet enough.\n\n" +
            "Next, heat a little butter in a pan. Pour some of the mixture into the pan and cook each pancake for about one minute on each side. Serve the pancakes warm with honey, yogurt or fresh fruit.\n\n" +
            "Tip: use very ripe bananas with brown spots. Green bananas aren't sweet enough, so buy your bananas a few days before you cook!",
          questions: [
            {
              prompt: "Why don't you need any sugar?",
              options: ['The bananas are sweet enough.', 'Honey is better.', 'Sugar is bad for you.'],
              answer: 0,
            },
            {
              prompt: 'How long do you cook each side of a pancake?',
              options: ['About five minutes', 'About one minute', 'About ten seconds'],
              answer: 1,
            },
            {
              prompt: 'What can you eat the pancakes with?',
              options: ['Cheese and ham', 'Salt and pepper', 'Honey, yogurt or fruit'],
              answer: 2,
            },
          ],
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: 'Excuse me, where can I find the eggs?',
          translation: 'Извините, где у вас яйца?',
        },
      ],
      summary: [
        'Неисчисляемое считаем упаковками: a bottle of, a can of, a carton of, a jar of, a loaf of, a slice of.',
        'Во множественном числе меняется счётчик: two loaves of bread, three cans of beans.',
        'Рецепт — повелительное наклонение: Mix…, Add…, Don’t add…; шаги: first, then, next.',
      ],
    },
  ],
};
export default unit;
