import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'a2-u10',
  title: 'Technology. Технологии',
  description: 'Глаголы с to и -ing, слова mine, yours, whose и живые фразы про телефон, сообщения и интернет.',
  lessons: [
    {
      id: 'a2-u10-l1',
      title: 'I enjoy chatting online',
      topic: 'Verb + to / verb + -ing',
      grammarRef: 'gerund-infinitive',
      theory: `Когда после одного глагола идёт второй, английский требует определённую форму второго: **to + глагол** или **глагол + -ing**. Какая форма нужна — зависит от первого глагола, и это просто запоминают.

**Глагол + to:** want, would like, need, decide, hope, plan, learn, try, forget, promise.
- I want to buy a new laptop. — Я хочу купить новый ноутбук.
- She decided to delete the app. — Она решила удалить приложение.

**Глагол + -ing:** enjoy, finish, mind, keep, stop, spend time, can't stand.
- I enjoy playing video games. — Я люблю играть в видеоигры.
- He finished updating his phone. — Он закончил обновлять телефон.
- I spend too much time watching videos. — Я трачу слишком много времени на видео.

После **like, love, hate, start** можно и так, и так: I love reading = I love to read.

А вот **would like** — только с to: I'd like to try your new headphones.

**Mind** в вопросе — вежливая просьба: Do you mind waiting? — Ты не против подождать?

**Типичная ошибка:** «I enjoy to play» или «I want playing». В русском после любого глагола стоит инфинитив («люблю играть», «хочу играть»), поэтому -ing после enjoy кажется странным. Запомни пару: **enjoy + -ing**, **want + to**.`,
      examples: [
        ['I want to learn to code.', 'Я хочу научиться программировать.'],
        ['My dad enjoys reading the news on his tablet.', 'Папа любит читать новости на планшете.'],
        ['We decided to turn off our phones at dinner.', 'Мы решили выключать телефоны за ужином.'],
        ['Do you mind waiting? My laptop is updating.', 'Подождёшь немного? У меня ноутбук обновляется.'],
        ['Lena keeps forgetting her password.', 'Лена всё время забывает пароль.'],
        ['I spend too much time watching videos.', 'Я трачу слишком много времени на видео.'],
        ['Would you like to see my new phone?', 'Хочешь посмотреть мой новый телефон?'],
      ],
      vocab: [
        { word: 'download', ipa: '/ˈdaʊnloʊd/', translation: 'скачать', example: 'You can download the app for free.' },
        { word: 'update', ipa: '/ˌʌpˈdeɪt/', translation: 'обновить', example: 'I need to update my phone.' },
        { word: 'install', ipa: '/ɪnˈstɔːl/', translation: 'установить', example: 'Kevin installed a new game last night.' },
        { word: 'delete', ipa: '/dɪˈliːt/', translation: 'удалить', example: "Don't delete those photos!" },
        { word: 'password', ipa: '/ˈpæswɜːrd/', translation: 'пароль', example: 'Never share your password.' },
        { word: 'laptop', ipa: '/ˈlæptɑːp/', translation: 'ноутбук', example: 'I do all my homework on my laptop.' },
        { word: 'app', ipa: '/æp/', translation: 'приложение', example: 'This app helps me learn new words.' },
        { word: 'screen', ipa: '/skriːn/', translation: 'экран', example: 'The screen on my phone is broken.' },
        { word: 'charger', ipa: '/ˈtʃɑːrdʒər/', translation: 'зарядка (зарядное устройство)', example: 'Can I borrow your charger?' },
        { word: 'save', ipa: '/seɪv/', translation: 'сохранить', example: 'Save the file before you close it.' },
        { word: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', translation: 'получать удовольствие, любить', example: 'Do you enjoy playing online games?' },
        { word: 'decide', ipa: '/dɪˈsaɪd/', translation: 'решить', example: 'We decided to buy a smart speaker.' },
        { word: 'mind', ipa: '/maɪnd/', translation: 'возражать, быть против', example: 'Do you mind closing the window?' },
      ],
      dialogue: {
        title: "Grandma's new tablet",
        context: 'Бабушка Вера просит внука Ника помочь с новым планшетом.',
        lines: [
          { speaker: 'Vera', text: 'Nick, I want to learn to use this tablet. Can you help me?', translation: 'Ник, я хочу научиться пользоваться этим планшетом. Поможешь?' },
          { speaker: 'Nick', text: 'Of course, Grandma. What do you want to do first?', translation: 'Конечно, бабуль. С чего хочешь начать?' },
          { speaker: 'Vera', text: "I'd like to see photos of the baby. Your mom keeps sending them.", translation: 'Хочу смотреть фотографии малыша. Твоя мама всё время их присылает.' },
          { speaker: 'Nick', text: "Easy. First, let's download this app. Do you mind waiting a minute?", translation: 'Легко. Сначала скачаем вот это приложение. Подождёшь минутку?' },
          { speaker: 'Vera', text: "Not at all. I enjoy watching you — you're so fast!", translation: 'Конечно. Мне нравится смотреть, как ты это делаешь, — так быстро!' },
          { speaker: 'Nick', text: "OK, it's installed. Now you need to choose a password.", translation: 'Так, установилось. Теперь надо придумать пароль.' },
          { speaker: 'Vera', text: "I always forget passwords. I'll write it down.", translation: 'Я вечно забываю пароли. Запишу.' },
          { speaker: 'Nick', text: 'Good idea. And here are the photos. Just touch the screen.', translation: 'Хорошая мысль. А вот и фото. Просто коснись экрана.' },
          { speaker: 'Vera', text: "Oh, how lovely! I think I'm going to love using this thing.", translation: 'Ой, какая прелесть! Кажется, мне очень понравится этой штукой пользоваться.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'I enjoy ___ podcasts on the way to work.',
          options: ['listen to', 'to listen to', 'listening to'],
          answer: 2,
          explanation: 'После enjoy — глагол с -ing.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'We decided ___ a new laptop for my brother.',
          options: ['buying', 'to buy', 'buy'],
          answer: 1,
          explanation: 'После decide — to + глагол.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Какое предложение правильное?',
          options: ['I want learning Python.', 'I want to learn Python.', 'I want learn Python.'],
          answer: 1,
          explanation: 'После want — to + глагол.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'Have you finished ___ your homework? Then you can play.',
          answers: ['doing'],
          hint: 'do',
          explanation: 'После finish — -ing.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: "I'd like ___ this app. Is it free?",
          answers: ['to try'],
          hint: 'try',
          explanation: "После would like ('d like) — to + глагол.",
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'My little sister keeps ___ my charger without asking!',
          answers: ['taking'],
          hint: 'take',
          explanation: 'Keep + -ing — «всё время что-то делать». Take теряет -e: taking.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: "Don't forget ___ the file before you close it.",
          answers: ['to save'],
          hint: 'save',
          explanation: 'Forget to do — забыть сделать что-то. После forget здесь to.',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: "Would you mind ___ the music down? I'm on a call.",
          answers: ['turning'],
          hint: 'turn',
          explanation: 'После mind — -ing: Would you mind turning…?',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Она всё время забывает свой пароль».',
          answer: 'She keeps forgetting her password.',
          distractors: ['to'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери вопрос: «Хочешь посмотреть фильм сегодня вечером?»',
          answer: 'Do you want to watch a film tonight?',
          distractors: ['watching'],
        },
        {
          id: 'e11',
          type: 'match',
          prompt: 'Соедини слово с переводом.',
          pairs: [
            ['download', 'скачать'],
            ['install', 'установить'],
            ['delete', 'удалить'],
            ['update', 'обновить'],
            ['charger', 'зарядка'],
            ['password', 'пароль'],
          ],
        },
        {
          id: 'e12',
          type: 'listen',
          audio: "Hi Sam, it's Rita. I'm in the shop, and they have the laptop you wanted. It's quite expensive, though. I think we should wait for the sale next week. Call me back!",
          prompt: 'What does Rita suggest?',
          options: ['Buying the laptop today', 'Waiting for the sale', 'Buying a phone instead'],
          answer: 1,
        },
        {
          id: 'e13',
          type: 'dictation',
          audio: 'I enjoy chatting with my friends online.',
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: 'Would you mind helping me with my phone?',
          translation: 'Не поможешь мне с телефоном?',
        },
        {
          id: 'e15',
          type: 'reading',
          title: 'A week without a phone',
          passage:
            "Last month Zoe, a college student, decided to try something unusual: a week without her smartphone. “At first it was really hard,” she says. “I kept looking for it in my pocket. I missed chatting with my friends, and I never knew what time it was!” But after three days things changed. Zoe started reading paper books again and enjoyed cooking with her roommates in the evenings. She also slept better and felt less tired in class. “I don't want to stop using my phone forever,” she says, “but now I turn it off at ten every night. I really enjoy having some quiet time.”",
          questions: [
            { prompt: 'What was difficult for Zoe at first?', options: ['Sleeping', 'Not chatting with friends', 'Cooking'], answer: 1 },
            { prompt: 'What did she start doing after three days?', options: ['Reading paper books', 'Playing games', 'Going to bed late'], answer: 0 },
            { prompt: 'What does Zoe do now?', options: ["She doesn't use a phone at all.", 'She turns her phone off at night.', 'She uses her phone all night.'], answer: 1 },
          ],
        },
      ],
      summary: [
        'После want, would like, need, decide, hope, plan, forget — to + глагол: I want to buy.',
        'После enjoy, finish, mind, keep, spend time — глагол + -ing: I enjoy playing.',
        'После like, love, hate, start — можно обе формы.',
        "Не говори «I enjoy to play»: только I enjoy playing.",
      ],
    },
    {
      id: 'a2-u10-l2',
      title: 'Whose phone is this?',
      topic: 'Possessive pronouns: mine, yours, whose',
      grammarRef: 'possessives',
      theory: `Ты уже знаешь притяжательные **прилагательные**: my, your, his, her, its, our, their. Они всегда стоят **перед существительным**: my phone, their laptop.

Притяжательные **местоимения** заменяют целую фразу («мой телефон») и стоят **без существительного**:
- my → **mine**, your → **yours**, his → **his**, her → **hers**, our → **ours**, their → **theirs**
- This phone is mine. — Этот телефон мой.
- Is this charger yours? — Это твоя зарядка?

Так мы не повторяем слово: My laptop is old, but hers is new. — Мой ноутбук старый, а её — новый.

**Whose** — «чей?». Вопрос: Whose headphones are these? — Чьи это наушники? Ответ: They're mine. / They're Tom's.

Не путай **whose** и **who's** (= who is): Who's that? — Кто это? Whose bag is that? — Чья это сумка? Звучат одинаково, пишутся по-разному.

**Типичные ошибки:**
- «This is mine phone» — нет: **my phone** или **This phone is mine**.
- «your's», «her's», «our's» — в этих словах **нет апострофа**: yours, hers, ours, theirs.

В русском «мой» одно слово, а в английском две формы: перед существительным — my, без него — mine.`,
      examples: [
        ["Is this tablet yours or your brother's?", 'Это твой планшет или брата?'],
        ["It's not mine — mine has a blue case.", 'Он не мой: у моего синий чехол.'],
        ['Whose headphones are these?', 'Чьи это наушники?'],
        ['Our Wi-Fi is slow, but theirs is really fast.', 'У нас вайфай медленный, а у них очень быстрый.'],
        ['I forgot my charger. Can I use yours?', 'Я забыл зарядку. Можно взять твою?'],
        ['That laptop is hers. Ours is in the car.', 'Этот ноутбук — её. Наш в машине.'],
      ],
      vocab: [
        { word: 'headphones', ipa: '/ˈhedfoʊnz/', translation: 'наушники', example: "I can't hear you — I'm wearing headphones." },
        { word: 'case', ipa: '/keɪs/', translation: 'чехол', example: 'I need a new case for my phone.' },
        { word: 'tablet', ipa: '/ˈtæblət/', translation: 'планшет', example: 'Grandpa reads the news on his tablet.' },
        { word: 'keyboard', ipa: '/ˈkiːbɔːrd/', translation: 'клавиатура', example: 'This keyboard is too small for my hands.' },
        { word: 'mouse', ipa: '/maʊs/', translation: 'мышка (компьютерная)', example: 'My mouse stopped working, so I bought a new one.' },
        { word: 'cable', ipa: '/ˈkeɪbəl/', translation: 'кабель, провод', example: 'Which cable is for the printer?' },
        { word: 'smartwatch', ipa: '/ˈsmɑːrtwɑːtʃ/', translation: 'умные часы', example: 'My smartwatch counts my steps.' },
        { word: 'speaker', ipa: '/ˈspiːkər/', translation: 'колонка', example: "Let's play music on the big speaker." },
        { word: 'printer', ipa: '/ˈprɪntər/', translation: 'принтер', example: 'The printer at school is always broken.' },
        { word: 'mine', ipa: '/maɪn/', translation: 'мой (без существительного)', example: "That umbrella isn't mine." },
        { word: 'whose', ipa: '/huːz/', translation: 'чей', example: 'Whose keys are these?' },
        { word: 'belong to', ipa: '/bɪˈlɔːŋ tə/', translation: 'принадлежать', example: 'Does this cable belong to you?' },
        { word: 'borrow', ipa: '/ˈbɑːroʊ/', translation: 'взять на время, одолжить (у кого-то)', example: 'Can I borrow your headphones for a minute?' },
      ],
      dialogue: {
        title: 'Lost in the meeting room',
        context: 'Офис после совещания. Прия и Том выясняют, чьи вещи остались в переговорной.',
        lines: [
          { speaker: 'Priya', text: 'Tom, whose laptop is this? Someone left it in the meeting room.', translation: 'Том, чей это ноутбук? Кто-то оставил его в переговорной.' },
          { speaker: 'Tom', text: "It's not mine. Mine is on my desk.", translation: 'Не мой. Мой у меня на столе.' },
          { speaker: 'Priya', text: "Maybe it's Kate's? She has a silver laptop.", translation: 'Может, Кейт? У неё серебристый ноутбук.' },
          { speaker: 'Tom', text: 'No, hers is bigger. And this one has a sticker with a cat.', translation: 'Нет, у неё больше. А на этом наклейка с котом.' },
          { speaker: 'Priya', text: 'A cat? Then it belongs to the new designers. Theirs all have stickers.', translation: 'С котом? Тогда это новых дизайнеров. У них на всех наклейки.' },
          { speaker: 'Tom', text: 'And whose headphones are these?', translation: 'А это чьи наушники?' },
          { speaker: 'Priya', text: 'Oh, those are mine! Thanks. I looked for them all morning.', translation: 'Ой, это мои! Спасибо. Я их всё утро искала.' },
          { speaker: 'Tom', text: 'No problem. Can I borrow your charger? I left mine at home.', translation: 'Не за что. Можно взять твою зарядку? Свою я дома оставил.' },
          { speaker: 'Priya', text: 'Sure, here you go.', translation: 'Конечно, держи.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: "This isn't your phone. It's ___.",
          options: ['my', 'mine', 'me'],
          answer: 1,
          explanation: 'После существительного нет — нужно mine.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: "___ jacket is this? — It's Daniel's.",
          options: ["Who's", 'Whose', 'Who'],
          answer: 1,
          explanation: "Whose — «чей». Who's = who is.",
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'We have our tickets, and they have ___.',
          options: ['their', 'theirs', 'they'],
          answer: 1,
          explanation: 'Без существительного: their tickets → theirs.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: "Is this keyboard ___, Anna? — Yes, it's mine.",
          answers: ['yours'],
          hint: 'твоя',
          explanation: 'Без существительного: your → yours, без апострофа.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'Lucy has a new smartwatch. ___ is pink and very small.',
          answers: ['Hers'],
          hint: 'её (часы)',
          explanation: 'Hers заменяет her smartwatch.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: "This isn't our car. ___ is the red one over there.",
          answers: ['Ours'],
          hint: 'наша (машина)',
          explanation: 'Ours заменяет our car.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: "___ that man in the photo? — It's my uncle.",
          answers: ["Who's"],
          hint: 'кто это (= who is)',
          explanation: "Who's = who is: «Кто это?». Whose значит «чей».",
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: 'Excuse me, ___ bag is this?',
          answers: ['whose'],
          hint: 'чья',
          explanation: 'Whose + существительное — «чей?».',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Эти умные часы не мои».',
          answer: "That smartwatch isn't mine.",
          distractors: ['my'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери предложение: «Этот планшет — её, а не мой».',
          answer: 'That tablet is hers, not mine.',
          distractors: ['her'],
        },
        {
          id: 'e11',
          type: 'match',
          prompt: 'Соедини: прилагательное перед существительным → местоимение без него.',
          pairs: [
            ['my', 'mine'],
            ['your', 'yours'],
            ['her', 'hers'],
            ['our', 'ours'],
            ['their', 'theirs'],
          ],
        },
        {
          id: 'e12',
          type: 'listen',
          audio: "Mom, I can't find my smartwatch. Is this one mine? No, wait — mine is black, and this one is white. I think it's Dad's.",
          prompt: 'Whose is the white smartwatch?',
          options: ["The speaker's", "Mom's", "Dad's"],
          answer: 2,
        },
        {
          id: 'e13',
          type: 'dictation',
          audio: 'Is this charger yours or mine?',
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: 'Excuse me, whose phone is ringing?',
          translation: 'Простите, чей это телефон звонит?',
        },
        {
          id: 'e15',
          type: 'reading',
          title: 'Lost and found',
          passage:
            "LOST AND FOUND — Riverside Library. This week visitors left these things in the library: a pair of black headphones, a blue tablet case, a phone charger and a smartwatch with a green strap. If one of these things is yours, please come to the front desk. You need to describe it. For example, if you say the smartwatch is yours, tell us what picture is on the screen. Last month a man said a laptop was his, but it wasn't — so now we always check! We keep things for one month. After that, we give them to a charity shop.",
          questions: [
            { prompt: 'Where are the lost things?', options: ['At a school', 'At a library', 'At a café'], answer: 1 },
            { prompt: 'What do you need to do to get your thing back?', options: ['Pay some money', 'Describe it', 'Bring a photo of it'], answer: 1 },
            { prompt: 'What happens after one month?', options: ['The things go to a charity shop.', 'The library sells them.', 'The police take them.'], answer: 0 },
          ],
        },
      ],
      summary: [
        'my, your, her, our, their — перед существительным: my phone.',
        "mine, yours, his, hers, ours, theirs — без существительного: It's mine.",
        "Whose? — «чей?»; who's = who is.",
        'В yours, hers, ours, theirs нет апострофа.',
      ],
    },
    {
      id: 'a2-u10-l3',
      title: 'Texts, calls and posts',
      topic: 'Phones, messages and the internet',
      grammarRef: 'gerund-infinitive',
      theory: `В этом уроке — живые фразы про телефон и интернет, а заодно повторяем глаголы с to и -ing.

**Звонки и сообщения:**
- **text** someone — написать кому-то сообщение: Text me later.
- **call** someone **back** — перезвонить: Can I call you back in five minutes?
- **reply to** a message — ответить на сообщение. Обрати внимание на **to**: reply to Anna.
- leave a **voice message** — оставить голосовое сообщение.

**Проблемы:**
- My battery is low / dead. — Телефон садится / сел.
- There's no signal here. — Здесь нет связи.
- The Wi-Fi isn't working. — Вайфай не работает.

**Соцсети:** **post** a photo — выложить фото; **share** a link — поделиться ссылкой; **follow** someone — подписаться на кого-то.

**Повтори глаголы:** I forgot to reply. I need to charge my phone. I don't mind waiting. Stop scrolling and go to sleep!

**Типичная ошибка:** «Call to me» или «Text to me». После call и text предлог не нужен: **call your mom**, **text me**. А вот после reply предлог обязателен: **reply to** my message (не «reply my message»).`,
      examples: [
        ['Text me later, OK?', 'Напиши мне попозже, ладно?'],
        ['Sorry, I forgot to reply to your message.', 'Прости, забыл ответить на твоё сообщение.'],
        ['My battery is almost dead. Can I call you back?', 'Телефон почти сел. Можно я тебе перезвоню?'],
        ["There's no signal in the mountains.", 'В горах нет связи.'],
        ['She posted a photo of her new puppy.', 'Она выложила фото своего нового щенка.'],
        ['Stop scrolling and go to sleep!', 'Хватит листать ленту, ложись спать!'],
        ['Do you mind sharing the link with me?', 'Скинешь мне ссылку?'],
      ],
      vocab: [
        { word: 'text', ipa: '/tekst/', translation: 'написать сообщение', example: "Text me when you're free." },
        { word: 'call back', ipa: '/ˌkɔːl ˈbæk/', translation: 'перезвонить', example: "I'm driving. I'll call you back later." },
        { word: 'reply', ipa: '/rɪˈplaɪ/', translation: 'ответить (на сообщение, письмо)', example: 'He never replies to my emails.' },
        { word: 'voice message', ipa: '/ˈvɔɪs ˌmesɪdʒ/', translation: 'голосовое сообщение', example: 'She left me a long voice message.' },
        { word: 'battery', ipa: '/ˈbætəri/', translation: 'батарея, аккумулятор', example: 'My phone battery lasts all day.' },
        { word: 'signal', ipa: '/ˈsɪɡnəl/', translation: 'сигнал, связь', example: "There's no signal in the basement." },
        { word: 'charge', ipa: '/tʃɑːrdʒ/', translation: 'заряжать', example: 'I need to charge my phone.' },
        { word: 'post', ipa: '/poʊst/', translation: 'выложить (в соцсети)', example: 'Mia posted a video from the concert.' },
        { word: 'share', ipa: '/ʃer/', translation: 'поделиться', example: 'Can you share the photos with me?' },
        { word: 'follow', ipa: '/ˈfɑːloʊ/', translation: 'подписаться (на кого-то)', example: 'I follow a lot of cooking blogs.' },
        { word: 'scroll', ipa: '/skroʊl/', translation: 'листать, прокручивать', example: 'I scrolled through the news for an hour.' },
        { word: 'notification', ipa: '/ˌnoʊtəfəˈkeɪʃən/', translation: 'уведомление', example: 'Turn off notifications when you study.' },
        { word: 'online', ipa: '/ˌɑːnˈlaɪn/', translation: 'в сети, онлайн', example: 'Are you online right now?' },
      ],
      dialogue: {
        title: 'Where are you?',
        context: 'Друзья ждут Алекса в кафе. Мира пишет ему в мессенджере.',
        lines: [
          { speaker: 'Mira', text: "Hi! Are you coming to the café? We're all here.", translation: 'Привет! Ты придёшь в кафе? Мы все уже здесь.' },
          { speaker: 'Alex', text: "Sorry, I'm late! My phone died and I didn't see your messages.", translation: 'Прости, опаздываю! Телефон сел, и я не видел твоих сообщений.' },
          { speaker: 'Mira', text: 'We tried to call you three times!', translation: 'Мы тебе три раза звонили!' },
          { speaker: 'Alex', text: "I know. I'm charging it now at the bus station.", translation: 'Знаю. Сейчас заряжаю его на автовокзале.' },
          { speaker: 'Mira', text: 'OK. Should we order something for you?', translation: 'Ладно. Заказать тебе что-нибудь?' },
          { speaker: 'Alex', text: "Yes, please! A hot chocolate. I'll be there in ten minutes.", translation: 'Да, пожалуйста! Горячий шоколад. Буду минут через десять.' },
          { speaker: 'Mira', text: "Great. Text me when you're near — the café is hard to find.", translation: 'Отлично. Напиши, когда будешь рядом, — кафе трудно найти.' },
          { speaker: 'Alex', text: 'Can you share the location with me?', translation: 'Можешь скинуть мне геолокацию?' },
          { speaker: 'Mira', text: 'Sure, sending it now.', translation: 'Конечно, уже отправляю.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'match',
          prompt: 'Соедини фразу с переводом.',
          pairs: [
            ['text someone', 'написать кому-то сообщение'],
            ['call back', 'перезвонить'],
            ['post a photo', 'выложить фото'],
            ['share a link', 'поделиться ссылкой'],
            ['no signal', 'нет связи'],
            ['the battery is dead', 'телефон сел'],
          ],
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: "Sorry, I can't talk now. I'll call you ___ later.",
          options: ['back', 'again to', 'to'],
          answer: 0,
          explanation: 'Call someone back — перезвонить.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Какое предложение правильное?',
          options: ['Call to me tomorrow.', 'Call me tomorrow.', 'Call at me tomorrow.'],
          answer: 1,
          explanation: 'После call предлог не нужен: call me.',
        },
        {
          id: 'e4',
          type: 'choice',
          prompt: "My phone is at two percent. The battery is almost ___.",
          options: ['dead', 'death', 'die'],
          answer: 0,
          explanation: 'The battery is dead — телефон сел. Dead — прилагательное.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'He never replies ___ my messages!',
          answers: ['to'],
          hint: 'предлог',
          explanation: 'Reply to — отвечать на что-то, с предлогом to.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: "I forgot ___ my phone last night, and now it's dead.",
          answers: ['to charge'],
          hint: 'charge',
          explanation: 'Forget to do — забыть что-то сделать.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'Stop ___ through videos and do your homework!',
          answers: ['scrolling'],
          hint: 'scroll',
          explanation: 'Stop + -ing — перестать что-то делать.',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: "There's no ___ in this tunnel, so I can't call you.",
          answers: ['signal'],
          hint: 'сигнал, связь',
          explanation: 'No signal — нет связи.',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Можешь поделиться со мной ссылкой?»',
          answer: 'Can you share the link with me?',
          distractors: ['to'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери предложение: «Я напишу тебе после урока».',
          answer: "I'll text you after the lesson.",
          distractors: ['to'],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: 'Hi, this is a message for Daria. Your order is ready. You can pick it up at our shop on Park Road from ten to six. If you have any questions, please reply to this message. Thank you!',
          prompt: 'What should Daria do if she has questions?',
          options: ['Call the shop', 'Reply to the message', 'Visit the website'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'Sorry, I forgot to reply to your message.',
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: 'My battery is dead. Can I call you back?',
          translation: 'У меня сел телефон. Можно я перезвоню?',
        },
        {
          id: 'e14',
          type: 'reading',
          title: 'Phone rules in our family',
          passage:
            "In the Brooks family, phones are a big topic. Mom, Dad and their two teenagers, Max and Lily, all love being online. But last year they noticed a problem: nobody talked at dinner. Everyone just scrolled through their phones. So they decided to make some rules. Now there are no phones at the table. Notifications are off after nine in the evening, and everyone charges their phone in the kitchen, not in the bedroom. “At first I hated it,” says Lily. “But now I enjoy talking to my parents more.” Max agrees, but he has one complaint: “Dad still checks the football scores at dinner!”",
          questions: [
            { prompt: 'Why did the family make rules?', options: ['Phones were too expensive.', 'Nobody talked at dinner.', 'The kids had bad grades.'], answer: 1 },
            { prompt: 'Where do they charge their phones now?', options: ['In the bedroom', 'In the kitchen', 'In the car'], answer: 1 },
            { prompt: 'Who still breaks a rule?', options: ['Max', 'Lily', 'Dad'], answer: 2 },
          ],
        },
      ],
      summary: [
        'Text me, call me back — после call и text без предлога.',
        'Reply to a message — с предлогом to.',
        "The battery is dead, there's no signal — так описываем проблемы с телефоном.",
        'Повтори: forget to, need to; stop, mind, enjoy + -ing.',
      ],
    },
  ],
};

export default unit;
