import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'b1-u12',
  title: 'Work and study. Работа и учёба',
  description: 'Говорим о старых привычках и новых условиях, оцениваем учёбу через so, such, too, enough и готовимся к собеседованию с фразовыми глаголами.',
  lessons: [
    {
      id: 'b1-u12-l1',
      title: 'Used to, be used to, get used to',
      topic: 'used to / be used to / get used to',
      grammarRef: 'used-to',
      theory:
        'Три похожие конструкции — три разных смысла. Русскому «раньше», «привык» и «привыкать» соответствуют разные формы.\n\n' +
        '**1. used to + глагол — «раньше (а теперь нет)».** Привычка или состояние в прошлом, которых больше нет.\n\n' +
        '- I **used to work** in a bank. — Раньше я работал в банке.\n' +
        '- Отрицание и вопрос — через did, и тогда **use** без d: I **didn\'t use to** like coffee. **Did** you **use to** commute?\n\n' +
        '**2. be used to + существительное / -ing — «привык», «мне привычно».** Это состояние сейчас (или в другое время, если меняем be).\n\n' +
        '- She **is used to working** at night. — Она привыкла работать по ночам.\n' +
        '- I\'m not **used to** this noise. — Я не привык к такому шуму.\n\n' +
        '**3. get used to + существительное / -ing — «привыкать», процесс.**\n\n' +
        '- I\'m slowly **getting used to** the new office.\n' +
        '- You\'ll soon **get used to** waking up early.\n\n' +
        '**Типичные ошибки:**\n\n' +
        '- После be / get used to здесь **to** — предлог, поэтому дальше -ing: не «I am used to get up early», а **I am used to getting up early**.\n' +
        '- Used to не бывает в настоящем: «I use to drink tea» — ошибка. Для нынешних привычек — **usually**: I usually drink tea.',
      examples: [
        ["I used to work in a bank, but now I'm a freelancer.", 'Раньше я работал в банке, а теперь я фрилансер.'],
        ["We didn't use to have flexible hours.", 'Раньше у нас не было гибкого графика.'],
        ['Did you use to commute by train?', 'Ты раньше ездил на работу на поезде?'],
        ["She's used to working night shifts.", 'Она привыкла работать в ночные смены.'],
        ["I'm not used to this heavy workload.", 'Я не привык к такой большой нагрузке.'],
        ['It took me a month to get used to remote work.', 'Мне понадобился месяц, чтобы привыкнуть к удалёнке.'],
        ["Don't worry, you'll get used to the early start.", 'Не переживай, привыкнешь к ранним подъёмам.'],
      ],
      vocab: [
        { word: 'commute', ipa: '/kəˈmjuːt/', translation: 'ездить на работу; дорога на работу', example: 'My commute takes forty minutes.' },
        { word: 'shift', ipa: '/ʃɪft/', translation: 'смена', example: 'He works the night shift at the hospital.' },
        { word: 'deadline', ipa: '/ˈdedlaɪn/', translation: 'крайний срок, дедлайн', example: 'The deadline for the report is Friday.' },
        { word: 'colleague', ipa: '/ˈkɑːliːɡ/', translation: 'коллега', example: 'My colleagues threw me a birthday party.' },
        { word: 'remote work', ipa: '/rɪˌmoʊt ˈwɜːrk/', translation: 'удалённая работа', example: 'Remote work saves me a lot of time.' },
        { word: 'routine', ipa: '/ruːˈtiːn/', translation: 'распорядок, рутина', example: 'Exercise is part of my morning routine.' },
        { word: 'overtime', ipa: '/ˈoʊvərtaɪm/', translation: 'сверхурочная работа', example: 'They often work overtime before holidays.' },
        { word: 'workload', ipa: '/ˈwɜːrkloʊd/', translation: 'рабочая нагрузка', example: 'My workload is lighter this month.' },
        { word: 'rush hour', ipa: '/ˈrʌʃ ˌaʊr/', translation: 'час пик', example: 'I try not to travel during rush hour.' },
        { word: 'freelancer', ipa: '/ˈfriːlænsər/', translation: 'фрилансер', example: 'As a freelancer, she chooses her own projects.' },
        { word: 'flexible hours', ipa: '/ˌfleksəbəl ˈaʊrz/', translation: 'гибкий график', example: 'The company offers flexible hours.' },
        { word: 'adapt', ipa: '/əˈdæpt/', translation: 'приспосабливаться, адаптироваться', example: 'Kids adapt to new schools quickly.' },
      ],
      dialogue: {
        title: 'New routines',
        context: 'Старые друзья Вера и Ахмед встретились после долгого перерыва и говорят о работе.',
        lines: [
          { speaker: 'Ahmed', text: "You used to work in an office downtown, didn't you?", translation: 'Ты ведь раньше работала в офисе в центре?' },
          { speaker: 'Vera', text: 'Yes, but now I work from home. I used to spend two hours a day on my commute.', translation: 'Да, а теперь работаю из дома. Раньше я тратила на дорогу два часа в день.' },
          { speaker: 'Ahmed', text: 'Wow. Was it hard to get used to remote work?', translation: 'Ого. Сложно было привыкнуть к удалёнке?' },
          { speaker: 'Vera', text: "A little. I wasn't used to being alone all day. I missed my colleagues.", translation: 'Немного. Я не привыкла быть одна весь день. Скучала по коллегам.' },
          { speaker: 'Ahmed', text: "I understand. I've just started night shifts at the hospital.", translation: 'Понимаю. А я вот только начал работать в ночные смены в больнице.' },
          { speaker: 'Vera', text: 'Night shifts? You used to hate staying up late!', translation: 'Ночные смены? Ты же раньше терпеть не мог поздно ложиться!' },
          { speaker: 'Ahmed', text: "I know. I'm still not used to sleeping during the day.", translation: 'Знаю. До сих пор не привык спать днём.' },
          { speaker: 'Vera', text: "Don't worry, you'll get used to it. Everyone adapts in the end.", translation: 'Не переживай, привыкнешь. В итоге все приспосабливаются.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'When I was a student, I ___ work in a café on weekends.',
          options: ['used to', 'was used to', 'am used to'],
          answer: 0,
          explanation: 'Привычка в прошлом, которой больше нет: used to + глагол.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: "Don't worry about the noise. I'm used to ___ in a busy office.",
          options: ['work', 'working', 'worked'],
          answer: 1,
          explanation: 'После be used to нужен -ing: I am used to working.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'It took Pablo a few weeks to ___ his new routine.',
          options: ['get used to', 'use to', 'used'],
          answer: 0,
          explanation: 'Процесс привыкания — get used to.',
        },
        {
          id: 'e4', type: 'choice',
          prompt: "I ___ to the city noise now. It doesn't bother me anymore.",
          options: ['used', 'am used', 'use'],
          answer: 1,
          explanation: 'Сейчас мне привычно — be used to: I am used to the noise.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'We ___ use to have flexible hours, but now we do.',
          answers: ["didn't"],
          hint: 'отрицание в прошлом',
          explanation: "Отрицание: didn't use to (use без d).",
        },
        {
          id: 'e6', type: 'gap',
          prompt: '___ you use to walk to school when you were a kid?',
          answers: ['Did'],
          hint: 'вопрос в прошлом',
          explanation: 'Вопрос: Did you use to…?',
        },
        {
          id: 'e7', type: 'gap',
          prompt: "I can't get used to ___ up at five every morning.",
          answers: ['getting'],
          hint: 'get',
          explanation: 'После get used to — -ing: getting up.',
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Она привыкла работать в ночные смены».',
          answer: 'She is used to working night shifts.',
          distractors: ['work'],
        },
        {
          id: 'e9', type: 'order',
          prompt: 'Собери: «Раньше я ездил на работу на поезде».',
          answer: 'I used to commute by train.',
          distractors: ['was'],
        },
        {
          id: 'e10', type: 'match',
          prompt: 'Соедини конструкцию и значение.',
          pairs: [
            ['used to + глагол', 'раньше (а теперь нет)'],
            ['be used to + -ing', 'уже привык'],
            ['get used to + -ing', 'привыкать'],
            ["didn't use to", 'раньше не'],
            ['usually + Present Simple', 'обычно (сейчас)'],
          ],
        },
        {
          id: 'e11', type: 'listen',
          audio: 'I used to drive to work every day, but now I take the train and read on the way.',
          prompt: 'Как говорящий добирается на работу сейчас?',
          options: ['На поезде', 'На машине', 'Пешком'],
          answer: 0,
        },
        {
          id: 'e12', type: 'dictation',
          audio: 'He is not used to working from home.',
        },
        {
          id: 'e13', type: 'speak',
          phrase: "Don't worry, you'll get used to it.",
          translation: 'Не переживай, привыкнешь.',
        },
      ],
      summary: [
        "Used to + глагол — «раньше»: I used to work there. Отрицание и вопрос: didn't use to, Did you use to…?",
        'Be used to + -ing — «привык»: I am used to working late.',
        'Get used to + -ing — «привыкать»: You will get used to it.',
        'Для привычек в настоящем — usually, а не use to.',
      ],
    },
    {
      id: 'b1-u12-l2',
      title: 'So, such, too, enough',
      topic: 'so, such, too, enough',
      grammarRef: 'so-such-too-enough',
      theory:
        'Четыре маленьких слова помогают сказать, «насколько»: так, такой, слишком, достаточно.\n\n' +
        '**so + прилагательное / наречие** — «так», «настолько»: The exam was **so hard**. He speaks **so quickly**.\n\n' +
        '**such (a / an) + прилагательное + существительное** — «такой»: It was **such a hard exam**. They are **such friendly students**. С неисчисляемыми и множественным числом артикля нет.\n\n' +
        'Обе конструкции часто продолжаются с **that** — «так…, что…»: The lecture was **so boring that** I fell asleep. It was **such a long day that** I went to bed at nine.\n\n' +
        '**too + прилагательное** — «слишком», то есть больше, чем нужно, и это проблема: This course is **too expensive** for me. Часто с to + глагол: I was **too tired to study**.\n\n' +
        '**enough** — «достаточно». Ставится **после** прилагательного, но **перед** существительным:\n\n' +
        '- She is **old enough** to drive.\n' +
        '- We don\'t have **enough time**.\n\n' +
        '**Типичные ошибки:**\n\n' +
        '- Путать too и very. «The test was too easy» — не похвала, а жалоба: слишком лёгкий, неинтересно.\n' +
        '- Ставить enough перед прилагательным, как в русском «достаточно хороший»: не «enough good», а **good enough**.\n' +
        '- «so a hard exam» — ошибка; перед существительным нужно **such a**.',
      examples: [
        ['The lecture was so boring that I fell asleep.', 'Лекция была такой скучной, что я уснул.'],
        ['It was such a long exam!', 'Это был такой длинный экзамен!'],
        ['They are such friendly students.', 'Они такие дружелюбные студенты.'],
        ['This course is too expensive for me.', 'Этот курс для меня слишком дорогой.'],
        ['I was too tired to review my notes.', 'Я слишком устал, чтобы повторять конспекты.'],
        ["My English isn't good enough for this course yet.", 'Мой английский пока недостаточно хорош для этого курса.'],
        ["We don't have enough time to finish the essay.", 'Нам не хватает времени закончить эссе.'],
      ],
      vocab: [
        { word: 'lecture', ipa: '/ˈlektʃər/', translation: 'лекция', example: "The history lecture starts at nine." },
        { word: 'essay', ipa: '/ˈeseɪ/', translation: 'эссе, сочинение', example: 'I have to write an essay by Monday.' },
        { word: 'grade', ipa: '/ɡreɪd/', translation: 'оценка', example: 'She got the highest grade in the class.' },
        { word: 'assignment', ipa: '/əˈsaɪnmənt/', translation: 'задание (учебное)', example: 'The assignment is due next week.' },
        { word: 'semester', ipa: '/səˈmestər/', translation: 'семестр', example: 'This semester I have five courses.' },
        { word: 'scholarship', ipa: '/ˈskɑːlərʃɪp/', translation: 'стипендия (грант на обучение)', example: 'He won a scholarship to study in Canada.' },
        { word: 'tuition', ipa: '/tuˈɪʃən/', translation: 'плата за обучение', example: 'Tuition is very high at private colleges.' },
        { word: 'degree', ipa: '/dɪˈɡriː/', translation: 'учёная степень, диплом', example: 'She has a degree in biology.' },
        { word: 'attend', ipa: '/əˈtend/', translation: 'посещать', example: 'You must attend at least ten lectures.' },
        { word: 'fail', ipa: '/feɪl/', translation: 'провалить, не сдать', example: 'He failed his driving test twice.' },
        { word: 'pass', ipa: '/pæs/', translation: 'сдать (экзамен)', example: 'I hope I pass the exam.' },
        { word: 'review', ipa: '/rɪˈvjuː/', translation: 'повторять (материал)', example: "Let's review the main rules before the test." },
      ],
      dialogue: {
        title: 'After the exam',
        context: 'Зара и Феликс выходят с экзамена.',
        lines: [
          { speaker: 'Felix', text: 'So, how was it?', translation: 'Ну, как прошло?' },
          { speaker: 'Zara', text: "It was so hard! I didn't have enough time to answer all the questions.", translation: 'Так сложно! Мне не хватило времени ответить на все вопросы.' },
          { speaker: 'Felix', text: 'Same here. The essay question was too long for forty minutes.', translation: 'У меня то же самое. Задание с эссе было слишком большим для сорока минут.' },
          { speaker: 'Zara', text: "And the room was so cold that I couldn't think.", translation: 'А в аудитории было так холодно, что я не могла думать.' },
          { speaker: 'Felix', text: "I know. It's such a shame, because we reviewed so much.", translation: 'Знаю. Так обидно, ведь мы столько повторяли.' },
          { speaker: 'Zara', text: 'Do you think we passed?', translation: 'Как думаешь, мы сдали?' },
          { speaker: 'Felix', text: 'I hope so. I need a good grade to keep my scholarship.', translation: 'Надеюсь. Мне нужна хорошая оценка, чтобы не потерять стипендию.' },
          { speaker: 'Zara', text: 'Your grades are always good enough. Stop worrying!', translation: 'У тебя оценки всегда достаточно хорошие. Хватит переживать!' },
          { speaker: 'Felix', text: "Easy for you to say. You're such a good student!", translation: 'Тебе легко говорить. Ты же такая отличница!' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'It was ___ interesting lecture that nobody left early.',
          options: ['so', 'such an', 'too'],
          answer: 1,
          explanation: 'Перед прилагательным с существительным (interesting lecture) нужно such an.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'This textbook is ___ expensive for me to buy, so I borrow it from the library.',
          options: ['too', 'enough', 'such'],
          answer: 0,
          explanation: 'Цена — проблема, купить не могу: too expensive for me to buy.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: "He isn't ___ to join the advanced group yet.",
          options: ['enough experienced', 'experienced enough', 'such experienced'],
          answer: 1,
          explanation: 'Enough стоит после прилагательного: experienced enough.',
        },
        {
          id: 'e4', type: 'choice',
          prompt: 'The students were ___ tired that they fell asleep in class.',
          options: ['such', 'so', 'too'],
          answer: 1,
          explanation: 'So + прилагательное + that: so tired that…',
        },
        {
          id: 'e5', type: 'gap',
          prompt: "We don't have ___ chairs for everyone in this room.",
          answers: ['enough'],
          hint: 'достаточно',
          explanation: 'Enough стоит перед существительным: enough chairs.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'Our teacher is ___ a patient person!',
          answers: ['such'],
          hint: 'такой',
          explanation: 'Such a + прилагательное + существительное.',
        },
        {
          id: 'e7', type: 'gap',
          prompt: "The music next door was ___ loud that I couldn't study.",
          answers: ['so'],
          hint: 'так',
          explanation: 'So + прилагательное (без существительного) + that.',
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Экзамен был для меня слишком трудным».',
          answer: 'The exam was too difficult for me.',
          distractors: ['very'],
        },
        {
          id: 'e9', type: 'order',
          prompt: 'Собери: «Это был такой длинный семестр».',
          answer: 'It was such a long semester.',
          distractors: ['so'],
        },
        {
          id: 'e10', type: 'match',
          prompt: 'Соедини слово и значение.',
          pairs: [
            ['so', 'так (+ прилагательное)'],
            ['such a', 'такой (+ существительное)'],
            ['too', 'слишком'],
            ['enough', 'достаточно'],
            ['not … enough', 'недостаточно'],
          ],
        },
        {
          id: 'e11', type: 'listen',
          audio: 'I wanted to take the evening course, but it was too expensive, so I chose the online one.',
          prompt: 'Почему говорящий не пошёл на вечерний курс?',
          options: ['Он слишком дорогой', 'Он слишком поздно', 'На нём не было мест'],
          answer: 0,
        },
        {
          id: 'e12', type: 'dictation',
          audio: "I didn't have enough time to finish my essay.",
        },
        {
          id: 'e13', type: 'speak',
          phrase: 'It was such a difficult exam!',
          translation: 'Это был такой трудный экзамен!',
        },
      ],
      summary: [
        'So + прилагательное (so hard), such a + прилагательное + существительное (such a hard exam).',
        'So / such … that — «так…, что…».',
        'Too — «слишком», это проблема: too expensive, too tired to study.',
        'Enough после прилагательного (good enough), но перед существительным (enough time).',
      ],
    },
    {
      id: 'b1-u12-l3',
      title: 'Job interview: phrasal verbs',
      topic: 'Фразовые глаголы о работе',
      grammarRef: 'phrasal-verbs',
      theory:
        'Фразовый глагол — это глагол + короткая частица (up, out, on, off, down), вместе они получают новое значение. Похоже на русские приставки: «ходить» → «выходить», «находить». Так и **find** — найти, а **find out** — узнать.\n\n' +
        '**Полезные фразовые глаголы для работы:**\n\n' +
        '- **apply for** — подавать заявку, откликаться (на вакансию)\n' +
        '- **fill out** — заполнять (анкету, форму)\n' +
        '- **find out** — узнавать, выяснять\n' +
        '- **set up** — открыть, основать, наладить\n' +
        '- **take on** — брать на себя (задачи); брать на работу\n' +
        '- **turn down** — отказать, отклонить\n' +
        '- **put off** — откладывать\n' +
        '- **follow up** — связаться повторно, напомнить о себе\n\n' +
        '**Куда ставить дополнение.** У многих фразовых глаголов существительное может стоять и после частицы, и между: fill out **the form** = fill **the form** out. Но **местоимение** (it, them, him) — только между: fill **it** out, turn **it** down.\n\n' +
        'Некоторые глаголы не разделяются: apply **for** a job, look forward **to** something.\n\n' +
        '**Look forward to** — «ждать с нетерпением». Здесь to — предлог, поэтому дальше -ing: I look forward to **hearing** from you.\n\n' +
        '**Типичная ошибка:** ставить местоимение в конец, как в русском («отклонил его»): не «They turned down it», а **They turned it down**.',
      examples: [
        ['I applied for a job at a design studio.', 'Я откликнулся на вакансию в дизайн-студии.'],
        ['Please fill out this form and sign it.', 'Пожалуйста, заполните эту анкету и подпишите её.'],
        ['She set up her own business two years ago.', 'Два года назад она открыла собственный бизнес.'],
        ['They offered me the job, but I turned it down.', 'Мне предложили эту работу, но я отказался.'],
        ["Don't put off your application until the last day.", 'Не откладывай заявку на последний день.'],
        ['I look forward to hearing from you.', 'С нетерпением жду вашего ответа.'],
      ],
      vocab: [
        { word: 'apply for', ipa: '/əˈplaɪ fɔːr/', translation: 'подавать заявку, откликаться (на вакансию)', example: 'She applied for three jobs this week.' },
        { word: 'fill out', ipa: '/ˌfɪl ˈaʊt/', translation: 'заполнять (форму)', example: 'Fill out the form in black ink.' },
        { word: 'find out', ipa: '/ˌfaɪnd ˈaʊt/', translation: 'узнавать, выяснять', example: 'I found out about the job from a friend.' },
        { word: 'set up', ipa: '/ˌset ˈʌp/', translation: 'основать, открыть, наладить', example: 'They set up a small bakery.' },
        { word: 'take on', ipa: '/ˌteɪk ˈɑːn/', translation: 'брать на себя; нанимать', example: 'The company is taking on new staff.' },
        { word: 'turn down', ipa: '/ˌtɜːrn ˈdaʊn/', translation: 'отклонять, отказываться', example: 'He turned down the offer.' },
        { word: 'put off', ipa: '/ˌpʊt ˈɑːf/', translation: 'откладывать', example: 'Stop putting off your homework.' },
        { word: 'carry out', ipa: '/ˌkæri ˈaʊt/', translation: 'выполнять, проводить', example: 'We carried out a survey of our customers.' },
        { word: 'follow up', ipa: '/ˌfɑːloʊ ˈʌp/', translation: 'связаться повторно', example: "I'll follow up with an email tomorrow." },
        { word: 'look forward to', ipa: '/ˌlʊk ˈfɔːrwərd tuː/', translation: 'ждать с нетерпением', example: "I'm looking forward to the weekend." },
        { word: 'résumé', ipa: '/ˈrezəmeɪ/', translation: 'резюме', example: 'Send your résumé to the HR department.' },
        { word: 'candidate', ipa: '/ˈkændɪdət/', translation: 'кандидат', example: 'There were twenty candidates for the job.' },
        { word: 'strength', ipa: '/streŋθ/', translation: 'сильная сторона', example: 'Patience is one of her strengths.' },
      ],
      dialogue: {
        title: 'The interview',
        context: 'Иван пришёл на собеседование, его встречает руководитель отдела г-жа Лопес.',
        lines: [
          { speaker: 'Ms. Lopez', text: 'Thanks for coming in, Ivan. What made you apply for this position?', translation: 'Спасибо, что пришли, Иван. Почему вы решили откликнуться на эту вакансию?' },
          { speaker: 'Ivan', text: 'I found out about your company at a conference, and I really liked your projects.', translation: 'Я узнал о вашей компании на конференции, и мне очень понравились ваши проекты.' },
          { speaker: 'Ms. Lopez', text: 'I see from your résumé that you used to work in sales.', translation: 'Вижу по резюме, что раньше вы работали в продажах.' },
          { speaker: 'Ivan', text: 'Yes, for three years. Then I set up a small online store with a friend.', translation: 'Да, три года. Потом мы с другом открыли небольшой интернет-магазин.' },
          { speaker: 'Ms. Lopez', text: 'Interesting. What would you say are your main strengths?', translation: 'Интересно. Какие у вас, на ваш взгляд, главные сильные стороны?' },
          { speaker: 'Ivan', text: "I'm well organized, and I'm used to working with tight deadlines.", translation: 'Я хорошо организован и привык работать в сжатые сроки.' },
          { speaker: 'Ms. Lopez', text: 'Are you ready to take on more responsibility?', translation: 'Вы готовы взять на себя больше ответственности?' },
          { speaker: 'Ivan', text: "Absolutely. That's exactly what I'm looking for.", translation: 'Безусловно. Именно этого я и ищу.' },
          { speaker: 'Ms. Lopez', text: "Great. We'll follow up with an email next week.", translation: 'Отлично. Мы свяжемся с вами по почте на следующей неделе.' },
          { speaker: 'Ivan', text: 'Thank you. I look forward to hearing from you.', translation: 'Спасибо. Буду ждать вашего ответа.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'reading',
          title: 'Tips from a recruiter',
          passage:
            "I have interviewed hundreds of candidates, and I see the same small mistakes again and again. Here are my top tips.\n\n" +
            "First, find out about the company before the interview. Read its website and check the news. Candidates who know nothing about us rarely get the job.\n\n" +
            "Second, don't put off filling out the application form until the last minute. When people rush, they make silly mistakes, and their résumés look careless.\n\n" +
            "Third, be ready to talk about your strengths, but give real examples. \"I'm a good team player\" means nothing. \"I set up a training program for new staff\" tells me much more.\n\n" +
            "Fourth, prepare a question or two for us. Asking about the team shows that you are really interested.\n\n" +
            "Finally, follow up. A short thank-you email the next day is polite, and it reminds us who you are.\n\n" +
            "And if a company turns you down? Don't give up. Ask for feedback, learn from it and try again. Some of my best colleagues didn't get the job the first time they applied.",
          questions: [
            {
              prompt: 'What should you do before the interview?',
              options: ['Learn about the company.', 'Buy new clothes.', 'Call the manager.'],
              answer: 0,
            },
            {
              prompt: 'Why is it bad to fill out the form at the last minute?',
              options: ["It isn't polite.", 'People make careless mistakes.', 'The company closes early.'],
              answer: 1,
            },
            {
              prompt: 'What does the writer say about strengths?',
              options: ['Real examples are better than general phrases.', "You shouldn't talk about them.", 'Only team work is important.'],
              answer: 0,
            },
            {
              prompt: 'What should you do if a company turns you down?',
              options: ['Never apply there again.', 'Ask for feedback and try again.', 'Write an angry email.'],
              answer: 1,
            },
          ],
        },
        {
          id: 'e2', type: 'choice',
          prompt: "I'm going to ___ for a job at the city museum.",
          options: ['apply', 'set', 'turn'],
          answer: 0,
          explanation: 'Откликнуться на вакансию — apply for a job.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'They offered me the job, but I turned ___ because the salary was too low.',
          options: ['down it', 'it down', 'it off'],
          answer: 1,
          explanation: 'Местоимение ставится между глаголом и частицей: turned it down.',
        },
        {
          id: 'e4', type: 'choice',
          prompt: "Can we ___ the meeting until Friday? I'm sick today.",
          options: ['put off', 'find out', 'take on'],
          answer: 0,
          explanation: 'Перенести на более поздний срок — put off.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'I look forward to ___ from you.',
          answers: ['hearing'],
          hint: 'hear',
          explanation: 'После look forward to нужен -ing: hearing.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'Did you find ___ who got the job in the end?',
          answers: ['out'],
          hint: 'узнать',
          explanation: 'Find out — узнать, выяснить.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «В прошлом году она открыла собственную компанию».',
          answer: 'She set up her own company last year.',
          alternatives: ['She set her own company up last year.'],
          distractors: ['on'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Не могли бы вы её заполнить?» (о форме)',
          answer: 'Could you fill it out, please?',
          distractors: ['in'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини фразовый глагол и перевод.',
          pairs: [
            ['apply for', 'подавать заявку'],
            ['turn down', 'отклонять'],
            ['take on', 'брать на себя'],
            ['find out', 'узнавать'],
            ['put off', 'откладывать'],
            ['carry out', 'проводить, выполнять'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'Thank you for your application. We have decided to take on another candidate, but we will keep your details on file.',
          prompt: 'Что сообщают кандидату?',
          options: ['Его не взяли на работу', 'Его приглашают на собеседование', 'Его взяли на работу'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'I am looking forward to the interview.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'I set up a small business with a friend.',
          translation: 'Я открыл небольшой бизнес вместе с другом.',
        },
      ],
      summary: [
        'Фразовый глагол = глагол + частица с новым смыслом: find — найти, find out — узнать.',
        'Местоимение — между глаголом и частицей: fill it out, turn it down.',
        'Look forward to + -ing: I look forward to hearing from you.',
        'Для собеседования: apply for, fill out, set up, take on, follow up.',
      ],
    },
  ],
};

export default unit;
