import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'b1-u13',
  kind: 'film',
  title: 'Кино. Английский по фильмам',
  description: 'Восемь любимых комедий и приключенческих фильмов: учим живую разговорную лексику и повторяем грамматику B1 на знакомых сюжетах.',
  lessons: [
    {
      id: 'b1-u13-l1',
      title: 'Back to the Future (1985)',
      topic: 'Film vocabulary: time travel and inventions',
      grammarRef: 'conditionals',
      theory:
        '**О фильме.** «Назад в будущее» (Back to the Future) — научно-фантастическая комедия Роберта Земекиса 1985 года. Марти Макфлай — обычный подросток из калифорнийского городка Хилл-Вэлли: играет на гитаре, мечтает о своей группе и стесняется своей семьи. Его лучший друг — чудаковатый учёный Док Браун, который собрал машину времени из автомобиля DeLorean. Во время опыта всё идёт не по плану, и Марти случайно попадает в 1955 год. Там он встречает своих родителей — ещё подростками — и нечаянно мешает их первому знакомству. На семейной фотографии начинают исчезать его брат и сестра, а топлива, чтобы вернуться домой, нет.\n\n' +
        '**Зачем смотреть на уровне B1.** Речь быстрая, но бытовая: школа, свидания, семья, споры с друзьями. Обрати внимание, как герои рассуждают о том, что было бы, если бы…: это живой **second conditional**.\n\n' +
        '- If I **had** a time machine, I **would visit** my parents as teenagers.\n' +
        '- If Marty **didn\'t fix** the problem, his family **would disappear**.\n\n' +
        'Помни: после if — прошедшая форма (had, didn\'t fix), в другой части — **would** + глагол. «If I would have» — частая ошибка.\n\n' +
        '**Что на уроке:** слова о науке и путешествиях во времени, сцена Марти и молодого Дока, текст о завязке сюжета и упражнения на «если бы».',
      examples: [
        ['Doc Brown is an eccentric scientist who builds a time machine.', 'Док Браун — чудаковатый учёный, который строит машину времени.'],
        ['Marty accidentally travels back to 1955.', 'Марти случайно попадает в 1955 год.'],
        ['He has no fuel, so he can\'t get back home.', 'У него нет топлива, поэтому он не может вернуться домой.'],
        ['His brother and sister are slowly disappearing from the photo.', 'Его брат и сестра понемногу исчезают с фотографии.'],
        ['If Marty didn\'t help his parents, he would never be born.', 'Если бы Марти не помог родителям, он бы так и не родился.'],
        ['Biff is a bully who always laughs at George.', 'Бифф — задира, который вечно смеётся над Джорджем.'],
        ['If I could go back in time, I would visit my grandparents as kids.', 'Если бы я мог вернуться в прошлое, я бы посмотрел на бабушку и дедушку в детстве.'],
      ],
      vocab: [
        { word: 'time machine', ipa: '/ˈtaɪm məˌʃiːn/', translation: 'машина времени', example: 'Doc turned an old sports car into a time machine.' },
        { word: 'scientist', ipa: '/ˈsaɪəntɪst/', translation: 'учёный', example: 'The scientist has worked on his idea for thirty years.' },
        { word: 'eccentric', ipa: '/ɪkˈsentrɪk/', translation: 'чудаковатый, эксцентричный', example: 'Everyone in town thinks Doc is a bit eccentric.' },
        { word: 'invention', ipa: '/ɪnˈvenʃən/', translation: 'изобретение', example: 'The time machine is Doc\'s greatest invention.' },
        { word: 'experiment', ipa: '/ɪkˈsperɪmənt/', translation: 'опыт, эксперимент', example: 'Marty helps Doc with a secret experiment at night.' },
        { word: 'travel back in time', ipa: '/ˈtrævəl ˈbæk ɪn ˈtaɪm/', translation: 'отправиться в прошлое', example: 'Marty travels back in time by accident.' },
        { word: 'fuel', ipa: '/ˈfjuːəl/', translation: 'топливо', example: 'Without the right fuel, the car can\'t travel through time.' },
        { word: 'high school', ipa: '/ˈhaɪ skuːl/', translation: 'старшая школа', example: 'Marty\'s parents met in high school.' },
        { word: 'bully', ipa: '/ˈbʊli/', translation: 'задира, хулиган', example: 'Biff is the biggest bully in the school.' },
        { word: 'disappear', ipa: '/ˌdɪsəˈpɪr/', translation: 'исчезать', example: 'Marty\'s brother starts to disappear from the photo.' },
        { word: 'change the past', ipa: '/ˈtʃeɪndʒ ðə ˈpæst/', translation: 'изменить прошлое', example: 'If you change the past, the future changes too.' },
        { word: 'band', ipa: '/bænd/', translation: 'музыкальная группа', example: 'Marty dreams of playing in a famous band.' },
      ],
      phrases: [
        ['There\'s no time to explain.', 'Объяснять некогда.'],
        ['Trust me, I know what I\'m doing.', 'Поверь, я знаю, что делаю.'],
        ['This could change everything.', 'Это может всё изменить.'],
        ['Let\'s not make things worse.', 'Давай не будем всё портить ещё больше.'],
      ],
      dialogue: {
        title: 'A visitor from the future',
        context: '1955 год. Марти приходит к молодому Доку Брауну и пытается убедить его, что прилетел из будущего. Сцена написана для курса.',
        lines: [
          { speaker: 'Marty', text: 'Doc, please listen. I know this sounds crazy, but I\'m from the future.', translation: 'Док, пожалуйста, выслушай. Понимаю, звучит безумно, но я из будущего.' },
          { speaker: 'Doc', text: 'From the future? If you were really from the future, you would know my secrets.', translation: 'Из будущего? Если бы ты правда был из будущего, ты бы знал мои секреты.' },
          { speaker: 'Marty', text: 'I do! You\'re working on a time machine. You\'ve dreamed about it for years.', translation: 'Я знаю! Ты работаешь над машиной времени. Ты мечтаешь о ней уже много лет.' },
          { speaker: 'Doc', text: 'Nobody knows about that. How did you find out?', translation: 'Об этом никто не знает. Откуда тебе известно?' },
          { speaker: 'Marty', text: 'You told me yourself, thirty years from now. And you built it.', translation: 'Ты сам мне рассказал — через тридцать лет. И ты её построил.' },
          { speaker: 'Doc', text: 'Then why don\'t you just go back?', translation: 'Тогда почему ты просто не вернёшься обратно?' },
          { speaker: 'Marty', text: 'Because there\'s no fuel. If I had enough fuel, I would leave tonight.', translation: 'Потому что нет топлива. Будь у меня топливо, я бы улетел сегодня же.' },
          { speaker: 'Doc', text: 'Hmm. If this is true, it\'s the greatest invention in history. Come inside. We have work to do.', translation: 'Хм. Если это правда, это величайшее изобретение в истории. Заходи. Нам есть чем заняться.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'If I had a time machine, I ___ to 1955.',
          options: ['would travel', 'will travel', 'traveled'],
          answer: 0,
          explanation: 'Second conditional: if + прошедшая форма, в другой части would + глагол.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'Doc Brown is an eccentric ___ who builds a time machine.',
          options: ['scientist', 'bully', 'band'],
          answer: 0,
          explanation: 'Док — учёный (scientist). Bully — задира, band — группа.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'In the family photo, Marty\'s brother and sister are slowly ___.',
          options: ['disappearing', 'inventing', 'traveling'],
          answer: 0,
          explanation: 'Disappear — исчезать: в 1955 году что-то идёт не так, и они пропадают с фотографии.',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'If Marty ___ enough fuel, he could go home right away.',
          answers: ['had'],
          hint: 'have',
          explanation: 'После if в second conditional — прошедшая форма: had.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'Biff is a ___ who is always rude to George.',
          answers: ['bully'],
          hint: 'задира',
          explanation: 'Bully — тот, кто обижает и запугивает других.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'If you ___ the past, the future would be different.',
          answers: ['changed'],
          hint: 'change',
          explanation: 'Воображаемая ситуация: if + changed, затем would be.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Если бы у меня была машина времени, я бы посетил будущее».',
          answer: 'If I had a time machine, I would visit the future.',
          alternatives: ['I would visit the future if I had a time machine.'],
          distractors: ['will'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Марти случайно попадает в прошлое».',
          answer: 'Marty accidentally travels back in time.',
          distractors: ['future'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['time machine', 'машина времени'],
            ['invention', 'изобретение'],
            ['fuel', 'топливо'],
            ['high school', 'старшая школа'],
            ['eccentric', 'чудаковатый'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'Marty is a teenager who plays the guitar. His best friend is not a classmate but a strange old scientist.',
          prompt: 'Кто лучший друг Марти?',
          options: ['Странный пожилой учёный', 'Одноклассник', 'Учитель музыки'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'If I were you, I would not change the past.',
          alternatives: ['If I was you, I would not change the past.'],
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'We need more fuel to get back home.',
          translation: 'Нам нужно больше топлива, чтобы вернуться домой.',
        },
        {
          id: 'e13', type: 'reading',
          title: 'A trip nobody planned',
          passage:
            'Marty McFly lives in Hill Valley, a small town in California. He is a normal teenager: he plays the guitar, he has a girlfriend, and he is often late for school. His parents are not very happy, and Marty is a little embarrassed by his family.\n\n' +
            'His best friend is Doc Brown, an eccentric scientist. Doc has spent many years on one dream, and one night he shows Marty his greatest invention: a time machine made from a sports car. But the experiment goes wrong, and Marty has to escape in the car. A few seconds later, he is in 1955.\n\n' +
            'The town looks very different, and the people he meets are thirty years younger. Marty meets his own parents when they are teenagers at high school. By accident, he stops them from meeting for the first time. If they never fell in love, Marty would never be born! And there is another problem: the car has no fuel for the trip home. Marty needs the young Doc to help him before it is too late.',
          questions: [
            {
              prompt: 'What is Doc\'s greatest invention?',
              options: ['A time machine made from a car', 'A new electric guitar', 'A machine that makes fuel'],
              answer: 0,
            },
            {
              prompt: 'What problem does Marty create in 1955?',
              options: ['He stops his parents from meeting.', 'He breaks the time machine.', 'He tells everyone about the future.'],
              answer: 0,
            },
            {
              prompt: 'Why can\'t Marty go home at once?',
              options: ['The car has no fuel.', 'Doc refuses to help him.', 'He wants to stay in 1955.'],
              answer: 0,
            },
          ],
        },
      ],
      summary: [
        'Слова сюжета: time machine, scientist, invention, experiment, fuel, travel back in time.',
        'Second conditional: If I had a time machine, I would visit the past.',
        'После if — прошедшая форма, не would: if I had, а не if I would have.',
        'If I were you… — частый совет; в разговоре слышно и If I was you.',
      ],
      sources: [{ title: 'Wikipedia: Back to the Future', url: 'https://en.wikipedia.org/wiki/Back_to_the_Future', license: 'CC BY-SA 4.0' }],
    },
    {
      id: 'b1-u13-l2',
      title: 'Groundhog Day (1993)',
      topic: 'Film vocabulary: routine, weather and repetition',
      grammarRef: 'present-perfect',
      theory:
        '**О фильме.** «День сурка» (Groundhog Day) — фантастическая романтическая комедия Гарольда Рамиса 1993 года. Фил Коннорс (Билл Мюррей) — ведущий прогноза погоды на телевидении, самоуверенный и язвительный. Вместе с продюсером Ритой и оператором Ларри он едет в маленький городок Панксатони в Пенсильвании, чтобы снять репортаж о празднике Дня сурка, — и терпеть не может эту поездку. Снежная буря, которую Фил не принял всерьёз, не даёт им уехать. А на следующее утро Фил просыпается — и понимает, что вчерашний день начался заново. И снова. И снова. Никто, кроме него, этого не замечает.\n\n' +
        '**Зачем смотреть на уровне B1.** Одни и те же сцены повторяются много раз — идеальная тренировка понимания на слух: каждый раз ты ловишь больше слов. Здесь много лексики о распорядке дня и погоде.\n\n' +
        '**Совет по грамматике.** Сюжет словно создан для **Present Perfect**: важен опыт и результат «к этому моменту».\n\n' +
        '- Phil **has lived** this day a hundred times.\n' +
        '- He **has** never **been** so bored.\n' +
        '- **Have** you ever **had** a day like this?\n\n' +
        'Не путай с Past Simple: если есть точное время в прошлом (yesterday, in 1993), нужен Past Simple.\n\n' +
        '**Что на уроке:** слова о погоде и рутине, разговор Фила с Ритой, текст о завязке и упражнения на Present Perfect.',
      examples: [
        ['Phil is a TV weatherman who hates his job.', 'Фил — телеведущий прогноза погоды, который ненавидит свою работу.'],
        ['A snowstorm stops the team from leaving the town.', 'Снежная буря не даёт съёмочной группе уехать из города.'],
        ['Every morning he wakes up to the same song on the radio.', 'Каждое утро он просыпается под одну и ту же песню по радио.'],
        ['He has lived the same day again and again.', 'Он проживает один и тот же день снова и снова.'],
        ['Have you ever felt stuck in a routine?', 'Тебе когда-нибудь казалось, что ты застрял в рутине?'],
        ['At first, Phil is rude and selfish to everyone.', 'Поначалу Фил груб и эгоистичен со всеми.'],
        ['Nobody has noticed that the day is repeating.', 'Никто не заметил, что день повторяется.'],
      ],
      vocab: [
        { word: 'weatherman', ipa: '/ˈweðərmæn/', translation: 'ведущий прогноза погоды', example: 'Phil has worked as a weatherman for years.' },
        { word: 'forecast', ipa: '/ˈfɔːrkæst/', translation: 'прогноз', example: 'His forecast says the storm will miss the town.' },
        { word: 'snowstorm', ipa: '/ˈsnoʊstɔːrm/', translation: 'снежная буря, метель', example: 'The snowstorm closed all the roads.' },
        { word: 'be stuck', ipa: '/bi ˈstʌk/', translation: 'застрять', example: 'Phil is stuck in a small town in Pennsylvania.' },
        { word: 'wake up', ipa: '/ˌweɪk ˈʌp/', translation: 'просыпаться', example: 'He wakes up at six o\'clock every day.' },
        { word: 'alarm clock', ipa: '/əˈlɑːrm klɑːk/', translation: 'будильник', example: 'The alarm clock rings at exactly the same time.' },
        { word: 'routine', ipa: '/ruːˈtiːn/', translation: 'распорядок, рутина', example: 'His morning routine never changes.' },
        { word: 'again and again', ipa: '/əˈɡen ən əˈɡen/', translation: 'снова и снова', example: 'He hears the same jokes again and again.' },
        { word: 'producer', ipa: '/prəˈduːsər/', translation: 'продюсер', example: 'Rita is the producer of the TV report.' },
        { word: 'rude', ipa: '/ruːd/', translation: 'грубый', example: 'Phil is rude to the people in the hotel.' },
        { word: 'selfish', ipa: '/ˈselfɪʃ/', translation: 'эгоистичный', example: 'He only thinks about himself; he is very selfish.' },
        { word: 'improve', ipa: '/ɪmˈpruːv/', translation: 'улучшать(ся), совершенствовать', example: 'He decides to use the time to improve himself.' },
      ],
      phrases: [
        ['Not again!', 'Только не это опять!'],
        ['Haven\'t we done this before?', 'Мы ведь это уже делали?'],
        ['Let\'s start over.', 'Давай начнём сначала.'],
        ['Same time, same place.', 'Там же, в то же время.'],
        ['What have I got to lose?', 'Что я теряю?'],
      ],
      dialogue: {
        title: 'The same morning',
        context: 'Утро в Панксатони. Фил пытается объяснить Рите, что этот день уже был. Сцена написана для курса.',
        lines: [
          { speaker: 'Phil', text: 'Rita, listen to me. I\'ve already lived this day.', translation: 'Рита, послушай. Я уже прожил этот день.' },
          { speaker: 'Rita', text: 'What do you mean? It\'s only eight o\'clock.', translation: 'В смысле? Сейчас только восемь утра.' },
          { speaker: 'Phil', text: 'I\'ve heard the same song, seen the same people and eaten the same breakfast. Twice!', translation: 'Я слышал ту же песню, видел тех же людей и ел тот же завтрак. Дважды!' },
          { speaker: 'Rita', text: 'Maybe you\'re just tired. You haven\'t slept well since we arrived.', translation: 'Может, ты просто устал. Ты плохо спишь с тех пор, как мы приехали.' },
          { speaker: 'Phil', text: 'I\'m serious. Ask me anything. I know what everybody is going to say.', translation: 'Я серьёзно. Спроси что угодно. Я знаю, что все сейчас скажут.' },
          { speaker: 'Rita', text: 'Okay. What is Larry going to say when he comes in?', translation: 'Хорошо. Что скажет Ларри, когда войдёт?' },
          { speaker: 'Phil', text: 'He\'s going to complain about the snow and ask for coffee.', translation: 'Он начнёт жаловаться на снег и попросит кофе.' },
          { speaker: 'Rita', text: 'Well, that\'s easy. Larry has complained about the snow all week!', translation: 'Ну, это несложно. Ларри жалуется на снег всю неделю!' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'Phil ___ the same day many times.',
          options: ['has lived', 'is living since', 'lives since'],
          answer: 0,
          explanation: 'Опыт к настоящему моменту без точного времени — Present Perfect: has lived.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'Phil came to Punxsutawney ___.',
          options: ['yesterday', 'ever', 'yet'],
          answer: 0,
          explanation: 'Came — Past Simple, с ним уместно точное время в прошлом: yesterday. Ever и yet в таком утверждении не ставятся.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'He only thinks about himself. He is very ___.',
          options: ['selfish', 'stuck', 'improved'],
          answer: 0,
          explanation: 'Selfish — эгоистичный: думает только о себе.',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'Have you ever ___ a day that never ended?',
          answers: ['had'],
          hint: 'have',
          explanation: 'Have you ever + третья форма глагола: have — had.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'The roads are closed, so the TV team is ___ in the town.',
          answers: ['stuck'],
          hint: 'застрял',
          explanation: 'Be stuck — застрять, не иметь возможности уехать.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'Phil ___ never been so bored in his life as he is now.',
          answers: ['has'],
          hint: 'вспомогательный глагол',
          explanation: 'Present Perfect для he: has + been.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Он уже прожил этот день».',
          answer: 'He has already lived this day.',
          distractors: ['yesterday'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Будильник звонит в одно и то же время».',
          answer: 'The alarm clock rings at the same time.',
          distractors: ['in'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['forecast', 'прогноз'],
            ['snowstorm', 'метель'],
            ['routine', 'распорядок'],
            ['producer', 'продюсер'],
            ['improve', 'совершенствовать'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'The forecast said the storm would miss the town, but by the evening all the roads were closed because of the snow.',
          prompt: 'Почему закрыли дороги?',
          options: ['Из-за снегопада', 'Из-за праздника', 'Из-за ремонта'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'He wakes up and hears the same song again.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'I have lived this day before.',
          translation: 'Я уже проживал этот день.',
        },
        {
          id: 'e13', type: 'reading',
          title: 'The longest day',
          passage:
            'Phil Connors is a weatherman on a TV channel in Pittsburgh. Every February, he has to go to the small town of Punxsutawney to report on Groundhog Day. Thousands of people come to watch a groundhog and find out if spring will come early. Phil has done this report several times, and he hates it. He thinks the town is boring and the people are silly.\n\n' +
            'This year, his producer Rita and the cameraman Larry come with him. After the report, Phil wants to leave immediately, but a snowstorm closes the roads. Phil predicted that the storm would not reach the town, but he was wrong.\n\n' +
            'The next morning, his alarm clock rings at six. He hears the same song on the radio, meets the same people in the street and watches the same festival. It is Groundhog Day again! At first he thinks it is a bad dream, but the same thing happens the next day, and the day after that. Nobody else has noticed anything. Phil is stuck, and he has no idea how to escape.',
          questions: [
            {
              prompt: 'How does Phil feel about the Groundhog Day report?',
              options: ['He hates it.', 'He has always loved it.', 'He has never done it before.'],
              answer: 0,
            },
            {
              prompt: 'Why can\'t the team leave the town?',
              options: ['A snowstorm has closed the roads.', 'Their car has broken down.', 'Rita wants to stay longer.'],
              answer: 0,
            },
            {
              prompt: 'Who notices that the day is repeating?',
              options: ['Only Phil', 'Phil and Rita', 'Everyone in the town'],
              answer: 0,
            },
          ],
        },
      ],
      summary: [
        'Слова сюжета: weatherman, forecast, snowstorm, be stuck, routine, again and again.',
        'Present Perfect — опыт и результат: He has lived this day many times.',
        'Ever, never, already — частые спутники Present Perfect; yesterday, last week — Past Simple.',
        'Wake up, alarm clock, routine — пригодятся, чтобы рассказать и о своём утре.',
      ],
      sources: [{ title: 'Wikipedia: Groundhog Day (film)', url: 'https://en.wikipedia.org/wiki/Groundhog_Day_(film)', license: 'CC BY-SA 4.0' }],
    },
    {
      id: 'b1-u13-l3',
      title: 'Jurassic Park (1993)',
      topic: 'Film vocabulary: science, danger and safety',
      grammarRef: 'passive-voice',
      theory:
        '**О фильме.** «Парк юрского периода» (Jurassic Park) — научно-фантастический приключенческий фильм Стивена Спилберга 1993 года. Миллионер Джон Хэммонд создал на тропическом острове Исла-Нублар у берегов Коста-Рики необычный парк развлечений: в нём живут настоящие динозавры, выращенные из древней ДНК. Инвесторы волнуются, безопасен ли парк, и Хэммонд приглашает экспертов: палеонтолога Алана Гранта, палеоботаника Элли Сэттлер и математика Иэна Малкольма. На экскурсию едут и внуки Хэммонда, Лекс и Тим. Но приближается тропический шторм, а системы безопасности парка оказываются не такими надёжными, как обещал хозяин.\n\n' +
        '**Зачем смотреть на уровне B1.** Герои много объясняют: как устроен парк, как получили динозавров, почему это опасно. Речь чёткая, с понятной научной лексикой, а споры учёных — хороший образец того, как вежливо не соглашаться.\n\n' +
        '**Совет по грамматике.** Когда важно, что сделали, а не кто, нужен **пассив**: be + третья форма глагола.\n\n' +
        '- The dinosaurs **were created** from ancient DNA.\n' +
        '- The park **is protected** by electric fences.\n' +
        '- The visitors **were invited** to the island.\n\n' +
        'Исполнителя, если он важен, вводим через **by**. Частая ошибка — забыть be: не «The park protected by fences», а «The park **is** protected».\n\n' +
        '**Что на уроке:** слова о науке, опасности и правилах безопасности, разговор Элли и Гранта, текст о завязке и упражнения на пассив.',
      examples: [
        ['The park was built on a tropical island near Costa Rica.', 'Парк построили на тропическом острове недалеко от Коста-Рики.'],
        ['The dinosaurs were cloned from very old DNA.', 'Динозавров клонировали из очень древней ДНК.'],
        ['Three experts are invited to check the park\'s safety.', 'Трёх экспертов приглашают проверить безопасность парка.'],
        ['Alan Grant has studied dinosaurs all his life.', 'Алан Грант всю жизнь изучал динозавров.'],
        ['The animals are kept behind electric fences.', 'Животных держат за электрическими заборами.'],
        ['Ian Malcolm thinks the park is too dangerous.', 'Иэн Малкольм считает, что парк слишком опасен.'],
        ['The tour is cut short because a storm is coming.', 'Экскурсию сокращают, потому что приближается шторм.'],
      ],
      vocab: [
        { word: 'dinosaur', ipa: '/ˈdaɪnəsɔːr/', translation: 'динозавр', example: 'Alan Grant has never seen a living dinosaur before.' },
        { word: 'extinct', ipa: '/ɪkˈstɪŋkt/', translation: 'вымерший', example: 'Dinosaurs have been extinct for millions of years.' },
        { word: 'island', ipa: '/ˈaɪlənd/', translation: 'остров', example: 'The island can only be reached by boat or helicopter.' },
        { word: 'theme park', ipa: '/ˈθiːm pɑːrk/', translation: 'тематический парк развлечений', example: 'Hammond wants to open the most amazing theme park in the world.' },
        { word: 'clone', ipa: '/kloʊn/', translation: 'клонировать', example: 'The scientists cloned the animals from ancient DNA.' },
        { word: 'DNA', ipa: '/ˌdiː en ˈeɪ/', translation: 'ДНК', example: 'The DNA was found inside an old insect.' },
        { word: 'electric fence', ipa: '/ɪˌlektrɪk ˈfens/', translation: 'электрический забор, ограждение под током', example: 'Each dinosaur area has its own electric fence.' },
        { word: 'safety', ipa: '/ˈseɪfti/', translation: 'безопасность', example: 'The investors are worried about the park\'s safety.' },
        { word: 'dangerous', ipa: '/ˈdeɪndʒərəs/', translation: 'опасный', example: 'Some of the dinosaurs are much more dangerous than others.' },
        { word: 'escape', ipa: '/ɪˈskeɪp/', translation: 'сбежать, вырваться на свободу', example: 'If a dinosaur escaped, nobody could stop it.' },
        { word: 'investor', ipa: '/ɪnˈvestər/', translation: 'инвестор', example: 'The investors have put a lot of money into the park.' },
        { word: 'power outage', ipa: '/ˈpaʊər ˌaʊtɪdʒ/', translation: 'отключение электричества', example: 'During the storm, there is a power outage in the park.' },
        { word: 'tour', ipa: '/tʊr/', translation: 'экскурсия', example: 'The visitors go on a tour of the park in electric cars.' },
      ],
      phrases: [
        ['Stay calm and don\'t move.', 'Сохраняй спокойствие и не двигайся.'],
        ['Is this really safe?', 'Это точно безопасно?'],
        ['Keep your hands inside the car.', 'Руки держи внутри машины.'],
        ['Something is wrong here.', 'Здесь что-то не так.'],
      ],
      dialogue: {
        title: 'Is the park safe?',
        context: 'Элли и Алан в машине во время экскурсии обсуждают, насколько безопасен парк. Сцена написана для курса.',
        lines: [
          { speaker: 'Ellie', text: 'Alan, I still can\'t believe it. These animals were created in a lab!', translation: 'Алан, до сих пор не верится. Этих животных создали в лаборатории!' },
          { speaker: 'Alan', text: 'I know. I\'ve studied dinosaurs for twenty years, and now I can see them.', translation: 'Понимаю. Я двадцать лет изучаю динозавров — и вот могу на них посмотреть.' },
          { speaker: 'Ellie', text: 'But are we safe here? What if one of them escapes?', translation: 'Но мы здесь в безопасности? А если какой-нибудь сбежит?' },
          { speaker: 'Alan', text: 'Every area is protected by an electric fence. At least, that\'s what we were told.', translation: 'Каждый участок защищён забором под током. По крайней мере, так нам сказали.' },
          { speaker: 'Ellie', text: 'And who checks the fences? The park hasn\'t even opened yet.', translation: 'А кто проверяет заборы? Парк ведь ещё даже не открылся.' },
          { speaker: 'Alan', text: 'That\'s why we were invited. The investors want to know if it\'s safe.', translation: 'Поэтому нас и пригласили. Инвесторы хотят знать, безопасно ли тут.' },
          { speaker: 'Ellie', text: 'Look at the sky. A storm is coming.', translation: 'Посмотри на небо. Надвигается шторм.' },
          { speaker: 'Alan', text: 'Then let\'s hope the power stays on.', translation: 'Тогда будем надеяться, что электричество не отключится.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'The dinosaurs ___ from ancient DNA.',
          options: ['were created', 'created', 'have create'],
          answer: 0,
          explanation: 'Динозавров создали люди, сами они ничего не создавали — нужен пассив: were created.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'The park ___ by electric fences.',
          options: ['is protected', 'protects', 'is protecting'],
          answer: 0,
          explanation: 'Забор защищает парк, а не наоборот: is protected by.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'Dinosaurs died out millions of years ago. They are ___.',
          options: ['extinct', 'electric', 'invited'],
          answer: 0,
          explanation: 'Extinct — вымерший.',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'Two days before the storm, three experts ___ invited to the island.',
          answers: ['were', 'had been'],
          hint: 'be',
          explanation: 'Пассив в прошлом: were invited.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'When the power goes off, the electric ___ stop working.',
          answers: ['fences'],
          hint: 'заборы',
          explanation: 'Electric fences — заборы под током, которые держат животных внутри.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'The visitors must stay in their cars during the ___ of the park.',
          answers: ['tour'],
          hint: 'экскурсия',
          explanation: 'Tour — экскурсия, поездка с осмотром.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Динозавров создали из древней ДНК».',
          answer: 'The dinosaurs were created from ancient DNA.',
          distractors: ['by'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Остров охраняют электрические заборы».',
          answer: 'The island is protected by electric fences.',
          distractors: ['from'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['extinct', 'вымерший'],
            ['safety', 'безопасность'],
            ['escape', 'сбежать'],
            ['investor', 'инвестор'],
            ['power outage', 'отключение электричества'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'Attention, please. A tropical storm is coming, so today\'s tour will be shorter. All visitors must return to the main building.',
          prompt: 'Почему экскурсию сокращают?',
          options: ['Приближается шторм', 'Сломалась машина', 'Динозавры спят'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'The park was built on a tropical island.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'Stay in the car and keep calm.',
          translation: 'Оставайтесь в машине и сохраняйте спокойствие.',
        },
        {
          id: 'e13', type: 'reading',
          title: 'An island full of surprises',
          passage:
            'John Hammond is a rich businessman with a big dream. On Isla Nublar, a tropical island near Costa Rica, his company has built a theme park unlike any other. Its main attraction is not a roller coaster but living dinosaurs. The animals were cloned from ancient DNA, and they are kept in large areas behind electric fences.\n\n' +
            'Before the park is opened to the public, the investors want to be sure that it is safe. So Hammond invites three experts to visit: Alan Grant, who studies dinosaur bones, Ellie Sattler, who studies ancient plants, and Ian Malcolm, a mathematician. Hammond\'s two grandchildren, Lex and Tim, join the tour too.\n\n' +
            'At first, the visitors are amazed. They have only seen dinosaurs in books, and now the animals are right in front of them. But Malcolm is not happy. He believes that nature cannot be controlled, and that the park is much more dangerous than Hammond thinks. Soon a storm comes to the island, and the visitors begin to understand that not everything in the park works as it should.',
          questions: [
            {
              prompt: 'What is special about Hammond\'s park?',
              options: ['It has living dinosaurs.', 'It has the biggest roller coaster.', 'It is built under the sea.'],
              answer: 0,
            },
            {
              prompt: 'Why are the experts invited?',
              options: ['To check that the park is safe', 'To catch the dinosaurs', 'To build new fences'],
              answer: 0,
            },
            {
              prompt: 'What does Ian Malcolm believe?',
              options: ['Nature cannot be controlled.', 'The park is completely safe.', 'Dinosaurs should be kept in a zoo.'],
              answer: 0,
            },
          ],
        },
      ],
      summary: [
        'Слова сюжета: dinosaur, extinct, clone, DNA, electric fence, safety, escape.',
        'Пассив: be + третья форма. The dinosaurs were created. The park is protected.',
        'Исполнитель — через by: protected by electric fences.',
        'Не забывай be: The park is protected, а не The park protected.',
      ],
      sources: [{ title: 'Wikipedia: Jurassic Park (film)', url: 'https://en.wikipedia.org/wiki/Jurassic_Park_(film)', license: 'CC BY-SA 4.0' }],
    },
    {
      id: 'b1-u13-l4',
      title: 'Forrest Gump (1994)',
      topic: 'Film vocabulary: a life story',
      grammarRef: 'past-continuous',
      theory:
        '**О фильме.** «Форрест Гамп» (Forrest Gump) — трагикомедия Роберта Земекиса 1994 года с Томом Хэнксом в главной роли. Форрест — добрый и бесхитростный парень из городка Гринбоу в Алабаме. В 1981 году он сидит на скамейке автобусной остановки в Саванне и рассказывает незнакомым людям историю своей жизни. В детстве он носил ортопедические скобы на ногах, над ним смеялись, а лучшим другом была девочка Дженни. Неожиданно оказалось, что Форрест очень быстро бегает, — и это открыло ему путь в университетский футбол, а потом в армию и на войну во Вьетнаме. Его история проходит через многие известные события американской истории XX века.\n\n' +
        '**Зачем смотреть на уровне B1.** Форрест говорит медленно, простыми фразами, а весь фильм — это его рассказ о прошлом. Отличный способ услышать, как по-английски строят историю жизни.\n\n' +
        '**Совет по грамматике.** В рассказе о прошлом часто сочетаются **Past Continuous** (фон, процесс) и **Past Simple** (событие, которое его прервало).\n\n' +
        '- Forrest **was waiting** for the bus when a woman **sat down** next to him.\n' +
        '- While the boys **were chasing** him, he **started** to run.\n\n' +
        'Past Continuous: was / were + глагол с -ing. Подсказка: **while** — обычно с процессом, **when** — часто с коротким событием.\n\n' +
        '**Что на уроке:** слова для рассказа о жизни, сцена на автобусной остановке, текст о детстве Форреста и упражнения на Past Continuous.',
      examples: [
        ['Forrest was sitting at a bus stop when he started his story.', 'Форрест сидел на автобусной остановке, когда начал свой рассказ.'],
        ['He grew up in a small town in Alabama.', 'Он вырос в маленьком городке в Алабаме.'],
        ['As a boy, he had to wear leg braces.', 'В детстве ему приходилось носить скобы на ногах.'],
        ['While some boys were chasing him, he suddenly ran very fast.', 'Пока за ним гнались мальчишки, он вдруг очень быстро побежал.'],
        ['Jenny was his childhood friend.', 'Дженни была его подругой детства.'],
        ['Later he joined the army and went to war.', 'Позже он пошёл в армию и отправился на войну.'],
        ['His friend Bubba was always talking about shrimp.', 'Его друг Бабба всё время говорил о креветках.'],
      ],
      vocab: [
        { word: 'bus stop', ipa: '/ˈbʌs ˌstɑːp/', translation: 'автобусная остановка', example: 'Forrest tells his story at a bus stop.' },
        { word: 'stranger', ipa: '/ˈstreɪndʒər/', translation: 'незнакомец', example: 'He talks to strangers as if they were old friends.' },
        { word: 'life story', ipa: '/ˈlaɪf ˌstɔːri/', translation: 'история жизни', example: 'Not everyone at the bus stop wants to hear his life story.' },
        { word: 'childhood friend', ipa: '/ˈtʃaɪldhʊd ˈfrend/', translation: 'друг (подруга) детства', example: 'Jenny is Forrest\'s childhood friend.' },
        { word: 'grow up', ipa: '/ˌɡroʊ ˈʌp/', translation: 'вырасти, взрослеть', example: 'Forrest grew up with his mother in a big old house.' },
        { word: 'leg braces', ipa: '/ˈleɡ ˌbreɪsɪz/', translation: 'ортопедические скобы на ногах', example: 'The leg braces helped him walk straight.' },
        { word: 'kind-hearted', ipa: '/ˌkaɪndˈhɑːrtɪd/', translation: 'добрый, добросердечный', example: 'Forrest is simple but very kind-hearted.' },
        { word: 'college', ipa: '/ˈkɑːlɪdʒ/', translation: 'университет, колледж', example: 'He went to college because he could run so fast.' },
        { word: 'join the army', ipa: '/ˌdʒɔɪn ði ˈɑːrmi/', translation: 'пойти в армию', example: 'After college, Forrest joined the army.' },
        { word: 'war', ipa: '/wɔːr/', translation: 'война', example: 'He met Lieutenant Dan during the war.' },
        { word: 'shrimp', ipa: '/ʃrɪmp/', translation: 'креветка, креветки', example: 'Bubba knows a hundred ways to cook shrimp.' },
        { word: 'feather', ipa: '/ˈfeðər/', translation: 'перо, пёрышко', example: 'A white feather was flying in the wind.' },
      ],
      phrases: [
        ['Let me tell you a story.', 'Давай расскажу тебе одну историю.'],
        ['I wasn\'t expecting that.', 'Такого я не ожидал.'],
        ['Everybody has a story to tell.', 'Каждому есть что рассказать.'],
        ['One step at a time.', 'Шаг за шагом.'],
      ],
      dialogue: {
        title: 'At the bus stop',
        context: 'Саванна, 1981 год. Форрест сидит на скамейке и заговаривает с женщиной, которая ждёт автобус. Сцена написана для курса.',
        lines: [
          { speaker: 'Forrest', text: 'Hello. My name is Forrest. Forrest Gump.', translation: 'Здравствуйте. Меня зовут Форрест. Форрест Гамп.' },
          { speaker: 'Woman', text: 'Nice to meet you. Are you waiting for the bus too?', translation: 'Очень приятно. Вы тоже ждёте автобус?' },
          { speaker: 'Forrest', text: 'Yes, ma\'am. I was waiting here when the sun came up.', translation: 'Да, мэм. Я сидел тут, ещё когда солнце вставало.' },
          { speaker: 'Woman', text: 'That\'s a long time. What were you doing before that?', translation: 'Долго же. А что вы делали до этого?' },
          { speaker: 'Forrest', text: 'Well, it\'s a long story. When I was a boy, I couldn\'t walk very well.', translation: 'Ну, это долгая история. Когда я был мальчишкой, я плохо ходил.' },
          { speaker: 'Woman', text: 'Really? But you look so healthy now.', translation: 'Правда? Но сейчас вы выглядите таким здоровым.' },
          { speaker: 'Forrest', text: 'One day some boys were chasing me, and I just started running. And I never stopped.', translation: 'Однажды за мной гнались мальчишки, и я просто побежал. И больше не останавливался.' },
          { speaker: 'Woman', text: 'Oh my. Go on, I\'m listening.', translation: 'Надо же. Продолжайте, я слушаю.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'Forrest ___ at the bus stop when a woman sat down next to him.',
          options: ['was waiting', 'waits', 'has waited'],
          answer: 0,
          explanation: 'Процесс в прошлом, который прервало событие: was waiting… when… sat down.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'While the boys were chasing him, Forrest suddenly ___ to run.',
          options: ['started', 'was start', 'starts'],
          answer: 0,
          explanation: 'Короткое событие на фоне процесса — Past Simple: started.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'Forrest is never mean to anyone. He is very ___.',
          options: ['kind-hearted', 'dangerous', 'rude'],
          answer: 0,
          explanation: 'Kind-hearted — добрый, с добрым сердцем.',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'Jenny ___ in college when Forrest became a football star.',
          answers: ['was studying'],
          hint: 'study, Past Continuous',
          explanation: 'Past Continuous: was + studying — фон, на котором произошло событие.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'As a boy, Forrest had to wear leg ___ to walk straight.',
          answers: ['braces'],
          hint: 'скобы',
          explanation: 'Leg braces — ортопедические скобы на ногах.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'Bubba dreams of having his own boat and catching ___.',
          answers: ['shrimp', 'shrimps'],
          hint: 'креветки',
          explanation: 'Shrimp во множественном числе обычно не меняется: shrimp.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Он ждал автобус, когда она села рядом».',
          answer: 'He was waiting for the bus when she sat down.',
          distractors: ['while'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Форрест рассказывает незнакомцам историю своей жизни».',
          answer: 'Forrest tells strangers the story of his life.',
          distractors: ['says'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['stranger', 'незнакомец'],
            ['grow up', 'вырасти'],
            ['join the army', 'пойти в армию'],
            ['feather', 'пёрышко'],
            ['childhood friend', 'друг детства'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'When I was a little boy, I couldn\'t walk well, so the doctor gave me special braces for my legs.',
          prompt: 'Почему мальчику дали скобы для ног?',
          options: ['Ему было трудно ходить', 'Он слишком быстро бегал', 'Он упал с велосипеда'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'He was sitting on a bench and talking to strangers.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'Jenny was my best friend when we were kids.',
          translation: 'Дженни была моей лучшей подругой, когда мы были детьми.',
        },
        {
          id: 'e13', type: 'reading',
          title: 'A man with a story',
          passage:
            'It is 1981. A man in a white suit is sitting on a bench at a bus stop in Savannah, Georgia. His name is Forrest Gump, and while he is waiting for the bus, he starts telling his life story to the people next to him.\n\n' +
            'Forrest grew up in Greenbow, a small town in Alabama, in the 1950s. He lived with his mother, who loved him very much and always believed in him. As a child, Forrest had problems with his back, so he had to wear leg braces. Other children often laughed at him. Only one girl, Jenny, was kind to him on the school bus, and they soon became best friends.\n\n' +
            'One day, while some boys were chasing him on their bikes, something amazing happened: Forrest ran so fast that his leg braces broke, and he left the boys far behind. Running changed his life. Years later, he was running across a football field when a college coach noticed him. After college, he joined the army and was sent to Vietnam. There he met two people who became very important to him: his friend Bubba and Lieutenant Dan.',
          questions: [
            {
              prompt: 'Where does Forrest tell his story?',
              options: ['At a bus stop', 'On a school bus', 'In a hospital'],
              answer: 0,
            },
            {
              prompt: 'Who was kind to Forrest when he was a child?',
              options: ['Jenny', 'The boys on bikes', 'Lieutenant Dan'],
              answer: 0,
            },
            {
              prompt: 'What happened while the boys were chasing him?',
              options: ['He ran so fast that his braces broke.', 'He fell and hurt his back.', 'His mother stopped the boys.'],
              answer: 0,
            },
          ],
        },
      ],
      summary: [
        'Слова сюжета: stranger, life story, grow up, childhood friend, join the army, war.',
        'Past Continuous: was / were + -ing — фон или процесс в прошлом.',
        'Процесс прервало событие: He was waiting when she sat down.',
        'While — чаще с процессом, when — с коротким событием.',
      ],
      sources: [{ title: 'Wikipedia: Forrest Gump', url: 'https://en.wikipedia.org/wiki/Forrest_Gump', license: 'CC BY-SA 4.0' }],
    },
    {
      id: 'b1-u13-l5',
      title: 'Harry Potter and the Philosopher\'s Stone (2001)',
      topic: 'Film vocabulary: magic, school and rules',
      grammarRef: 'modal-verbs',
      theory:
        '**О фильме.** «Гарри Поттер и философский камень» — фэнтези Криса Коламбуса 2001 года по первой книге Джоан Роулинг. В Великобритании фильм вышел как **Harry Potter and the Philosopher\'s Stone**, а в США — как **Harry Potter and the Sorcerer\'s Stone**: американский издатель опасался, что слово «философский» отпугнёт юных читателей. Гарри — сирота, он живёт у неприветливых родственников Дурслей, которые скрывают от него правду. Перед его одиннадцатым днём рождения приходит лавина писем, а потом великан Хагрид сообщает: Гарри — волшебник, и его ждут в школе чародейства Хогвартс. Там Гарри узнаёт, что знаменит в мире магов, находит друзей — Рона и Гермиону — и вместе с ними начинает интересоваться загадочным запретным коридором.\n\n' +
        '**Зачем смотреть на уровне B1.** Школьная жизнь, уроки, правила, дружба — лексика понятная, а герои часто говорят коротко и эмоционально. Акцент британский, но в уроке мы пишем по-американски, как во всём курсе.\n\n' +
        '**Совет по грамматике.** В Хогвартсе много правил, и это повод повторить модальные глаголы:\n\n' +
        '- **must / have to** — обязан: Students **have to** wear robes.\n' +
        '- **mustn\'t** — нельзя: You **mustn\'t** go into the forbidden corridor.\n' +
        '- **don\'t have to** — не обязательно: You **don\'t have to** bring a pet.\n\n' +
        'Главная ловушка: mustn\'t и don\'t have to — совсем не одно и то же.\n\n' +
        '**Что на уроке:** слова о магии и школе, разговор Гарри и Рона, текст о завязке и упражнения на модальные глаголы.',
      examples: [
        ['Harry is an orphan who lives with his aunt and uncle.', 'Гарри — сирота, который живёт у тёти и дяди.'],
        ['Hundreds of letters arrive before his eleventh birthday.', 'Перед его одиннадцатым днём рождения приходят сотни писем.'],
        ['Hagrid tells Harry that he is a wizard.', 'Хагрид говорит Гарри, что тот волшебник.'],
        ['Hogwarts is a boarding school for young witches and wizards.', 'Хогвартс — школа-интернат для юных ведьм и волшебников.'],
        ['Students mustn\'t go into the forbidden corridor.', 'Ученикам нельзя ходить в запретный коридор.'],
        ['First-year students have to learn simple spells.', 'Первокурсники должны учить простые заклинания.'],
        ['Ron and Hermione soon become Harry\'s best friends.', 'Рон и Гермиона скоро становятся лучшими друзьями Гарри.'],
      ],
      vocab: [
        { word: 'wizard', ipa: '/ˈwɪzərd/', translation: 'волшебник, маг', example: 'Harry didn\'t know he was a wizard until he was eleven.' },
        { word: 'witch', ipa: '/wɪtʃ/', translation: 'ведьма, волшебница', example: 'Hermione is a very clever young witch.' },
        { word: 'magic', ipa: '/ˈmædʒɪk/', translation: 'магия, волшебство', example: 'The Dursleys hate everything that has to do with magic.' },
        { word: 'wand', ipa: '/wɑːnd/', translation: 'волшебная палочка', example: 'Every student needs a wand for class.' },
        { word: 'spell', ipa: '/spel/', translation: 'заклинание', example: 'Ron can\'t get the spell right.' },
        { word: 'owl', ipa: '/aʊl/', translation: 'сова', example: 'An owl brings Harry his letter.' },
        { word: 'orphan', ipa: '/ˈɔːrfən/', translation: 'сирота', example: 'Harry became an orphan when he was a baby.' },
        { word: 'relatives', ipa: '/ˈrelətɪvz/', translation: 'родственники', example: 'His relatives treat him badly.' },
        { word: 'boarding school', ipa: '/ˈbɔːrdɪŋ ˌskuːl/', translation: 'школа-интернат', example: 'At a boarding school, students live and study in the same place.' },
        { word: 'headmaster', ipa: '/ˈhedˌmæstər/', translation: 'директор школы', example: 'Professor Dumbledore is the headmaster of Hogwarts.' },
        { word: 'forbidden', ipa: '/fərˈbɪdən/', translation: 'запрещённый, запретный', example: 'The third-floor corridor is forbidden this year.' },
        { word: 'broomstick', ipa: '/ˈbruːmstɪk/', translation: 'метла (для полётов)', example: 'Harry learns to fly on a broomstick.' },
        { word: 'invitation', ipa: '/ˌɪnvɪˈteɪʃən/', translation: 'приглашение', example: 'His uncle tries to hide the invitation from him.' },
      ],
      phrases: [
        ['We\'re going to be late for class!', 'Мы опоздаем на урок!'],
        ['That\'s against the rules.', 'Это против правил.'],
        ['I\'ve got a bad feeling about this.', 'У меня нехорошее предчувствие.'],
        ['Friends stick together.', 'Друзья держатся вместе.'],
      ],
      dialogue: {
        title: 'The first day at Hogwarts',
        context: 'Гарри и Рон после первого урока обсуждают школьные правила. Сцена написана для курса.',
        lines: [
          { speaker: 'Ron', text: 'I can\'t believe how many rules there are here.', translation: 'Поверить не могу, сколько тут правил.' },
          { speaker: 'Harry', text: 'I know. We have to be in our rooms by nine, and we mustn\'t go out at night.', translation: 'Да уж. Мы должны быть в комнатах к девяти, а ночью выходить нельзя.' },
          { speaker: 'Ron', text: 'And we mustn\'t go near the corridor on the third floor. Nobody knows why.', translation: 'И к коридору на третьем этаже подходить нельзя. Никто не знает почему.' },
          { speaker: 'Harry', text: 'That makes me want to go there even more.', translation: 'От этого мне ещё больше хочется туда сходить.' },
          { speaker: 'Ron', text: 'Hermione will be angry. She says we have to follow every rule.', translation: 'Гермиона разозлится. Она говорит, что мы должны соблюдать все правила.' },
          { speaker: 'Harry', text: 'Well, at least we don\'t have to do homework on the first day.', translation: 'Ну, хотя бы в первый день домашку делать не надо.' },
          { speaker: 'Ron', text: 'Actually, we do. Professor McGonagall gave us a whole page of spells.', translation: 'Вообще-то надо. Профессор Макгонагалл задала нам целую страницу заклинаний.' },
          { speaker: 'Harry', text: 'Then we should go to the library before dinner.', translation: 'Тогда стоит сходить в библиотеку до ужина.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'Students ___ go into the forbidden corridor. It\'s against the rules.',
          options: ['mustn\'t', 'don\'t have to', 'must'],
          answer: 0,
          explanation: 'Запрет — mustn\'t. Don\'t have to значит «не обязательно», а это не запрет.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'Pets are allowed but not required. You ___ bring an owl to school.',
          options: ['don\'t have to', 'mustn\'t', 'have to'],
          answer: 0,
          explanation: 'Можно, но не обязательно — don\'t have to.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'Harry lost his parents when he was a baby. He is an ___.',
          options: ['orphan', 'owl', 'invitation'],
          answer: 0,
          explanation: 'Orphan — сирота, ребёнок без родителей.',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'Hagrid tells Harry that he is a ___ and can do magic.',
          answers: ['wizard'],
          hint: 'волшебник',
          explanation: 'Wizard — волшебник. Для девочки говорят witch.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'You ___ be late for class, or Professor McGonagall will be angry.',
          answers: ['mustn\'t', 'shouldn\'t', 'can\'t'],
          hint: 'нельзя',
          explanation: 'Запрет или сильный совет: mustn\'t, shouldn\'t, can\'t.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'In the world of wizards, letters are usually delivered by ___.',
          answers: ['owls', 'an owl'],
          hint: 'совы',
          explanation: 'Owl — сова. Совы носят почту волшебников.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Ученикам нельзя ходить в запретный коридор».',
          answer: 'Students mustn\'t go into the forbidden corridor.',
          distractors: ['don\'t'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Гарри вырос у своих неприветливых родственников».',
          answer: 'Harry grew up with his unkind relatives.',
          distractors: ['by'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['wand', 'волшебная палочка'],
            ['spell', 'заклинание'],
            ['broomstick', 'метла'],
            ['boarding school', 'школа-интернат'],
            ['headmaster', 'директор школы'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'Hi, Harry. This is your invitation. You have a place at our school of magic, and the train leaves on the first of September.',
          prompt: 'Что это за сообщение?',
          options: ['Приглашение в школу магии', 'Письмо от тёти', 'Билет на футбольный матч'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'You must not leave the castle at night.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'We have to stay together and help each other.',
          translation: 'Нам нужно держаться вместе и помогать друг другу.',
        },
        {
          id: 'e13', type: 'reading',
          title: 'The boy who didn\'t know',
          passage:
            'Harry Potter has lived with his aunt, uncle and cousin since he was a baby. His parents died, and his relatives, the Dursleys, don\'t like him at all. He has to sleep in a small cupboard under the stairs, and he never gets nice presents. The Dursleys are ordinary people who hate anything strange, and they have kept a big secret from him.\n\n' +
            'Just before Harry\'s eleventh birthday, letters with his name on them start to arrive. His uncle destroys them, but more and more letters come every day. In the end, a giant man called Hagrid finds Harry and tells him the truth: Harry is a wizard, and he has a place at Hogwarts, a boarding school for young witches and wizards. Harry also learns that he is famous in the magic world, because he survived an attack by a dark wizard when he was a baby.\n\n' +
            'At Hogwarts, Harry makes two good friends, Ron and Hermione. The school is exciting, but it also has strict rules. One of them is very strange: students mustn\'t go into a certain corridor. Of course, the three friends want to know why.',
          questions: [
            {
              prompt: 'Where does Harry sleep at the Dursleys\' house?',
              options: ['In a cupboard under the stairs', 'In his cousin\'s room', 'In the garden'],
              answer: 0,
            },
            {
              prompt: 'Who tells Harry that he is a wizard?',
              options: ['Hagrid', 'His uncle', 'Hermione'],
              answer: 0,
            },
            {
              prompt: 'Why is Harry famous in the magic world?',
              options: ['He survived an attack as a baby.', 'He is the best student at Hogwarts.', 'His uncle is a famous wizard.'],
              answer: 0,
            },
          ],
        },
      ],
      summary: [
        'Слова сюжета: wizard, witch, wand, spell, owl, boarding school, forbidden.',
        'Must / have to — обязанность; mustn\'t — запрет; don\'t have to — не обязательно.',
        'В Великобритании — Philosopher\'s Stone, в США — Sorcerer\'s Stone.',
      ],
      sources: [{ title: 'Wikipedia: Harry Potter and the Philosopher\'s Stone (film)', url: 'https://en.wikipedia.org/wiki/Harry_Potter_and_the_Philosopher%27s_Stone_(film)', license: 'CC BY-SA 4.0' }],
    },
    {
      id: 'b1-u13-l6',
      title: 'The Terminal (2004)',
      topic: 'Film vocabulary: airports and documents',
      grammarRef: 'modals-of-deduction',
      theory:
        '**О фильме.** «Терминал» (The Terminal) — трагикомедия Стивена Спилберга 2004 года с Томом Хэнксом. Виктор Наворски прилетает в нью-йоркский аэропорт имени Кеннеди из выдуманной восточноевропейской страны Кракожии. Пока он в воздухе, на родине происходит переворот. США не признают новое правительство, паспорт Виктора становится недействительным, и он не может ни въехать в страну, ни улететь домой. Ему остаётся одно — жить прямо в терминале. Начальник службы аэропорта Фрэнк Диксон мечтает поскорее избавиться от странного гостя, а Виктор тем временем учит английский, обустраивает себе «дом» у закрытого выхода на посадку и заводит друзей среди работников аэропорта. Знакомится он и со стюардессой Амелией.\n\n' +
        '**Зачем смотреть на уровне B1.** Виктор сам учит английский по ходу фильма, поэтому многие разговоры медленные и простые. А ещё это готовый разговорник для аэропорта: паспортный контроль, таможня, бланки, выходы на посадку.\n\n' +
        '**Совет по грамматике.** Работники аэропорта всё время гадают, кто такой Виктор. Для догадок нужны **модальные глаголы предположения**:\n\n' +
        '- **must** — наверняка: He **must** be tired.\n' +
        '- **might / could** — возможно: He **might** be a tourist.\n' +
        '- **can\'t** — не может быть: He **can\'t** be dangerous.\n\n' +
        'Обрати внимание: «не может быть» — **can\'t**, а не mustn\'t.\n\n' +
        '**Что на уроке:** слова об аэропорте и документах, разговор двух работников, текст о завязке и упражнения на предположения.',
      examples: [
        ['Viktor arrives at JFK Airport in New York.', 'Виктор прилетает в аэропорт Кеннеди в Нью-Йорке.'],
        ['While he is flying, there is a coup in his homeland.', 'Пока он в полёте, на его родине происходит переворот.'],
        ['His passport is suddenly invalid.', 'Его паспорт внезапно становится недействительным.'],
        ['He is stranded in the terminal with only his luggage.', 'Он застрял в терминале с одним только багажом.'],
        ['He must be very lonely at night.', 'Ночью ему, наверное, очень одиноко.'],
        ['He can\'t be a criminal; he\'s too kind.', 'Он не может быть преступником: он слишком добрый.'],
        ['He makes friends with a janitor and a food delivery worker.', 'Он дружится с уборщиком и с парнем, который развозит еду.'],
      ],
      vocab: [
        { word: 'terminal', ipa: '/ˈtɜːrmɪnəl/', translation: 'терминал (аэропорта)', example: 'Viktor knows every corner of the terminal.' },
        { word: 'passport', ipa: '/ˈpæspɔːrt/', translation: 'паспорт', example: 'The officer takes his passport and his ticket.' },
        { word: 'invalid', ipa: '/ɪnˈvælɪd/', translation: 'недействительный', example: 'Because of the coup, his passport is invalid.' },
        { word: 'customs', ipa: '/ˈkʌstəmz/', translation: 'таможня', example: 'He waits for hours near customs.' },
        { word: 'immigration officer', ipa: '/ˌɪmɪˈɡreɪʃən ˌɑːfɪsər/', translation: 'сотрудник иммиграционной службы', example: 'The immigration officer can\'t let him into the country.' },
        { word: 'gate', ipa: '/ɡeɪt/', translation: 'выход на посадку', example: 'He sleeps at a gate that is closed for repairs.' },
        { word: 'flight attendant', ipa: '/ˈflaɪt əˌtendənt/', translation: 'бортпроводник, стюардесса', example: 'Amelia is a flight attendant who often flies to New York.' },
        { word: 'stranded', ipa: '/ˈstrændɪd/', translation: 'застрявший, оказавшийся в безвыходном положении', example: 'Thousands of passengers were stranded because of the storm.' },
        { word: 'homeland', ipa: '/ˈhoʊmlænd/', translation: 'родина', example: 'He watches the news about his homeland on TV.' },
        { word: 'luggage', ipa: '/ˈlʌɡɪdʒ/', translation: 'багаж', example: 'All he has is one bag of luggage.' },
        { word: 'janitor', ipa: '/ˈdʒænɪtər/', translation: 'уборщик', example: 'The old janitor doesn\'t trust Viktor at first.' },
        { word: 'fill out a form', ipa: '/ˌfɪl ˈaʊt ə ˈfɔːrm/', translation: 'заполнить бланк', example: 'Every day, Viktor fills out the same form.' },
      ],
      phrases: [
        ['I\'m afraid I don\'t understand.', 'Боюсь, я не понимаю.'],
        ['Could you say that more slowly?', 'Не могли бы вы сказать помедленнее?'],
        ['I\'ll wait. I\'m very patient.', 'Я подожду. Я очень терпеливый.'],
        ['Is there anything I can do to help?', 'Я могу чем-нибудь помочь?'],
      ],
      dialogue: {
        title: 'The man at gate twelve',
        context: 'Двое работников аэропорта, Дана и Сэм, наблюдают за Виктором и гадают, кто он такой. Персонажи сцены придуманы для курса.',
        lines: [
          { speaker: 'Dana', text: 'Do you see that man by the window? He\'s been here all week.', translation: 'Видишь того мужчину у окна? Он тут всю неделю.' },
          { speaker: 'Sam', text: 'He must be waiting for a very late flight.', translation: 'Наверное, ждёт какой-то очень задержанный рейс.' },
          { speaker: 'Dana', text: 'A week late? That can\'t be true. And he sleeps on the chairs at night.', translation: 'Опоздавший на неделю? Быть такого не может. И ночью он спит на креслах.' },
          { speaker: 'Sam', text: 'Then he might have a problem with his documents.', translation: 'Тогда, может, у него проблемы с документами.' },
          { speaker: 'Dana', text: 'I heard his passport is invalid. Something happened in his country.', translation: 'Я слышала, у него паспорт недействителен. Что-то случилось у него на родине.' },
          { speaker: 'Sam', text: 'Poor guy. He must be really lonely.', translation: 'Бедняга. Ему, наверное, очень одиноко.' },
          { speaker: 'Dana', text: 'Maybe, but he\'s always smiling. Yesterday he helped me carry boxes.', translation: 'Может быть, но он всё время улыбается. Вчера помог мне таскать коробки.' },
          { speaker: 'Sam', text: 'Well, he can\'t be a bad person, then. Let\'s offer him some coffee.', translation: 'Ну, значит, он точно не плохой человек. Давай угостим его кофе.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'Viktor has eaten airport food for weeks. He ___ be really tired of it.',
          options: ['must', 'can\'t', 'mustn\'t'],
          answer: 0,
          explanation: 'Уверенная догадка «наверняка» — must. Mustn\'t — это запрет, а не предположение.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'He speaks very little English, so he ___ be from New York.',
          options: ['can\'t', 'must', 'has to'],
          answer: 0,
          explanation: 'Уверенность, что это не так, — can\'t be.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'Without a valid passport, Viktor can\'t get past ___.',
          options: ['immigration', 'the janitor', 'his homeland'],
          answer: 0,
          explanation: 'Без действительного паспорта не пропустит паспортный контроль (immigration).',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'After the coup, Viktor\'s passport is no longer valid. It is ___.',
          answers: ['invalid'],
          hint: 'недействительный',
          explanation: 'Invalid — недействительный; ударение на второй слог: inVALid.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'He can\'t enter the country or fly home. He is ___ at the airport.',
          answers: ['stranded', 'stuck'],
          hint: 'застрял',
          explanation: 'Stranded или stuck — оказаться там, откуда нельзя выбраться.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'The officer gives Viktor a form and asks him to fill it ___.',
          answers: ['out', 'in'],
          hint: 'заполнить',
          explanation: 'Fill out (в Британии чаще fill in) — заполнить бланк.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Должно быть, он из другой страны».',
          answer: 'He must be from another country.',
          distractors: ['can'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Он не может ни въехать в страну, ни вернуться домой».',
          answer: 'He can neither enter the country nor go home.',
          distractors: ['or'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['customs', 'таможня'],
            ['gate', 'выход на посадку'],
            ['flight attendant', 'стюардесса'],
            ['homeland', 'родина'],
            ['janitor', 'уборщик'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'Attention, please. Passengers on the flight to Chicago should go to gate twelve. Boarding will begin in ten minutes.',
          prompt: 'Что нужно сделать пассажирам рейса в Чикаго?',
          options: ['Пройти к выходу на посадку', 'Получить багаж', 'Пройти таможню'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'I am sorry, but your passport is not valid.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'Excuse me, where can I fill out this form?',
          translation: 'Извините, где можно заполнить этот бланк?',
        },
        {
          id: 'e13', type: 'reading',
          title: 'A home without a country',
          passage:
            'Viktor Navorski lands at JFK Airport in New York with one bag and a lot of hope. But while he was flying, something terrible happened in his country, Krakozhia: the government was overthrown. The United States does not recognize the new government, so Viktor\'s passport is suddenly invalid.\n\n' +
            'The officers explain the situation to him, but Viktor speaks very little English and doesn\'t understand. He cannot enter the United States, and he cannot fly home either. Frank Dixon, the airport official who is responsible for the terminal, tells him to wait. So Viktor waits. And waits.\n\n' +
            'Days become weeks. Viktor has no money, so he has to be creative. He sleeps at a gate that is closed for repairs, finds ways to get food and learns English from books and TV. Little by little, he makes friends with the people who work at the airport, like an old janitor and a young man who delivers food to the planes. He also meets Amelia, a friendly flight attendant. Dixon, however, would like Viktor to become somebody else\'s problem as soon as possible.',
          questions: [
            {
              prompt: 'Why is Viktor\'s passport invalid?',
              options: ['The government of his country was overthrown.', 'He lost it on the plane.', 'It was too old.'],
              answer: 0,
            },
            {
              prompt: 'Where does Viktor sleep?',
              options: ['At a gate that is closed for repairs', 'In a hotel near the airport', 'On the plane'],
              answer: 0,
            },
            {
              prompt: 'What does Frank Dixon want?',
              options: ['He wants Viktor to become someone else\'s problem.', 'He wants to help Viktor go home.', 'He wants Viktor to work for him.'],
              answer: 0,
            },
          ],
        },
      ],
      summary: [
        'Слова сюжета: terminal, passport, invalid, customs, gate, stranded, fill out a form.',
        'Догадки: must — наверняка, might / could — возможно, can\'t — не может быть.',
        'Не путай: mustn\'t — запрет, can\'t be — «не может быть».',
        'Could you say that more slowly? — спасительная фраза в любом аэропорту.',
      ],
      sources: [{ title: 'Wikipedia: The Terminal', url: 'https://en.wikipedia.org/wiki/The_Terminal', license: 'CC BY-SA 4.0' }],
    },
    {
      id: 'b1-u13-l7',
      title: 'The Devil Wears Prada (2006)',
      topic: 'Film vocabulary: office, fashion and a difficult boss',
      grammarRef: 'phrasal-verbs',
      theory:
        '**О фильме.** «Дьявол носит Prada» (The Devil Wears Prada) — комедийная драма Дэвида Франкела 2006 года по роману Лорен Вайсбергер. Энди Сакс (Энн Хэтэуэй) недавно окончила университет и мечтает стать серьёзной журналисткой. Модой она совсем не интересуется, но получает место младшей помощницы Миранды Пристли (Мерил Стрип) — властного и требовательного главного редактора нью-йоркского модного журнала Runway. Энди собирается продержаться год, чтобы потом её взяли в любую редакцию. Но Миранда даёт невыполнимые поручения, старшая помощница Эмили смотрит на новенькую свысока, а коллеги оценивают её по туфлям. Помогает только модный директор Найджел. Чем лучше Энди справляется, тем меньше времени остаётся на друзей и на её парня Нейта.\n\n' +
        '**Зачем смотреть на уровне B1.** Это настоящий курс офисного английского: поручения, звонки, встречи, сроки. Речь быстрая и деловая, но фразы короткие и часто повторяются.\n\n' +
        '**Совет по лексике.** В офисной речи много **фразовых глаголов**:\n\n' +
        '- **put up with** — терпеть: Andy **puts up with** a lot.\n' +
        '- **pick up** — забрать: She **picks up** the coffee.\n' +
        '- **give up** — бросить, сдаться: Don\'t **give up**!\n' +
        '- **deal with** — справляться с: She **deals with** every problem.\n\n' +
        'Смысл фразового глагола часто не равен сумме частей, поэтому учи их целиком, как отдельные слова.\n\n' +
        '**Что на уроке:** слова об офисе и моде, разговор Энди с Найджелом, текст о завязке и упражнения на фразовые глаголы.',
      examples: [
        ['Andy is a college graduate who wants to be a journalist.', 'Энди — выпускница университета, которая хочет стать журналисткой.'],
        ['She gets a job as an assistant at a fashion magazine.', 'Она устраивается помощницей в модный журнал.'],
        ['Miranda Priestly is the editor-in-chief of Runway.', 'Миранда Пристли — главный редактор журнала Runway.'],
        ['Miranda is the most demanding boss Andy has ever had.', 'Миранда — самый требовательный начальник, какой когда-либо был у Энди.'],
        ['Andy has to run errands for Miranda all day long.', 'Энди целыми днями выполняет поручения Миранды.'],
        ['Her coworkers laugh at her clothes.', 'Коллеги смеются над её одеждой.'],
        ['She puts up with a lot because she needs the experience.', 'Она многое терпит, потому что ей нужен опыт.'],
      ],
      vocab: [
        { word: 'assistant', ipa: '/əˈsɪstənt/', translation: 'помощник, ассистент', example: 'Andy is Miranda\'s second assistant.' },
        { word: 'editor-in-chief', ipa: '/ˌedɪtər ɪn ˈtʃiːf/', translation: 'главный редактор', example: 'The editor-in-chief decides what goes into the magazine.' },
        { word: 'magazine', ipa: '/ˈmæɡəziːn/', translation: 'журнал', example: 'Runway is the most important fashion magazine in the city.' },
        { word: 'fashion', ipa: '/ˈfæʃən/', translation: 'мода', example: 'At first, Andy thinks fashion is silly.' },
        { word: 'demanding', ipa: '/dɪˈmændɪŋ/', translation: 'требовательный', example: 'Miranda is extremely demanding and rarely says thank you.' },
        { word: 'college graduate', ipa: '/ˈkɑːlɪdʒ ˌɡrædʒuət/', translation: 'выпускник вуза', example: 'Many college graduates would love this job.' },
        { word: 'journalist', ipa: '/ˈdʒɜːrnəlɪst/', translation: 'журналист', example: 'Andy wants to work as a journalist for a newspaper.' },
        { word: 'outfit', ipa: '/ˈaʊtfɪt/', translation: 'наряд, образ', example: 'Nigel finds her a stylish outfit for work.' },
        { word: 'run errands', ipa: '/ˌrʌn ˈerəndz/', translation: 'выполнять поручения, бегать по делам', example: 'She spends her lunch break running errands.' },
        { word: 'put up with', ipa: '/pʊt ˈʌp wɪð/', translation: 'терпеть, мириться', example: 'How long can she put up with this?' },
        { word: 'pick up', ipa: '/ˌpɪk ˈʌp/', translation: 'забрать, заехать за', example: 'She has to pick up the coffee before eight.' },
        { word: 'coworker', ipa: '/ˈkoʊˌwɜːrkər/', translation: 'коллега', example: 'Her coworkers are surprised by her old sweater.' },
        { word: 'deadline', ipa: '/ˈdedlaɪn/', translation: 'крайний срок', example: 'The deadline for the new issue is on Friday.' },
      ],
      phrases: [
        ['I\'m on it.', 'Уже занимаюсь.'],
        ['Leave it to me.', 'Предоставь это мне.'],
        ['Let me check and get back to you.', 'Я уточню и вернусь к тебе с ответом.'],
        ['I need this done by tomorrow.', 'Это должно быть готово к завтрашнему дню.'],
      ],
      dialogue: {
        title: 'A long day at Runway',
        context: 'Вечер в редакции. Уставшая Энди жалуется Найджелу на работу. Сцена написана для курса.',
        lines: [
          { speaker: 'Andy', text: 'Nigel, I don\'t know how much longer I can put up with this.', translation: 'Найджел, не знаю, сколько ещё я смогу это терпеть.' },
          { speaker: 'Nigel', text: 'What happened this time?', translation: 'Что на этот раз?' },
          { speaker: 'Andy', text: 'I picked up her coffee, ran five errands and dealt with ten phone calls. She didn\'t even look at me.', translation: 'Я принесла ей кофе, сбегала по пяти поручениям и ответила на десять звонков. А она на меня даже не взглянула.' },
          { speaker: 'Nigel', text: 'Welcome to Runway. Nobody gets a thank-you here.', translation: 'Добро пожаловать в Runway. Тут никому не говорят спасибо.' },
          { speaker: 'Andy', text: 'Maybe I should just give up and find a job at a newspaper.', translation: 'Может, мне просто всё бросить и найти работу в газете?' },
          { speaker: 'Nigel', text: 'You could. Or you could stop complaining and start taking this job seriously.', translation: 'Можешь. А можешь перестать жаловаться и начать относиться к этой работе всерьёз.' },
          { speaker: 'Andy', text: 'You mean the clothes?', translation: 'Ты про одежду?' },
          { speaker: 'Nigel', text: 'I mean everything. Come with me. Let\'s find you a better outfit first.', translation: 'Я про всё. Пойдём. Для начала подберём тебе образ получше.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'Andy can\'t ___ Miranda\'s rude comments forever.',
          options: ['put up with', 'put on', 'pick up'],
          answer: 0,
          explanation: 'Put up with — терпеть. Put on — надевать, pick up — забирать.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'Every morning, Andy has to ___ Miranda\'s coffee on her way to the office.',
          options: ['pick up', 'give up', 'put up with'],
          answer: 0,
          explanation: 'Pick up — забрать по дороге.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'Miranda wants everything perfect and immediately. She is a very ___ boss.',
          options: ['demanding', 'graduate', 'fashion'],
          answer: 0,
          explanation: 'Demanding — требовательный.',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'Nigel helps Andy choose a new ___ for work: a jacket, boots and a bag.',
          answers: ['outfit', 'look'],
          hint: 'наряд, образ',
          explanation: 'Outfit — комплект одежды, наряд.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'After a terrible week, Andy almost ___ up, but then she decided to try harder.',
          answers: ['gave'],
          hint: 'give, Past Simple',
          explanation: 'Give up — сдаться; в прошедшем времени gave up.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'Andy doesn\'t want to stay in fashion. She dreams of becoming a ___.',
          answers: ['journalist'],
          hint: 'журналист',
          explanation: 'Journalist — журналист.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Энди больше не может это терпеть».',
          answer: 'Andy can\'t put up with it anymore.',
          distractors: ['on'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Ей нужно забрать одежду из химчистки».',
          answer: 'She has to pick up the clothes from the dry cleaner.',
          alternatives: ['She has to pick the clothes up from the dry cleaner.'],
          distractors: ['take'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['run errands', 'выполнять поручения'],
            ['deadline', 'крайний срок'],
            ['coworker', 'коллега'],
            ['editor-in-chief', 'главный редактор'],
            ['magazine', 'журнал'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'Andy, she wants her coffee in five minutes. After that, go and pick up her dry cleaning.',
          prompt: 'Что Энди должна сделать после кофе?',
          options: ['Забрать вещи из химчистки', 'Позвонить в редакцию', 'Купить новый журнал'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'She has to run errands for her boss all day.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'I can deal with it. Just give me a chance.',
          translation: 'Я справлюсь. Просто дай мне шанс.',
        },
        {
          id: 'e13', type: 'reading',
          title: 'A year at Runway',
          passage:
            'Andy Sachs has just moved to New York after college. She is smart, she writes well, and she wants to be a serious journalist. The problem is that no newspaper has offered her a job yet. Then she gets an interview at Runway, the most famous fashion magazine in the city.\n\n' +
            'The job is to be the second assistant to Miranda Priestly, the editor-in-chief. Andy knows almost nothing about fashion, and everybody in the office notices it immediately. But she gets the job, and she plans to stay for one year. After that, she hopes, she will find work at any newspaper she wants.\n\n' +
            'Life at Runway is much harder than she expected. Miranda is cold and extremely demanding. She calls at any time of the day or night, gives impossible tasks and never explains what she wants. Emily, the first assistant, doesn\'t believe Andy will last a month. Only Nigel, the fashion director, is ready to help her. Slowly, Andy starts to change: she dresses better, works faster and makes fewer mistakes. But the more she gives to the job, the less time she has for her friends and her boyfriend, Nate.',
          questions: [
            {
              prompt: 'Why does Andy take the job at Runway?',
              options: ['She hopes it will help her become a journalist.', 'She has always loved fashion.', 'Her boyfriend works there.'],
              answer: 0,
            },
            {
              prompt: 'Who helps Andy at the magazine?',
              options: ['Nigel', 'Emily', 'Miranda'],
              answer: 0,
            },
            {
              prompt: 'What is the problem with Andy\'s new life?',
              options: ['She has less time for her friends and Nate.', 'She makes more and more mistakes.', 'Miranda calls her only once a week.'],
              answer: 0,
            },
          ],
        },
      ],
      summary: [
        'Слова сюжета: assistant, editor-in-chief, demanding, run errands, outfit, deadline.',
        'Фразовые глаголы: put up with — терпеть, pick up — забрать, give up — сдаться, deal with — справляться.',
        'Учи фразовые глаголы целиком: смысл часто не складывается из частей.',
        'I\'m on it. Leave it to me. — короткие ответы начальнику.',
      ],
      sources: [{ title: 'Wikipedia: The Devil Wears Prada (film)', url: 'https://en.wikipedia.org/wiki/The_Devil_Wears_Prada_(film)', license: 'CC BY-SA 4.0' }],
    },
    {
      id: 'b1-u13-l8',
      title: 'The Pursuit of Happyness (2006)',
      topic: 'Film vocabulary: work, money and never giving up',
      grammarRef: 'future-time-clauses',
      theory:
        '**О фильме.** «В погоне за счастьем» (The Pursuit of Happyness) — биографическая драма итальянского режиссёра Габриэле Муччино 2006 года, основанная на реальной истории Криса Гарднера. Сан-Франциско, 1981 год. Крис (Уилл Смит) вложил все сбережения в портативные медицинские сканеры, но продаются они плохо, денег не хватает, и брак трещит по швам. Случайное знакомство с менеджером брокерской компании Dean Witter Reynolds даёт ему шанс — неоплачиваемую стажировку на должность биржевого брокера. Жена уезжает в Нью-Йорк, и Крис остаётся один с маленьким сыном (его играет настоящий сын Уилла Смита, Джейден). Скоро их выселяют из квартиры, а стажировку нужно пройти лучше всех.\n\n' +
        '**Почему Happyness?** Ошибка в названии намеренная: в фильме это слово с ошибкой написано на стене у детского сада, куда ходит сын Криса. Правильно — **happiness**.\n\n' +
        '**Зачем смотреть на уровне B1.** Много лексики о работе, деньгах и собеседованиях, а речь — ясная, бытовая и деловая.\n\n' +
        '**Совет по грамматике.** Крис всё время строит планы: «когда я получу работу…». После **when, as soon as, until, before** о будущем говорим в **Present Simple**, а не will:\n\n' +
        '- **When** I **get** this job, we **will have** our own home.\n' +
        '- I won\'t stop **until** I **succeed**.\n\n' +
        '**Что на уроке:** слова о работе и деньгах, разговор Криса с сыном, текст о завязке и упражнения на when / as soon as / until.',
      examples: [
        ['Chris is a salesman who sells medical scanners.', 'Крис — продавец, который продаёт медицинские сканеры.'],
        ['He has put all his savings into the scanners.', 'Он вложил в сканеры все свои сбережения.'],
        ['The internship is unpaid, but it is a real chance.', 'Стажировка неоплачиваемая, но это настоящий шанс.'],
        ['Chris and his son are evicted from their apartment.', 'Криса и его сына выселяют из квартиры.'],
        ['Some nights they sleep at a homeless shelter.', 'Некоторые ночи они проводят в приюте для бездомных.'],
        ['As soon as Chris finishes work, he runs to pick up his son.', 'Как только Крис заканчивает работу, он бежит забирать сына.'],
        ['He won\'t give up until he gets the job.', 'Он не сдастся, пока не получит эту работу.'],
      ],
      vocab: [
        { word: 'salesman', ipa: '/ˈseɪlzmən/', translation: 'продавец, торговый агент', example: 'As a salesman, Chris walks all over the city.' },
        { word: 'scanner', ipa: '/ˈskænər/', translation: 'сканер', example: 'Each scanner is heavy and very expensive.' },
        { word: 'savings', ipa: '/ˈseɪvɪŋz/', translation: 'сбережения', example: 'He spent all his savings on the scanners.' },
        { word: 'rent', ipa: '/rent/', translation: 'арендная плата', example: 'They are behind on the rent again.' },
        { word: 'internship', ipa: '/ˈɪntɜːrnʃɪp/', translation: 'стажировка', example: 'Only the best intern will get a job after the internship.' },
        { word: 'unpaid', ipa: '/ʌnˈpeɪd/', translation: 'неоплачиваемый', example: 'An unpaid internship is hard when you have a child.' },
        { word: 'stockbroker', ipa: '/ˈstɑːkˌbroʊkər/', translation: 'биржевой брокер', example: 'Chris has decided to become a stockbroker.' },
        { word: 'be evicted', ipa: '/bi ɪˈvɪktɪd/', translation: 'быть выселенным', example: 'They were evicted because they couldn\'t pay.' },
        { word: 'homeless', ipa: '/ˈhoʊmləs/', translation: 'бездомный', example: 'Nobody at work knows that he is homeless.' },
        { word: 'shelter', ipa: '/ˈʃeltər/', translation: 'приют', example: 'They wait in line for a bed at the shelter.' },
        { word: 'daycare', ipa: '/ˈdeɪker/', translation: 'детский сад', example: 'His son goes to a small daycare near their home.' },
        { word: 'determined', ipa: '/dɪˈtɜːrmɪnd/', translation: 'целеустремлённый, полный решимости', example: 'Chris is tired, but he is determined to succeed.' },
        { word: 'job interview', ipa: '/ˈdʒɑːb ˌɪntərvjuː/', translation: 'собеседование', example: 'He goes to the job interview in old, dirty clothes.' },
      ],
      phrases: [
        ['Keep going, no matter what.', 'Не останавливайся, что бы ни случилось.'],
        ['We\'re going to be okay.', 'У нас всё будет хорошо.'],
        ['I\'m a fast learner.', 'Я быстро учусь.'],
        ['Just give me a chance to prove it.', 'Просто дайте мне шанс это доказать.'],
      ],
      dialogue: {
        title: 'A promise',
        context: 'Вечер. Крис и его сын Кристофер ждут в очереди у приюта. Сцена написана для курса.',
        lines: [
          { speaker: 'Christopher', text: 'Dad, when are we going to have a real home again?', translation: 'Пап, а когда у нас снова будет настоящий дом?' },
          { speaker: 'Chris', text: 'Soon. When I finish the internship, I\'ll find us a nice apartment.', translation: 'Скоро. Когда я закончу стажировку, я найду нам хорошую квартиру.' },
          { speaker: 'Christopher', text: 'With a window and a bed for me?', translation: 'С окном и с кроватью для меня?' },
          { speaker: 'Chris', text: 'With two windows. As soon as I get the job, we\'ll go and look at places.', translation: 'С двумя окнами. Как только я получу работу, мы пойдём смотреть квартиры.' },
          { speaker: 'Christopher', text: 'What if you don\'t get the job?', translation: 'А если ты не получишь работу?' },
          { speaker: 'Chris', text: 'Then I\'ll keep trying. I won\'t stop until I make it.', translation: 'Тогда буду пробовать дальше. Я не остановлюсь, пока не добьюсь своего.' },
          { speaker: 'Christopher', text: 'Okay. Can we play a game before they open the doors?', translation: 'Ладно. Можно поиграть во что-нибудь, пока двери не открыли?' },
          { speaker: 'Chris', text: 'Sure. But when they open, we have to run fast, or there won\'t be any beds left.', translation: 'Конечно. Но когда откроют, надо бежать быстро, а то кроватей не останется.' },
        ],
      },
      exercises: [
        {
          id: 'e1', type: 'choice',
          prompt: 'As soon as Chris ___ the job, they will move to a new apartment.',
          options: ['gets', 'will get', 'got'],
          answer: 0,
          explanation: 'После as soon as о будущем — Present Simple: gets.',
        },
        {
          id: 'e2', type: 'choice',
          prompt: 'Chris won\'t stop trying until he ___ his goal.',
          options: ['reaches', 'will reach', 'reached'],
          answer: 0,
          explanation: 'После until о будущем — Present Simple: reaches.',
        },
        {
          id: 'e3', type: 'choice',
          prompt: 'Chris never gives up, even on the worst days. He is very ___.',
          options: ['determined', 'homeless', 'unpaid'],
          answer: 0,
          explanation: 'Determined — полный решимости, целеустремлённый.',
        },
        {
          id: 'e4', type: 'gap',
          prompt: 'The internship is ___: Chris works for months without a salary.',
          answers: ['unpaid'],
          hint: 'неоплачиваемая',
          explanation: 'Unpaid — неоплачиваемый: un- + paid.',
        },
        {
          id: 'e5', type: 'gap',
          prompt: 'They can\'t pay the ___, so they have to leave the apartment.',
          answers: ['rent'],
          hint: 'арендная плата',
          explanation: 'Rent — плата за аренду жилья.',
        },
        {
          id: 'e6', type: 'gap',
          prompt: 'Chris will pick up his son as soon as his work ___.',
          answers: ['finishes', 'ends'],
          hint: 'finish',
          explanation: 'После as soon as — Present Simple: his work finishes.',
        },
        {
          id: 'e7', type: 'order',
          prompt: 'Собери: «Когда я получу эту работу, у нас будет свой дом».',
          answer: 'When I get this job, we will have our own home.',
          alternatives: ['We will have our own home when I get this job.'],
          distractors: ['got'],
        },
        {
          id: 'e8', type: 'order',
          prompt: 'Собери: «Он вложил все сбережения в медицинские сканеры».',
          answer: 'He put all his savings into medical scanners.',
          distractors: ['on'],
        },
        {
          id: 'e9', type: 'match',
          prompt: 'Соедини слово и перевод.',
          pairs: [
            ['savings', 'сбережения'],
            ['internship', 'стажировка'],
            ['stockbroker', 'биржевой брокер'],
            ['shelter', 'приют'],
            ['job interview', 'собеседование'],
          ],
        },
        {
          id: 'e10', type: 'listen',
          audio: 'Sorry, sir, we are almost full. If you want a bed tonight, you need to come back before five o\'clock.',
          prompt: 'Что нужно, чтобы получить место на ночь?',
          options: ['Вернуться до пяти часов', 'Заплатить за кровать', 'Показать паспорт'],
          answer: 0,
        },
        {
          id: 'e11', type: 'dictation',
          audio: 'He will not give up until he gets the job.',
        },
        {
          id: 'e12', type: 'speak',
          phrase: 'I am ready to work hard for this job.',
          translation: 'Я готов много работать ради этой должности.',
        },
        {
          id: 'e13', type: 'reading',
          title: 'A chance worth fighting for',
          passage:
            'San Francisco, 1981. Chris Gardner is a salesman with a difficult job. Some time ago, he put all his family\'s savings into portable medical scanners. He believed that doctors would buy them quickly, but the scanners are expensive, and most doctors don\'t need them. Chris walks around the city all day with a heavy scanner in his hands, and he often comes home without selling a single one.\n\n' +
            'Money becomes a serious problem. The rent hasn\'t been paid, and Chris\'s wife, Linda, is tired of waiting for better times. One day, Chris meets a manager from a big stockbroker company and impresses him by solving a Rubik\'s Cube in a taxi. Soon he is offered an internship. It is a great opportunity, but there is a problem: the internship is unpaid, and only the best intern will get a job at the end.\n\n' +
            'Then Linda leaves for New York, and Chris has to take care of their young son alone. When they are evicted, they have nowhere to go. During the day, Chris works harder than everyone else at the office. At night, he looks for a safe place for his son to sleep.',
          questions: [
            {
              prompt: 'Why is it hard for Chris to sell the scanners?',
              options: ['They are expensive, and most doctors don\'t need them.', 'They are too small and break easily.', 'He doesn\'t know how they work.'],
              answer: 0,
            },
            {
              prompt: 'How does Chris impress the manager?',
              options: ['He solves a Rubik\'s Cube.', 'He sells him a scanner.', 'He shows him his diploma.'],
              answer: 0,
            },
            {
              prompt: 'What is the problem with the internship?',
              options: ['Chris doesn\'t get paid for it.', 'It is in another city.', 'It lasts only one week.'],
              answer: 0,
            },
          ],
        },
      ],
      summary: [
        'Слова сюжета: salesman, savings, rent, internship, unpaid, evicted, shelter, determined.',
        'После when, as soon as, until о будущем — Present Simple: When I get the job, we will move.',
        'Happyness в названии — намеренная ошибка; правильно happiness.',
        'Keep going, no matter what. — фраза, которая пригодится и в учёбе.',
      ],
      sources: [{ title: 'Wikipedia: The Pursuit of Happyness', url: 'https://en.wikipedia.org/wiki/The_Pursuit_of_Happyness', license: 'CC BY-SA 4.0' }],
    },
  ],
};

export default unit;
