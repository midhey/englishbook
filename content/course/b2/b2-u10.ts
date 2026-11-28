import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u10",
  title: "Habits. Привычки",
  description: "Говорим о привычках прошлого и настоящего с used to, would, will, keep -ing и always -ing, а также об образе жизни и здоровье.",
  lessons: [
    {
      id: "b2-u10-l1",
      title: "Used to и would: как было раньше",
      topic: "used to и would о прошлом",
      grammarRef: "used-to",
      theory: "Русское «раньше я…» или «бывало, мы…» в английском передают две конструкции.\n\n**used to + глагол** — привычки и состояния в прошлом, которых больше нет.\n\n- I used to play the piano. (Раньше играл, сейчас нет.)\n- She used to have long hair. (Состояние.)\n- Отрицание: didn't use to (без d): I didn't use to like coffee.\n- Вопрос: Did you use to walk to school?\n\n**would + глагол** — только повторяющиеся действия в прошлом, часто в воспоминаниях: Every summer we would swim in the lake until dark. С глаголами состояния (have, be, like, know, live) would в этом значении не используется: ✗ I would have a dog → I used to have a dog.\n\nОбычно рассказ начинают с used to, а дальше переходят на would, чтобы не повторяться: We used to spend summers at Grandma's. She would wake us at six, and we would pick berries before breakfast.\n\n**Когда нужен обычный Past Simple:** если действие было один раз или указано, сколько раз и как долго: I visited Rome three times (не used to). Past Simple можно использовать и для привычек: I walked to school every day — это тоже правильно.\n\n**Типичные ошибки:**\n\n- Путаница с **be used to + -ing** («привык»): I used to get up early — раньше вставал рано; I'm used to getting up early — я привык рано вставать.\n- ✗ I use to play → в утверждении о прошлом всегда used to; use to — только после did / didn't.",
      examples: [
        ["We used to live above a bakery.", "Раньше мы жили над пекарней."],
        ["I didn't use to enjoy reading, but now I love it.", "Раньше я не любил читать, а теперь обожаю."],
        ["Did your parents use to be strict?", "Твои родители раньше были строгими?"],
        ["On rainy days, Dad would tell us stories about his childhood.", "В дождливые дни папа, бывало, рассказывал нам истории из своего детства."],
        ["My brother and I would get into trouble almost every weekend.", "Мы с братом влипали в неприятности почти каждые выходные."],
        ["She used to be shy, but now she gives talks to hundreds of people.", "Раньше она была застенчивой, а теперь выступает перед сотнями людей."]
      ],
      vocab: [
        { word: "childhood", ipa: "/ˈtʃaɪldhʊd/", translation: "детство", example: "I spent my childhood in a small fishing town." },
        { word: "neighborhood", ipa: "/ˈneɪbərhʊd/", translation: "район, округа", example: "Everyone in our neighborhood used to know each other." },
        { word: "countryside", ipa: "/ˈkʌntrisaɪd/", translation: "сельская местность, природа за городом", example: "We would spend every August in the countryside." },
        { word: "nostalgic", ipa: "/nəˈstɑːldʒɪk/", translation: "ностальгический; полный тоски по прошлому", example: "Old photos always make me feel nostalgic." },
        { word: "chore", ipa: "/tʃɔːr/", translation: "домашняя обязанность", example: "Washing the dishes was my least favorite chore." },
        { word: "mischievous", ipa: "/ˈmɪstʃəvəs/", translation: "озорной, шкодливый", example: "My little cousin was a mischievous child." },
        { word: "strict", ipa: "/strɪkt/", translation: "строгий", example: "Our math teacher was strict but fair." },
        { word: "pocket money", ipa: "/ˈpɑːkɪt ˌmʌni/", translation: "карманные деньги", example: "I used to spend all my pocket money on comics." },
        { word: "hang out", ipa: "/ˌhæŋ ˈaʊt/", translation: "проводить время, тусоваться", example: "We would hang out at the skate park after school." },
        { word: "look back on", ipa: "/ˌlʊk ˈbæk ɑːn/", translation: "вспоминать, оглядываться на (прошлое)", example: "I look back on those years with a smile." },
        { word: "get into trouble", ipa: "/ˌɡet ˌɪntə ˈtrʌbəl/", translation: "влипнуть, нарваться на неприятности", example: "He used to get into trouble for talking in class." },
        { word: "grow up", ipa: "/ˌɡroʊ ˈʌp/", translation: "расти, взрослеть", example: "Where did you grow up?" }
      ],
      dialogue: {
        title: "Old photos",
        context: "Рут и Кэндзи разбирают коробку со старыми фотографиями.",
        lines: [
          { speaker: "Ruth", text: "Look at this! Is that you with the bowl haircut?", translation: "Смотри! Это ты со стрижкой «под горшок»?" },
          { speaker: "Kenji", text: "Unfortunately, yes. My mom used to cut our hair in the kitchen.", translation: "К сожалению, да. Мама раньше стригла нас прямо на кухне." },
          { speaker: "Ruth", text: "And where's this? It looks like the countryside.", translation: "А это где? Похоже на деревню." },
          { speaker: "Kenji", text: "My grandparents' farm. We would go there every summer and help with the chores.", translation: "Ферма бабушки с дедушкой. Мы ездили туда каждое лето и помогали по хозяйству." },
          { speaker: "Ruth", text: "Did you use to enjoy it?", translation: "Тебе там нравилось?" },
          { speaker: "Kenji", text: "Not at first. I didn't use to like animals, and the cows scared me.", translation: "Поначалу нет. Раньше я не любил животных, и коровы меня пугали." },
          { speaker: "Ruth", text: "And later?", translation: "А потом?" },
          { speaker: "Kenji", text: "Later I'd wake up before everyone else just to feed them. I look back on those summers as the best of my childhood.", translation: "Потом я вставал раньше всех, только чтобы их покормить. Те лета я вспоминаю как лучшие в детстве." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "When I was a kid, I ___ have a pet rabbit.",
          options: ["would", "used to", "was used to", "use to"],
          answer: 1,
          explanation: "Have (иметь) — глагол состояния, поэтому would не подходит. Нужно used to."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Какой вариант НЕ подходит? Every summer we ___ swim in the lake until dark.",
          options: ["used to", "would", "use to"],
          answer: 2,
          explanation: "Повторяющееся действие в прошлом: подходят used to и would. Форма use to без did невозможна."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "I ___ like coffee, but now I drink three cups a day.",
          options: ["wouldn't", "don't use to", "not used to", "didn't use to"],
          answer: 3,
          explanation: "Отрицание: didn't use to (после did — без -d). Would не используется с like в этом значении."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Выбери правильное предложение.",
          options: [
            "I used to visit Paris three times.",
            "I visited Paris three times.",
            "I would visit Paris three times."
          ],
          answer: 1,
          explanation: "Если указано точное число раз, нужен Past Simple, а не used to или would."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "___ you use to walk to school when you were little?",
          answers: ["Did"],
          hint: "вопрос с used to",
          explanation: "Вопрос: Did + подлежащее + use to + глагол."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "As children, my sister and I ___ afraid of the dark.",
          answers: ["used to be", "were"],
          hint: "used to + be",
          explanation: "Be — состояние, поэтому подходит used to be, а не would be."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "On Sundays, Grandma ___ a huge apple pie, and the whole street could smell it.",
          answers: ["would bake", "used to bake", "baked"],
          hint: "bake — привычка в прошлом",
          explanation: "Повторяющееся действие: would bake, used to bake (или просто baked)."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Раньше мы часами пропадали в старом кинотеатре».",
          answer: "We used to spend hours at the old cinema.",
          distractors: ["use", "were"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Соедини предложение с переводом.",
          pairs: [
            ["I used to live here.", "Раньше я здесь жил."],
            ["I'm used to living here.", "Я привык здесь жить."],
            ["I'm getting used to living here.", "Я привыкаю здесь жить."],
            ["I didn't use to live here.", "Раньше я здесь не жил."]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "When I was a teenager, I used to play the guitar in a band, but these days I hardly ever touch it.",
          prompt: "Как часто говорящий играет на гитаре сейчас?",
          options: ["Каждый день, как и раньше.", "Почти никогда.", "Только в группе по выходным."],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "My father would whistle while he cooked dinner."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "We used to hang out by the river after school.",
          translation: "После школы мы часто проводили время у реки."
        },
        {
          id: "e13",
          type: "reading",
          title: "The street I grew up on",
          passage: "I grew up on Linden Street, a short road of red-brick houses on the edge of a mill town. Nothing about it was special, yet I still dream about it.\n\nIn those days, nobody used to lock their doors. Children would run in and out of each other's kitchens, and if you were hungry, any mother on the street would feed you. Mrs. Kowalski at number twelve used to keep a jar of candy by her window. We would knock, say something polite, and wait for her to hand out one piece each.\n\nThere weren't many cars, so the road itself was our playground. We would draw goals in chalk and play soccer until it got too dark to see the ball. My older brother was the mischievous one. He used to climb onto the roof of the garage and drop water balloons on us.\n\nThe mill closed when I was eleven, and most families moved away within a few years. Last spring I went back. The houses are still there, but the road is full of parked cars, and I didn't see a single child outside.",
          questions: [
            { prompt: "What did the children use to do at Mrs. Kowalski's house?", options: ["Get candy.", "Watch TV.", "Help in the garden."], answer: 0 },
            { prompt: "Why could the children play soccer in the road?", options: ["The road was closed on weekends.", "There weren't many cars.", "Their parents built a field there."], answer: 1 },
            { prompt: "What has changed on Linden Street?", options: ["The houses have been knocked down.", "Mrs. Kowalski opened a candy store.", "There are lots of cars and no children playing."], answer: 2 }
          ]
        }
      ],
      summary: [
        "Used to + глагол — привычки и состояния, которых больше нет; отрицание и вопрос — use to после did.",
        "Would + глагол — только повторяющиеся действия, не состояния (✗ I would have a dog).",
        "Одно событие или точное число раз — Past Simple.",
        "Не путай: I used to get up early (раньше) и I'm used to getting up early (привык)."
      ]
    },
    {
      id: "b2-u10-l2",
      title: "Will, keep -ing, always -ing: привычки сейчас",
      topic: "will, keep -ing, always -ing о привычках",
      grammarRef: "used-to",
      theory: "О привычках в настоящем можно говорить не только через Present Simple. Есть конструкции, которые добавляют оттенок — спокойный или раздражённый.\n\n**will + глагол** — типичное, предсказуемое поведение, нейтрально: My cat will sit by the window for hours. When he's stressed, Tom will clean the whole apartment. Это не будущее время, а «так обычно бывает». В прошлом этому соответствует would.\n\n**always / constantly / forever + Present Continuous** — привычка, которая раздражает или удивляет: She's always losing her keys! He's constantly checking his phone. Наречие стоит между be и -ing: is always losing, а не always is losing.\n\n**keep (on) + -ing** — повторяющееся действие, часто против нашего желания: My laptop keeps freezing. He keeps interrupting me. После keep — только -ing, никакого to.\n\n**Сравни с русским:** «Он вечно опаздывает» — He's always running late. «Принтер постоянно зажёвывает бумагу» — The printer keeps jamming.\n\n**Типичные ошибки:**\n\n- ✗ He keeps to interrupt → He keeps interrupting.\n- ✗ She always is complaining → She's always complaining.\n- Present Simple с always (He always comes late) — просто факт; Present Continuous с always (He's always coming late!) — недовольство.\n\nЕсли в разговоре сделать сильное ударение на will (He WILL leave his socks everywhere), это тоже звучит как раздражение: «ну конечно, опять».",
      examples: [
        ["My grandmother will talk to anyone at the bus stop.", "Моя бабушка заговорит с кем угодно на остановке."],
        ["You're always leaving the lights on!", "Ты вечно оставляешь свет включённым!"],
        ["My phone keeps restarting for no reason.", "Мой телефон постоянно перезагружается без причины."],
        ["He's constantly complaining about the weather.", "Он постоянно жалуется на погоду."],
        ["If you ask her for help, she'll drop everything.", "Если попросишь её о помощи, она всё бросит."],
        ["I keep forgetting your sister's name. Sorry!", "Я всё время забываю, как зовут твою сестру. Прости!"]
      ],
      vocab: [
        { word: "habit", ipa: "/ˈhæbɪt/", translation: "привычка", example: "Biting your nails is a hard habit to break." },
        { word: "annoying", ipa: "/əˈnɔɪɪŋ/", translation: "раздражающий", example: "It's so annoying when people talk during a film." },
        { word: "interrupt", ipa: "/ˌɪntəˈrʌpt/", translation: "перебивать", example: "Please don't interrupt me while I'm explaining." },
        { word: "procrastinate", ipa: "/proʊˈkræstɪneɪt/", translation: "откладывать на потом, прокрастинировать", example: "I always procrastinate when a task is boring." },
        { word: "mess", ipa: "/mes/", translation: "беспорядок, бардак", example: "The kitchen was a complete mess after the party." },
        { word: "tidy", ipa: "/ˈtaɪdi/", translation: "аккуратный; прибранный", example: "She keeps her desk perfectly tidy." },
        { word: "forgetful", ipa: "/fərˈɡetfəl/", translation: "забывчивый", example: "My dad is getting a bit forgetful." },
        { word: "complain", ipa: "/kəmˈpleɪn/", translation: "жаловаться", example: "He's always complaining about his job." },
        { word: "borrow", ipa: "/ˈbɑːroʊ/", translation: "брать на время, одалживать (у кого-то)", example: "Can I borrow your charger for a minute?" },
        { word: "leave lying around", ipa: "/ˌliːv ˌlaɪɪŋ əˈraʊnd/", translation: "разбрасывать, оставлять где попало", example: "Don't leave your clothes lying around." },
        { word: "get on someone's nerves", ipa: "/ˌɡet ɑːn ˌsʌmwʌnz ˈnɜːrvz/", translation: "действовать кому-то на нервы", example: "His loud music really gets on my nerves." },
        { word: "constantly", ipa: "/ˈkɑːnstəntli/", translation: "постоянно", example: "The baby is constantly putting things in her mouth." }
      ],
      dialogue: {
        title: "Flatmate trouble",
        context: "Зара и Лео снимают квартиру вместе. Заре есть что сказать.",
        lines: [
          { speaker: "Zara", text: "Leo, can we talk? There are a few things that are getting on my nerves.", translation: "Лео, можно поговорить? Кое-что начинает действовать мне на нервы." },
          { speaker: "Leo", text: "Uh-oh. Go on.", translation: "Ой-ой. Давай." },
          { speaker: "Zara", text: "You're always leaving dirty cups lying around. I found one in the bathroom yesterday!", translation: "Ты вечно разбрасываешь грязные чашки. Вчера я нашла одну в ванной!" },
          { speaker: "Leo", text: "Fair enough. I'll admit I'm not the tidiest person.", translation: "Справедливо. Признаю, я не самый аккуратный человек." },
          { speaker: "Zara", text: "And you keep borrowing my headphones without asking.", translation: "И ты всё время берёшь мои наушники без спроса." },
          { speaker: "Leo", text: "Okay, sorry. But you're constantly playing music at midnight.", translation: "Ладно, извини. Но ты постоянно включаешь музыку в полночь." },
          { speaker: "Zara", text: "Hmm. I suppose I do. When I can't sleep, I'll put on something quiet.", translation: "Хм. Пожалуй, да. Когда не могу уснуть, я включаю что-нибудь тихое." },
          { speaker: "Leo", text: "Not that quiet! Deal: I wash my cups, you use headphones. Your own ones.", translation: "Не такое уж и тихое! Договор: я мою свои чашки, ты слушаешь в наушниках. В своих." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "My brother ___ my charger without asking! It drives me crazy.",
          options: ["always is borrowing", "is always borrowing", "is always borrow", "always borrowing"],
          answer: 1,
          explanation: "Раздражающая привычка: be + always + -ing. Always стоит после is."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Please stop! You ___ me.",
          options: ["keep to interrupt", "keep interrupt", "keep interrupting", "are keep interrupting"],
          answer: 2,
          explanation: "После keep — глагол с -ing."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Какое предложение звучит как жалоба?",
          options: [
            "Mia often reads before bed.",
            "Mia read a book yesterday.",
            "Mia is always reading my messages!"
          ],
          answer: 2,
          explanation: "Present Continuous с always выражает раздражение."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "My printer ___ every time I'm in a hurry!",
          answers: ["keeps jamming", "keeps on jamming"],
          hint: "jam, keep + -ing",
          explanation: "Повторяющееся неприятное действие: keeps jamming."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Our cat is so predictable. She ___ sit by the window for hours, watching birds.",
          answers: ["will"],
          hint: "will или would? Речь о настоящем",
          explanation: "Will + глагол описывает типичное, предсказуемое поведение."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Kevin is ___ losing his keys. He's lost them twice this week!",
          answers: ["always", "constantly", "forever", "continually"],
          hint: "вечно",
          explanation: "Is always / constantly / forever + -ing — раздражающая привычка."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Он всё время теряет очки».",
          answer: "He keeps losing his glasses.",
          distractors: ["to", "lose"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Наш сосед постоянно жалуется на шум».",
          answer: "Our neighbor is constantly complaining about the noise.",
          distractors: ["complains", "of"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Соедини предложение с его оттенком.",
          pairs: [
            ["He'll talk for hours about football.", "типичное поведение, нейтрально"],
            ["He's always talking about football!", "раздражающая привычка"],
            ["He kept talking about football.", "продолжал говорить (в прошлом)"],
            ["He used to talk about football.", "раньше говорил, а теперь нет"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "My roommate is lovely, but she keeps leaving her wet towels on the sofa.",
          prompt: "Что раздражает говорящего?",
          options: ["Громкая музыка по ночам.", "Мокрые полотенца на диване.", "Что соседка опаздывает."],
          answer: 1
        },
        {
          id: "e11",
          type: "dictation",
          audio: "He keeps forgetting to lock the front door."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "You're always interrupting me when I'm talking.",
          translation: "Ты вечно перебиваешь меня, когда я говорю."
        },
        {
          id: "e13",
          type: "reading",
          title: "Ask Mona: my colleague's habits",
          passage: "Dear Mona,\n\nI share a small office with a colleague, Derek, and I'm losing my mind. He's a kind person and great at his job, but he has some habits that get on my nerves. He's constantly humming the same three songs. He keeps tapping his pen on the desk when he's thinking, which is most of the day. And he will eat a whole bag of chips at eleven every morning, very, very loudly. I don't want to hurt his feelings. What should I do? — Desperate in Denver\n\nDear Desperate,\n\nFirst, remember that Derek probably has no idea. People rarely notice their own habits, and he isn't doing it to annoy you. Second, pick one thing, not three. If you give him a long list, he'll feel attacked. The pen tapping seems to bother you most, so start there. Be friendly and a little funny: 'Derek, your pen keeps winning the drum contest in my head.' Finally, buy some good headphones. Even after a kind talk, old habits will come back sometimes, and you'll need a plan B.\n\n— Mona",
          questions: [
            { prompt: "How does the writer describe Derek as a person?", options: ["Lazy and rude.", "Kind and good at his job.", "Loud and unfriendly."], answer: 1 },
            { prompt: "Why does Mona suggest choosing only one habit?", options: ["So that Derek won't feel attacked.", "Because the other habits aren't annoying.", "Because the boss will deal with the rest."], answer: 0 },
            { prompt: "Why does Mona recommend headphones?", options: ["Derek will probably refuse to change.", "The office is too noisy in general.", "Old habits may come back even after the talk."], answer: 2 }
          ]
        }
      ],
      summary: [
        "Will + глагол — типичное поведение: She'll sit there for hours.",
        "Be + always / constantly + -ing — раздражающая привычка: You're always losing things!",
        "Keep + -ing — повторяется снова и снова: It keeps raining. Никакого to после keep.",
        "Наречие always ставится между be и -ing: is always complaining."
      ]
    },
    {
      id: "b2-u10-l3",
      title: "Lifestyle and health: образ жизни и здоровье",
      topic: "Привычки: used to, be used to, get used to",
      grammarRef: "used-to",
      theory: "Когда люди говорят о том, как изменили образ жизни, им нужны сразу три похожие конструкции. Важно не путать их.\n\n**used to + глагол** — как было раньше (а теперь нет): I used to eat junk food every day.\n\n**be used to + существительное / -ing** — привык, мне это уже нормально: I'm used to getting up at six. She isn't used to spicy food.\n\n**get used to + существительное / -ing** — привыкать, процесс: It took me a month to get used to running in the morning. You'll get used to it.\n\nОбрати внимание: в be used to и get used to слово **to — предлог**, поэтому после него идёт -ing или существительное, а не голый глагол: ✗ I'm used to get up early → I'm used to getting up early.\n\n**По-русски** все три иногда звучат похоже, поэтому проверяй смысл:\n\n- «Раньше я курил» — I used to smoke.\n- «Я привык не курить» — I'm used to not smoking.\n- «Я привыкаю жить без сигарет» — I'm getting used to living without cigarettes.\n\nВ рассказе о переменах в жизни к ним добавляются would (повторяющиеся действия в прошлом) и keep + -ing (то, что повторяется сейчас): I used to skip breakfast and would eat chocolate at my desk instead. Now I keep finding new healthy recipes.\n\nЕщё полезны фразовые глаголы: **give up** (бросить привычку), **cut down on** (сократить), **take up** (начать заниматься).",
      examples: [
        ["I used to drink four cups of coffee a day.", "Раньше я пил по четыре чашки кофе в день."],
        ["Now I'm used to having just one.", "Теперь я привык ограничиваться одной."],
        ["It was hard to get used to the early workouts.", "Было трудно привыкнуть к ранним тренировкам."],
        ["She gave up sugar last year and doesn't miss it.", "В прошлом году она отказалась от сахара и не скучает по нему."],
        ["We're trying to cut down on takeout.", "Мы стараемся реже заказывать еду на дом."],
        ["He took up yoga to deal with stress.", "Он занялся йогой, чтобы справляться со стрессом."]
      ],
      vocab: [
        { word: "sedentary", ipa: "/ˈsedənteri/", translation: "сидячий, малоподвижный", example: "Office workers often have a sedentary lifestyle." },
        { word: "work out", ipa: "/ˌwɜːrk ˈaʊt/", translation: "тренироваться", example: "I work out three times a week." },
        { word: "cut down on", ipa: "/ˌkʌt ˈdaʊn ɑːn/", translation: "сократить (потребление)", example: "The doctor told me to cut down on salt." },
        { word: "give up", ipa: "/ˌɡɪv ˈʌp/", translation: "бросить, отказаться", example: "My uncle gave up smoking at fifty." },
        { word: "take up", ipa: "/ˌteɪk ˈʌp/", translation: "начать заниматься (хобби, спортом)", example: "She took up swimming after her knee injury." },
        { word: "junk food", ipa: "/ˈdʒʌŋk ˌfuːd/", translation: "вредная еда, фастфуд", example: "We used to live on junk food in college." },
        { word: "sleep-deprived", ipa: "/ˈsliːp dɪˌpraɪvd/", translation: "невыспавшийся, страдающий от недосыпа", example: "New parents are always sleep-deprived." },
        { word: "well-being", ipa: "/ˌwelˈbiːɪŋ/", translation: "благополучие, самочувствие", example: "Walking in nature is good for your well-being." },
        { word: "portion", ipa: "/ˈpɔːrʃən/", translation: "порция", example: "Restaurant portions here are enormous." },
        { word: "stamina", ipa: "/ˈstæmənə/", translation: "выносливость", example: "Running every day builds stamina." },
        { word: "burnout", ipa: "/ˈbɜːrnaʊt/", translation: "выгорание", example: "Working twelve hours a day led to burnout." },
        { word: "get into shape", ipa: "/ˌɡet ˌɪntə ˈʃeɪp/", translation: "прийти в форму", example: "I want to get into shape before the hiking trip." }
      ],
      dialogue: {
        title: "A new routine",
        context: "Беатрис встречает старого друга Самуэля, которого давно не видела, и замечает, что он изменился.",
        lines: [
          { speaker: "Beatriz", text: "Samuel? Wow, you look great! What happened?", translation: "Самуэль? Ничего себе, отлично выглядишь! Что случилось?" },
          { speaker: "Samuel", text: "Thanks! I had a kind of burnout last year, so I decided to change everything.", translation: "Спасибо! В прошлом году у меня было что-то вроде выгорания, и я решил всё поменять." },
          { speaker: "Beatriz", text: "I remember you used to live on pizza and energy drinks.", translation: "Помню, ты раньше питался одной пиццей и энергетиками." },
          { speaker: "Samuel", text: "Don't remind me. I'd stay up till three and then sleep through my alarm.", translation: "Не напоминай. Я сидел до трёх ночи, а потом просыпал будильник." },
          { speaker: "Beatriz", text: "And now?", translation: "А сейчас?" },
          { speaker: "Samuel", text: "Now I'm used to going to bed at eleven. It took me ages to get used to it, though.", translation: "Теперь я привык ложиться в одиннадцать. Правда, привыкал я очень долго." },
          { speaker: "Beatriz", text: "Do you work out too?", translation: "А тренируешься тоже?" },
          { speaker: "Samuel", text: "I took up cycling. I still keep getting lost on new routes, but my stamina is so much better.", translation: "Я занялся велоспортом. На новых маршрутах всё ещё постоянно теряюсь, но выносливость стала намного лучше." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "match",
          prompt: "Соедини фразовый глагол с переводом.",
          pairs: [
            ["give up", "бросить, отказаться"],
            ["cut down on", "сократить"],
            ["take up", "начать заниматься"],
            ["work out", "тренироваться"],
            ["get into shape", "прийти в форму"]
          ]
        },
        {
          id: "e2",
          type: "choice",
          prompt: "I've worked night shifts for years, so I ___ sleeping during the day.",
          options: ["used to", "am used to", "use to", "would"],
          answer: 1,
          explanation: "«Привык» — be used to + -ing."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Moving to Norway was hard. It took me a year to ___ the dark winters.",
          options: ["get used to", "used to", "be use to", "use to"],
          answer: 0,
          explanation: "Процесс привыкания — get used to + существительное."
        },
        {
          id: "e4",
          type: "choice",
          prompt: "Выбери правильное предложение.",
          options: [
            "I'm used to get up at six.",
            "I'm used to getting up at six.",
            "I'm use to getting up at six."
          ],
          answer: 1,
          explanation: "После be used to — -ing, потому что to здесь предлог."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "My dad ___ smoke, but he gave up ten years ago.",
          answers: ["used to"],
          hint: "раньше (а теперь нет)",
          explanation: "Привычка в прошлом, которой больше нет: used to + глагол."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "I'm trying to cut ___ on sugar, so no dessert for me, thanks.",
          answers: ["down"],
          hint: "сократить",
          explanation: "Cut down on — сократить потребление."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "Don't worry about the early starts. You'll soon get used to ___ up at six.",
          answers: ["getting", "waking"],
          hint: "get",
          explanation: "После get used to — форма -ing: getting."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Она занялась бегом, чтобы справиться со стрессом».",
          answer: "She took up running to deal with stress.",
          distractors: ["for", "run"]
        },
        {
          id: "e9",
          type: "listen",
          audio: "I used to eat lunch at my desk every day. Now I go for a walk first, and I'm much less tired in the afternoon.",
          prompt: "Что изменилось у говорящего?",
          options: [
            "Он перестал обедать совсем.",
            "Он начал обедать за рабочим столом.",
            "Перед обедом он гуляет и меньше устаёт."
          ],
          answer: 2
        },
        {
          id: "e10",
          type: "dictation",
          audio: "It took me a month to get used to it."
        },
        {
          id: "e11",
          type: "speak",
          phrase: "I'm finally used to going to bed early.",
          translation: "Я наконец привык рано ложиться спать."
        },
        {
          id: "e12",
          type: "reading",
          title: "From the couch to the finish line",
          passage: "Three years ago, Halima Yusuf could barely run for a bus. As a software developer, she had a completely sedentary job. She would sit at her computer for ten hours, eat junk food for dinner and fall asleep on the sofa. She was constantly tired, but she thought that was just normal adult life.\n\nEverything changed when her company organized a charity race. 'I signed up as a joke,' she remembers. 'Then I realized I'd actually have to run five kilometers.' She found a beginner's app and started with one minute of jogging and two minutes of walking. At first, her legs hurt so much that she kept thinking about giving up.\n\nSlowly, her body got used to the training. She cut down on takeout, partly because she simply wasn't hungry for it after a run. She also started going to bed earlier, since morning runs were impossible after late nights.\n\nThis spring, Halima finished her first half marathon. 'I'm used to running now. It's like brushing my teeth,' she says. 'The hardest part wasn't the distance. It was believing I could become a different kind of person.'",
          questions: [
            { prompt: "What was Halima's lifestyle like three years ago?", options: ["Active but stressful.", "Mostly sitting and unhealthy eating.", "She traveled a lot for work."], answer: 1 },
            { prompt: "Why did she start running?", options: ["Her doctor told her to.", "She signed up for a charity race.", "A friend invited her to a running club."], answer: 1 },
            { prompt: "According to Halima, what was the hardest part?", options: ["Believing she could change.", "Running the full distance.", "Getting up early."], answer: 0 }
          ]
        }
      ],
      summary: [
        "Used to + глагол — раньше было, теперь нет: I used to eat junk food.",
        "Be used to + -ing — привык: I'm used to getting up early.",
        "Get used to + -ing — привыкаю, процесс: I'm getting used to it.",
        "Фразовые глаголы образа жизни: give up, cut down on, take up, work out."
      ]
    }
  ]
};

export default unit;
