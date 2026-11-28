import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'b1-u11',
  title: 'Polite conversation. Вежливый разговор',
  description: 'Поддерживаем светскую беседу с разделительными вопросами, вежливо спрашиваем через косвенные вопросы и уточняем информацию в поездке.',
  lessons: [
    {
      id: 'b1-u11-l1',
      title: "It's lovely, isn't it? Question tags",
      topic: 'Разделительные вопросы',
      grammarRef: 'question-tags',
      theory:
        'По-русски, чтобы попросить согласия, мы добавляем в конце одно слово на все случаи: «да?», «правда?», «не так ли?». В английском такой «хвостик» (**question tag**) каждый раз собирается заново из самого предложения.\n\n' +
        '**Правило зеркала:** утвердительное предложение → отрицательный хвост, отрицательное → утвердительный.\n\n' +
        '- It **is** cold, **isn\'t it**?\n' +
        '- You **aren\'t** busy, **are you**?\n\n' +
        '**Какой глагол брать.** Тот вспомогательный, что уже есть: is, are, was, can, will, have. Если его нет (Present или Past Simple), берём **do / does / did**:\n\n' +
        '- She **works** here, **doesn\'t she**?\n' +
        '- They **met** at work, **didn\'t they**?\n\n' +
        'В хвосте всегда местоимение: Anna → she, this → it, there is → **isn\'t there**.\n\n' +
        '**Особые случаи:**\n\n' +
        '- I am → **aren\'t I**: I\'m late, aren\'t I?\n' +
        '- Let\'s → **shall we**: Let\'s go, shall we?\n' +
        '- never, nobody, nothing уже отрицательные → хвост утвердительный: You never eat meat, **do you**?\n\n' +
        '**Интонация.** Если голос в хвосте идёт вниз, ты ждёшь согласия («правда же?»). Если вверх — действительно не знаешь ответ.\n\n' +
        '**Типичная ошибка:** ставить везде isn\'t it, как русское «да?»: «You like jazz, isn\'t it?». Правильно: **You like jazz, don\'t you?**',
      examples: [
        ["It's a lovely evening, isn't it?", 'Чудесный вечер, правда?'],
        ["You're Kate's brother, aren't you?", 'Ты ведь брат Кейт?'],
        ["She doesn't eat meat, does she?", 'Она ведь не ест мясо?'],
        ["They met at work, didn't they?", 'Они ведь познакомились на работе?'],
        ["You can swim, can't you?", 'Ты ведь умеешь плавать?'],
        ["I'm a bit late, aren't I?", 'Я немного опоздал, да?'],
        ["Let's get something to drink, shall we?", 'Давай возьмём что-нибудь попить?'],
      ],
      vocab: [
        { word: 'small talk', ipa: '/ˈsmɑːl tɑːk/', translation: 'светская беседа, разговор ни о чём', example: "I'm not very good at small talk." },
        { word: 'chilly', ipa: '/ˈtʃɪli/', translation: 'прохладный, зябкий', example: "It's a bit chilly tonight, isn't it?" },
        { word: 'awkward', ipa: '/ˈɑːkwərd/', translation: 'неловкий', example: 'There was an awkward silence.' },
        { word: 'polite', ipa: '/pəˈlaɪt/', translation: 'вежливый', example: 'It was polite of him to wait.' },
        { word: 'rude', ipa: '/ruːd/', translation: 'грубый, невежливый', example: "It's rude to look at your phone all the time." },
        { word: 'introduce', ipa: '/ˌɪntrəˈduːs/', translation: 'представить, познакомить', example: 'Let me introduce you to my cousin.' },
        { word: 'host', ipa: '/hoʊst/', translation: 'хозяин (вечеринки), принимающая сторона', example: 'Our host made amazing pasta.' },
        { word: 'guest', ipa: '/ɡest/', translation: 'гость', example: 'The guests arrived at seven.' },
        { word: 'get along', ipa: '/ˌɡet əˈlɑːŋ/', translation: 'ладить', example: 'Do you get along with your neighbors?' },
        { word: 'by the way', ipa: '/ˌbaɪ ðə ˈweɪ/', translation: 'кстати', example: 'By the way, I loved your speech.' },
        { word: 'actually', ipa: '/ˈæktʃuəli/', translation: 'на самом деле, вообще-то', example: "Actually, we've met before." },
        { word: 'lovely', ipa: '/ˈlʌvli/', translation: 'чудесный, прелестный', example: 'What a lovely garden!' },
      ],
      dialogue: {
        title: 'At a party',
        context: 'Рут и Кэндзи впервые встречаются на вечеринке у общей знакомой Карлы.',
        lines: [
          { speaker: 'Kenji', text: "It's a great party, isn't it?", translation: 'Классная вечеринка, правда?' },
          { speaker: 'Ruth', text: "It is. You're a friend of Carla's, aren't you?", translation: 'Да. Ты ведь друг Карлы?' },
          { speaker: 'Kenji', text: "Yes, we work together. And you're her neighbor, aren't you?", translation: 'Да, мы вместе работаем. А ты её соседка, верно?' },
          { speaker: 'Ruth', text: "That's right, I live upstairs. You don't live in this area, do you?", translation: 'Точно, я живу этажом выше. А ты ведь живёшь не в этом районе?' },
          { speaker: 'Kenji', text: "No, across the river. It's a bit chilly tonight, isn't it?", translation: 'Нет, за рекой. Прохладно сегодня, да?' },
          { speaker: 'Ruth', text: "It is. By the way, you didn't drive here, did you? There's no parking at all.", translation: 'Да. Кстати, ты ведь не на машине? Тут вообще негде парковаться.' },
          { speaker: 'Kenji', text: 'No, I came by bike.', translation: 'Нет, я на велосипеде.' },
          { speaker: 'Ruth', text: "Smart. Let's get some food before it's all gone, shall we?", translation: 'Умно. Давай возьмём еды, пока всё не разобрали?' },
          { speaker: 'Kenji', text: 'Good idea.', translation: 'Хорошая идея.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: "You're Anna's cousin, ___?",
          options: ["aren't you", "don't you", "isn't it"],
          answer: 0,
          explanation: "В предложении are (you're), значит хвост aren't you.",
        },
        {
          id: 'e2', type: 'choice',
          prompt: "She doesn't like coffee, ___?",
          options: ["doesn't she", 'does she', 'is she'],
          answer: 1,
          explanation: 'Предложение отрицательное, значит хвост утвердительный: does she.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: "I'm right, ___?",
          options: ["aren't I", "isn't I", "don't I"],
          answer: 0,
          explanation: "Особый случай: после I am в хвосте aren't I.",
        },
        {
          id: 'e4', type: 'choice',
          prompt: "Let's take a short break, ___?",
          options: ['shall we', "don't we", 'do we'],
          answer: 0,
          explanation: "После Let's всегда shall we.",
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'It was a lovely evening, ___ it?',
          answers: ["wasn't"],
          hint: 'was',
          explanation: "Утверждение с was → отрицательный хвост wasn't it.",
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'They moved here last year, ___ they?',
          answers: ["didn't"],
          hint: 'Past Simple',
          explanation: "Вспомогательного глагола нет, время Past Simple → didn't they.",
        },
        {
          id: 'e7', type: 'gap',
          prompt: "You haven't seen my glasses, ___ you?",
          answers: ['have'],
          hint: "haven't",
          explanation: "Отрицание haven't → утвердительный хвост have you.",
        },
        {
          id: 'e8', type: 'gap',
          prompt: "There's a bus stop near here, ___ there?",
          answers: ["isn't"],
          hint: 'there is',
          explanation: "There is → isn't there.",
        },
        {
          id: 'e9', type: 'order',
          prompt: 'Собери: «Ты ведь умеешь водить?»',
          answer: "You can drive, can't you?",
          distractors: ["don't"],
        },
        {
          id: 'e10', type: 'order',
          prompt: 'Собери: «Твой брат ведь работает в больнице?»',
          answer: "Your brother works in a hospital, doesn't he?",
          distractors: ["isn't"],
        },
        {
          id: 'e11', type: 'match',
          prompt: 'Подбери хвостик к началу.',
          pairs: [
            ["It's cold,", "isn't it?"],
            ["You don't smoke,", 'do you?'],
            ['She can swim,', "can't she?"],
            ['They were late,', "weren't they?"],
            ['He has left,', "hasn't he?"],
          ],
        },
        {
          id: 'e12', type: 'listen',
          audio: "You're not coming to the meeting tomorrow, are you?",
          prompt: 'Что предполагает говорящий?',
          options: ['Собеседник не придёт на встречу', 'Собеседник точно придёт на встречу', 'Встреча была вчера'],
          answer: 0,
        },
        {
          id: 'e13', type: 'dictation',
          audio: "It's a beautiful day, isn't it?",
        },
        {
          id: 'e14', type: 'speak',
          phrase: "You don't live around here, do you?",
          translation: 'Ты ведь живёшь не здесь?',
        },
      ],
      summary: [
        "Утверждение → отрицательный хвост, отрицание → утвердительный: It's cold, isn't it? / It isn't cold, is it?",
        'Берём вспомогательный глагол из предложения, а если его нет — do / does / did.',
        "Особые случаи: I am → aren't I, Let's → shall we, never / nobody → утвердительный хвост.",
        'Интонация вниз — ждём согласия, вверх — правда спрашиваем.',
      ],
    },
    {
      id: 'b1-u11-l2',
      title: 'Could you tell me where…? Indirect questions',
      topic: 'Косвенные вопросы',
      grammarRef: 'indirect-questions',
      theory:
        'Прямой вопрос **Where is the station?** звучит нормально среди друзей, но незнакомому человеку вежливее сказать **Could you tell me where the station is?** Это косвенный вопрос: вежливое начало + обычное утвердительное предложение.\n\n' +
        '**Вежливые начала:**\n\n' +
        '- Could you tell me…? / Can you tell me…?\n' +
        '- Do you know…? / Do you have any idea…?\n' +
        '- I was wondering… / I\'d like to know…\n\n' +
        '**Главное правило:** после такого начала порядок слов прямой — сначала подлежащее, потом глагол. Do / does / did исчезают.\n\n' +
        '- Where **is the station**? → Could you tell me where **the station is**?\n' +
        '- What time **does the bank open**? → Do you know what time **the bank opens**?\n\n' +
        'Если вопрос «да / нет», добавляем **if** или **whether** («ли»):\n\n' +
        '- **Is there** an elevator? → Do you know **if there is** an elevator?\n\n' +
        'Вопросительный знак ставим, только если само начало — вопрос (Could you tell me…?). После I was wondering… в конце точка.\n\n' +
        'Если вопросительное слово само является подлежащим (who, what), порядок не меняется: Who lives here? → Do you know **who lives** here?\n\n' +
        '**Типичная ошибка:** в русском порядок слов не меняется, поэтому хочется сказать «Could you tell me where is the station?». Помни: глагол уходит в конец — **where the station is**.',
      examples: [
        ['Could you tell me where the pharmacy is?', 'Подскажите, пожалуйста, где аптека?'],
        ['Do you know what time the museum closes?', 'Вы не знаете, во сколько закрывается музей?'],
        ['Can you tell me how much this costs?', 'Не подскажете, сколько это стоит?'],
        ['Do you know if there is an elevator?', 'Не знаете, здесь есть лифт?'],
        ['I was wondering whether you could help me.', 'Я хотел спросить, не могли бы вы мне помочь.'],
        ['Do you have any idea who owns this car?', 'Не знаете, чья это машина?'],
      ],
      vocab: [
        { word: 'opening hours', ipa: '/ˈoʊpənɪŋ ˌaʊrz/', translation: 'часы работы', example: 'The opening hours are on the door.' },
        { word: 'nearby', ipa: '/ˌnɪrˈbaɪ/', translation: 'поблизости; ближайший', example: 'Is there a bank nearby?' },
        { word: 'pharmacy', ipa: '/ˈfɑːrməsi/', translation: 'аптека', example: 'The pharmacy closes at eight.' },
        { word: 'post office', ipa: '/ˈpoʊst ˌɑːfɪs/', translation: 'почта (отделение)', example: 'I need to send a parcel from the post office.' },
        { word: 'entrance', ipa: '/ˈentrəns/', translation: 'вход', example: "Let's meet at the main entrance." },
        { word: 'elevator', ipa: '/ˈeləveɪtər/', translation: 'лифт', example: 'Take the elevator to the fifth floor.' },
        { word: 'restroom', ipa: '/ˈrestruːm/', translation: 'туалет (в общественном месте)', example: 'Excuse me, where is the restroom?' },
        { word: 'reception', ipa: '/rɪˈsepʃən/', translation: 'стойка регистрации, ресепшен', example: 'Please leave your key at reception.' },
        { word: 'appointment', ipa: '/əˈpɔɪntmənt/', translation: 'запись, назначенная встреча', example: 'I have an appointment with the dentist.' },
        { word: 'directions', ipa: '/dəˈrekʃənz/', translation: 'указания, как пройти', example: 'A kind woman gave us directions.' },
        { word: 'ticket office', ipa: '/ˈtɪkɪt ˌɑːfɪs/', translation: 'касса (билетная)', example: 'The ticket office opens at six.' },
      ],
      dialogue: {
        title: 'At the medical center',
        context: 'Люсия пришла в медицинский центр и обращается к администратору.',
        lines: [
          { speaker: 'Lucía', text: 'Good morning. Could you tell me where I can find Dr. Patel?', translation: 'Доброе утро. Подскажите, где можно найти доктора Пател?' },
          { speaker: 'Receptionist', text: 'Do you have an appointment?', translation: 'Вы записаны?' },
          { speaker: 'Lucía', text: "Yes, at ten thirty. Do you know if she's running late?", translation: 'Да, на десять тридцать. Не знаете, она не задерживается?' },
          { speaker: 'Receptionist', text: "No, she's on time. Her office is on the third floor.", translation: 'Нет, всё по графику. Её кабинет на третьем этаже.' },
          { speaker: 'Lucía', text: 'Great. Could you tell me where the elevator is?', translation: 'Отлично. А где лифт, не подскажете?' },
          { speaker: 'Receptionist', text: "It's next to the main entrance, on your left.", translation: 'Рядом с главным входом, слева.' },
          { speaker: 'Lucía', text: "Thank you. And do you know whether there's a pharmacy nearby?", translation: 'Спасибо. А не знаете, есть ли поблизости аптека?' },
          { speaker: 'Receptionist', text: "Yes, there's one across the street. I'm not sure what its opening hours are, though.", translation: 'Да, через дорогу. Правда, не знаю точно, до скольки она работает.' },
          { speaker: 'Lucía', text: "That's fine, I'll check. Thanks a lot!", translation: 'Ничего, я посмотрю. Большое спасибо!' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'Could you tell me where ___?',
          options: ['the station is', 'is the station', 'does the station'],
          answer: 0,
          explanation: 'После Could you tell me порядок прямой: подлежащее, потом глагол.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'Do you know what time ___?',
          options: ['the bank opens', 'does the bank open', 'opens the bank'],
          answer: 0,
          explanation: 'В косвенном вопросе does исчезает, а глагол получает окончание -s: the bank opens.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'Can you tell me ___ the museum is open on Mondays?',
          options: ['if', 'that', 'what'],
          answer: 0,
          explanation: 'Вопрос «да / нет» (Is it open?) вводится словом if или whether.',
        },
        {
          id: 'e4', type: 'choice',
          prompt: 'I wonder what ___.',
          options: ['she wants', 'does she want', 'wants she'],
          answer: 0,
          explanation: 'После I wonder — прямой порядок слов и точка в конце.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'Do you know how much this jacket ___?',
          answers: ['costs'],
          hint: 'cost',
          explanation: 'Does исчезает, поэтому -s переходит на глагол: costs.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'Excuse me, could you tell me ___ the restroom is?',
          answers: ['where'],
          hint: 'где',
          explanation: 'Where + подлежащее + глагол: where the restroom is.',
        },
        {
          id: 'e7', type: 'gap',
          prompt: 'I was wondering ___ you could help me with my suitcase.',
          answers: ['if', 'whether'],
          hint: 'ли',
          explanation: 'Скрытый вопрос «да / нет» (Could you help me?) → if / whether.',
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Вы не знаете, где почта?»',
          answer: 'Do you know where the post office is?',
          distractors: ['does'],
        },
        {
          id: 'e9', type: 'order',
          prompt: 'Собери: «Подскажите, когда отправляется следующий поезд?»',
          answer: 'Could you tell me when the next train leaves?',
          distractors: ['does'],
        },
        {
          id: 'e10', type: 'match',
          prompt: 'Соедини прямой вопрос с вежливым.',
          pairs: [
            ['Where is the exit?', 'Could you tell me where the exit is?'],
            ['What time is it?', 'Do you know what time it is?'],
            ['Is it far?', "Do you know if it's far?"],
            ['How does it work?', 'Can you explain how it works?'],
          ],
        },
        {
          id: 'e11', type: 'listen',
          audio: 'Excuse me, do you know if this bus goes to the airport? I have a flight at noon.',
          prompt: 'Что хочет узнать говорящий?',
          options: ['Идёт ли автобус в аэропорт', 'Во сколько его рейс', 'Сколько стоит билет на автобус'],
          answer: 0,
        },
        {
          id: 'e12', type: 'dictation',
          audio: 'Do you know where the entrance is?',
        },
        {
          id: 'e13', type: 'speak',
          phrase: 'Could you tell me where the elevator is?',
          translation: 'Подскажите, пожалуйста, где лифт?',
        },
      ],
      summary: [
        'Вежливые начала: Could you tell me…? Do you know…? I was wondering…',
        'Дальше — прямой порядок слов без do / does / did: where the station is, what time the bank opens.',
        'Вопрос «да / нет» → if / whether: Do you know if there is an elevator?',
        'Знак вопроса — только если само начало вопросительное.',
      ],
    },
    {
      id: 'b1-u11-l3',
      title: 'On the road: asking and checking',
      topic: 'В поездке: спросить и уточнить',
      grammarRef: 'indirect-questions',
      theory:
        'В поездке важно не только спросить, но и убедиться, что ты правильно понял ответ. Переспрашивать — нормально и вежливо, а вот кивать и ничего не понимать — рискованно.\n\n' +
        '**Попросить повторить:**\n\n' +
        '- Sorry, could you say that again?\n' +
        '- Could you speak a bit more slowly, please?\n' +
        '- Could you spell that, please?\n\n' +
        '**Уточнить слово или смысл:**\n\n' +
        '- What do you mean by "carry-on"?\n' +
        '- Do you mean the red train or the blue one?\n\n' +
        '**Проверить, что понял** — тут пригодятся разделительные вопросы из этого юнита:\n\n' +
        '- So the train leaves at six, **doesn\'t it**?\n' +
        '- Just to check: it\'s platform four, **isn\'t it**?\n\n' +
        '**Спросить вежливо** — косвенными вопросами: **Could you tell me which platform the train leaves from?** **Do you know if** the museum is open today?\n\n' +
        '**Типичная ошибка:** дословно переводить «Повторите!» как «Repeat!». По-английски это звучит как приказ. Добавь мягкое начало: **Sorry, could you repeat that?** Слова sorry, could you и please делают просьбу дружелюбной.',
      examples: [
        ['Sorry, could you say that again?', 'Простите, можете повторить?'],
        ['Could you speak a bit more slowly, please?', 'Не могли бы вы говорить чуть помедленнее?'],
        ['What do you mean by "carry-on"?', 'Что вы имеете в виду под «ручной кладью»?'],
        ["So the train leaves at six, doesn't it?", 'То есть поезд отправляется в шесть, да?'],
        ['Could you tell me which platform the train leaves from?', 'Подскажите, с какой платформы отправляется поезд?'],
        ['Do you know if I need to print my boarding pass?', 'Не знаете, нужно ли распечатывать посадочный талон?'],
      ],
      vocab: [
        { word: 'platform', ipa: '/ˈplætfɔːrm/', translation: 'платформа', example: 'The train leaves from platform two.' },
        { word: 'departure', ipa: '/dɪˈpɑːrtʃər/', translation: 'отправление, вылет', example: 'Check the departure time on the board.' },
        { word: 'delay', ipa: '/dɪˈleɪ/', translation: 'задержка', example: 'There is a short delay because of the weather.' },
        { word: 'connection', ipa: '/kəˈnekʃən/', translation: 'пересадка, стыковка', example: 'I missed my connection in Frankfurt.' },
        { word: 'round-trip ticket', ipa: '/ˌraʊnd trɪp ˈtɪkɪt/', translation: 'билет туда и обратно', example: 'A round-trip ticket is cheaper than two one-way tickets.' },
        { word: 'one-way', ipa: '/ˌwʌn ˈweɪ/', translation: 'в одну сторону', example: 'Just a one-way ticket, please.' },
        { word: 'luggage', ipa: '/ˈlʌɡɪdʒ/', translation: 'багаж', example: 'How much luggage can I take?' },
        { word: 'carry-on', ipa: '/ˈkæri ɑːn/', translation: 'ручная кладь', example: 'My carry-on is too heavy.' },
        { word: 'check in', ipa: '/ˌtʃek ˈɪn/', translation: 'регистрироваться (на рейс, в отеле)', example: 'You can check in online.' },
        { word: 'boarding pass', ipa: '/ˈbɔːrdɪŋ ˌpæs/', translation: 'посадочный талон', example: 'Have your boarding pass ready.' },
        { word: 'schedule', ipa: '/ˈskedʒuːl/', translation: 'расписание', example: 'The bus schedule changes in winter.' },
        { word: 'sightseeing', ipa: '/ˈsaɪtsiːɪŋ/', translation: 'осмотр достопримечательностей', example: 'We spent the whole day sightseeing.' },
      ],
      dialogue: {
        title: 'At the ticket office',
        context: 'Инес покупает билет на вокзале и уточняет детали.',
        lines: [
          { speaker: 'Inés', text: 'Hi. Could you tell me when the next train to Boston leaves?', translation: 'Здравствуйте. Подскажите, когда следующий поезд до Бостона?' },
          { speaker: 'Clerk', text: "There's one at two forty, but there's a twenty-minute delay.", translation: 'Есть в два сорок, но он задерживается на двадцать минут.' },
          { speaker: 'Inés', text: 'Sorry, could you say that again a bit more slowly?', translation: 'Простите, можете повторить чуть медленнее?' },
          { speaker: 'Clerk', text: 'Sure. The two forty train is twenty minutes late.', translation: 'Конечно. Поезд в два сорок опаздывает на двадцать минут.' },
          { speaker: 'Inés', text: "So it leaves at three, doesn't it?", translation: 'То есть он отправится в три, да?' },
          { speaker: 'Clerk', text: "That's right. One-way or round-trip?", translation: 'Верно. В одну сторону или туда и обратно?' },
          { speaker: 'Inés', text: 'Round-trip, please. Do you know which platform it leaves from?', translation: 'Туда и обратно, пожалуйста. Не знаете, с какой платформы он уходит?' },
          { speaker: 'Clerk', text: 'Platform six. But check the board, because it sometimes changes.', translation: 'С шестой. Но посмотрите на табло, иногда платформу меняют.' },
          { speaker: 'Inés', text: 'What do you mean by "the board"?', translation: 'Что вы имеете в виду под «табло»?' },
          { speaker: 'Clerk', text: 'The big screen with the schedule, over there.', translation: 'Большой экран с расписанием, вон там.' },
          { speaker: 'Inés', text: 'Got it. Thanks for your help!', translation: 'Понятно. Спасибо за помощь!' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'reading',
          title: 'Ask, check and smile',
          passage:
            "When I traveled to Ireland for the first time, I thought my English was quite good. Then I got to the train station in Dublin, and the man at the ticket office spoke so fast that I understood almost nothing. I just nodded and said \"yes\" to everything. Twenty minutes later, I was on the wrong train.\n\n" +
            "That day I learned an important lesson: it isn't rude to ask people to repeat. Now I always have a few phrases ready. \"Sorry, could you say that again?\" works almost everywhere. If someone uses a word I don't know, I ask, \"What do you mean by that?\" And before I walk away, I check the most important information with a short question, like \"So the train leaves from platform four, doesn't it?\"\n\n" +
            "Most people are happy to help. Many of them even start speaking more slowly when they realize that English isn't my first language. My advice is simple: don't pretend you understand. Ask, check and smile. — Hamid",
          questions: [
            {
              prompt: 'What happened at the station in Dublin?',
              options: ["Hamid took the wrong train because he didn't understand.", 'Hamid lost his ticket.', 'Hamid missed his train because he was late.'],
              answer: 0,
            },
            {
              prompt: 'What does Hamid think about asking people to repeat?',
              options: ["It's rude.", "It's normal and not rude.", 'It only works in Ireland.'],
              answer: 1,
            },
            {
              prompt: 'How does he check important information?',
              options: ['He writes it down.', 'He asks a short question with a tag.', 'He calls a friend.'],
              answer: 1,
            },
          ],
        },
        {
          id: 'e2', type: 'choice',
          prompt: "You didn't catch the clerk's answer. What is the most polite thing to say?",
          options: ['Sorry, could you say that again?', 'Repeat!', 'What you said?'],
          answer: 0,
          explanation: 'Sorry + could you — вежливая просьба. Repeat! звучит как приказ, а What you said? — ошибка в порядке слов.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: '___ you tell me which platform the train leaves from?',
          options: ['Could', 'Do', 'Are'],
          answer: 0,
          explanation: 'Вежливое начало: Could you tell me…?',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'Excuse me, do you know ___ this train stops in Oxford?',
          answers: ['if', 'whether'],
          hint: 'ли',
          explanation: 'Вопрос «да / нет» внутри косвенного вопроса → if / whether.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'Just to check: the flight leaves at six, ___ it?',
          answers: ["doesn't"],
          hint: 'leaves',
          explanation: "Present Simple без вспомогательного глагола → doesn't it.",
        },
        {
          id: 'e6', type: 'order',
          prompt: 'Собери: «Что вы имеете в виду под ручной кладью?»',
          answer: 'What do you mean by carry-on?',
          distractors: ['say'],
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Не могли бы вы говорить чуть медленнее?»',
          answer: 'Could you speak a bit more slowly?',
          distractors: ['very'],
        },
        {
          id: 'e8', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['platform', 'платформа'],
            ['delay', 'задержка'],
            ['luggage', 'багаж'],
            ['boarding pass', 'посадочный талон'],
            ['one-way', 'в одну сторону'],
          ],
        },
        {
          id: 'e9', type: 'listen',
          audio: 'Attention, please. The train to Glasgow will now leave from platform nine. We apologize for any inconvenience.',
          prompt: 'Что изменилось?',
          options: ['Платформа отправления', 'Время прибытия', 'Конечная станция'],
          answer: 0,
        },
        {
          id: 'e10', type: 'listen',
          audio: "Your carry-on can't be heavier than eight kilos, but you can check in one large suitcase for free.",
          prompt: 'Что можно бесплатно?',
          options: ['Сдать в багаж один большой чемодан', 'Взять в салон два чемодана', 'Взять ручную кладь любого веса'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'Is this the right platform for the airport?',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'Sorry, could you say that again more slowly?',
          translation: 'Простите, можете повторить помедленнее?',
        },
      ],
      summary: [
        'Переспрашивать вежливо: Sorry, could you say that again? Could you speak more slowly?',
        'Уточнить смысл: What do you mean by…? Do you mean…?',
        "Проверить себя хвостиком: So it leaves at six, doesn't it?",
        'Спрашивать незнакомых — косвенными вопросами: Could you tell me which platform…?',
      ],
    },
  ],
};

export default unit;
