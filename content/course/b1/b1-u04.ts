import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b1-u4",
  title: "Conditions. Условия",
  description: "Учимся говорить о реальных и воображаемых ситуациях: zero, first и second conditional, а также unless, in case и as long as.",
  lessons: [
    {
      id: "b1-u4-l1",
      title: "If it rains... Zero и first conditional",
      topic: "Zero and first conditional",
      grammarRef: "conditionals",
      theory: "Условное предложение состоит из двух частей: условие с **if** и результат.\n\n**Zero conditional** — то, что происходит всегда: законы природы, привычки, правила. Обе части в Present Simple, if можно заменить на when:\n\n- If you **heat** ice, it **melts**.\n- If I **drink** coffee after six, I **can't** sleep.\n\n**First conditional** — реальная ситуация в будущем, которая вполне может случиться:\n\n- **If** + Present Simple, **will** + глагол.\n- If it **rains** tomorrow, we**'ll stay** at home.\n\n**Главная ошибка русскоговорящих:** в русском в условии будущее время — «Если завтра **будет** дождь». В английском после if будущее выражаем через Present Simple. Неверно: If it will rain. Верно: **If it rains**.\n\nВ главной части вместо will могут быть повелительное наклонение или can:\n\n- If you **see** Max, **tell** him to call me.\n- If you**'re** tired, you **can** go home.\n\n**Запятая:** если if-часть стоит первой, после неё запятая. Если второй — запятая не нужна: We'll stay at home if it rains.\n\nКак различать: zero — «так бывает всегда» (если нагреть лёд, он тает), first — «так будет в этот конкретный раз» (если завтра пойдёт дождь, мы останемся дома).",
      examples: [
        ["If you heat ice, it melts.", "Если нагреть лёд, он тает."],
        ["If I drink coffee after six, I can't sleep.", "Если я выпью кофе после шести, то не могу уснуть."],
        ["If it rains tomorrow, we'll stay at home.", "Если завтра будет дождь, мы останемся дома."],
        ["We'll miss the train if we don't leave now.", "Мы опоздаем на поезд, если не выйдем сейчас."],
        ["If you see Max, tell him to call me.", "Если увидишь Макса, скажи ему, чтобы позвонил мне."],
        ["If the battery dies, the alarm doesn't work.", "Если сядет батарейка, будильник не сработает."]
      ],
      vocab: [
        { word: "melt", ipa: "/melt/", translation: "таять, плавиться", example: "The snow melts in April." },
        { word: "boil", ipa: "/bɔɪl/", translation: "кипеть, кипятить", example: "Water boils at a hundred degrees." },
        { word: "freeze", ipa: "/friːz/", translation: "замерзать, замораживать", example: "The lake freezes in winter." },
        { word: "battery", ipa: "/ˈbætəri/", translation: "батарея, аккумулятор", example: "My phone battery is almost dead." },
        { word: "charge", ipa: "/tʃɑːrdʒ/", translation: "заряжать", example: "Don't forget to charge your laptop." },
        { word: "run out of", ipa: "/ˌrʌn ˈaʊt əv/", translation: "закончиться (о запасах)", example: "We've run out of sugar." },
        { word: "turn off", ipa: "/ˌtɜːrn ˈɔːf/", translation: "выключить", example: "Turn off the lights when you leave." },
        { word: "traffic jam", ipa: "/ˈtræfɪk dʒæm/", translation: "пробка", example: "We were stuck in a traffic jam for an hour." },
        { word: "oversleep", ipa: "/ˌoʊvərˈsliːp/", translation: "проспать", example: "I overslept and missed my first class." },
        { word: "miss", ipa: "/mɪs/", translation: "опоздать на, пропустить", example: "Hurry up or we'll miss the bus!" },
        { word: "get wet", ipa: "/ˌɡet ˈwet/", translation: "промокнуть", example: "Take an umbrella, or you'll get wet." },
        { word: "alarm", ipa: "/əˈlɑːrm/", translation: "будильник; сигнализация", example: "I set two alarms for the morning." }
      ],
      dialogue: {
        title: "A trip to the lake",
        context: "Лиам и Майя договариваются о поездке на озеро.",
        lines: [
          { speaker: "Liam", text: "Are you still coming to the lake tomorrow?", translation: "Ты всё ещё едешь завтра на озеро?" },
          { speaker: "Maya", text: "If the weather is nice, I'll definitely come.", translation: "Если будет хорошая погода, обязательно поеду." },
          { speaker: "Liam", text: "The forecast isn't great.", translation: "Прогноз не очень." },
          { speaker: "Maya", text: "Then let's decide in the morning. If it rains, we'll go to the cinema instead.", translation: "Тогда решим утром. Если будет дождь, пойдём лучше в кино." },
          { speaker: "Liam", text: "Deal. But if we leave after nine, we'll get stuck in a traffic jam.", translation: "Договорились. Но если выедем после девяти, застрянем в пробке." },
          { speaker: "Maya", text: "You know me. If I don't set two alarms, I oversleep.", translation: "Ты же меня знаешь. Если не поставлю два будильника, просыпаю." },
          { speaker: "Liam", text: "Then set three! And charge your phone tonight.", translation: "Тогда поставь три! И заряди телефон вечером." },
          { speaker: "Maya", text: "Why?", translation: "Зачем?" },
          { speaker: "Liam", text: "Because if your battery dies, I won't be able to find you.", translation: "Потому что если у тебя сядет батарея, я тебя не найду." },
          { speaker: "Maya", text: "Fine, fine. I'll set three alarms and charge everything.", translation: "Ладно, ладно. Поставлю три будильника и всё заряжу." }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "If it ___ tomorrow, we'll stay at home.",
          options: ["rains", "will rain", "rained"],
          answer: 0,
          explanation: "После if о будущем — Present Simple, а не will."
        },
        {
          id: "e2", type: "choice",
          prompt: "If you heat ice, it ___.",
          options: ["melts", "melted", "would melt"],
          answer: 0,
          explanation: "Закон природы — zero conditional: Present Simple в обеих частях."
        },
        {
          id: "e3", type: "gap",
          prompt: "If you ___ the bus, you'll be late for work.",
          answers: ["miss"],
          hint: "miss",
          explanation: "If + Present Simple: if you miss."
        },
        {
          id: "e4", type: "gap",
          prompt: "We ___ to the beach if it's windy.",
          answers: ["won't go"],
          hint: "go, отрицание, first conditional",
          explanation: "Результат в первом условном — won't + глагол."
        },
        {
          id: "e5", type: "choice",
          prompt: "If you see Max, ___ him to call me.",
          options: ["tell", "will tell", "told"],
          answer: 0,
          explanation: "В главной части может стоять повелительное наклонение: tell him."
        },
        {
          id: "e6", type: "choice",
          prompt: "If I drink coffee after six, I ___ sleep. It always happens.",
          options: ["can't", "couldn't", "didn't"],
          answer: 0,
          explanation: "Так бывает всегда — zero conditional, настоящее время в обеих частях."
        },
        {
          id: "e7", type: "gap",
          prompt: "What will you do if the shop ___ closed?",
          answers: ["is"],
          hint: "be",
          explanation: "После if — Present Simple: if the shop is closed."
        },
        {
          id: "e8", type: "match",
          prompt: "Соедини части предложений.",
          pairs: [
            ["If you freeze water,", "it turns into ice."],
            ["If you don't charge your phone,", "the battery dies."],
            ["If we leave now,", "we'll catch the train."],
            ["If you mix red and white,", "you get pink."],
            ["If you oversleep tomorrow,", "you'll miss the meeting."]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери предложение.",
          answer: "If it snows, we'll go skiing.",
          alternatives: ["We'll go skiing if it snows."],
          distractors: ["will"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери вопрос.",
          answer: "What will you do if you miss the train?",
          distractors: ["missed"]
        },
        {
          id: "e11", type: "listen",
          audio: "If you want to get to the museum tomorrow, take bus number twelve. It stops right outside. If you take the metro, you'll need to change twice, and it takes much longer.",
          prompt: "Why is the bus a better choice?",
          options: ["It's cheaper", "It's faster", "It runs all night"],
          answer: 1
        },
        {
          id: "e12", type: "dictation",
          audio: "If you leave now, you'll catch the train."
        },
        {
          id: "e13", type: "speak",
          phrase: "If it rains, we'll stay at home.",
          translation: "Если будет дождь, мы останемся дома."
        },
        {
          id: "e14", type: "reading",
          title: "Grandma's rules",
          passage: "My grandmother Zina has a rule for everything, and most of them start with \"if\". \"If you put a wet phone in rice, it dries faster,\" she told me once. I'm not sure that's true, but she believes it. Her kitchen rules are the strictest. If you open the oven while a cake is baking, it sinks in the middle. If you add salt too early, the potatoes stay hard. She also has rules about the weather. \"If the swallows fly low, it rains the next day,\" she says, and to be honest, she is often right. Last week I had a job interview, and of course she had advice for me. \"If you smile, they'll remember you. If you arrive early, you'll feel calm. And if they offer you tea, don't say no.\" I followed all three rules. I smiled, I came ten minutes early and I drank the tea. Tomorrow I'll find out about the job. If I get it, I'll buy her the biggest cake in town.",
          questions: [
            { prompt: "What happens if the swallows fly low, according to Grandma?", options: ["It rains the next day", "The weather gets warmer", "The potatoes stay hard"], answer: 0 },
            { prompt: "What did the writer do at the interview?", options: ["Arrived late", "Said no to tea", "Drank the tea"], answer: 2 },
            { prompt: "What will the writer do if they get the job?", options: ["Bake a cake together with Grandma", "Buy Grandma a huge cake", "Make tea for Grandma"], answer: 1 }
          ]
        }
      ],
      summary: [
        "Zero conditional: If + Present, Present — так бывает всегда.",
        "First conditional: If + Present Simple, will + глагол — реальная ситуация в будущем.",
        "После if не ставим will: If it rains, а не If it will rain.",
        "Если if-часть первая — ставим запятую."
      ]
    },
    {
      id: "b1-u4-l2",
      title: "If I won a million... Second conditional",
      topic: "Second conditional",
      grammarRef: "conditionals",
      theory: "**Second conditional** — воображаемая или маловероятная ситуация в настоящем или будущем. Формула: **If** + Past Simple, **would** + глагол.\n\n- If I **had** more free time, I**'d learn** to paint. (но времени нет)\n- If I **won** the lottery, I **would buy** a house by the sea. (вряд ли выиграю)\n\nPast Simple здесь не про прошлое — это просто знак нереальности. Русским ученикам легко: если в русском есть **«бы»**, скорее всего нужен second conditional. «Если бы у меня **была** машина, я **бы** тебя подвёз» → If I **had** a car, I **would** give you a ride.\n\n**could** = would be able to: If I spoke Chinese, I **could** work in Shanghai.\n\n**If I were you** — устойчивая фраза для совета, с **were** для всех лиц: If I were you, I'd call her. (В разговоре слышно и If I was, но в совете If I were you — норма.)\n\n**Типичная ошибка:** would в части с if. Неверно: If I would have money... Верно: **If I had** money, I **would**... Would — только в части с результатом.\n\n**First или second?** Всё решает, насколько ситуация реальна:\n\n- If I **have** time tonight, I**'ll call** you. — Время может найтись.\n- If I **had** time tonight, I**'d call** you. — Времени точно нет.",
      examples: [
        ["If I had more free time, I'd learn to paint.", "Если бы у меня было больше свободного времени, я бы научился рисовать."],
        ["What would you do if you won a million dollars?", "Что бы ты сделал, если бы выиграл миллион долларов?"],
        ["If I were you, I'd call her.", "На твоём месте я бы ей позвонил."],
        ["If I spoke Chinese, I could work in Shanghai.", "Если бы я говорил по-китайски, я бы мог работать в Шанхае."],
        ["We wouldn't live here if we didn't love the sea.", "Мы бы не жили здесь, если бы не любили море."],
        ["If I could afford it, I'd buy a bigger apartment.", "Если бы я мог себе это позволить, купил бы квартиру побольше."]
      ],
      vocab: [
        { word: "win the lottery", ipa: "/ˌwɪn ðə ˈlɑːtəri/", translation: "выиграть в лотерею", example: "If I won the lottery, I'd travel for a year." },
        { word: "millionaire", ipa: "/ˌmɪljəˈner/", translation: "миллионер", example: "He became a millionaire at thirty." },
        { word: "afford", ipa: "/əˈfɔːrd/", translation: "позволить себе (по деньгам)", example: "We can't afford a new car right now." },
        { word: "quit", ipa: "/kwɪt/", translation: "уволиться; бросить", example: "She quit her job to start a bakery." },
        { word: "fluent", ipa: "/ˈfluːənt/", translation: "свободный (о владении языком)", example: "He's fluent in three languages." },
        { word: "superpower", ipa: "/ˈsuːpərpaʊər/", translation: "суперспособность", example: "If you could have one superpower, what would it be?" },
        { word: "invisible", ipa: "/ɪnˈvɪzəbəl/", translation: "невидимый", example: "The cat was almost invisible in the dark." },
        { word: "donate", ipa: "/ˈdoʊneɪt/", translation: "пожертвовать", example: "They donated their old books to the library." },
        { word: "charity", ipa: "/ˈtʃærəti/", translation: "благотворительность; благотворительная организация", example: "She works for a children's charity." },
        { word: "imagine", ipa: "/ɪˈmædʒɪn/", translation: "представлять себе", example: "Imagine you lived on the moon." },
        { word: "desert island", ipa: "/ˌdezərt ˈaɪlənd/", translation: "необитаемый остров", example: "What would you take to a desert island?" }
      ],
      dialogue: {
        title: "What would you do?",
        context: "Саша и Эмма ждут поезд и от скуки играют в «Что бы ты сделал, если...».",
        lines: [
          { speaker: "Sasha", text: "Let's play a game. What would you do if you won a million dollars?", translation: "Давай сыграем. Что бы ты сделала, если бы выиграла миллион долларов?" },
          { speaker: "Emma", text: "Easy. I'd quit my job and buy a house by the sea.", translation: "Легко. Уволилась бы и купила дом у моря." },
          { speaker: "Sasha", text: "Really? You'd quit? I think I'd get bored without work.", translation: "Правда? Ты бы уволилась? Думаю, мне без работы стало бы скучно." },
          { speaker: "Emma", text: "Not me! And what would you do?", translation: "Только не мне! А ты что бы сделал?" },
          { speaker: "Sasha", text: "I'd give half of it to charity, and I'd travel around the world with the rest.", translation: "Половину отдал бы на благотворительность, а на остальное объехал бы весь мир." },
          { speaker: "Emma", text: "That's nice. Okay, my turn. If you could have any superpower, what would it be?", translation: "Мило. Ладно, мой ход. Если бы ты мог выбрать любую суперспособность, какую бы выбрал?" },
          { speaker: "Sasha", text: "I'd like to speak every language. If I were fluent in Chinese, I could get a job in Shanghai.", translation: "Хотел бы говорить на всех языках. Если бы я свободно говорил по-китайски, мог бы устроиться на работу в Шанхае." },
          { speaker: "Emma", text: "Boring! If I were invisible, I'd go to all the best concerts for free.", translation: "Скукота! Если бы я была невидимой, ходила бы на лучшие концерты бесплатно." },
          { speaker: "Sasha", text: "That's not very honest, Emma!", translation: "Это не очень-то честно, Эмма!" },
          { speaker: "Emma", text: "It's just a game!", translation: "Это же просто игра!" }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "If I ___ more money, I'd buy a new laptop.",
          options: ["had", "have", "would have"],
          answer: 0,
          explanation: "Second conditional: if + Past Simple; would в часть с if не ставим."
        },
        {
          id: "e2", type: "choice",
          prompt: "If I were you, I ___ that job. It's a great offer.",
          options: ["would take", "will take", "took"],
          answer: 0,
          explanation: "Совет с If I were you — would + глагол."
        },
        {
          id: "e3", type: "choice",
          prompt: "If you ___ any superpower, what would it be?",
          options: ["could have", "can have", "will have"],
          answer: 0,
          explanation: "Воображаемая ситуация: could — прошедшая форма can."
        },
        {
          id: "e4", type: "gap",
          prompt: "If Lena ___ closer, we would see her more often.",
          answers: ["lived"],
          hint: "live",
          explanation: "В части с if — Past Simple: lived."
        },
        {
          id: "e5", type: "gap",
          prompt: "What ___ you do if you lost your passport abroad?",
          answers: ["would"],
          explanation: "Вопрос о воображаемой ситуации: What would you do...?"
        },
        {
          id: "e6", type: "gap",
          prompt: "If I ___ you, I'd talk to the manager.",
          answers: ["were"],
          hint: "be, устойчивая фраза для совета",
          explanation: "Устойчивая фраза для совета — If I were you."
        },
        {
          id: "e7", type: "choice",
          prompt: "I have an exam tomorrow. If I ___ time tonight, I'll go over my notes once more.",
          options: ["have", "had", "would have"],
          answer: 0,
          explanation: "Ситуация реальная, а в главной части will — это first conditional: if I have."
        },
        {
          id: "e8", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["afford", "позволить себе"],
            ["quit", "уволиться"],
            ["fluent", "свободно владеющий языком"],
            ["donate", "пожертвовать"],
            ["invisible", "невидимый"]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери вопрос.",
          answer: "What would you do if you won the lottery?",
          distractors: ["will"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери предложение.",
          answer: "If I were you, I would apologize.",
          alternatives: ["I would apologize if I were you."],
          distractors: ["will"]
        },
        {
          id: "e11", type: "listen",
          audio: "If I didn't have to work tomorrow, I'd come to your party. But I start at six in the morning, so I'm going to bed early. Have fun!",
          prompt: "Is the speaker coming to the party?",
          options: ["Yes, but late", "No, because of work", "Only for an hour"],
          answer: 1
        },
        {
          id: "e12", type: "dictation",
          audio: "If I were rich, I would travel more."
        },
        {
          id: "e13", type: "speak",
          phrase: "What would you do if you were invisible?",
          translation: "Что бы ты делал, если бы был невидимым?"
        },
        {
          id: "e14", type: "reading",
          title: "The island question",
          passage: "Every September, Ms. Kovacs starts her English class with the same question: \"If you lived on a desert island for a year, what three things would you take?\" This year the answers were especially interesting. Artyom said he would take a fishing rod, a knife and a big box of matches. \"If I had those, I could survive,\" he explained. Yasmin laughed at him. \"I'd take a satellite phone,\" she said. \"If I had a phone, I'd call a boat on the first day!\" Ms. Kovacs said that was cheating. The quietest student, Ben, thought for a long time. \"I'd take my guitar, a notebook and my dog,\" he said finally. \"If I didn't have my dog, I'd feel lonely. And if I had a guitar and a notebook, I'd write songs all year.\" The class went quiet, and then everybody clapped. \"That's the best answer so far,\" said Ms. Kovacs. \"But who would feed the dog?\"",
          questions: [
            { prompt: "Why did Artyom choose his three things?", options: ["To survive on the island", "To call a boat", "To write songs"], answer: 0 },
            { prompt: "Why did Ms. Kovacs say Yasmin was cheating?", options: ["She chose four things", "She would leave the island on the first day", "She didn't answer the question"], answer: 1 },
            { prompt: "Why would Ben take his dog?", options: ["To catch fish", "To protect him from animals", "So he wouldn't feel lonely"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Second conditional: If + Past Simple, would + глагол — воображаемая ситуация сейчас или в будущем.",
        "Есть «бы» в русском — думай о second conditional.",
        "Would не ставим в часть с if; could = would be able to.",
        "Совет: If I were you, I'd..."
      ]
    },
    {
      id: "b1-u4-l3",
      title: "Unless, in case, as long as",
      topic: "unless, in case, as long as",
      grammarRef: "conditionals",
      theory: "Кроме if, условие можно выразить и другими словами. После всех них о будущем — **Present Simple**, как после if.\n\n**unless** = if ... not, «если не»:\n\n- You won't pass **unless** you study. = You won't pass if you don't study.\n- Двойное отрицание — ошибка: unless you don't study — неверно.\n\n**as long as** — «при условии, что», «только если». Звучит как разрешение с условием:\n\n- You can borrow my car **as long as** you bring it back by six.\n\n**in case** — «на случай, если». Это мера предосторожности: действие делаем заранее и в любом случае.\n\n- Take an umbrella **in case** it rains. — Возьми зонт на всякий случай (вдруг пойдёт дождь).\n- Take an umbrella **if** it rains. — Возьми зонт, только если пойдёт дождь.\n\n**Типичная ошибка русскоговорящих** — считать, что in case = if. Это не так: in case — про подготовку к возможной ситуации.\n\nПеред существительным говорим **in case of**: **In case of** fire, use the stairs. Это частая фраза на табличках и в инструкциях.\n\nЕщё полезное: **just in case** — «на всякий случай»: I'll take some cash, just in case.",
      examples: [
        ["You won't pass the exam unless you study.", "Ты не сдашь экзамен, если не будешь заниматься."],
        ["You can borrow my car as long as you bring it back by six.", "Можешь взять мою машину, только верни её к шести."],
        ["Take an umbrella in case it rains.", "Возьми зонт на случай дождя."],
        ["In case of fire, use the stairs.", "В случае пожара пользуйтесь лестницей."],
        ["We'll go to the beach unless it's too windy.", "Мы пойдём на пляж, если не будет слишком ветрено."],
        ["I'll take some cash, just in case.", "Возьму немного наличных на всякий случай."]
      ],
      vocab: [
        { word: "unless", ipa: "/ənˈles/", translation: "если не", example: "Don't call me unless it's urgent." },
        { word: "in case", ipa: "/ɪn ˈkeɪs/", translation: "на случай, если", example: "Write it down in case you forget." },
        { word: "as long as", ipa: "/əz ˈlɔːŋ əz/", translation: "при условии, что; только если", example: "You can stay as long as you're quiet." },
        { word: "insurance", ipa: "/ɪnˈʃʊrəns/", translation: "страховка", example: "Do you have travel insurance?" },
        { word: "emergency", ipa: "/ɪˈmɜːrdʒənsi/", translation: "чрезвычайная ситуация", example: "In an emergency, call this number." },
        { word: "first aid kit", ipa: "/ˌfɜːrst ˈeɪd kɪt/", translation: "аптечка", example: "There's a first aid kit in the car." },
        { word: "flashlight", ipa: "/ˈflæʃlaɪt/", translation: "фонарик", example: "Take a flashlight, it gets dark early." },
        { word: "spare", ipa: "/sper/", translation: "запасной", example: "Always carry a spare battery." },
        { word: "trail", ipa: "/treɪl/", translation: "тропа", example: "The trail goes along the river." },
        { word: "get lost", ipa: "/ˌɡet ˈlɔːst/", translation: "заблудиться", example: "We got lost in the old part of the city." },
        { word: "guide", ipa: "/ɡaɪd/", translation: "гид, проводник", example: "Our guide knew every tree in the forest." },
        { word: "borrow", ipa: "/ˈbɑːroʊ/", translation: "брать на время, одалживать (у кого-то)", example: "Can I borrow your pen?" }
      ],
      dialogue: {
        title: "Before the hike",
        context: "Турист Лео записывается в поход и расспрашивает проводника Оксану.",
        lines: [
          { speaker: "Leo", text: "Can I join the mountain hike tomorrow?", translation: "Можно мне завтра в поход в горы?" },
          { speaker: "Oksana", text: "Sure, as long as you have good boots. The trail is quite rocky.", translation: "Конечно, если у вас хорошие ботинки. Тропа довольно каменистая." },
          { speaker: "Leo", text: "I have hiking boots. Do I need anything else?", translation: "Треккинговые ботинки у меня есть. Что-нибудь ещё нужно?" },
          { speaker: "Oksana", text: "Bring a rain jacket in case the weather changes. It often does up there.", translation: "Возьмите дождевик на случай, если погода переменится. Наверху так часто бывает." },
          { speaker: "Leo", text: "What about food?", translation: "А как с едой?" },
          { speaker: "Oksana", text: "Take some snacks and water. We won't stop for lunch unless everyone is very tired.", translation: "Возьмите перекус и воду. Мы не будем останавливаться на обед, если только все не устанут." },
          { speaker: "Leo", text: "Okay. And what if I get lost?", translation: "Хорошо. А если я заблужусь?" },
          { speaker: "Oksana", text: "You won't get lost as long as you stay with the group. But take a flashlight, just in case.", translation: "Не заблудитесь, если будете держаться группы. Но фонарик возьмите на всякий случай." },
          { speaker: "Leo", text: "Do I need travel insurance?", translation: "Нужна ли туристическая страховка?" },
          { speaker: "Oksana", text: "Yes. We don't take anyone without insurance. It's for emergencies.", translation: "Да. Без страховки мы никого не берём. Это на случай чрезвычайных ситуаций." }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "You won't pass the exam ___ you study harder.",
          options: ["unless", "in case", "as long as"],
          answer: 0,
          explanation: "Unless = if not: не сдашь, если не будешь заниматься."
        },
        {
          id: "e2", type: "choice",
          prompt: "Take a power bank ___ your phone dies.",
          options: ["in case", "unless", "as long as"],
          answer: 0,
          explanation: "Подготовка к возможной ситуации — in case."
        },
        {
          id: "e3", type: "choice",
          prompt: "You can borrow my car ___ you bring it back by six.",
          options: ["as long as", "unless", "in case"],
          answer: 0,
          explanation: "Разрешение с условием — as long as."
        },
        {
          id: "e4", type: "gap",
          prompt: "We'll go to the beach tomorrow ___ it rains.",
          answers: ["unless"],
          hint: "если не",
          explanation: "Unless it rains = if it doesn't rain."
        },
        {
          id: "e5", type: "choice",
          prompt: "Unless you ___, we'll miss the train.",
          options: ["hurry", "don't hurry", "will hurry"],
          answer: 0,
          explanation: "Unless уже содержит «не», поэтому don't не нужно; will после unless не ставим."
        },
        {
          id: "e6", type: "gap",
          prompt: "I'll write down your number ___ I forget it.",
          answers: ["in case"],
          hint: "на случай, если",
          explanation: "Записываю заранее на случай, если забуду, — in case."
        },
        {
          id: "e7", type: "gap",
          prompt: "You can use my laptop as long as you ___ careful.",
          answers: ["are"],
          hint: "be",
          explanation: "После as long as — Present Simple: you are."
        },
        {
          id: "e8", type: "choice",
          prompt: "___ fire, use the stairs, not the elevator.",
          options: ["In case of", "In case", "Unless"],
          answer: 0,
          explanation: "Перед существительным — in case of."
        },
        {
          id: "e9", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["unless", "если не"],
            ["in case", "на случай, если"],
            ["as long as", "при условии, что"],
            ["first aid kit", "аптечка"],
            ["spare", "запасной"]
          ]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери предложение.",
          answer: "Take a map in case you get lost.",
          distractors: ["will"]
        },
        {
          id: "e11", type: "order",
          prompt: "Собери предложение.",
          answer: "We won't go unless the weather is good.",
          distractors: ["don't"]
        },
        {
          id: "e12", type: "listen",
          audio: "You can stay at our place next weekend, as long as you don't mind the dog. He's very friendly, but he sleeps on the sofa, and he snores.",
          prompt: "What is the condition for staying?",
          options: ["You walk the dog every day", "You don't mind the dog", "You bring your own sofa"],
          answer: 1
        },
        {
          id: "e13", type: "dictation",
          audio: "Bring a jacket in case it gets cold."
        },
        {
          id: "e14", type: "speak",
          phrase: "You can go as long as you're home by ten.",
          translation: "Можешь пойти, только будь дома к десяти."
        },
        {
          id: "e15", type: "reading",
          title: "Before you go: Taiga Trail rules",
          passage: "Welcome to the Taiga Trail! The trail is twelve kilometers long and usually takes five to six hours. Please read these rules before you start. You can walk the trail on your own as long as you register at the visitor center. We need your name and phone number in case there is an emergency. Do not start the walk after two p.m. unless you are with one of our guides. It gets dark early in the forest, and people often get lost. Always carry water, a flashlight and a first aid kit. Bring a warm jacket in case the weather changes. It can snow here even in May. Dogs are welcome as long as they stay on a leash. Please do not feed the wild animals, even if they come close. If you see a bear, do not run. Stay calm, make yourself look big and move away slowly. Phones don't work in most parts of the forest, so take a paper map. Enjoy your walk!",
          questions: [
            { prompt: "When can you walk the trail alone?", options: ["Only with a guide", "As long as you register first", "Only in May"], answer: 1 },
            { prompt: "Why should you bring a warm jacket?", options: ["The visitor center is cold", "The weather can change", "Dogs need it"], answer: 1 },
            { prompt: "What should you do if you see a bear?", options: ["Run away fast", "Give it some food", "Move away slowly"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Unless = if not; двойное отрицание не нужно: unless you study.",
        "As long as — «при условии, что»: You can go as long as you're back by ten.",
        "In case — «на случай, если» (готовимся заранее), это не то же, что if.",
        "Перед существительным — in case of: in case of fire."
      ]
    }
  ]
};
export default unit;
