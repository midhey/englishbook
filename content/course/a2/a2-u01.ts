import type { Unit } from '../../schema';

const unit: Unit = {
  id: 'a2-u1',
  title: 'Now and usually. Сейчас и обычно',
  description: 'Учимся различать «обычно» и «прямо сейчас», разбираем глаголы состояния и рассказываем о своей работе.',
  lessons: [
    {
      id: 'a2-u1-l1',
      title: 'Usually or right now?',
      topic: 'Present Simple vs Present Continuous',
      grammarRef: 'present-continuous',
      theory:
        "**Present Simple** — про то, что бывает обычно: привычки, расписание, факты. **Present Continuous** (am / is / are + глагол с -ing) — про то, что происходит прямо сейчас или временно, в этот период.\n\n" +
        "- I **work** in a bank. — Я работаю в банке (это моя работа).\n" +
        "- I**'m working** from home this week. — На этой неделе я работаю из дома (временно).\n\n" +
        "В русском оба случая звучат одинаково: «я работаю». Поэтому перед тем как выбрать форму, спроси себя: **это обычно или сейчас / временно?**\n\n" +
        "Слова-подсказки:\n\n" +
        "- Present Simple: **usually, always, often, every day, on Mondays, never**\n" +
        "- Present Continuous: **now, right now, at the moment, today, this week, these days, Look! Listen!**\n\n" +
        "Вопросы и отрицания строятся по-разному. В Present Simple помогают **do / does**: **Do** you **cook** every day? She **doesn't drive** to work. В Present Continuous помогает **am / is / are**: **Are** you **cooking** now? She **isn't driving** today.\n\n" +
        "**Типичная ошибка:** смешать две формы — «I am usually get up at seven». Правильно: I usually **get** up at seven. И наоборот: не «He work now», а He**'s working** now.",
      examples: [
        ['I usually walk to work, but today I am taking the bus.', 'Обычно я хожу на работу пешком, но сегодня еду на автобусе.'],
        ['Look! It is snowing.', 'Смотри! Идёт снег.'],
        ['Kate drinks green tea every morning.', 'Кейт каждое утро пьёт зелёный чай.'],
        ["We're staying at home this weekend.", 'В эти выходные мы сидим дома.'],
        ["He doesn't eat meat.", 'Он не ест мясо.'],
        ['What are you reading at the moment?', 'Что ты сейчас читаешь?'],
        ['Do you often work late?', 'Ты часто задерживаешься на работе?'],
      ],
      vocab: [
        { word: 'usually', ipa: '/ˈjuːʒuəli/', translation: 'обычно', example: 'I usually have breakfast at eight.' },
        { word: 'at the moment', ipa: '/æt ðə ˈmoʊmənt/', translation: 'в данный момент, сейчас', example: "She's in a meeting at the moment." },
        { word: 'right now', ipa: '/ˌraɪt ˈnaʊ/', translation: 'прямо сейчас', example: "I can't talk right now." },
        { word: 'these days', ipa: '/ˈðiːz deɪz/', translation: 'в последнее время, сейчас', example: "These days I'm reading a lot." },
        { word: 'commute', ipa: '/kəˈmjuːt/', translation: 'ездить на работу; дорога на работу', example: 'My commute takes forty minutes.' },
        { word: 'take a shower', ipa: '/ˌteɪk ə ˈʃaʊər/', translation: 'принять душ', example: 'I take a shower every evening.' },
        { word: 'do the dishes', ipa: '/ˌduː ðə ˈdɪʃɪz/', translation: 'мыть посуду', example: "He's doing the dishes right now." },
        { word: 'walk the dog', ipa: '/ˌwɔːk ðə ˈdɔːɡ/', translation: 'выгуливать собаку', example: 'Who walks the dog in your family?' },
        { word: 'wait for', ipa: '/ˈweɪt fɔːr/', translation: 'ждать (кого-то, что-то)', example: "We're waiting for the bus." },
        { word: 'call back', ipa: '/ˌkɔːl ˈbæk/', translation: 'перезвонить', example: 'Can I call you back later?' },
        { word: 'work late', ipa: '/ˌwɜːrk ˈleɪt/', translation: 'задерживаться на работе', example: 'Dad is working late tonight.' },
        { word: 'stay at home', ipa: '/ˌsteɪ ət ˈhoʊm/', translation: 'сидеть дома, оставаться дома', example: 'On Sundays we usually stay at home.' },
      ],
      dialogue: {
        title: 'A phone call',
        context: 'Мия звонит брату Тому вечером в среду.',
        lines: [
          { speaker: 'Mia', text: 'Hi, Tom! What are you doing?', translation: 'Привет, Том! Что делаешь?' },
          { speaker: 'Tom', text: "Hi! I'm cooking dinner.", translation: 'Привет! Готовлю ужин.' },
          { speaker: 'Mia', text: "You? But you never cook!", translation: 'Ты? Ты же никогда не готовишь!' },
          { speaker: 'Tom', text: "I know. Usually Lena cooks, but she's working late this week.", translation: 'Знаю. Обычно готовит Лена, но на этой неделе она задерживается на работе.' },
          { speaker: 'Mia', text: 'And what are you making?', translation: 'И что ты готовишь?' },
          { speaker: 'Tom', text: "Pasta. It's the only thing I can make!", translation: 'Пасту. Это единственное, что я умею!' },
          { speaker: 'Mia', text: 'Ha! Are the kids helping you?', translation: 'Ха! Дети тебе помогают?' },
          { speaker: 'Tom', text: "No, they're doing their homework. Can I call you back later?", translation: 'Нет, они делают уроки. Можно я тебе потом перезвоню?' },
          { speaker: 'Mia', text: 'Sure. Good luck with the pasta!', translation: 'Конечно. Удачи с пастой!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'Listen! The baby ___.',
          options: ['cries', 'is crying', 'cry'],
          answer: 1,
          explanation: '«Listen!» — значит, это происходит прямо сейчас: Present Continuous.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: ['She is usually going to bed at ten.', 'She usually goes to bed at ten.', 'She usually go to bed at ten.'],
          answer: 1,
          explanation: 'Usually — привычка, поэтому Present Simple. С she глагол получает -es: goes.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'My colleague is ill, so I ___ her work this week.',
          options: ['do', 'am doing', 'does'],
          answer: 1,
          explanation: '«На этой неделе» и временная ситуация — Present Continuous.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: "Sorry, I can't talk. I ___ right now.",
          answers: ['am driving', "'m driving"],
          hint: 'drive',
          explanation: 'Right now — действие идёт в момент речи: am + driving.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: "Ken ___ meat. He's a vegetarian.",
          answers: ['does not eat', "doesn't eat"],
          hint: 'not / eat',
          explanation: 'Это факт о Кене, а не о моменте: Present Simple, с he — does not.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'What ___ Anna doing at the moment?',
          answers: ['is'],
          hint: 'to be в настоящем',
          explanation: 'Вопрос в Present Continuous: What is she doing?',
        },
        {
          id: 'e7',
          type: 'order',
          prompt: 'Собери предложение: «Мы ждём автобус».',
          answer: 'We are waiting for the bus.',
          distractors: ['wait'],
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери предложение: «Она обычно не работает по пятницам».',
          answer: "She doesn't usually work on Fridays.",
          alternatives: ["She usually doesn't work on Fridays."],
          distractors: ['working'],
        },
        {
          id: 'e9',
          type: 'match',
          prompt: 'Соедини предложение с переводом.',
          pairs: [
            ['He plays tennis.', 'Он играет в теннис (вообще).'],
            ['He is playing tennis.', 'Он сейчас играет в теннис.'],
            ['Do you cook?', 'Ты умеешь и любишь готовить?'],
            ['Are you cooking?', 'Ты сейчас готовишь?'],
          ],
        },
        {
          id: 'e10',
          type: 'listen',
          audio: "Hi, it's Sam. I'm on the train at the moment. I usually drive to work, but my car is at the garage this week.",
          prompt: 'Как Сэм обычно добирается до работы?',
          options: ['На поезде', 'На машине', 'Пешком'],
          answer: 1,
        },
        {
          id: 'e11',
          type: 'dictation',
          audio: 'She usually walks to work, but today she is taking a taxi.',
        },
        {
          id: 'e12',
          type: 'reading',
          title: 'A different month',
          passage:
            "Hi everyone! My name is Nadia, and I'm a teacher. On a normal day, I get up at six, take the bus to school and teach until three. In the evenings, I usually cook dinner and walk the dog.\n\n" +
            "But this month is different. My school is closed for repairs, so I'm teaching online. I'm writing this post at my kitchen table! My students are joining the lessons from their bedrooms, and some of them are still wearing pajamas. My husband usually works in an office, but these days he's working from home too, so we're sharing the kitchen. The dog is very happy: we're walking him three times a day now.\n\n" +
            "I miss my classroom, but I'm enjoying my quiet mornings.",
          questions: [
            {
              prompt: 'Why is Nadia teaching online this month?',
              options: ['She is ill.', 'Her school is closed for repairs.', 'Her students are on vacation.'],
              answer: 1,
            },
            {
              prompt: 'What does Nadia usually do in the evenings?',
              options: ['She cooks dinner and walks the dog.', 'She teaches online.', 'She works in an office.'],
              answer: 0,
            },
            {
              prompt: 'Where is her husband working these days?',
              options: ['In an office', 'At a school', 'At home'],
              answer: 2,
            },
          ],
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: "I'm not working today, I'm staying at home.",
          translation: 'Сегодня я не работаю, я сижу дома.',
        },
      ],
      summary: [
        'Present Simple — обычно, всегда, привычки и факты: I work, she works.',
        'Present Continuous — прямо сейчас или временно: I am working, she is working.',
        'Слова-подсказки: usually, every day → Simple; now, at the moment, this week → Continuous.',
        'Не смешивай формы: не «I am usually get up», а I usually get up.',
      ],
    },
    {
      id: 'a2-u1-l2',
      title: 'I know, I want, I like',
      topic: 'Stative verbs',
      grammarRef: 'stative-verbs',
      theory:
        "Некоторые глаголы описывают не действие, а **состояние**: что мы знаем, хотим, любим, думаем. Это **глаголы состояния** (stative verbs). Обычно они **не используются в Continuous**, даже если речь идёт о «прямо сейчас».\n\n" +
        "- I **know** the answer. — Я знаю ответ. (не «I am knowing»)\n" +
        "- She **wants** a new phone. — Она хочет новый телефон. (не «She is wanting»)\n\n" +
        "Главные глаголы состояния:\n\n" +
        "- знание и мнение: **know, understand, believe, remember, forget, mean, think** (= считать)\n" +
        "- желания и чувства: **want, need, like, love, hate, prefer**\n" +
        "- принадлежность и другое: **have** (= иметь), **own, belong, cost, seem**\n\n" +
        "Два глагола меняют смысл:\n\n" +
        "- **think**: I **think** it's a good idea (= я считаю) — I**'m thinking** about my holiday (= обдумываю, процесс).\n" +
        "- **have**: I **have** a car (= у меня есть) — I**'m having** lunch (= я обедаю, действие).\n\n" +
        "**Типичная ошибка** русскоговорящих: раз «сейчас», значит -ing. «I am not understanding you» → I **don't understand** you. «What are you wanting?» → What **do** you **want**?",
      examples: [
        ["I don't understand this question.", 'Я не понимаю этот вопрос.'],
        ['Do you remember her name?', 'Ты помнишь, как её зовут?'],
        ['This coat belongs to Max.', 'Это пальто Макса.'],
        ['How much does this lamp cost?', 'Сколько стоит эта лампа?'],
        ['I think you are right.', 'Я думаю, ты прав.'],
        ["We're having dinner. Can I call you later?", 'Мы ужинаем. Можно я перезвоню позже?'],
        ['He seems tired today.', 'Он сегодня какой-то уставший.'],
      ],
      vocab: [
        { word: 'know', ipa: '/noʊ/', translation: 'знать', example: "I don't know his phone number." },
        { word: 'understand', ipa: '/ˌʌndərˈstænd/', translation: 'понимать', example: 'Do you understand the rules?' },
        { word: 'believe', ipa: '/bɪˈliːv/', translation: 'верить', example: "I don't believe this story." },
        { word: 'remember', ipa: '/rɪˈmembər/', translation: 'помнить', example: 'I remember my first teacher.' },
        { word: 'forget', ipa: '/fərˈɡet/', translation: 'забывать', example: 'I always forget his birthday.' },
        { word: 'prefer', ipa: '/prɪˈfɜːr/', translation: 'предпочитать', example: 'I prefer tea to coffee.' },
        { word: 'need', ipa: '/niːd/', translation: 'нуждаться, быть нужным', example: 'We need more chairs.' },
        { word: 'mean', ipa: '/miːn/', translation: 'значить; иметь в виду', example: 'What does this word mean?' },
        { word: 'belong to', ipa: '/bɪˈlɔːŋ tuː/', translation: 'принадлежать', example: 'This bike belongs to my brother.' },
        { word: 'own', ipa: '/oʊn/', translation: 'владеть, иметь в собственности', example: 'They own a small café.' },
        { word: 'cost', ipa: '/kɔːst/', translation: 'стоить', example: 'The tickets cost ten dollars.' },
        { word: 'seem', ipa: '/siːm/', translation: 'казаться', example: 'The new boss seems nice.' },
      ],
      dialogue: {
        title: 'A present for Dad',
        context: 'Ли и Софи в торговом центре выбирают подарок папе Ли.',
        lines: [
          { speaker: 'Sophie', text: "You're very quiet. What are you thinking about?", translation: 'Ты какой-то тихий. О чём думаешь?' },
          { speaker: 'Lee', text: "Dad's birthday. I don't know what he wants.", translation: 'О папином дне рождения. Не знаю, что он хочет.' },
          { speaker: 'Sophie', text: 'Does he like books?', translation: 'Он любит книги?' },
          { speaker: 'Lee', text: 'He loves them, but he has hundreds.', translation: 'Обожает, но у него их сотни.' },
          { speaker: 'Sophie', text: 'What about this scarf? It seems warm.', translation: 'А этот шарф? Вроде тёплый.' },
          { speaker: 'Lee', text: 'Hmm, how much does it cost?', translation: 'Хм, сколько он стоит?' },
          { speaker: 'Sophie', text: "Forty dollars. Do you think that's too much?", translation: 'Сорок долларов. Думаешь, это дорого?' },
          { speaker: 'Lee', text: "No, I think it's perfect. He always forgets his old one at work!", translation: 'Нет, по-моему, идеально. Он вечно забывает свой старый на работе!' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'I ___ what you mean.',
          options: ['am knowing', 'know', 'knowing'],
          answer: 1,
          explanation: 'Know — глагол состояния, в Continuous не ставится.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: 'This bag ___ to my sister.',
          options: ['belongs', 'is belonging', 'belong'],
          answer: 0,
          explanation: 'Belong — глагол состояния. С «this bag» (= it) нужна форма belongs.',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: ['She is wanting a new phone.', 'She want a new phone.', 'She wants a new phone.'],
          answer: 2,
          explanation: 'Want не употребляется в Continuous, а с she нужно окончание -s.',
        },
        {
          id: 'e4',
          type: 'gap',
          prompt: 'We ___ lunch at the moment. Can I call you back?',
          answers: ['are having', "'re having"],
          hint: 'have',
          explanation: 'Have lunch — это действие (обедать), поэтому Continuous возможен и нужен.',
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'How much does this jacket ___?',
          answers: ['cost'],
          hint: 'стоить',
          explanation: 'Вопрос с does: после него глагол в начальной форме — cost.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'I ___ this word. What does it mean?',
          answers: ['do not understand', "don't understand"],
          hint: 'not / understand',
          explanation: 'Understand — глагол состояния: даже «прямо сейчас» говорим don’t understand.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'Look at Tim. He ___ about something. He looks so serious.',
          answers: ['is thinking', "'s thinking"],
          hint: 'think',
          explanation: 'Think about = обдумывать, процесс прямо сейчас — Continuous возможен.',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери предложение: «Я не помню его имени».',
          answer: "I don't remember his name.",
          distractors: ['remembering'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери вопрос: «Тебе нужна помощь?»',
          answer: 'Do you need any help?',
          distractors: ['needing', 'are'],
        },
        {
          id: 'e10',
          type: 'match',
          prompt: 'Соедини глагол с переводом.',
          pairs: [
            ['prefer', 'предпочитать'],
            ['belong', 'принадлежать'],
            ['seem', 'казаться'],
            ['own', 'владеть'],
            ['believe', 'верить'],
          ],
        },
        {
          id: 'e11',
          type: 'listen',
          audio: '— Would you like tea or coffee? — I usually prefer coffee, but today I want tea, please.',
          prompt: 'Что гость хочет сегодня?',
          options: ['Кофе', 'Чай', 'Воду'],
          answer: 1,
        },
        {
          id: 'e12',
          type: 'dictation',
          audio: "I don't know where my keys are.",
        },
        {
          id: 'e13',
          type: 'reading',
          title: "Grandpa's new phone",
          passage:
            "My grandpa Victor is seventy-eight, and he has a new smartphone. Well, it isn't really new: my uncle bought a better one and gave this one to Grandpa. Grandpa likes the big screen, but he doesn't understand all the buttons. Every evening he calls me with questions: \"What does this little picture mean? Why does the phone want my password again?\"\n\n" +
            "I don't mind. I know he wants to send photos to his friends, and he just needs a little help. Right now he's sitting next to me, and we're making a video call to my aunt in Canada. He's smiling and waving at the screen. He says he still prefers paper letters, but I don't believe him.",
          questions: [
            {
              prompt: 'Who had the phone before Grandpa?',
              options: ['His friend', "The writer's uncle", "The writer's aunt"],
              answer: 1,
            },
            {
              prompt: 'What does Grandpa want to do with the phone?',
              options: ['Send photos to his friends', 'Write paper letters', 'Play games'],
              answer: 0,
            },
            {
              prompt: 'What is Grandpa doing right now?',
              options: ['He is reading a letter.', 'He is sleeping.', 'He is making a video call.'],
              answer: 2,
            },
          ],
        },
        {
          id: 'e14',
          type: 'speak',
          phrase: "I don't understand what this word means.",
          translation: 'Я не понимаю, что значит это слово.',
        },
      ],
      summary: [
        'Глаголы состояния (know, want, like, need, understand, belong, cost) обычно не ставятся в Continuous.',
        'Даже «прямо сейчас» говорим I know, I want, I don’t understand.',
        'Think и have бывают действием: I’m thinking about it, We’re having lunch.',
      ],
    },
    {
      id: 'a2-u1-l3',
      title: 'What do you do?',
      topic: 'Jobs and work',
      grammarRef: 'present-continuous',
      theory:
        "Чтобы спросить о профессии, англичане говорят **What do you do?** — это Present Simple, потому что работа — постоянная часть жизни. А вот **What are you doing?** значит «Что ты сейчас делаешь?».\n\n" +
        "- — What **do** you **do**? — I**'m a** nurse. — Кем ты работаешь? — Медсестрой.\n" +
        "- — What **are** you **doing**? — I**'m** writing a report. — Что делаешь? — Пишу отчёт.\n\n" +
        "Перед названием профессии в единственном числе обязательно ставим **a / an**: I'm **an** engineer, she's **a** lawyer. В русском артикля нет, поэтому самая частая ошибка — «I am engineer».\n\n" +
        "Полезные конструкции:\n\n" +
        "- **work as** + профессия: She works **as** a receptionist.\n" +
        "- **work for** + компания: He works **for** a small company.\n" +
        "- **work in / at** + место: I work **in** a hospital, **at** a school.\n" +
        "- **work on** + проект: I**'m working on** a new website (сейчас, в этот период).\n\n" +
        "Когда рассказываешь о работе, сочетай обе формы: что ты делаешь обычно (Present Simple) и чем занят сейчас (Present Continuous): I usually work in the office, but this month I'm working from home.",
      examples: [
        ['What does your brother do?', 'Кем работает твой брат?'],
        ["He's an accountant.", 'Он бухгалтер.'],
        ['She works as a chef in an Italian restaurant.', 'Она работает поваром в итальянском ресторане.'],
        ["I'm working on a big project this month.", 'В этом месяце я занят большим проектом.'],
        ['My colleagues are very friendly.', 'Мои коллеги очень дружелюбные.'],
        ['Do you work full-time or part-time?', 'Ты работаешь полный день или неполный?'],
      ],
      vocab: [
        { word: 'nurse', ipa: '/nɜːrs/', translation: 'медсестра, медбрат', example: 'The nurse is checking my blood pressure.' },
        { word: 'engineer', ipa: '/ˌendʒɪˈnɪr/', translation: 'инженер', example: 'My mom is an engineer.' },
        { word: 'accountant', ipa: '/əˈkaʊntənt/', translation: 'бухгалтер', example: 'Our accountant works on Mondays and Fridays.' },
        { word: 'lawyer', ipa: '/ˈlɔɪər/', translation: 'юрист, адвокат', example: 'You need a good lawyer.' },
        { word: 'receptionist', ipa: '/rɪˈsepʃənɪst/', translation: 'администратор (на ресепшене)', example: 'The receptionist gave us the key.' },
        { word: 'plumber', ipa: '/ˈplʌmər/', translation: 'сантехник', example: 'We need a plumber: the sink is leaking.' },
        { word: 'colleague', ipa: '/ˈkɑːliːɡ/', translation: 'коллега', example: 'I have lunch with my colleagues.' },
        { word: 'boss', ipa: '/bɔːs/', translation: 'начальник', example: 'My boss is on vacation this week.' },
        { word: 'salary', ipa: '/ˈsæləri/', translation: 'зарплата (оклад)', example: 'The salary is good, but the hours are long.' },
        { word: 'part-time', ipa: '/ˌpɑːrt ˈtaɪm/', translation: 'на неполный день', example: 'She works part-time in a bookstore.' },
        { word: 'earn', ipa: '/ɜːrn/', translation: 'зарабатывать', example: 'He earns more than his brother.' },
        { word: 'shift', ipa: '/ʃɪft/', translation: 'смена', example: 'My shift starts at seven.' },
      ],
      dialogue: {
        title: 'At a party',
        context: 'Прия и Джейк знакомятся на дне рождения общего друга.',
        lines: [
          { speaker: 'Jake', text: 'So, Priya, what do you do?', translation: 'Ну что, Прия, кем ты работаешь?' },
          { speaker: 'Priya', text: "I'm an engineer. I work for a small company that builds bridges.", translation: 'Я инженер. Работаю в небольшой компании, которая строит мосты.' },
          { speaker: 'Jake', text: 'Wow! Are you building a bridge right now?', translation: 'Ого! А сейчас ты строишь какой-нибудь мост?' },
          { speaker: 'Priya', text: "Yes, we're working on a new bridge near the airport. And you?", translation: 'Да, мы работаем над новым мостом возле аэропорта. А ты?' },
          { speaker: 'Jake', text: "I'm a nurse. I work at the city hospital.", translation: 'Я медбрат. Работаю в городской больнице.' },
          { speaker: 'Priya', text: 'Do you work at night?', translation: 'Ты работаешь по ночам?' },
          { speaker: 'Jake', text: "Sometimes. This week I'm doing day shifts, so I'm here!", translation: 'Иногда. На этой неделе у меня дневные смены, так что я здесь!' },
          { speaker: 'Priya', text: 'Lucky you. Do you like your job?', translation: 'Повезло. Тебе нравится твоя работа?' },
          { speaker: 'Jake', text: "I love it. The salary isn't great, but my colleagues are amazing.", translation: 'Обожаю. Зарплата не очень, зато коллеги потрясающие.' },
        ],
      },
      exercises: [
        {
          id: 'e1',
          type: 'choice',
          prompt: 'She is ___ accountant.',
          options: ['a', 'an', 'the'],
          answer: 1,
          explanation: 'Accountant начинается с гласного звука, поэтому an. Перед профессией артикль обязателен.',
        },
        {
          id: 'e2',
          type: 'choice',
          prompt: '— What do you do? — ___',
          options: ["I'm a plumber.", "I'm fixing a sink.", 'I do my homework.'],
          answer: 0,
          explanation: 'What do you do? — вопрос о профессии. «I’m fixing a sink» отвечает на What are you doing?',
        },
        {
          id: 'e3',
          type: 'choice',
          prompt: 'Which sentence is correct?',
          options: ['My sister is lawyer.', 'My sister is a lawyer.', 'My sister a lawyer.'],
          answer: 1,
          explanation: 'Нужны и глагол is, и артикль a перед профессией.',
        },
        {
          id: 'e4',
          type: 'match',
          prompt: 'Соедини профессию с описанием.',
          pairs: [
            ['nurse', 'looks after patients in a hospital'],
            ['chef', 'cooks in a restaurant'],
            ['plumber', 'fixes pipes and sinks'],
            ['receptionist', 'answers the phone and meets visitors'],
            ['accountant', 'works with numbers and money'],
          ],
        },
        {
          id: 'e5',
          type: 'gap',
          prompt: 'Maya works ___ a waitress in a café.',
          answers: ['as'],
          hint: 'в качестве',
          explanation: 'Work as + профессия: работать кем-то.',
        },
        {
          id: 'e6',
          type: 'gap',
          prompt: 'This month Daniel ___ night shifts, so he sleeps during the day.',
          answers: ['is working', "'s working"],
          hint: 'work',
          explanation: '«В этом месяце» — временная ситуация, поэтому Present Continuous.',
        },
        {
          id: 'e7',
          type: 'gap',
          prompt: 'What ___ your parents do?',
          answers: ['do'],
          hint: 'вспомогательный глагол, настоящее время',
          explanation: 'Вопрос о профессии в Present Simple; parents = they, значит do.',
        },
        {
          id: 'e8',
          type: 'order',
          prompt: 'Собери вопрос: «Кем работает твоя сестра?»',
          answer: 'What does your sister do?',
          distractors: ['doing', 'is'],
        },
        {
          id: 'e9',
          type: 'order',
          prompt: 'Собери предложение: «В этом месяце я работаю над новым проектом».',
          answer: "I'm working on a new project this month.",
          distractors: ['work'],
        },
        {
          id: 'e10',
          type: 'listen',
          audio: "Hi, I'm Olga. I'm a nurse, so I usually work in a hospital. But this week I'm working at a school. I'm checking the children's eyes and ears.",
          prompt: 'Где Ольга работает на этой неделе?',
          options: ['В больнице', 'В школе', 'В аптеке'],
          answer: 1,
        },
        {
          id: 'e11',
          type: 'dictation',
          audio: 'He works part-time and studies in the evenings.',
          alternatives: ['He works part time and studies in the evenings.'],
        },
        {
          id: 'e12',
          type: 'reading',
          title: 'Two jobs, one family',
          passage:
            "Carlos and Ana Ruiz live in San Diego with their two children. Carlos is a plumber. He works for a small company, and he usually starts at seven in the morning. He earns a good salary, but the job is hard, and he often comes home tired.\n\n" +
            "Ana is a nurse at a big hospital. She works in shifts: some weeks she works during the day, and some weeks she works at night. This week she's working nights, so she's sleeping in the afternoon, and Carlos is looking after the children. He's also learning to cook! Ana's colleagues often ask her how she does it all. \"We help each other,\" she says. \"That's the secret.\"\n\n" +
            'Next year Ana wants to work part-time and spend more time with the kids.',
          questions: [
            {
              prompt: 'What does Carlos do?',
              options: ["He's a nurse.", "He's a plumber.", "He's a chef."],
              answer: 1,
            },
            {
              prompt: 'Why is Ana sleeping in the afternoon this week?',
              options: ['She is working nights.', 'She is ill.', 'She is on vacation.'],
              answer: 0,
            },
            {
              prompt: 'What does Ana want to do next year?',
              options: ['Change her job', 'Move to another city', 'Work part-time'],
              answer: 2,
            },
          ],
        },
        {
          id: 'e13',
          type: 'speak',
          phrase: 'I work as an engineer for a small company.',
          translation: 'Я работаю инженером в небольшой компании.',
        },
      ],
      summary: [
        'What do you do? — «Кем ты работаешь?», What are you doing? — «Что ты сейчас делаешь?».',
        'Перед профессией нужен артикль: I’m a nurse, he’s an engineer.',
        'Work as (кем), work for (на какую компанию), work in / at (где), work on (над чем).',
        'О работе: обычное — Present Simple, временное — Present Continuous.',
      ],
    },
  ],
};
export default unit;
