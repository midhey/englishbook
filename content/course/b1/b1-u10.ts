import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'b1-u10',
  title: 'News and messages. Новости и сообщения',
  description: 'Учимся пересказывать чужие слова и вопросы, различать say и tell и понимать язык новостей.',
  lessons: [
    {
      id: 'b1-u10-l1',
      title: 'She said she was busy: reported statements',
      topic: 'Косвенная речь: утверждения',
      grammarRef: 'reported-speech',
      theory:
        'Когда мы пересказываем чужие слова, по-русски время глагола обычно не меняется: «Она сказала, что **устала**». В английском после **said** (в прошедшем времени) глагол чаще всего «сдвигается» на шаг в прошлое.\n\n' +
        '- am / is → **was**, are → **were**\n' +
        '- Present Simple → Past Simple: "I **work** here." → He said he **worked** there.\n' +
        '- Present Continuous → Past Continuous: "I\'m **leaving**." → She said she **was leaving**.\n' +
        '- will → **would**, can → **could**\n' +
        '- Present Perfect и Past Simple → **had** + 3-я форма: "I\'ve **lost** my keys." → He said he **had lost** his keys.\n\n' +
        'Вместе со временем меняются **местоимения** и слова **времени и места**, если пересказываем позже и в другом месте:\n\n' +
        '- today → that day, tomorrow → the next day, yesterday → the day before\n' +
        '- now → then, here → there, this → that\n\n' +
        'Слово **that** после said можно опустить: She said (that) she was tired.\n\n' +
        '**Когда сдвигать не нужно:** если глагол-рассказчик в настоящем (She **says** she is tired) или если сказанное по-прежнему правда (He said he **lives** in Kazan — он и сейчас там живёт). Но в рассказе о прошлом сдвиг — самый надёжный вариант.\n\n' +
        '**Типичная ошибка:** переносить русское время напрямую: «Yesterday he said he will come». Если рассказ о вчерашнем, нужно **would come**.',
      examples: [
        ['"I\'m tired," Anna said. → Anna said she was tired.', '«Я устала», — сказала Анна. → Анна сказала, что устала.'],
        ['"I work from home." → He said he worked from home.', '«Я работаю из дома». → Он сказал, что работает из дома.'],
        ['"We\'re moving to Kazan." → They said they were moving to Kazan.', '«Мы переезжаем в Казань». → Они сказали, что переезжают в Казань.'],
        ['"I\'ll call you tomorrow." → She said she would call me the next day.', '«Я позвоню тебе завтра». → Она сказала, что позвонит мне на следующий день.'],
        ['"I can\'t come tonight." → Max said he couldn\'t come that night.', '«Я не смогу прийти сегодня вечером». → Макс сказал, что не сможет прийти в тот вечер.'],
        ['"I\'ve lost my keys." → He said he had lost his keys.', '«Я потерял ключи». → Он сказал, что потерял ключи.'],
      ],
      vocab: [
        { word: 'message', ipa: '/ˈmesɪdʒ/', translation: 'сообщение', example: 'Can I leave a message for Ms. Grant?' },
        { word: 'voicemail', ipa: '/ˈvɔɪsmeɪl/', translation: 'голосовая почта', example: 'He left me a long voicemail.' },
        { word: 'mention', ipa: '/ˈmenʃən/', translation: 'упомянуть', example: 'She mentioned that she had a new job.' },
        { word: 'explain', ipa: '/ɪkˈspleɪn/', translation: 'объяснять', example: 'He explained that the bus was late.' },
        { word: 'promise', ipa: '/ˈprɑːmɪs/', translation: 'обещать', example: 'They promised they would help us.' },
        { word: 'admit', ipa: '/ədˈmɪt/', translation: 'признать, признаться', example: 'She admitted that she was wrong.' },
        { word: 'complain', ipa: '/kəmˈpleɪn/', translation: 'жаловаться', example: 'Our neighbors complained about the noise.' },
        { word: 'reply', ipa: '/rɪˈplaɪ/', translation: 'ответить (на письмо, сообщение)', example: "I texted him, but he didn't reply." },
        { word: 'pass on', ipa: '/ˌpæs ˈɑːn/', translation: 'передать (сообщение)', example: "I'll pass on your message." },
        { word: 'apparently', ipa: '/əˈperəntli/', translation: 'судя по всему, говорят', example: 'Apparently, the café is closed today.' },
        { word: 'text', ipa: '/tekst/', translation: 'написать сообщение (в телефоне)', example: 'Text me when you get home.' },
        { word: 'call back', ipa: '/ˌkɑːl ˈbæk/', translation: 'перезвонить', example: 'Can you call me back in ten minutes?' },
      ],
      dialogue: {
        title: 'Any messages?',
        context: 'Лео возвращается домой, и соседка по квартире Кейт передаёт ему, кто звонил.',
        lines: [
          { speaker: 'Leo', text: 'Did anyone call while I was out?', translation: 'Кто-нибудь звонил, пока меня не было?' },
          { speaker: 'Kate', text: 'Yes, your sister. She said she was in town for the weekend.', translation: 'Да, твоя сестра. Сказала, что приехала в город на выходные.' },
          { speaker: 'Leo', text: 'Really? Did she mention where she was staying?', translation: 'Правда? Она не говорила, где остановилась?' },
          { speaker: 'Kate', text: 'She said she was staying at a hotel near the station.', translation: 'Сказала, что живёт в гостинице у вокзала.' },
          { speaker: 'Leo', text: 'Anything else?', translation: 'Что-нибудь ещё?' },
          { speaker: 'Kate', text: "She said she would call you back in the evening. And she said she couldn't wait for the family dinner on Saturday.", translation: 'Сказала, что перезвонит вечером. И что ждёт не дождётся семейного ужина в субботу.' },
          { speaker: 'Leo', text: "Dinner? Nobody told me about any dinner!", translation: 'Ужин? Мне никто ни про какой ужин не говорил!' },
          { speaker: 'Kate', text: 'Apparently, your mom is cooking. Your sister said everyone was coming.', translation: 'Судя по всему, готовит твоя мама. Сестра сказала, что придут все.' },
          { speaker: 'Leo', text: 'Oh no. Yesterday I told my boss I could work on Saturday.', translation: 'Ой нет. Вчера я сказал начальнику, что смогу поработать в субботу.' },
          { speaker: 'Kate', text: 'Then text him and explain. He will understand.', translation: 'Тогда напиши ему и объясни. Он поймёт.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'At lunch yesterday, Lily said she ___ hungry.',
          options: ['is', 'was', 'has been'],
          answer: 1,
          explanation: 'Пересказываем вчерашние слова: am → was. Голод был вчера, а не сейчас.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'Last week Mark said he ___ help me the next day.',
          options: ['will', 'would', 'can'],
          answer: 1,
          explanation: 'Will после said сдвигается в would. The next day показывает, что всё уже в прошлом.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: '"We\'re watching a movie." → When I called yesterday, they said they ___ a movie.',
          options: ['are watching', 'were watching', 'watch'],
          answer: 1,
          explanation: 'Present Continuous сдвигается в Past Continuous: were watching.',
        },
        {
          id: 'e4', type: 'choice',
          prompt: '"I\'ve finished the report." → On Monday, Dan said he ___ the report.',
          options: ['had finished', 'has finished', 'finishes'],
          answer: 0,
          explanation: 'Present Perfect в пересказе о прошлом становится had + 3-я форма: had finished.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: '"I can\'t find my wallet." → Yesterday Ella said she ___ find her wallet.',
          answers: ["couldn't"],
          hint: "can't → ?",
          explanation: "Can't в косвенной речи о прошлом становится couldn't.",
        },
        {
          id: 'e6', type: 'gap',
          prompt: '"I live in Riga." → Ivan told us that at that time he ___ in Riga.',
          answers: ['lived', 'was living'],
          hint: 'live',
          explanation: 'Present Simple сдвигается в Past Simple: lived. Was living тоже подходит: речь о временном периоде.',
        },
        {
          id: 'e7', type: 'gap',
          prompt: '"I\'ll call you tomorrow." → Last Friday she said she would call me the ___ day.',
          answers: ['next', 'following'],
          hint: 'tomorrow → ?',
          explanation: 'Tomorrow в пересказе становится the next day (или the following day).',
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Том сказал, что не сможет прийти на вечеринку».',
          answer: "Tom said that he couldn't come to the party.",
          distractors: ["can't"],
        },
        {
          id: 'e9', type: 'order',
          prompt: 'Собери: «Начальница сказала мне, что всё объяснит».',
          answer: 'My boss told me she would explain everything.',
          distractors: ['will'],
        },
        {
          id: 'e10', type: 'match',
          prompt: 'Что во что превращается в косвенной речи?',
          pairs: [
            ['am', 'was'],
            ['will', 'would'],
            ['can', 'could'],
            ['tomorrow', 'the next day'],
            ['here', 'there'],
            ['now', 'then'],
          ],
        },
        {
          id: 'e11', type: 'listen',
          audio: 'Nick called. He said his train was late and he would be home at nine.',
          prompt: 'Что передал Ник?',
          options: ['Поезд опаздывает, он будет дома в девять', 'Он уже дома и ждёт ужин', 'Он сегодня не приедет'],
          answer: 0,
        },
        {
          id: 'e12', type: 'dictation',
          audio: 'She said she was waiting outside.',
        },
        {
          id: 'e13', type: 'speak',
          phrase: 'He promised he would call me back.',
          translation: 'Он пообещал, что перезвонит мне.',
        },
      ],
      summary: [
        'После said время сдвигается на шаг в прошлое: is → was, work → worked, will → would, can → could.',
        'Меняются местоимения и слова времени: tomorrow → the next day, here → there, now → then.',
        'That после said можно опустить.',
        'Если факт всё ещё верен или глагол-рассказчик в настоящем (says), сдвиг не обязателен.',
      ],
    },
    {
      id: 'b1-u10-l2',
      title: 'Say or tell? Reported questions',
      topic: 'say / tell, косвенные вопросы',
      grammarRef: 'reported-speech',
      theory:
        '**Say или tell?** Оба значат «сказать», но ведут себя по-разному.\n\n' +
        '- **say** + что сказали: She **said** (that) she was busy. Если хочешь назвать слушателя, нужен to: She said **to me**…\n' +
        '- **tell** + кому + что: She **told me** (that) she was busy. После tell слушатель обязателен: не «She told that…».\n\n' +
        'Устойчивые сочетания: **tell** the truth, **tell** a lie, **tell** a joke, **tell** a story; **say** hello, **say** goodbye, **say** sorry.\n\n' +
        '**Просьбы и приказы:** tell / ask + кого + **to** + глагол.\n\n' +
        '- "Wait here." → He **told us to wait** there.\n' +
        '- "Please don\'t be late." → She **asked me not to be** late.\n\n' +
        '**Косвенные вопросы.** Пересказывая вопрос, мы превращаем его в обычное утвердительное предложение: сначала подлежащее, потом глагол, **без do / does / did**, и без вопросительного знака.\n\n' +
        '- "Where **do you live**?" → She asked me where **I lived**.\n' +
        '- "What **are you doing**?" → He asked what **I was doing**.\n\n' +
        'Если в вопросе нет вопросительного слова (ответ «да / нет»), добавляем **if** или **whether** («ли»):\n\n' +
        '- "**Are you** hungry?" → He asked **if I was** hungry.\n\n' +
        '**Типичная ошибка:** оставить вопросительный порядок слов, как в русском, где он не меняется: «She asked me where did I live». Правильно: **She asked me where I lived.**',
      examples: [
        ['She told me that the meeting was canceled.', 'Она сказала мне, что встречу отменили.'],
        ['He said goodbye and left.', 'Он попрощался и ушёл.'],
        ['The teacher told us to open our books.', 'Учитель велел нам открыть учебники.'],
        ['"Where do you work?" → She asked me where I worked.', '«Где ты работаешь?» → Она спросила, где я работаю.'],
        ['"Are you free on Friday?" → He asked if I was free on Friday.', '«Ты свободен в пятницу?» → Он спросил, свободен ли я в пятницу.'],
        ['"Can you help me?" → Anna asked whether I could help her.', '«Ты можешь мне помочь?» → Анна спросила, могу ли я ей помочь.'],
        ['My mom asked me not to tell anyone.', 'Мама попросила меня никому не рассказывать.'],
      ],
      vocab: [
        { word: 'whether', ipa: '/ˈweðər/', translation: 'ли (в косвенном вопросе)', example: 'I asked whether the shop was open.' },
        { word: 'wonder', ipa: '/ˈwʌndər/', translation: 'интересоваться, задаваться вопросом', example: 'I wonder what she meant.' },
        { word: 'warn', ipa: '/wɔːrn/', translation: 'предупреждать', example: 'He warned us that the road was icy.' },
        { word: 'remind', ipa: '/rɪˈmaɪnd/', translation: 'напоминать', example: 'Remind me to buy bread.' },
        { word: 'gossip', ipa: '/ˈɡɑːsɪp/', translation: 'сплетни; сплетничать', example: "Don't listen to office gossip." },
        { word: 'secret', ipa: '/ˈsiːkrət/', translation: 'секрет, тайна', example: 'Can you keep a secret?' },
        { word: 'truth', ipa: '/truːθ/', translation: 'правда', example: 'Just tell me the truth.' },
        { word: 'lie', ipa: '/laɪ/', translation: 'ложь; лгать', example: 'He told a lie, and everybody knew it.' },
        { word: 'joke', ipa: '/dʒoʊk/', translation: 'шутка, анекдот', example: 'She told a funny joke at dinner.' },
        { word: 'rumor', ipa: '/ˈruːmər/', translation: 'слух', example: "There's a rumor that the boss is leaving." },
        { word: 'chat', ipa: '/tʃæt/', translation: 'болтать; беседа', example: 'We had a quick chat after class.' },
      ],
      dialogue: {
        title: 'What did Rita say?',
        context: 'Мия встретила на вечеринке бывшую коллегу Сэма и пересказывает ему разговор.',
        lines: [
          { speaker: 'Sam', text: 'You met Rita at the party? What did she say?', translation: 'Ты встретила Риту на вечеринке? Что она сказала?' },
          { speaker: 'Mia', text: 'She asked me how you were and whether you still worked at the bank.', translation: 'Спросила, как у тебя дела и работаешь ли ты ещё в банке.' },
          { speaker: 'Sam', text: 'And what did you tell her?', translation: 'А ты ей что сказала?' },
          { speaker: 'Mia', text: 'I told her the truth: that you had a new job.', translation: 'Сказала правду: что у тебя новая работа.' },
          { speaker: 'Sam', text: 'Did she say anything about the old office?', translation: 'Она что-нибудь говорила о старом офисе?' },
          { speaker: 'Mia', text: 'She said there was a rumor about a new manager. Then she asked me not to tell anyone.', translation: 'Сказала, что ходит слух о новом начальнике. А потом попросила меня никому не рассказывать.' },
          { speaker: 'Sam', text: "And now you're telling me!", translation: 'И вот ты рассказываешь мне!' },
          { speaker: 'Mia', text: 'Well, she also warned me it was just gossip.', translation: 'Ну, она ещё и предупредила, что это просто сплетни.' },
          { speaker: 'Sam', text: 'Typical Rita. She always wants to know what everyone is doing.', translation: 'Типичная Рита. Ей всегда надо знать, кто чем занят.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'She ___ me that the meeting was canceled.',
          options: ['said', 'told', 'asked'],
          answer: 1,
          explanation: 'После глагола стоит слушатель (me), значит нужен told. Said me — ошибка, а asked не сочетается с that.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'He ___ that he was too tired to go out.',
          options: ['said', 'told', 'asked'],
          answer: 0,
          explanation: 'Слушатель не назван, поэтому said. Told требует объекта: told me, told us.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: '"Where do you work?" → She asked me where ___.',
          options: ['I worked', 'did I work', 'do I work'],
          answer: 0,
          explanation: 'В косвенном вопросе прямой порядок слов и без do / did: where I worked.',
        },
        {
          id: 'e4', type: 'choice',
          prompt: '"Are you coming?" → He asked ___ I was coming.',
          options: ['that', 'if', 'what'],
          answer: 1,
          explanation: 'Вопрос без вопросительного слова (да / нет) пересказываем с if или whether.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: "Please ___ me the truth. I won't be angry.",
          answers: ['tell'],
          hint: 'сказать (кому-то)',
          explanation: 'Tell the truth — устойчивое сочетание, и после tell идёт слушатель: tell me.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: '"Is the pharmacy open?" → I asked ___ the pharmacy was open.',
          answers: ['if', 'whether'],
          hint: 'ли',
          explanation: 'Вопрос «да / нет» в косвенной речи вводится словом if или whether.',
        },
        {
          id: 'e7', type: 'gap',
          prompt: '"Please close the window." → Mom asked me ___ close the window.',
          answers: ['to'],
          hint: 'просьба',
          explanation: 'Просьба в косвенной речи: ask someone to do something.',
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Она спросила меня, где я живу».',
          answer: 'She asked me where I lived.',
          distractors: ['did'],
        },
        {
          id: 'e9', type: 'order',
          prompt: 'Собери: «Он велел нам не опаздывать».',
          answer: 'He told us not to be late.',
          distractors: ["don't"],
        },
        {
          id: 'e10', type: 'match',
          prompt: 'Соедини выражение и перевод.',
          pairs: [
            ['tell a lie', 'соврать'],
            ['tell a joke', 'рассказать анекдот'],
            ['keep a secret', 'хранить тайну'],
            ['spread a rumor', 'распускать слух'],
            ['say goodbye', 'попрощаться'],
          ],
        },
        {
          id: 'e11', type: 'listen',
          audio: 'The receptionist asked me if I had an appointment and told me to wait by the window.',
          prompt: 'Что попросили сделать говорящего?',
          options: ['Подождать у окна', 'Записаться на приём', 'Открыть окно'],
          answer: 0,
        },
        {
          id: 'e12', type: 'dictation',
          audio: 'He asked me why I was so quiet.',
        },
        {
          id: 'e13', type: 'speak',
          phrase: 'She told me not to worry about it.',
          translation: 'Она сказала мне не беспокоиться об этом.',
        },
      ],
      summary: [
        'Say something (to someone), tell someone something: She told me… / She said…',
        'Просьба: tell / ask someone (not) to do: He told us to wait.',
        'Косвенный вопрос — прямой порядок слов без do / did: She asked where I lived.',
        'Вопрос «да / нет» пересказываем через if / whether: He asked if I was hungry.',
      ],
    },
    {
      id: 'b1-u10-l3',
      title: 'News and media',
      topic: 'Новости и медиа',
      grammarRef: 'reported-speech',
      theory:
        'Новости — это почти всегда пересказ чужих слов, поэтому косвенная речь там на каждом шагу. Кроме say и tell, журналисты используют более точные глаголы:\n\n' +
        '- **announce** — объявить официально: The mayor **announced** that the bridge would reopen in May.\n' +
        '- **explain** — объяснить: She **explained** that the delay was due to snow.\n' +
        '- **claim** — утверждать (без доказательств): He **claimed** that he was innocent.\n' +
        '- **report** — сообщить: Witnesses **reported** that the fire started at night.\n' +
        '- **according to** — по словам, по данным: **According to** the police, nobody was hurt.\n\n' +
        'Все эти глаголы, как и said, обычно сдвигают время на шаг в прошлое. Но если новость всё ещё актуальна, журналист может оставить настоящее: The minister said that prices **are** rising.\n\n' +
        '**Как читать заголовки.** Заголовки экономят место, поэтому:\n\n' +
        '- Present Simple означает уже случившееся: "Storm **hits** coast" — шторм обрушился на побережье.\n' +
        '- to + глагол означает будущее: "President **to visit** Brazil" — президент посетит Бразилию.\n' +
        '- Артикли и глагол to be часто пропускают: "Three **injured** in crash" — трое пострадали в аварии.\n\n' +
        '**Типичная ошибка:** читать заголовок с to как цель («чтобы посетить»). В заголовке это просто будущее время.',
      examples: [
        ['The mayor announced that the bridge would reopen in May.', 'Мэр объявила, что мост откроют снова в мае.'],
        ['According to the police, nobody was hurt.', 'По данным полиции, никто не пострадал.'],
        ['The company claimed that its product was completely safe.', 'Компания заявила, что её продукт полностью безопасен.'],
        ['"Storm hits coast"', '«Шторм обрушился на побережье»'],
        ['"President to visit Brazil"', '«Президент посетит Бразилию»'],
        ['I never share news from an unknown source.', 'Я никогда не делюсь новостями из неизвестного источника.'],
      ],
      vocab: [
        { word: 'headline', ipa: '/ˈhedlaɪn/', translation: 'заголовок', example: 'I only had time to read the headlines.' },
        { word: 'article', ipa: '/ˈɑːrtɪkəl/', translation: 'статья', example: 'She wrote an article about local farmers.' },
        { word: 'journalist', ipa: '/ˈdʒɜːrnəlɪst/', translation: 'журналист', example: 'The journalist interviewed three witnesses.' },
        { word: 'source', ipa: '/sɔːrs/', translation: 'источник', example: 'Always check the source of the story.' },
        { word: 'fake news', ipa: '/ˌfeɪk ˈnuːz/', translation: 'фейковые новости, фейк', example: 'That photo turned out to be fake news.' },
        { word: 'breaking news', ipa: '/ˌbreɪkɪŋ ˈnuːz/', translation: 'срочные новости', example: 'The show stopped for breaking news.' },
        { word: 'update', ipa: '/ˈʌpdeɪt/', translation: 'свежие данные, обновление', example: "We'll bring you an update in an hour." },
        { word: 'viewer', ipa: '/ˈvjuːər/', translation: 'зритель', example: 'Millions of viewers watched the final.' },
        { word: 'podcast', ipa: '/ˈpɑːdkæst/', translation: 'подкаст', example: 'I listen to a news podcast every morning.' },
        { word: 'announce', ipa: '/əˈnaʊns/', translation: 'объявлять', example: 'The airline announced a new route.' },
        { word: 'official', ipa: '/əˈfɪʃəl/', translation: 'официальный; должностное лицо', example: 'An official said the airport was open.' },
        { word: 'social media', ipa: '/ˌsoʊʃəl ˈmiːdiə/', translation: 'соцсети', example: 'The video spread quickly on social media.' },
        { word: 'according to', ipa: '/əˈkɔːrdɪŋ tuː/', translation: 'по словам, по данным', example: 'According to the forecast, it will snow.' },
      ],
      dialogue: {
        title: 'Is it real?',
        context: 'Джош увидел новость в соцсетях и обсуждает её с Аней.',
        lines: [
          { speaker: 'Josh', text: 'Have you seen this headline? "City to close Main Street to cars."', translation: 'Видела заголовок? «Город закроет Главную улицу для машин».' },
          { speaker: 'Anya', text: 'Yes, the mayor announced it this morning. She said the street would become a park in summer.', translation: 'Да, мэр объявила об этом утром. Сказала, что летом улица станет парком.' },
          { speaker: 'Josh', text: 'Is it real, or is it fake news? I saw it on social media.', translation: 'Это правда или фейк? Я увидел это в соцсетях.' },
          { speaker: 'Anya', text: "It's real. A journalist from the local paper wrote an article, and she named all her sources.", translation: 'Правда. Журналистка местной газеты написала статью и указала все источники.' },
          { speaker: 'Josh', text: 'What did the article say about buses?', translation: 'А что в статье про автобусы?' },
          { speaker: 'Anya', text: 'According to the article, buses will still use the street.', translation: 'Если верить статье, автобусы там по-прежнему будут ездить.' },
          { speaker: 'Josh', text: 'Good. Did they say when it would start?', translation: 'Хорошо. А сказали, когда это начнётся?' },
          { speaker: 'Anya', text: 'The mayor told reporters that they would test the idea in June.', translation: 'Мэр сказала журналистам, что идею опробуют в июне.' },
          { speaker: 'Josh', text: "Let's wait for updates, then.", translation: 'Тогда ждём новостей.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'reading',
          title: 'Library starts lending tools',
          passage:
            "Residents of Millbrook can now borrow more than books. Last Monday, the town library announced that it would lend drills, ladders and sewing machines to anyone with a library card.\n\n" +
            "The idea came from a local resident, Grace Okafor. \"I needed a drill for ten minutes, and I didn't want to buy one,\" she told our reporter. \"I asked the librarians if they could help, and they said they would think about it.\"\n\n" +
            "According to the head librarian, Peter Haines, the project cost very little. He explained that most of the tools were gifts from local people. \"Some of them sat in garages for years,\" he said.\n\n" +
            "Not everyone is happy, however. The owner of a hardware store on Main Street claimed that the library was taking his customers. But Mr. Haines said the library only had a few tools and that people would still buy their own.\n\n" +
            "So far, the tools are very popular. The library says the ladders are almost never on the shelf, so it is planning to buy two more next month.",
          questions: [
            {
              prompt: 'What can people borrow from the library now?',
              options: ['Tools such as drills and ladders', 'Only books and magazines', 'Cars and bikes'],
              answer: 0,
            },
            {
              prompt: 'Whose idea was the project?',
              options: ["A librarian's", "A local resident's", "A store owner's"],
              answer: 1,
            },
            {
              prompt: 'Who is not happy about the project?',
              options: ['Grace Okafor', 'The owner of a hardware store', 'The head librarian'],
              answer: 1,
            },
            {
              prompt: 'What is the library planning to do?',
              options: ['Buy more ladders', 'Stop lending tools', 'Open a hardware store'],
              answer: 0,
            },
          ],
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'Headline: "Prime Minister to visit Japan". What does it mean?',
          options: ['Премьер-министр посетит Японию', 'Премьер-министр посетил Японию', 'Премьер-министр сейчас в Японии'],
          answer: 0,
          explanation: 'To + глагол в заголовке означает будущее событие.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'Headline: "Storm hits coast". What happened?',
          options: ['Шторм уже обрушился на побережье', 'Шторм ожидается на следующей неделе', 'Шторма не будет'],
          answer: 0,
          explanation: 'Present Simple в заголовке рассказывает о том, что уже случилось.',
        },
        {
          id: 'e4', type: 'choice',
          prompt: 'The minister ___ that the new bridge would open in May.',
          options: ['announced', 'told', 'spoke'],
          answer: 0,
          explanation: 'Announce + that. Told требует слушателя (told us), а spoke не сочетается с that.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: '___ to the weather service, it will rain all weekend.',
          answers: ['According'],
          hint: 'по данным',
          explanation: 'According to + источник: according to the weather service.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'Last year the mayor said the museum ___ be free the following summer.',
          answers: ['would'],
          hint: 'will → ?',
          explanation: 'Пересказ о прошлом: will → would.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Репортёр сказал, что пожар под контролем».',
          answer: 'The reporter said the fire was under control.',
          distractors: ['told'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Не делись новостями из неизвестных источников».',
          answer: "Don't share news from unknown sources.",
          distractors: ['say'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['headline', 'заголовок'],
            ['source', 'источник'],
            ['viewer', 'зритель'],
            ['breaking news', 'срочные новости'],
            ['update', 'свежие данные'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'And now the weather. Forecasters say that tomorrow will be sunny in the morning, but it will rain in the evening.',
          prompt: 'Какая погода будет завтра вечером?',
          options: ['Дождь', 'Солнце', 'Снег'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'The police said nobody was hurt.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'According to the news, the roads are closed.',
          translation: 'Судя по новостям, дороги перекрыты.',
        },
      ],
      summary: [
        'В новостях: announce, explain, claim, report + that; according to + источник.',
        'После них время обычно сдвигается, но актуальный факт можно оставить в настоящем.',
        'Заголовок: hits = уже случилось, to visit = будет, артикли и to be пропущены.',
      ],
    },
  ],
};

export default unit;
