import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'a2-u2',
  title: 'Life stories. Истории жизни',
  description: 'Задаём вопросы о прошлом, вспоминаем, как было раньше, и рассказываем биографии.',
  lessons: [
    {
      id: 'a2-u2-l1',
      title: 'Did you have a good day?',
      topic: 'Past Simple: questions and negatives',
      grammarRef: 'past-simple',
      theory:
        "В утверждениях Past Simple глагол меняется: I **worked**, she **went**. А в вопросах и отрицаниях появляется помощник **did** — и он забирает прошедшее время себе. Сам глагол возвращается в начальную форму.\n\n" +
        "- Вопрос: **Did** you **go** to the party? — Ты ходил на вечеринку?\n" +
        "- Отрицание: I **didn't go** to the party. — Я не ходил на вечеринку.\n" +
        "- Короткий ответ: Yes, I **did**. / No, I **didn't**.\n" +
        "- С вопросительным словом: Where **did** you **go**? What **did** she **say**? When **did** they **arrive**?\n\n" +
        "**Did** одинаковый для всех лиц: did I, did you, did he, did they. Никаких does и -s.\n\n" +
        "Исключение — глагол **to be**: с ним did не нужен. **Were** you at home? I **wasn't** there.\n\n" +
        "**Типичная ошибка:** поставить прошедшее время дважды — «Did you went?», «She didn't saw it». Правильно: Did you **go**? She didn't **see** it. Запомни: did уже показывает прошлое, глагол после него — всегда начальная форма.\n\n" +
        "В русском вопрос часто отличается только интонацией («Ты видел?»), а в английском нужен порядок слов: **did + кто + глагол**.",
      examples: [
        ['Did you sleep well?', 'Ты хорошо спал?'],
        ["I didn't hear the alarm.", 'Я не услышал будильник.'],
        ['What did you have for dinner?', 'Что ты ел на ужин?'],
        ["— Did they call you? — No, they didn't.", '— Они тебе звонили? — Нет.'],
        ['Why did she leave so early?', 'Почему она ушла так рано?'],
        ["We weren't at home yesterday.", 'Вчера нас не было дома.'],
        ['How did you find my address?', 'Как ты нашёл мой адрес?'],
      ],
      vocab: [
        { word: 'yesterday', ipa: '/ˈjestərdeɪ/', translation: 'вчера', example: 'I saw Anna yesterday.' },
        { word: 'last night', ipa: '/ˌlæst ˈnaɪt/', translation: 'вчера вечером; прошлой ночью', example: 'Did you watch the game last night?' },
        { word: 'ago', ipa: '/əˈɡoʊ/', translation: 'назад (тому назад)', example: 'They arrived an hour ago.' },
        { word: 'the day before yesterday', ipa: '/ðə ˌdeɪ bɪˌfɔːr ˈjestərdeɪ/', translation: 'позавчера', example: 'I called him the day before yesterday.' },
        { word: 'happen', ipa: '/ˈhæpən/', translation: 'случаться, происходить', example: 'What happened?' },
        { word: 'arrive', ipa: '/əˈraɪv/', translation: 'прибывать, приезжать', example: 'When did your train arrive?' },
        { word: 'leave', ipa: '/liːv/', translation: 'уходить, уезжать (left)', example: 'She left the office at six.' },
        { word: 'miss', ipa: '/mɪs/', translation: 'опоздать на (автобус, поезд); пропустить', example: 'I missed the last bus.' },
        { word: 'lose', ipa: '/luːz/', translation: 'терять (lost)', example: "Don't lose your ticket!" },
        { word: 'find', ipa: '/faɪnd/', translation: 'находить (found)', example: 'Did you find your glasses?' },
        { word: 'break', ipa: '/breɪk/', translation: 'ломать, разбивать (broke)', example: 'Who broke the window?' },
        { word: 'fall asleep', ipa: '/ˌfɔːl əˈsliːp/', translation: 'заснуть (fell asleep)', example: 'I fell asleep in front of the TV.' },
      ],
      dialogue: {
        title: 'Where were you?',
        context: 'Айви встречает Бена на работе утром в понедельник.',
        lines: [
          { speaker: 'Ivy', text: 'Ben! Did you go to the concert on Saturday?', translation: 'Бен! Ты ходил на концерт в субботу?' },
          { speaker: 'Ben', text: "No, I didn't. I missed the train.", translation: 'Нет, не ходил. Я опоздал на поезд.' },
          { speaker: 'Ivy', text: 'Oh no! What happened?', translation: 'Ой, нет! Что случилось?' },
          { speaker: 'Ben', text: "I fell asleep on the sofa after lunch and didn't hear my alarm.", translation: 'Я заснул на диване после обеда и не услышал будильник.' },
          { speaker: 'Ivy', text: "Didn't you take the next train?", translation: 'А на следующий поезд ты не сел?' },
          { speaker: 'Ben', text: 'There was no next train. It was the last one! Was the concert good?', translation: 'Следующего не было. Это был последний! Концерт был хороший?' },
          { speaker: 'Ivy', text: "Amazing. They played for three hours.", translation: 'Потрясающий. Они играли три часа.' },
          { speaker: 'Ben', text: "Please don't tell me any more!", translation: 'Пожалуйста, больше ничего не рассказывай!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: '___ you see the game last night?',
          options: ['Did', 'Do', 'Were'],
          answer: 0,
          explanation: 'Last night — прошлое, обычный глагол see: вопрос с did.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: ["She didn't went to school.", "She didn't go to school.", 'She not went to school.'],
          answer: 1,
          explanation: 'После didn’t глагол в начальной форме: go, а не went.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: '— Did they enjoy the film? — ___',
          options: ['Yes, they enjoyed.', 'Yes, they were.', 'Yes, they did.'],
          answer: 2,
          explanation: 'Короткий ответ повторяет помощника из вопроса: Did…? — Yes, they did.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'We ___ the bus, so we took a taxi.',
          answers: ['did not catch', "didn't catch"],
          hint: 'not / catch',
          explanation: 'Отрицание в Past Simple: didn’t + начальная форма.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'Where ___ you go on vacation last year?',
          answers: ['did'],
          explanation: 'Вопрос о прошлом с обычным глаголом go: Where did you go?',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'What time did the train ___?',
          answers: ['arrive'],
          hint: 'прибыть',
          explanation: 'После did — начальная форма: arrive, а не arrived.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: '___ you at home last night? I called you twice.',
          answers: ['Were'],
          hint: 'to be',
          explanation: 'С глаголом to be did не нужен: Were you at home?',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери вопрос: «Ты опять потерял ключи?»',
          answer: 'Did you lose your keys again?',
          distractors: ['lost'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Я плохо спал прошлой ночью».',
          answer: "I didn't sleep well last night.",
          distractors: ['slept'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини вопрос с ответом.',
          pairs: [
            ['Did you call Mom?', "Yes, I did. She's fine."],
            ['Where did you go?', 'To the beach.'],
            ['When did you arrive?', 'Two hours ago.'],
            ['Who did you meet?', 'My old friend Pete.'],
            ['Why did you leave early?', 'Because I was tired.'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: '— Did you have a good weekend, Rosa? — Not really. I wanted to go hiking, but it rained all day on Saturday, so I stayed at home and watched movies.',
          prompt: 'Почему Роза не пошла в поход?',
          options: ['Она заболела', 'Шёл дождь', 'Она работала'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: "Why didn't you call me yesterday?",
        },
        {
          id: 'e13',
          type: 'reading',
          title: 'A terrible Monday',
          passage:
            "Last Monday was a terrible day for Ollie. His alarm didn't ring, so he woke up at half past eight. He didn't have time for breakfast. He ran to the bus stop, but he missed the bus, and he walked to work in the rain.\n\n" +
            "At the office, he wanted to call his boss, but he couldn't find his phone. Did he lose it on the street? Did someone take it? He felt awful all day.\n\n" +
            "In the evening, Ollie went home and opened the door. His phone was on the kitchen table! He didn't take it in the morning because he was in a hurry. Ollie laughed, made a big dinner and went to bed early.",
          questions: [
            {
              prompt: 'Why did Ollie wake up late?',
              options: ["His alarm didn't ring.", 'He went to bed late.', 'He was ill.'],
              answer: 0,
            },
            {
              prompt: 'How did he get to work?',
              options: ['By bus', 'On foot', 'By taxi'],
              answer: 1,
            },
            {
              prompt: 'Where was his phone?',
              options: ['On the street', 'At the office', 'On the kitchen table'],
              answer: 2,
            },
          ],
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: 'What did you do last weekend?',
          translation: 'Что ты делал в прошлые выходные?',
        },
      ],
      summary: [
        'Вопрос: Did + подлежащее + начальная форма: Did you see it?',
        'Отрицание: didn’t + начальная форма: I didn’t see it.',
        'Не ставь прошедшее время дважды: не «Did you went», а Did you go.',
        'С to be did не нужен: Were you there? I wasn’t there.',
      ],
    },
    {
      id: 'a2-u2-l2',
      title: 'I used to…',
      topic: 'used to',
      grammarRef: 'used-to',
      theory:
        "**Used to** + начальная форма глагола — это «раньше (делал), а теперь нет». Так говорят о прошлых привычках и состояниях, которые закончились.\n\n" +
        "- I **used to play** the piano. — Раньше я играл на пианино (сейчас не играю).\n" +
        "- She **used to have** long hair. — Раньше у неё были длинные волосы.\n" +
        "- There **used to be** a park here. — Раньше здесь был парк.\n\n" +
        "Вопросы и отрицания строятся с **did**, и тогда **d пропадает**: **use to**.\n\n" +
        "- **Did** you **use to** walk to school? — Ты раньше ходил в школу пешком?\n" +
        "- I **didn't use to** like coffee. — Раньше я не любил кофе.\n\n" +
        "Форма одна для всех лиц: I / he / they used to. Произносится она слитно: /ˈjuːst tə/ — «юстэ».\n\n" +
        "В русском мы просто говорим «раньше» + прошедшее время. В английском тоже можно сказать I played the piano, но **used to** сразу подчёркивает: это было долго и регулярно, а теперь уже не так.\n\n" +
        "**Типичные ошибки:** «I use to get up early» о настоящем — для настоящих привычек нужен Present Simple: I usually get up early. И «I didn't used to» — после did пишем **use** без d.",
      examples: [
        ['I used to live with my grandparents.', 'Раньше я жил с бабушкой и дедушкой.'],
        ["He didn't use to wear glasses.", 'Раньше он не носил очки.'],
        ['Did you use to have a dog?', 'У тебя раньше была собака?'],
        ['There used to be a cinema on this street.', 'Раньше на этой улице был кинотеатр.'],
        ['We used to go camping every summer.', 'Раньше мы каждое лето ездили в поход.'],
        ['My dad used to be very shy.', 'Мой папа раньше был очень застенчивым.'],
      ],
      vocab: [
        { word: 'used to', ipa: '/ˈjuːst tə/', translation: 'раньше (делал, был)', example: 'I used to hate math.' },
        { word: 'childhood', ipa: '/ˈtʃaɪldhʊd/', translation: 'детство', example: 'I had a happy childhood.' },
        { word: 'grow up', ipa: '/ˌɡroʊ ˈʌp/', translation: 'расти, вырасти (grew up)', example: 'She grew up in Texas.' },
        { word: 'kindergarten', ipa: '/ˈkɪndərɡɑːrtn/', translation: 'детский сад', example: 'My son goes to kindergarten.' },
        { word: 'toy', ipa: '/tɔɪ/', translation: 'игрушка', example: 'This was my favorite toy.' },
        { word: 'climb', ipa: '/klaɪm/', translation: 'лазить, забираться', example: 'We used to climb trees in the park.' },
        { word: 'neighbor', ipa: '/ˈneɪbər/', translation: 'сосед, соседка', example: 'Our neighbors have three cats.' },
        { word: 'shy', ipa: '/ʃaɪ/', translation: 'застенчивый', example: "Don't be shy, come in!" },
        { word: 'naughty', ipa: '/ˈnɔːti/', translation: 'непослушный, озорной', example: 'He was a naughty little boy.' },
        { word: 'curly', ipa: '/ˈkɜːrli/', translation: 'кудрявый', example: 'She used to have curly hair.' },
        { word: 'anymore', ipa: '/ˌeniˈmɔːr/', translation: 'больше не (в отрицании)', example: "I don't play the guitar anymore." },
        { word: 'photo album', ipa: '/ˈfoʊtoʊ ˌælbəm/', translation: 'фотоальбом', example: "Let's look at the old photo album." },
      ],
      dialogue: {
        title: 'Old photos',
        context: 'Лили с бабушкой Мэй смотрят старый фотоальбом.',
        lines: [
          { speaker: 'Lily', text: 'Grandma, is this you? You had curly hair!', translation: 'Бабушка, это ты? У тебя были кудрявые волосы!' },
          { speaker: 'May', text: 'Yes, I used to have very curly hair. And I used to hate it!', translation: 'Да, раньше у меня были очень кудрявые волосы. И я их терпеть не могла!' },
          { speaker: 'Lily', text: 'Who is the boy next to you?', translation: 'А кто этот мальчик рядом с тобой?' },
          { speaker: 'May', text: 'That\'s Frank, our neighbor. We used to climb trees together.', translation: 'Это Фрэнк, наш сосед. Мы с ним лазили по деревьям.' },
          { speaker: 'Lily', text: 'Did you use to be naughty?', translation: 'Ты была непослушной?' },
          { speaker: 'May', text: "Oh, very! But I didn't use to talk much. I was quite shy.", translation: 'Ой, очень! Но говорила я мало. Я была довольно застенчивой.' },
          { speaker: 'Lily', text: 'You? Shy? You talk to everyone now!', translation: 'Ты? Застенчивая? Да ты сейчас со всеми разговариваешь!' },
          { speaker: 'May', text: "People change, sweetheart. I'm not shy anymore.", translation: 'Люди меняются, милая. Я больше не стесняюсь.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'When I was a child, I ___ climb trees.',
          options: ['used to', 'use to', 'am used to'],
          answer: 0,
          explanation: 'В утверждении о прошлой привычке — used to + глагол.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: ["He didn't used to like fish.", "He didn't use to like fish.", 'He not used to like fish.'],
          answer: 1,
          explanation: 'После didn’t пишем use без d.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which sentence tells us that the habit is over?',
          options: ['I play chess.', "I'm playing chess.", 'I used to play chess.'],
          answer: 2,
          explanation: 'Used to — «раньше играл, теперь нет».',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'My grandparents ___ live in a small village, but now they live in the city.',
          answers: ['used to'],
          hint: 'раньше жили',
          explanation: 'Прошлое состояние, которое закончилось: used to live.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: '___ you use to have a pet?',
          answers: ['Did'],
          explanation: 'Вопрос с used to строится через did: Did you use to…?',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'I ___ like vegetables, but now I love them.',
          answers: ['did not use to', "didn't use to"],
          hint: 'раньше не (use to)',
          explanation: 'Отрицание: didn’t use to — без d после did.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: "There ___ to be a bookstore here. Now it's a supermarket.",
          answers: ['used'],
          explanation: 'There used to be — «раньше здесь был».',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери предложение: «Раньше мы проводили лето на озере».',
          answer: 'We used to spend summers at the lake.',
          distractors: ['use'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Ты раньше носил очки?»',
          answer: 'Did you use to wear glasses?',
          distractors: ['used'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини слово с переводом.',
          pairs: [
            ['toy', 'игрушка'],
            ['neighbor', 'сосед'],
            ['kindergarten', 'детский сад'],
            ['shy', 'застенчивый'],
            ['curly', 'кудрявый'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: "When I was little, I used to be very shy. I didn't use to talk to anyone at school. Now I'm a teacher, and I talk all day!",
          prompt: 'Каким говорящий был в детстве?',
          options: ['Шумным', 'Застенчивым', 'Ленивым'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'We used to walk to school together.',
        },
        {
          id: 'e13',
          type: 'reading',
          title: 'My town, then and now',
          passage:
            "I grew up in Pinewood, a small town in the mountains. Thirty years ago, life there was very quiet. There used to be only one shop, and everybody used to buy bread and milk there. We didn't use to have a cinema, so on Saturday evenings people used to dance in the town hall. In summer, my friends and I used to swim in the river every day.\n\n" +
            "Now Pinewood is very different. There are three supermarkets, a big hotel and lots of tourists. The old shop is a coffee shop now. Young people don't dance in the town hall anymore: they stay at home and play video games. The river is still there, but the water is too cold for me now!",
          questions: [
            {
              prompt: 'How many shops did Pinewood use to have?',
              options: ['One', 'Two', 'Three'],
              answer: 0,
            },
            {
              prompt: 'What did people use to do on Saturday evenings?',
              options: ['Go to the cinema', 'Dance in the town hall', 'Play video games'],
              answer: 1,
            },
            {
              prompt: 'What is the old shop now?',
              options: ['A hotel', 'A supermarket', 'A coffee shop'],
              answer: 2,
            },
          ],
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: 'I used to live in a small town.',
          translation: 'Раньше я жил в маленьком городе.',
        },
      ],
      summary: [
        'Used to + глагол — «раньше делал, а теперь нет»: I used to swim every day.',
        'Вопрос и отрицание — с did и без d: Did you use to…? I didn’t use to…',
        'О настоящих привычках used to не говорят: I usually get up early.',
      ],
    },
    {
      id: 'a2-u2-l3',
      title: 'A life in a few lines',
      topic: 'Life events and biographies',
      grammarRef: 'past-simple',
      theory:
        "Биография — это цепочка событий в прошлом, поэтому главное время здесь **Past Simple**: she **studied**, he **moved**, they **got married**.\n\n" +
        "**Родиться** по-английски — **was / were born**. Это всегда прошедшее время с to be: I **was born** in 1995. Where **were** you **born**? Частая ошибка — «I born» или «I am born in 1995».\n\n" +
        "Как связать события и показать время:\n\n" +
        "- **in** + год, месяц: in 2010, in May\n" +
        "- **on** + дата: on March 3rd\n" +
        "- **at the age of** + число: at the age of twenty (в двадцать лет)\n" +
        "- **when** + прошедшее время: when she was ten\n" +
        "- **… years later, after that, then** — потом\n" +
        "- **… ago** — тому назад: two years ago\n\n" +
        "Главные жизненные события: **be born, go to school, graduate** (окончить учёбу), **get a job, fall in love, get married, have a baby, move** (переехать), **retire** (выйти на пенсию).\n\n" +
        "Многие из этих глаголов неправильные: get → **got**, fall → **fell**, have → **had**, become → **became**, win → **won**. Повтори их, прежде чем рассказывать свою историю.",
      examples: [
        ['I was born in a small town by the sea.', 'Я родился в маленьком городке у моря.'],
        ['She graduated from college in 2019.', 'Она окончила колледж в 2019 году.'],
        ['They got married three years ago.', 'Они поженились три года назад.'],
        ['At the age of thirty, he moved to Berlin.', 'В тридцать лет он переехал в Берлин.'],
        ['Where were your parents born?', 'Где родились твои родители?'],
        ['Two years later, they had a baby.', 'Через два года у них родился ребёнок.'],
      ],
      vocab: [
        { word: 'be born', ipa: '/bi ˈbɔːrn/', translation: 'родиться', example: 'My sister was born in June.' },
        { word: 'graduate', ipa: '/ˈɡrædʒueɪt/', translation: 'окончить (вуз, школу)', example: 'He graduated from university last year.' },
        { word: 'get a job', ipa: '/ˌɡet ə ˈdʒɑːb/', translation: 'устроиться на работу', example: 'She got a job at a bank.' },
        { word: 'fall in love', ipa: '/ˌfɔːl ɪn ˈlʌv/', translation: 'влюбиться', example: 'They fell in love in Paris.' },
        { word: 'get married', ipa: '/ˌɡet ˈmærid/', translation: 'жениться, выйти замуж', example: 'When did your parents get married?' },
        { word: 'have a baby', ipa: '/ˌhæv ə ˈbeɪbi/', translation: 'родить ребёнка', example: 'My cousin had a baby last month.' },
        { word: 'move', ipa: '/muːv/', translation: 'переезжать', example: 'We moved to a new apartment.' },
        { word: 'retire', ipa: '/rɪˈtaɪər/', translation: 'выйти на пенсию', example: 'My grandma retired at sixty.' },
        { word: 'become', ipa: '/bɪˈkʌm/', translation: 'становиться (became)', example: 'He became a doctor.' },
        { word: 'win', ipa: '/wɪn/', translation: 'выигрывать (won)', example: 'Our team won the cup.' },
        { word: 'famous', ipa: '/ˈfeɪməs/', translation: 'знаменитый', example: 'She became famous after her first book.' },
        { word: 'university', ipa: '/ˌjuːnɪˈvɜːrsəti/', translation: 'университет', example: 'I met my best friend at university.' },
      ],
      dialogue: {
        title: 'A school project',
        context: 'Школьница Зоя берёт интервью у дедушки для проекта «История моей семьи».',
        lines: [
          { speaker: 'Zoe', text: 'Grandpa, where were you born?', translation: 'Дедушка, где ты родился?' },
          { speaker: 'Grandpa', text: 'I was born in a small village by the sea.', translation: 'Я родился в маленькой деревне у моря.' },
          { speaker: 'Zoe', text: 'When did you move to the city?', translation: 'А когда ты переехал в город?' },
          { speaker: 'Grandpa', text: 'At the age of eighteen. I went to university and studied engineering.', translation: 'В восемнадцать лет. Поступил в университет и учился на инженера.' },
          { speaker: 'Zoe', text: 'Did you meet Grandma there?', translation: 'Ты там познакомился с бабушкой?' },
          { speaker: 'Grandpa', text: "No, I didn't. I met her at a bus stop! We fell in love in one day.", translation: 'Нет. Я встретил её на автобусной остановке! Мы влюбились за один день.' },
          { speaker: 'Zoe', text: 'Really? And when did you get married?', translation: 'Правда? А когда вы поженились?' },
          { speaker: 'Grandpa', text: 'A year later. Then we had your mom, and after that, your uncle.', translation: 'Через год. Потом у нас родилась твоя мама, а после — твой дядя.' },
          { speaker: 'Zoe', text: 'When did you retire?', translation: 'А когда ты вышел на пенсию?' },
          { speaker: 'Grandpa', text: 'Five years ago. Now I have time for my favorite job: being your grandpa!', translation: 'Пять лет назад. Теперь у меня есть время на любимую работу — быть твоим дедушкой!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'I ___ in 1998.',
          options: ['born', 'was born', 'am born'],
          answer: 1,
          explanation: '«Родиться» — всегда was / were born.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'They got married ___ 2015.',
          options: ['in', 'on', 'at'],
          answer: 0,
          explanation: 'С годом — предлог in.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which question is correct?',
          options: ['When did you born?', 'When you were born?', 'When were you born?'],
          answer: 2,
          explanation: 'Born идёт с to be, поэтому вопрос строится через were: When were you born?',
        },
        {
          id: 'e4',
          type: 'match',
          prompt: 'Соедини событие с переводом.',
          pairs: [
            ['graduate', 'окончить учёбу'],
            ['retire', 'выйти на пенсию'],
            ['get married', 'пожениться'],
            ['have a baby', 'родить ребёнка'],
            ['move', 'переехать'],
          ],
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'She ___ from university at the age of twenty-two.',
          answers: ['graduated'],
          hint: 'graduate',
          explanation: 'Событие в прошлом — Past Simple: graduated.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'After college, Tom ___ a job in a bank.',
          answers: ['got'],
          hint: 'get',
          explanation: 'Get — неправильный глагол: get → got.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'My grandfather ___ when he was sixty-five.',
          answers: ['retired'],
          hint: 'retire',
          explanation: 'Retire — правильный глагол: retired.',
        },
        {
          id: 'e8',
          type: 'gap',
          prompt: 'Where did your parents ___ for the first time?',
          answers: ['meet'],
          hint: 'встретиться',
          explanation: 'После did — начальная форма глагола: meet.',
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «Они переехали в Канаду два года назад».',
          answer: 'They moved to Canada two years ago.',
          distractors: ['move'],
        },
        {
          id: 'e10',
          type: 'order',
          prompt: 'Собери вопрос: «Когда она стала врачом?»',
          answer: 'When did she become a doctor?',
          distractors: ['became'],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: 'My mom was born in Mexico. She moved to the United States when she was nineteen. She studied nursing, and three years later she met my dad at the hospital.',
          prompt: 'Где мама познакомилась с папой?',
          options: ['В университете', 'В больнице', 'В Мексике'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: 'My parents got married a long time ago.',
        },
        {
          id: 'e13',
          type: 'reading',
          title: 'Never too late',
          passage:
            "Ruth Palmer was born in 1952 in a small town in Ohio. Her family was poor, and she left school at sixteen to work in a clothing factory. At twenty, she got married, and soon she had three children.\n\n" +
            "For many years, Ruth didn't have time for herself, but she always loved drawing. When her children grew up and moved away, she started painting the old houses and farms of her town.\n\n" +
            "In 2004, at the age of fifty-two, she showed her pictures in a small library. People loved them. Two years later, a gallery in Chicago bought ten of her paintings, and Ruth became famous in her state. She retired from the factory and painted every day for the rest of her life. \"It's never too late,\" she used to say.",
          questions: [
            {
              prompt: 'Why did Ruth leave school?',
              options: ['She wanted to paint.', 'She needed to work.', 'She moved to Chicago.'],
              answer: 1,
            },
            {
              prompt: 'How old was Ruth when she first showed her pictures?',
              options: ['Sixteen', 'Twenty', 'Fifty-two'],
              answer: 2,
            },
            {
              prompt: 'What happened two years after the library show?',
              options: ['A gallery bought her paintings.', 'She got married.', 'She moved to Ohio.'],
              answer: 0,
            },
          ],
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: 'I was born in a small town by the sea.',
          translation: 'Я родился в маленьком городке у моря.',
        },
      ],
      summary: [
        'Биография — Past Simple: she studied, he moved, they got married.',
        'Родиться — was / were born: I was born in 1995. Не «I born».',
        'Время событий: in 2010, at the age of twenty, when I was ten, two years later, ago.',
      ],
    },
  ],
};
export default unit;
