import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'a2-u4',
  title: 'Comparing. Сравниваем',
  description: 'Сравниваем вещи, места и людей: «больше», «самый большой» и «такой же, как».',
  lessons: [
    {
      id: 'a2-u4-l1',
      title: 'Cheaper, bigger, more comfortable',
      topic: 'Comparatives',
      grammarRef: 'comparatives',
      theory:
        "Чтобы сравнить две вещи, нужна **сравнительная степень** прилагательного и слово **than** (= «чем»).\n\n" +
        "**Короткие прилагательные** (один слог) получают **-er**:\n\n" +
        "- cheap → **cheaper**, fast → **faster**\n" +
        "- на -e: nice → **nicer**, safe → **safer**\n" +
        "- гласная + согласная в конце — согласная удваивается: big → **bigger**, hot → **hotter**\n" +
        "- на -y (и двусложные тоже): easy → **easier**, noisy → **noisier**, heavy → **heavier**\n\n" +
        "**Длинные прилагательные** (обычно два слога и больше) — со словом **more**: **more expensive**, **more comfortable**, **more modern**.\n\n" +
        "**Неправильные формы** нужно запомнить: good → **better**, bad → **worse**, far → **farther / further**.\n\n" +
        "- This laptop is **lighter than** that one. — Этот ноутбук легче, чем тот.\n" +
        "- The city is **more dangerous** at night. — Ночью город опаснее.\n\n" +
        "**Типичные ошибки:** двойное сравнение — «more cheaper» (правильно: cheaper); «more good» (правильно: better); «bigger that» или «bigger then» вместо **than**. В русском можно сказать «дешевле машины», без «чем», а в английском **than** нужен всегда, когда называешь, с чем сравниваешь.",
      examples: [
        ['The train is faster than the bus.', 'Поезд быстрее автобуса.'],
        ['This chair is more comfortable.', 'Этот стул удобнее.'],
        ['My new phone is lighter than my old one.', 'Мой новый телефон легче старого.'],
        ['Today is hotter than yesterday.', 'Сегодня жарче, чем вчера.'],
        ['Is the blue jacket cheaper?', 'Синяя куртка дешевле?'],
        ['His cooking is better than mine.', 'Он готовит лучше меня.'],
        ['The weather is worse in November.', 'В ноябре погода хуже.'],
      ],
      vocab: [
        { word: 'cheap', ipa: '/tʃiːp/', translation: 'дешёвый', example: 'This shop is cheap.' },
        { word: 'expensive', ipa: '/ɪkˈspensɪv/', translation: 'дорогой', example: 'Taxis are expensive here.' },
        { word: 'light', ipa: '/laɪt/', translation: 'лёгкий (по весу)', example: 'My new bike is very light.' },
        { word: 'heavy', ipa: '/ˈhevi/', translation: 'тяжёлый', example: 'This box is too heavy for me.' },
        { word: 'comfortable', ipa: '/ˈkʌmftərbl/', translation: 'удобный', example: 'These shoes are really comfortable.' },
        { word: 'modern', ipa: '/ˈmɑːdərn/', translation: 'современный', example: 'They live in a modern building.' },
        { word: 'quiet', ipa: '/ˈkwaɪət/', translation: 'тихий', example: 'Our street is quiet at night.' },
        { word: 'noisy', ipa: '/ˈnɔɪzi/', translation: 'шумный', example: 'The café was very noisy.' },
        { word: 'wide', ipa: '/waɪd/', translation: 'широкий', example: 'The river is wide here.' },
        { word: 'narrow', ipa: '/ˈnæroʊ/', translation: 'узкий', example: 'The streets in the old town are narrow.' },
        { word: 'safe', ipa: '/seɪf/', translation: 'безопасный', example: 'Is this area safe at night?' },
        { word: 'dangerous', ipa: '/ˈdeɪndʒərəs/', translation: 'опасный', example: 'This road is dangerous in winter.' },
      ],
      dialogue: {
        title: 'Which laptop?',
        context: 'Нина выбирает ноутбук, продавец Оуэн помогает ей сравнить две модели.',
        lines: [
          { speaker: 'Nina', text: "Hi! I need a laptop for college. What's the difference between these two?", translation: 'Здравствуйте! Мне нужен ноутбук для учёбы. Чем отличаются эти два?' },
          { speaker: 'Owen', text: 'Well, the silver one is cheaper. It costs four hundred dollars.', translation: 'Ну, серебристый дешевле. Он стоит четыреста долларов.' },
          { speaker: 'Nina', text: 'And the black one?', translation: 'А чёрный?' },
          { speaker: 'Owen', text: "It's more expensive, but it's faster and lighter.", translation: 'Он дороже, зато быстрее и легче.' },
          { speaker: 'Nina', text: 'How much lighter?', translation: 'Насколько легче?' },
          { speaker: 'Owen', text: 'About a pound. And the screen is better too.', translation: 'Примерно на полкило. И экран у него тоже лучше.' },
          { speaker: 'Nina', text: 'Hmm. I carry it every day, so a lighter one is more comfortable for me.', translation: 'Хм. Я ношу его каждый день, так что лёгкий мне удобнее.' },
          { speaker: 'Owen', text: 'Good point. Do you want to try the keyboard?', translation: 'Разумно. Хотите попробовать клавиатуру?' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'My new phone is ___ than my old one.',
          options: ['more light', 'lighter', 'more lighter'],
          answer: 1,
          explanation: 'Light — короткое прилагательное: lighter. More и -er вместе не ставят.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'This sofa is ___ than that one.',
          options: ['comfortabler', 'more comfortable', 'most comfortable'],
          answer: 1,
          explanation: 'Comfortable — длинное слово: more comfortable.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: ['Today is hotter than yesterday.', 'Today is more hot than yesterday.', 'Today is hoter than yesterday.'],
          answer: 0,
          explanation: 'Hot → hotter: короткое слово, согласная удваивается.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'The train is ___ than the bus.',
          answers: ['faster'],
          hint: 'fast',
          explanation: 'Короткое прилагательное + -er.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'My English is ___ now than last year.',
          answers: ['better'],
          hint: 'good',
          explanation: 'Good — неправильное: good → better.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'Our new street is ___ than the old one. There are bars everywhere!',
          answers: ['noisier'],
          hint: 'noisy',
          explanation: 'Noisy: y меняется на i + er → noisier.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'Cats are quieter ___ dogs.',
          answers: ['than'],
          explanation: 'После сравнительной степени — than (чем).',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: "The weather today is ___ than yesterday: it's cold and it's raining.",
          answers: ['worse'],
          hint: 'bad',
          explanation: 'Bad — неправильное: bad → worse.',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Эта куртка дешевле, чем та?»',
          answer: 'Is this jacket cheaper than that one?',
          distractors: ['more'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери предложение: «Машины дороже велосипедов».',
          answer: 'Cars are more expensive than bikes.',
          distractors: ['expensiver', 'that'],
        },
        {
          id: 'e11',
          type: 'match',
          prompt: 'Соедини противоположности.',
          pairs: [
            ['cheap', 'expensive'],
            ['light', 'heavy'],
            ['quiet', 'noisy'],
            ['wide', 'narrow'],
            ['safe', 'dangerous'],
          ],
        },
        {
          id: 'e12',
          type: 'listen',
          audio: "— Which laptop do you like? — Well, the gray one is cheaper, but the black one is lighter and faster. I want the black one.",
          prompt: 'Какой ноутбук дешевле?',
          options: ['Чёрный', 'Серый', 'Они стоят одинаково'],
          answer: 1,
        },
        {
          id: 'e13',
          type: 'dictation',
          audio: 'My new bag is bigger and lighter.',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'Two apartments',
          passage:
            "Alex and Jun are looking for a new apartment, and they have two options.\n\n" +
            "The first apartment is on Maple Street, in the city center. It's modern and bright, and it's only five minutes from Jun's office. But it's small, and the street is noisy at night. It's also more expensive than the second one.\n\n" +
            "The second apartment is on Hill Road, near a park. It's bigger and quieter than the first one, and it's cheaper too. But the building is older, the kitchen is narrow, and the bus to the center takes forty minutes.\n\n" +
            "Alex prefers the apartment on Hill Road. Jun thinks the first one is better because he hates long commutes. They need to decide by Friday!",
          questions: [
            {
              prompt: 'Which apartment is more expensive?',
              options: ['The one on Maple Street', 'The one on Hill Road', 'They cost the same.'],
              answer: 0,
            },
            {
              prompt: 'Why does Jun like the first apartment?',
              options: ["It's bigger.", "It's near his office.", "It's near a park."],
              answer: 1,
            },
            {
              prompt: 'What is a problem with the Hill Road apartment?',
              options: ["It's noisy.", "It's expensive.", 'The kitchen is narrow.'],
              answer: 2,
            },
          ],
        },
        {
          id: 'e15',
          type: 'speak',
          phrase: "This apartment is bigger, but it's more expensive.",
          translation: 'Эта квартира больше, но она дороже.',
        },
      ],
      summary: [
        'Короткие прилагательные + -er: cheaper, bigger, easier. Длинные — с more: more expensive.',
        'Неправильные: good → better, bad → worse.',
        'С чем сравниваем — через than: faster than the bus.',
        'Не смешивай: не «more cheaper», а cheaper.',
      ],
    },
    {
      id: 'a2-u4-l2',
      title: 'The best in the world',
      topic: 'Superlatives',
      grammarRef: 'comparatives',
      theory:
        "**Превосходная степень** — это русское «самый»: самый высокий, самый лучший. Перед ней почти всегда стоит **the**.\n\n" +
        "- короткие прилагательные: **the** + **-est**: tall → **the tallest**, cheap → **the cheapest**\n" +
        "- правила написания те же, что у -er: big → **the biggest**, nice → **the nicest**, happy → **the happiest**\n" +
        "- длинные: **the most** + прилагательное: **the most popular**, **the most beautiful**\n" +
        "- неправильные: good → **the best**, bad → **the worst**, far → **the farthest**\n\n" +
        "После превосходной степени часто говорим, среди чего «самый»:\n\n" +
        "- **in** + место или группа как целое: the tallest building **in** the city, the best student **in** the class, the deepest lake **in the world**\n" +
        "- **of** + число или период: the best day **of** my life, the coldest month **of** the year\n\n" +
        "**Сравни:** two things → comparative (Anna is **taller than** Mia). Three or more → superlative (Anna is **the tallest in** the group).\n\n" +
        "**Типичные ошибки:** без the — «She is tallest girl» (правильно: **the** tallest); двойная форма — «the most biggest» (правильно: the biggest); «the best of the world» — по-английски **in** the world.",
      examples: [
        ['Baikal is the deepest lake in the world.', 'Байкал — самое глубокое озеро в мире.'],
        ['This is the best pizza in town.', 'Это лучшая пицца в городе.'],
        ['January is the coldest month of the year.', 'Январь — самый холодный месяц в году.'],
        ['Who is the youngest person in your family?', 'Кто самый младший в твоей семье?'],
        ['It was the worst day of my vacation.', 'Это был худший день моего отпуска.'],
        ['This is the most popular beach on the island.', 'Это самый популярный пляж на острове.'],
      ],
      vocab: [
        { word: 'mountain', ipa: '/ˈmaʊntn/', translation: 'гора', example: 'We climbed a mountain last summer.' },
        { word: 'river', ipa: '/ˈrɪvər/', translation: 'река', example: 'The river is very wide here.' },
        { word: 'lake', ipa: '/leɪk/', translation: 'озеро', example: 'We swam in the lake every morning.' },
        { word: 'desert', ipa: '/ˈdezərt/', translation: 'пустыня', example: 'It hardly ever rains in the desert.' },
        { word: 'ocean', ipa: '/ˈoʊʃn/', translation: 'океан', example: 'The Pacific is the biggest ocean.' },
        { word: 'island', ipa: '/ˈaɪlənd/', translation: 'остров', example: 'They live on a small island.' },
        { word: 'high', ipa: '/haɪ/', translation: 'высокий (о горе, здании)', example: 'The mountains here are very high.' },
        { word: 'deep', ipa: '/diːp/', translation: 'глубокий', example: 'Is the water deep here?' },
        { word: 'dry', ipa: '/draɪ/', translation: 'сухой', example: 'Summers here are hot and dry.' },
        { word: 'crowded', ipa: '/ˈkraʊdɪd/', translation: 'людный, переполненный', example: 'The beach is crowded on weekends.' },
        { word: 'popular', ipa: '/ˈpɑːpjələr/', translation: 'популярный', example: 'This song is very popular.' },
        { word: 'in the world', ipa: '/ɪn ðə ˈwɜːrld/', translation: 'в мире', example: 'It is the tallest building in the world.' },
      ],
      dialogue: {
        title: 'Quiz night',
        context: 'Друзья Беа и Ноа играют в квиз в кафе. Они шёпотом обсуждают ответы.',
        lines: [
          { speaker: 'Bea', text: "Question five: what's the deepest lake in the world?", translation: 'Вопрос пятый: какое озеро самое глубокое в мире?' },
          { speaker: 'Noah', text: "That's easy. Baikal, in Russia.", translation: 'Это легко. Байкал, в России.' },
          { speaker: 'Bea', text: 'Good. Question six: which is the biggest ocean?', translation: 'Отлично. Шестой вопрос: какой океан самый большой?' },
          { speaker: 'Noah', text: 'The Pacific. Write it down!', translation: 'Тихий. Записывай!' },
          { speaker: 'Bea', text: "Now the hardest one: what's the highest mountain in the world?", translation: 'А теперь самый трудный: какая гора самая высокая в мире?' },
          { speaker: 'Noah', text: "Hardest? It's Everest! Everyone knows that.", translation: 'Самый трудный? Это Эверест! Все это знают.' },
          { speaker: 'Bea', text: "OK, OK. You're the smartest person in our team.", translation: 'Ладно, ладно. Ты самый умный в нашей команде.' },
          { speaker: 'Noah', text: "And you're the best at writing answers!", translation: 'А ты лучше всех записываешь ответы!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Baikal is ___ lake in the world.',
          options: ['the deepest', 'deeper', 'the most deep'],
          answer: 0,
          explanation: 'Deep — короткое: the deepest. «Самый» — превосходная степень с the.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'This is ___ day of my life!',
          options: ['the better', 'the best', 'the goodest'],
          answer: 1,
          explanation: 'Good — неправильное: the best.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: ['She is the tallest girl of our class.', 'She is the tallest girl in our class.', 'She is tallest girl in our class.'],
          answer: 1,
          explanation: 'Нужны the и предлог in перед группой: in our class.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'Everest is the ___ mountain in the world.',
          answers: ['highest'],
          hint: 'high',
          explanation: 'High → the highest.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'It was the ___ day of the year: cold, wet and windy.',
          answers: ['worst'],
          hint: 'bad',
          explanation: 'Bad — неправильное: the worst.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'Who is the ___ person in your family?',
          answers: ['funniest'],
          hint: 'funny',
          explanation: 'Funny: y → i, затем -est: the funniest.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'This is the ___ popular café in town.',
          answers: ['most'],
          explanation: 'Popular — длинное прилагательное: the most popular.',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: 'In this country, August is usually the ___ month of the year.',
          answers: ['driest'],
          hint: 'dry',
          explanation: 'Dry: y → i + est → the driest.',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Какая река самая длинная в Европе?»',
          answer: 'What is the longest river in Europe?',
          distractors: ['longer', 'of'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери предложение: «Это самый людный пляж в городе».',
          answer: 'This is the most crowded beach in the city.',
          distractors: ['more'],
        },
        {
          id: 'e11',
          type: 'match',
          prompt: 'Соедини прилагательное с превосходной степенью.',
          pairs: [
            ['good', 'the best'],
            ['bad', 'the worst'],
            ['big', 'the biggest'],
            ['easy', 'the easiest'],
            ['beautiful', 'the most beautiful'],
          ],
        },
        {
          id: 'e12',
          type: 'listen',
          audio: "Welcome to Coral Island! Our island is small, but it has the most beautiful beaches in the country. The best time to visit is June, because it's warm and the beaches aren't very crowded.",
          prompt: 'Когда лучше всего приезжать на остров?',
          options: ['В августе', 'В июне', 'В мае'],
          answer: 1,
        },
        {
          id: 'e13',
          type: 'dictation',
          audio: 'It was the coldest day of the year.',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'A town of records',
          passage:
            "Millbrook is a small town with only four thousand people, but it loves records. In the main square, there is the oldest oak tree in the state. It's about five hundred years old. Every October, farmers bring their pumpkins to the square, and the heaviest pumpkin wins a prize. Last year's winner weighed more than nine hundred pounds!\n\n" +
            "The most popular place in town is Rosie's Diner. People say it has the best apple pie in the state and the longest line on Sunday mornings. But the town's favorite record belongs to Mr. Hobbs, the oldest mailman in Millbrook. He is eighty-one, and he still delivers letters by bike every day.",
          questions: [
            {
              prompt: 'How old is the oak tree?',
              options: ['About fifty years old', 'About five hundred years old', 'About four thousand years old'],
              answer: 1,
            },
            {
              prompt: 'Which pumpkin wins the prize?',
              options: ['The heaviest one', 'The oldest one', 'The most beautiful one'],
              answer: 0,
            },
            {
              prompt: 'What is special about Mr. Hobbs?',
              options: ['He makes the best apple pie.', 'He has the biggest pumpkin.', 'He is the oldest mailman in town.'],
              answer: 2,
            },
          ],
        },
        {
          id: 'e15',
          type: 'speak',
          phrase: 'This is the best pizza in town.',
          translation: 'Это лучшая пицца в городе.',
        },
      ],
      summary: [
        '«Самый»: the + -est (the tallest) или the most + длинное слово (the most popular).',
        'Неправильные: the best, the worst.',
        'Среди чего: in the world / in the class, но of the year / of my life.',
      ],
    },
    {
      id: 'a2-u4-l3',
      title: 'As big as the capital?',
      topic: 'as … as; comparing cities',
      grammarRef: 'comparatives',
      theory:
        "Когда две вещи **одинаковые**, используем **as + прилагательное + as** — «такой же… как»:\n\n" +
        "- My town is **as old as** the capital. — Мой город такой же старый, как столица.\n\n" +
        "В отрицании **not as … as** значит «не такой… как», то есть «меньше»:\n\n" +
        "- The bus **isn't as fast as** the subway. — Автобус не такой быстрый, как метро.\n" +
        "- Life here **isn't as expensive as** in the capital. = Life here is **cheaper**.\n\n" +
        "Прилагательное между as … as всегда в обычной форме: as **big** as, а не «as bigger as». И не путай с than: «as big than» — ошибка.\n\n" +
        "Теперь у тебя три способа сравнивать города:\n\n" +
        "- больше / меньше: Lisbon is **smaller than** Madrid.\n" +
        "- самый: It's **the most beautiful** city **in** Portugal.\n" +
        "- одинаково / не так: The food is **as good as** at home. The traffic **isn't as bad as** in the capital.\n\n" +
        "**Подсказка:** not as … as часто звучит вежливее, чем прямое сравнение. «My city isn't as clean as yours» мягче, чем «My city is dirtier».",
      examples: [
        ['My brother is as tall as my dad.', 'Мой брат такого же роста, как папа.'],
        ["The rent here isn't as high as in the capital.", 'Аренда здесь не такая высокая, как в столице.'],
        ['Is the food as good as in Italy?', 'Еда такая же вкусная, как в Италии?'],
        ['Our town is smaller and more peaceful than the city.', 'Наш городок меньше и спокойнее, чем большой город.'],
        ["The traffic isn't as bad on Sundays.", 'По воскресеньям пробки не такие ужасные.'],
        ['It is the most crowded neighborhood in the city.', 'Это самый людный район города.'],
      ],
      vocab: [
        { word: 'capital', ipa: '/ˈkæpɪtl/', translation: 'столица', example: 'Ottawa is the capital of Canada.' },
        { word: 'population', ipa: '/ˌpɑːpjəˈleɪʃn/', translation: 'население', example: 'The town has a population of ten thousand.' },
        { word: 'traffic', ipa: '/ˈtræfɪk/', translation: 'дорожное движение; пробки', example: 'The traffic is terrible in the morning.' },
        { word: 'public transportation', ipa: '/ˌpʌblɪk ˌtrænspərˈteɪʃn/', translation: 'общественный транспорт', example: 'Public transportation here is cheap.' },
        { word: 'neighborhood', ipa: '/ˈneɪbərhʊd/', translation: 'район (где живёшь)', example: 'We live in a quiet neighborhood.' },
        { word: 'downtown', ipa: '/ˌdaʊnˈtaʊn/', translation: 'центр города; в центре', example: 'Let’s meet downtown.' },
        { word: 'skyscraper', ipa: '/ˈskaɪskreɪpər/', translation: 'небоскрёб', example: 'There are no skyscrapers in my town.' },
        { word: 'nightlife', ipa: '/ˈnaɪtlaɪf/', translation: 'ночная жизнь', example: 'The city has great nightlife.' },
        { word: 'polluted', ipa: '/pəˈluːtɪd/', translation: 'загрязнённый', example: 'The air in big cities is often polluted.' },
        { word: 'lively', ipa: '/ˈlaɪvli/', translation: 'оживлённый, живой', example: 'The market is lively on Saturdays.' },
        { word: 'peaceful', ipa: '/ˈpiːsfl/', translation: 'спокойный, мирный', example: 'The village is very peaceful.' },
        { word: 'rent', ipa: '/rent/', translation: 'арендная плата, плата за жильё', example: 'The rent is due on the first of the month.' },
        { word: 'cost of living', ipa: '/ˌkɔːst əv ˈlɪvɪŋ/', translation: 'стоимость жизни', example: 'The cost of living here is high.' },
      ],
      dialogue: {
        title: 'Big city, small town',
        context: 'Элиф из большого города и Йонас из маленького городка сравнивают, где жить лучше.',
        lines: [
          { speaker: 'Jonas', text: 'So, Elif, do you like living in a big city?', translation: 'Ну что, Элиф, тебе нравится жить в большом городе?' },
          { speaker: 'Elif', text: "I love it. It's lively, and the nightlife is amazing.", translation: 'Обожаю. Там всё кипит, и ночная жизнь потрясающая.' },
          { speaker: 'Jonas', text: "My town isn't as exciting, but it's more peaceful.", translation: 'Мой городок не такой интересный, зато спокойнее.' },
          { speaker: 'Elif', text: 'Is the rent cheaper there?', translation: 'А жильё у вас дешевле?' },
          { speaker: 'Jonas', text: "Yes, it is! And the air isn't as polluted.", translation: 'Да! И воздух не такой грязный.' },
          { speaker: 'Elif', text: "That's true. The traffic in my city is the worst in the country.", translation: 'Это правда. Пробки в моём городе — худшие в стране.' },
          { speaker: 'Jonas', text: 'And public transportation?', translation: 'А общественный транспорт?' },
          { speaker: 'Elif', text: "It's great. The subway is as fast as a car, and it's cheaper.", translation: 'Отличный. Метро такое же быстрое, как машина, и дешевле.' },
          { speaker: 'Jonas', text: "We don't have a subway. We have one bus. It comes every hour!", translation: 'У нас метро нет. У нас один автобус. Ходит раз в час!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: "My town isn't ___ big as Chicago.",
          options: ['as', 'than', 'more'],
          answer: 0,
          explanation: 'Конструкция not as … as — «не такой… как».',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Rome is older than Boston. This means…',
          options: ["Boston isn't as old as Rome.", 'Boston is as old as Rome.', "Rome isn't as old as Boston."],
          answer: 0,
          explanation: 'Если Рим старше, значит Бостон не такой старый, как Рим.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'The rent here is ___ in the capital.',
          options: ['as higher as', 'as high as', 'as high than'],
          answer: 1,
          explanation: 'Между as … as — обычная форма прилагательного, и оба слова — as.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'My brother is as tall ___ my dad.',
          answers: ['as'],
          explanation: 'As tall as — такой же высокий, как.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: "The traffic in my neighborhood isn't as bad ___ downtown.",
          answers: ['as'],
          explanation: 'Not as bad as — не такое ужасное, как.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'Small towns are usually ___ than big cities.',
          answers: ['more peaceful'],
          hint: 'peaceful',
          explanation: 'Peaceful — длинное слово: more peaceful.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'Our city has a population of two million. It is the ___ city in the region.',
          answers: ['biggest', 'largest'],
          hint: 'big / large',
          explanation: '«Самый большой» — the biggest или the largest.',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери предложение: «Автобус не такой быстрый, как метро».',
          answer: "The bus isn't as fast as the subway.",
          distractors: ['than'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Наш городок такой же тихий, как деревня».',
          answer: 'Our town is as quiet as a village.',
          distractors: ['than', 'quieter'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини слово с переводом.',
          pairs: [
            ['rent', 'плата за жильё'],
            ['traffic', 'дорожное движение'],
            ['skyscraper', 'небоскрёб'],
            ['nightlife', 'ночная жизнь'],
            ['population', 'население'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: "I moved from New York to a small town in Vermont last year. The rent here is lower, and the air is cleaner. But the town isn't as lively as New York, and there's no nightlife at all.",
          prompt: 'Чего нет в маленьком городке?',
          options: ['Чистого воздуха', 'Ночной жизни', 'Недорогого жилья'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: "Life here isn't as expensive as in the capital.",
        },
        {
          id: 'e13',
          type: 'reading',
          title: 'City or town?',
          passage:
            "Daria is twenty-six and works as a designer. Next month she's moving, and she can choose between two places: Bellport, a big city on the coast, or Elmwood, the small town where she grew up.\n\n" +
            "Bellport is exciting. It's more modern than Elmwood, the nightlife is great, and there are more jobs for designers. But the rent is about twice as high as in Elmwood, and the traffic is terrible. The air isn't as clean as at home, either.\n\n" +
            "Elmwood is peaceful and green, and her parents live there. Life isn't as expensive, and she can walk everywhere. But the town is very quiet. Most of her friends moved away, and on Saturday nights the only open place is the gas station.\n\n" +
            "\"Bellport for now,\" says Daria. \"Elmwood when I'm older.\"",
          questions: [
            {
              prompt: 'Where did Daria grow up?',
              options: ['In Bellport', 'In Elmwood', 'On the coast'],
              answer: 1,
            },
            {
              prompt: 'Which is true about Bellport?',
              options: ['The air is cleaner than in Elmwood.', 'The rent is lower than in Elmwood.', 'There are more jobs for designers.'],
              answer: 2,
            },
            {
              prompt: 'What does Daria decide?',
              options: ['To move to Bellport now', 'To stay in Elmwood', 'To live with her parents'],
              answer: 0,
            },
          ],
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: "My town isn't as big as the capital.",
          translation: 'Мой город не такой большой, как столица.',
        },
      ],
      summary: [
        'As + прилагательное + as — «такой же… как»: as old as the capital.',
        'Not as … as — «не такой… как», то есть меньше: not as expensive as.',
        'Между as … as — обычная форма: as big as, не «as bigger as».',
        'Для сравнения городов сочетай: bigger than, the most beautiful, not as busy as.',
      ],
    },
  ],
};
export default unit;
