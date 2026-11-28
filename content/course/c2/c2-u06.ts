import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c2-u6",
  title: "Rhetoric. Риторика",
  description: "Приёмы убеждения, конверсия и редкие аффиксы, а также юмор, игра слов и намеренная смена регистра.",
  lessons: [
    {
      id: "c2-u6-l1",
      title: "Rhetorical devices of persuasion",
      topic: "Rhetorical devices",
      grammarRef: "discourse-markers",
      theory: "**Риторика** — искусство убеждать. В английской традиции у неё несколько узнаваемых приёмов, и носители слышат их сразу.\n\n- **Правило трёх (tricolon):** три параллельных элемента звучат завершённо: We need clean air, clean water and clean streets.\n- **Антитеза:** противопоставление в одинаковой форме: It is not a cost; it is an investment.\n- **Анафора:** повтор в начале фраз: We will listen. We will learn. We will act.\n- **Риторический вопрос:** ответ очевиден, вопрос лишь подчёркивает мысль: Can we really afford to wait another ten years?\n- **Инклюзивное we и let us:** слушатель становится соучастником: Let us be clear about what is at stake.\n\n**Уступка и опровержение** — главный приём аргументации: признай сильную сторону противника и тут же переверни её.\n- Granted, the plan is expensive. But doing nothing will cost far more.\n- Admittedly, … Even so, …\n- It is true that… However, …\n\n**Маркеры, усиливающие позицию:** crucially, above all, what is more, let us not forget, far from (Far from solving the problem, the new law made it worse — «не только не решил, но и…»).\n\n**Сравним с русским.** Русская публичная речь тоже любит повторы, но часто строится на длинных периодах. Английская риторика ценит короткие параллельные фразы и ритм.\n\n**Типичная ошибка** — переборщить: три риторических вопроса подряд и пять Granted в одной речи звучат как пародия. Одного яркого приёма на абзац достаточно.",
      examples: [
        ["It is not a cost; it is an investment.", "Это не расходы, это вложение."],
        ["Granted, the plan is expensive. But doing nothing will cost far more.", "Да, план дорогой. Но бездействие обойдётся куда дороже."],
        ["Can we really afford to wait another ten years?", "Можем ли мы позволить себе ждать ещё десять лет?"],
        ["Far from solving the problem, the new rules made it worse.", "Новые правила не только не решили проблему, но и усугубили её."],
        ["We will listen. We will learn. We will act.", "Мы будем слушать. Мы будем учиться. Мы будем действовать."],
        ["Crucially, the money will stay in the community.", "И что особенно важно, деньги останутся в нашем районе."]
      ],
      vocab: [
        { word: "rhetoric", ipa: "/ˈretərɪk/", translation: "риторика; (неодобр.) громкие слова", example: "Voters are tired of empty rhetoric." },
        { word: "persuasive", ipa: "/pərˈsweɪsɪv/", translation: "убедительный", example: "She made a persuasive case for the new park." },
        { word: "compelling", ipa: "/kəmˈpelɪŋ/", translation: "неотразимый, убедительный", example: "The report offers compelling evidence." },
        { word: "eloquent", ipa: "/ˈeləkwənt/", translation: "красноречивый", example: "He gave an eloquent speech at the ceremony." },
        { word: "rallying cry", ipa: "/ˈræliɪŋ kraɪ/", translation: "боевой клич, лозунг, объединяющий людей", example: "Clean air became the rallying cry of the campaign." },
        { word: "to appeal to", ipa: "/tu əˈpiːl tuː/", translation: "взывать к (чувствам, разуму)", example: "The speech appealed to people's sense of fairness." },
        { word: "to sway", ipa: "/tə sweɪ/", translation: "склонить на свою сторону, повлиять", example: "Her argument swayed the undecided voters." },
        { word: "to galvanize", ipa: "/tə ˈɡælvənaɪz/", translation: "встряхнуть, побудить к действию", example: "The closure of the school galvanized the parents." },
        { word: "admittedly", ipa: "/ədˈmɪtɪdli/", translation: "надо признать", example: "Admittedly, the results took longer than expected." },
        { word: "granted", ipa: "/ˈɡræntɪd/", translation: "да, согласен (уступка в споре)", example: "Granted, it won't be easy. But it is necessary." },
        { word: "crucially", ipa: "/ˈkruːʃəli/", translation: "что особенно важно", example: "Crucially, the plan has the support of local businesses." },
        { word: "far from", ipa: "/ˈfɑːr frəm/", translation: "вовсе не, отнюдь не", example: "Far from being a luxury, the library is a necessity." },
        { word: "rhetorical question", ipa: "/rɪˈtɔːrɪkl ˈkwestʃən/", translation: "риторический вопрос", example: "'Who doesn't want a safer town?' was a rhetorical question." }
      ],
      dialogue: {
        title: "Rewriting the speech",
        context: "Спичрайтер Зейнаб помогает кандидату в городской совет Оуэну переделать речь.",
        lines: [
          { speaker: "Zainab", text: "Owen, your speech has all the right facts, but nothing in it will galvanize anyone.", translation: "Оуэн, факты в речи все на месте, но никого она не зажжёт." },
          { speaker: "Owen", text: "Surely facts are what matter?", translation: "Но ведь главное — это факты?" },
          { speaker: "Zainab", text: "Facts inform; rhetoric persuades. Listen: 'We can wait, we can hope, or we can act.'", translation: "Факты информируют, а риторика убеждает. Послушай: «Мы можем ждать, можем надеяться, а можем действовать»." },
          { speaker: "Owen", text: "The rule of three. It does have a certain ring to it.", translation: "Правило трёх. Звучит, конечно." },
          { speaker: "Zainab", text: "And instead of avoiding the cost, concede it: 'Granted, the new library is expensive.'", translation: "И вместо того чтобы обходить вопрос стоимости, признай его: «Да, новая библиотека стоит дорого»." },
          { speaker: "Owen", text: "Won't that hand my opponents an argument?", translation: "А это не даст оппонентам лишний аргумент?" },
          { speaker: "Zainab", text: "Not if you follow it with: 'But far from being a luxury, it is the best investment this town can make.'", translation: "Нет, если сразу продолжишь: «Но это вовсе не роскошь, а лучшее вложение, которое может сделать наш город»." },
          { speaker: "Owen", text: "All right, you've swayed me. Just promise me no more than one rhetorical question.", translation: "Ладно, ты меня убедила. Только обещай: не больше одного риторического вопроса." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Which device is used here? 'It is not a cost; it is an investment.'",
          options: ["rhetorical question", "anaphora", "antithesis", "understatement"],
          answer: 2,
          explanation: "Антитеза — противопоставление двух понятий в параллельной форме: not a cost — an investment."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence uses the rule of three?",
          options: ["We need safer roads and cleaner parks.", "We need safer roads, cleaner parks and better schools.", "Safer roads are what we need most.", "Do we not need safer roads?"],
          answer: 1,
          explanation: "Tricolon — три параллельных элемента: safer roads, cleaner parks, better schools."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "___, the scheme has had some problems. But it has helped thousands of families.",
          options: ["Consequently", "Therefore", "Thus", "Admittedly"],
          answer: 3,
          explanation: "Admittedly вводит уступку («надо признать»), за которой следует But. Остальные слова вводят следствие."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "___ from reducing traffic, the new road has attracted even more cars.",
          answers: ["far"],
          hint: "«не только не…, но и…»",
          explanation: "Far from + V-ing — «вместо ожидаемого получилось обратное»."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "___, the plan is ambitious. But ambition is exactly what this city needs.",
          answers: ["granted"],
          hint: "уступка, одно слово на -ed: «да, согласен»",
          explanation: "Granted — признаём довод оппонента, чтобы затем его перевернуть."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Can we really ___ to wait another decade?",
          answers: ["afford"],
          hint: "позволить себе",
          explanation: "Can we afford to…? — типичный риторический вопрос: ответ «нет» очевиден."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Закон не только не решил проблему, но и усугубил её».",
          answer: "Far from solving the problem, the law made it worse.",
          distractors: ["of", "solved"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Давайте ясно скажем, что поставлено на карту».",
          answer: "Let us be clear about what is at stake.",
          distractors: ["to", "for"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь приём с примером.",
          pairs: [
            ["tricolon", "Faster, cheaper and safer."],
            ["antithesis", "Not a problem, but an opportunity."],
            ["anaphora", "We will not wait. We will not be silenced."],
            ["rhetorical question", "Who could possibly object to that?"],
            ["concession", "Granted, it will take time."]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Granted, the new tram line will cost a great deal. But let us not forget what the old buses have cost us: in pollution, in delays and in lost business.",
          prompt: "Какой приём оратор использует в конце?",
          options: ["Перечисление из трёх элементов", "Риторический вопрос", "Шутку", "Ссылку на статистику"],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "Far from being a luxury, it is a necessity."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "We can wait, we can hope, or we can act.",
          translation: "Мы можем ждать, можем надеяться — а можем действовать."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "Granted, it will not be easy.",
          translation: "Да, это будет непросто."
        },
        {
          id: "e14",
          type: "reading",
          title: "A speech to the town council",
          passage: "Members of the council, neighbors, friends. Three years ago this town lost its last bookstore. Two years ago it lost its movie theater. Last spring it lost its post office. Each time, we were told that nothing could be done. Each time, we believed it.\n\nTonight I am asking you to stop believing it.\n\nGranted, the community center I am proposing will not be cheap. Admittedly, there are other demands on the budget, and I do not pretend otherwise. But let us be honest about the alternative. Far from saving money, every closure has cost us something we cannot put in a spreadsheet: a place to meet, a reason to stay, a sense that this town has a future.\n\nSome will say that young people no longer want such places. Have they asked them? I have. I spent the winter talking to students, parents and retirees, and their answer was the same: give us somewhere to go.\n\nThe question before us is not whether we can afford to build it. The question is whether we can afford not to.\n\nSo let us decide tonight. Not next year, not after another study, but tonight.",
          questions: [
            {
              prompt: "What structure does the speaker repeat in the first paragraph?",
              options: ["A series of rhetorical questions", "A list of losses introduced by time expressions", "Quotations from experts", "A joke about the council"],
              answer: 1
            },
            {
              prompt: "How does the speaker deal with the cost of the project?",
              options: ["By claiming the project is free", "By ignoring the question completely", "By blaming the council for wasting money", "By admitting it and then arguing that closures cost more"],
              answer: 3
            },
            {
              prompt: "Which sentence from the speech is built on antithesis?",
              options: ["The question before us is not whether we can afford to build it.", "Have they asked them?", "Tonight I am asking you to stop believing it.", "Members of the council, neighbors, friends."],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Правило трёх, антитеза, анафора и риторический вопрос — основные приёмы английской риторики.",
        "Уступка + опровержение: Granted / Admittedly…, but…",
        "Far from + V-ing — «не только не…, но и наоборот».",
        "Один яркий приём на абзац: перебор звучит как пародия."
      ]
    },
    {
      id: "c2-u6-l2",
      title: "Word formation: conversion and rare affixes",
      topic: "Conversion and affixes",
      grammarRef: "word-formation",
      theory: "**Конверсия** — переход слова в другую часть речи без всякого суффикса. В русском так почти нельзя: новое слово требует окончания или суффикса («плечо» → «взвалить на плечи»). В английском это одна из главных пружин словообразования.\n\n- существительное → глагол: to **shoulder** the responsibility (взвалить на себя), to **elbow** one's way (проталкиваться локтями), to **pocket** the money (прикарманить), to **email**, to **google**;\n- глагол → существительное: a **must** (то, что обязательно), a **given** (данность), a good **read** (хорошая книга);\n- прилагательное → глагол: to **empty**, to **narrow**, to **better** oneself.\n\n**Ударение при конверсии.** Во многих двусложных парах существительное ударно в начале, глагол — в конце: a ˈrecord / to reˈcord, ˈprogress / to proˈgress, ˈconflict / to conˈflict, ˈobject / to obˈject.\n\n**Редкие, но живые аффиксы:**\n- **be-** делает глагол: befriend, belittle (принижать), bewitch;\n- **en- / em-**: enrich, embolden (придать смелости), endanger;\n- **-esque** — «в духе»: Kafkaesque, picturesque;\n- **-dom** — мир, сфера: officialdom (чиновничество), fandom;\n- **-ocracy, -phile, -phobe**: meritocracy, Anglophile, technophobe;\n- **quasi-** — «полу-, якобы»: a quasi-official body.\n\n**Типичная ошибка:** придумывать конверсию по аналогии. Носитель скажет to table a proposal, но далеко не каждое существительное становится глаголом — если сомневаешься, проверь в словаре. И помни ловушку: to table в британском английском значит «вынести на обсуждение», а в американском — «отложить».",
      examples: [
        ["She shouldered the blame for the whole team.", "Она взяла на себя вину за всю команду."],
        ["He elbowed his way to the front of the crowd.", "Он протолкался локтями в первый ряд."],
        ["For anyone visiting the city, the museum is a must.", "Для любого, кто приезжает в город, этот музей обязателен."],
        ["We're planning to record the concert.", "Мы собираемся записать концерт."],
        ["Renewing my visa was a positively Kafkaesque experience.", "Продление визы обернулось настоящим кафкианским кошмаром."],
        ["Don't belittle your own achievements.", "Не принижай свои достижения."],
        ["Her praise emboldened the shy student to speak up.", "Её похвала придала застенчивому студенту смелости высказаться."]
      ],
      vocab: [
        { word: "to shoulder", ipa: "/tə ˈʃoʊldər/", translation: "взвалить на себя (ответственность, расходы)", example: "Parents shouldered most of the cost." },
        { word: "to elbow", ipa: "/tu ˈelboʊ/", translation: "проталкиваться локтями", example: "She elbowed her way through the crowd." },
        { word: "to pocket", ipa: "/tə ˈpɑːkɪt/", translation: "прикарманить, положить в карман", example: "He pocketed the change without a word." },
        { word: "to belittle", ipa: "/tə bɪˈlɪtl/", translation: "принижать, преуменьшать", example: "Never belittle someone's efforts." },
        { word: "to embolden", ipa: "/tu ɪmˈboʊldən/", translation: "придать смелости, ободрить", example: "Emboldened by her success, she applied again." },
        { word: "to befriend", ipa: "/tə bɪˈfrend/", translation: "подружиться, взять под опеку", example: "He befriended a lonely neighbor." },
        { word: "Kafkaesque", ipa: "/ˌkɑːfkəˈesk/", translation: "кафкианский (абсурдно-бюрократический)", example: "The tax office was a Kafkaesque maze." },
        { word: "officialdom", ipa: "/əˈfɪʃldəm/", translation: "чиновничество, бюрократия", example: "Officialdom moves slowly." },
        { word: "meritocracy", ipa: "/ˌmerɪˈtɑːkrəsi/", translation: "меритократия (власть достойных)", example: "The company likes to call itself a meritocracy." },
        { word: "Anglophile", ipa: "/ˈæŋɡləfaɪl/", translation: "англофил", example: "As an Anglophile, she drinks tea every afternoon." },
        { word: "technophobe", ipa: "/ˈteknəfoʊb/", translation: "технофоб, человек, который боится техники", example: "My uncle is a technophobe who still writes letters by hand." },
        { word: "quasi-official", ipa: "/ˌkweɪzaɪ əˈfɪʃl/", translation: "полуофициальный", example: "The group has a quasi-official status." },
        { word: "a given", ipa: "/ə ˈɡɪvn/", translation: "данность, само собой разумеющееся", example: "Fast internet is now a given." }
      ],
      dialogue: {
        title: "Can we 'action' this?",
        context: "Редакторы Беатрис и Кофи обсуждают новое слово из служебной записки.",
        lines: [
          { speaker: "Beatriz", text: "Did you see the memo? Management wants us to 'action' the feedback by Friday.", translation: "Видел служебку? Руководство хочет, чтобы мы «экшнили» отзывы до пятницы." },
          { speaker: "Kofi", text: "Ah, the joys of officialdom. Soon they'll be asking us to 'solution' the problem.", translation: "А, радости чиновничьего языка. Скоро нас попросят «решенить» проблему." },
          { speaker: "Beatriz", text: "To be fair, English has always turned nouns into verbs. Nobody minds 'to email'.", translation: "Справедливости ради, английский всегда делал из существительных глаголы. Против «to email» никто не возражает." },
          { speaker: "Kofi", text: "True. And I happily shoulder responsibilities and elbow my way through crowds.", translation: "Верно. И я спокойно «взваливаю на плечи» обязанности и проталкиваюсь локтями в толпе." },
          { speaker: "Beatriz", text: "Exactly. The question is whether a conversion fills a gap or just sounds important.", translation: "Вот именно. Вопрос в том, закрывает ли конверсия пробел или просто звучит солидно." },
          { speaker: "Kofi", text: "So 'action' is a quasi-word, invented to make a simple 'do' sound busier.", translation: "Получается, «action» — квазислово, придуманное, чтобы простое «сделать» звучало деловитее." },
          { speaker: "Beatriz", text: "Precisely. Though I suspect in ten years it'll be a given.", translation: "Именно. Хотя подозреваю, лет через десять это станет нормой." },
          { speaker: "Kofi", text: "Maybe. Until then, I'll keep 'doing' things the old-fashioned way.", translation: "Может быть. А пока я буду по старинке просто «делать»." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "In which sentence is 'record' stressed on the second syllable?",
          options: ["She broke the world record.", "I keep a record of my expenses.", "They want to record the whole concert.", "That record sold millions of copies."],
          answer: 2,
          explanation: "Глагол to reˈcord ударен на второй слог, существительное a ˈrecord — на первый."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "He ___ the money and never told anyone. (прикарманил)",
          options: ["pocketed", "pocketted", "enpocketed", "bepocketed"],
          answer: 0,
          explanation: "Конверсия: pocket → to pocket. Ударение в pocket на первом слоге, поэтому t не удваивается: pocketed."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "What does 'Kafkaesque' describe?",
          options: ["A beautiful rural landscape", "A person who loves books", "A short and witty remark", "A nightmarishly complicated and absurd situation"],
          answer: 3,
          explanation: "-esque — «в духе»: в духе романов Кафки, то есть абсурдно-бюрократический кошмар."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Please don't ___ his efforts. He worked really hard.",
          answers: ["belittle"],
          hint: "принижать (be- + little)",
          explanation: "Приставка be- делает глагол из прилагательного: little → belittle."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Her early success ___ her to apply for even bigger grants.",
          answers: ["emboldened"],
          hint: "придать смелости (em- + bold + -en), прошедшее",
          explanation: "Em- … -en делает глагол: bold → embolden «сделать смелее»."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "A good dictionary is a ___ for any translator.",
          answers: ["must"],
          hint: "конверсия: «то, что обязательно нужно»",
          explanation: "Модальный глагол must становится существительным: a must — «обязательная вещь»."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "He ___ his way through the crowd to the stage.",
          answers: ["elbowed"],
          hint: "проталкиваться локтями, прошедшее",
          explanation: "Конверсия: elbow (локоть) → to elbow one's way."
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Она взяла вину за ошибку на себя».",
          answer: "She shouldered the blame for the mistake.",
          distractors: ["on", "took"]
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Этот музей обязателен для каждого туриста».",
          answer: "The museum is a must for every visitor.",
          distractors: ["should", "musts"]
        },
        {
          id: "e10",
          type: "match",
          prompt: "Сопоставь аффикс с его значением.",
          pairs: [
            ["-esque", "в стиле, в духе"],
            ["-dom", "сфера, мир (кого-то)"],
            ["-phobe", "тот, кто боится или не любит"],
            ["quasi-", "полу-, якобы"],
            ["be-", "делает из слова глагол (befriend)"]
          ]
        },
        {
          id: "e11",
          type: "listen",
          audio: "Since nobody could agree, the committee voted to table the proposal until the next meeting.",
          prompt: "In American English, what happened to the proposal?",
          options: ["It was approved", "It was rejected for good", "It was postponed", "It was sent to another committee"],
          answer: 2
        },
        {
          id: "e12",
          type: "dictation",
          audio: "Don't belittle what you have achieved."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "I object to the way the project is progressing.",
          translation: "Я против того, как продвигается проект."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "The whole process was absolutely Kafkaesque.",
          translation: "Весь процесс был совершенно кафкианским."
        },
        {
          id: "e15",
          type: "reading",
          title: "Verbing nouns",
          passage: "Every few months, a new verb appears in office emails and provokes a small wave of irritation. Colleagues are asked to 'action' a request, to 'calendar' a meeting or to 'impact' a result. Critics see these as symptoms of corporate officialdom: words chosen not because they are clearer but because they sound busy.\n\nYet the process behind them, known as conversion, is one of the oldest in English. Writers have been turning nouns into verbs for centuries, and many of their inventions are now so ordinary that nobody notices them. Today nobody hesitates to email a friend, text a neighbor or google a recipe, although each of these verbs was once a novelty.\n\nWhat, then, decides whether a conversion survives? Linguists point to two factors. The first is usefulness: a new verb that fills a genuine gap, saving several words, tends to stick. To elbow your way through a crowd is shorter and more vivid than any alternative. The second is frequency. The more often a form is heard, the less strange it sounds, until it simply becomes a given.\n\nSo before you belittle the latest office verb, remember that today's irritation may be tomorrow's standard usage.",
          questions: [
            {
              prompt: "Why do critics dislike verbs like 'action'?",
              options: ["They are too old-fashioned", "They seem chosen to sound busy rather than to be clear", "They are grammatically impossible", "They are used only by linguists"],
              answer: 1
            },
            {
              prompt: "Which factor helps a conversion survive?",
              options: ["It sounds formal and important", "It is used only in writing", "It has a long suffix", "It fills a real gap and saves words"],
              answer: 3
            },
            {
              prompt: "What is the author's overall attitude?",
              options: ["Tolerant: new verbs may become normal", "Strongly against all new verbs", "Indifferent to language change", "Enthusiastic about office jargon"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Конверсия: слово меняет часть речи без суффикса — to shoulder, to elbow, a must, a given.",
        "В парах вроде record, progress, object существительное ударно в начале, глагол — в конце.",
        "Живые аффиксы: be- (belittle), em-/-en (embolden), -esque, -dom, -phile, -phobe, quasi-.",
        "Не изобретай конверсию сам: проверяй в словаре."
      ]
    },
    {
      id: "c2-u6-l3",
      title: "Humor, wordplay and register shifts",
      topic: "Humor and register",
      grammarRef: "register",
      theory: "Английский юмор во многом построен на **игре слов** и **смене регистра** — и именно это сложнее всего уловить на чужом языке.\n\n**Каламбур (pun)** использует двойное значение или созвучие: The electrician's talk was full of current affairs (current — «ток» и «текущий»). Обычная реакция на каламбур — стон (groan), и это своего рода комплимент.\n\n**Смена регистра (register clash):** высокий стиль о бытовом пустяке или сленг в официальной ситуации. Эффект — комический:\n- We regret to inform you that the last cookie has been consumed. (официальное уведомление о печенье)\n- The Prime Minister was, like, totally not into the idea. (сленг о премьер-министре)\n\nСюда же **bathos** — резкое падение от возвышенного к смешному: He fought for freedom, for justice and for the last parking space.\n\n**Самоирония (self-deprecating humor)** — классика и британского, и американского юмора: My sense of direction is so bad I get lost in my own kitchen.\n\n**Tongue-in-cheek** — сказано с серьёзным видом, но не всерьёз. **Dry humor** — шутка без улыбки, которую легко принять за чистую монету.\n\n**Сравним с русским.** Русский юмор тоже любит каламбуры, но нарочитую смену регистра чаще встречаешь в сатире. В английском она обычна в повседневной речи, на работе и в рекламе.\n\n**Типичная ошибка:** не узнать иронию и ответить всерьёз — или, наоборот, вставить сленг в официальное письмо без всякого комического умысла. Смена регистра смешна, только когда видно, что ты делаешь это нарочно.",
      examples: [
        ["The electrician's talk was full of current affairs.", "Электрик рассказывал сплошь о «текущих делах» (игра слов: current — ещё и «ток»)."],
        ["We regret to inform you that the last cookie has been consumed.", "С прискорбием сообщаем, что последнее печенье съедено."],
        ["He fought for freedom, for justice and for the last parking space.", "Он боролся за свободу, за справедливость и за последнее парковочное место."],
        ["My sense of direction is so bad I get lost in my own kitchen.", "Я так плохо ориентируюсь, что теряюсь на собственной кухне."],
        ["His remark was clearly tongue-in-cheek.", "Его замечание явно было сказано не всерьёз."],
        ["I'm not saying the meeting was long, but I aged visibly.", "Не скажу, что совещание было долгим, но я заметно постарел."]
      ],
      vocab: [
        { word: "pun", ipa: "/pʌn/", translation: "каламбур", example: "Sorry, I couldn't resist the pun." },
        { word: "wordplay", ipa: "/ˈwɜːrdpleɪ/", translation: "игра слов", example: "The ad relies on clever wordplay." },
        { word: "witty", ipa: "/ˈwɪti/", translation: "остроумный", example: "She gave a witty reply that made everyone laugh." },
        { word: "tongue-in-cheek", ipa: "/ˌtʌŋ ɪn ˈtʃiːk/", translation: "в шутку, не всерьёз (с серьёзным видом)", example: "The article was a tongue-in-cheek guide to office survival." },
        { word: "mock-serious", ipa: "/ˌmɑːk ˈsɪriəs/", translation: "притворно серьёзный", example: "He announced the birthday cake in a mock-serious voice." },
        { word: "punchline", ipa: "/ˈpʌntʃlaɪn/", translation: "кульминация, соль шутки", example: "He forgot the punchline halfway through." },
        { word: "bathos", ipa: "/ˈbeɪθɑːs/", translation: "резкий переход от возвышенного к банальному", example: "The poem ends in deliberate bathos." },
        { word: "quip", ipa: "/kwɪp/", translation: "острота, колкость", example: "He answered every question with a quip." },
        { word: "banter", ipa: "/ˈbæntər/", translation: "дружеское подшучивание, пикировка", example: "There's a lot of friendly banter in our office." },
        { word: "self-deprecating", ipa: "/ˌself ˈdeprəkeɪtɪŋ/", translation: "самоироничный", example: "Her self-deprecating humor puts people at ease." },
        { word: "highfalutin", ipa: "/ˌhaɪfəˈluːtn/", translation: "напыщенный, высокопарный", example: "Spare me the highfalutin language." },
        { word: "dry humor", ipa: "/ˌdraɪ ˈhjuːmər/", translation: "сухой юмор, шутки без улыбки", example: "His dry humor confuses new colleagues." },
        { word: "to groan", ipa: "/tə ɡroʊn/", translation: "стонать (в том числе от плохой шутки)", example: "Everyone groaned at his terrible pun." }
      ],
      dialogue: {
        title: "A tragic loss",
        context: "Утро в офисе: коллеги Дарнелл и Юки обсуждают сломанную кофемашину.",
        lines: [
          { speaker: "Darnell", text: "Morning, Yuki. I regret to inform you that the coffee machine has passed away.", translation: "Доброе утро, Юки. С прискорбием сообщаю, что кофемашина почила." },
          { speaker: "Yuki", text: "My condolences. Was it a long illness?", translation: "Мои соболезнования. Долго болела?" },
          { speaker: "Darnell", text: "Tragically sudden. It made one final espresso and then fell silent forever.", translation: "Трагически внезапно. Сварила последний эспрессо — и умолкла навеки." },
          { speaker: "Yuki", text: "Very moving. Should we hold a memorial service, or just call the repair guy?", translation: "Очень трогательно. Устроим панихиду или просто вызовем мастера?" },
          { speaker: "Darnell", text: "Facilities says the repair guy is swamped. Apparently he's drowning in work.", translation: "Хозотдел говорит, мастер завален. Видимо, тонет в работе." },
          { speaker: "Yuki", text: "Then he must be used to working under pressure. Like the espresso.", translation: "Тогда ему не привыкать работать под давлением. Как эспрессо." },
          { speaker: "Darnell", text: "That pun was terrible. I'm genuinely proud of you.", translation: "Каламбур ужасный. Я тобой искренне горжусь." },
          { speaker: "Yuki", text: "Thank you. I'll be here all week, unlike the coffee machine.", translation: "Спасибо. Я тут всю неделю — в отличие от кофемашины." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Which sentence contains a pun?",
          options: ["The baker opened a new shop last week.", "The baker's new shop is really on a roll.", "The baker's shop is extremely successful.", "The baker works very long hours."],
          answer: 1,
          explanation: "On a roll — «на волне успеха», а roll ещё и «булочка». Двойное значение — это и есть каламбур."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Why is this funny? 'Dear Sir or Madam, it is with deep regret that I must inform you that the cat has knocked over the vase again.'",
          options: ["It is a rhetorical question", "The grammar is deliberately wrong", "It uses a play on the word 'vase'", "The style of a formal letter is used for a trivial household event"],
          answer: 3,
          explanation: "Смена регистра: торжественный официальный стиль описывает бытовой пустяк."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "A colleague says, with a straight face: 'Oh great, another meeting. My favorite.' What does she mean?",
          options: ["She is not happy about the meeting", "She genuinely loves meetings", "She wants to lead the meeting", "She forgot about the meeting"],
          answer: 0,
          explanation: "Сухой юмор и ирония: слова хвалят, а смысл обратный."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "His comment was ___-in-cheek; he didn't mean it seriously.",
          answers: ["tongue"],
          hint: "«язык за щекой»",
          explanation: "Tongue-in-cheek — сказано с серьёзным видом, но в шутку."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "She has a very ___ sense of humor and often jokes about her own mistakes.",
          answers: ["self-deprecating", "self deprecating"],
          hint: "самоироничный (self-…)",
          explanation: "Self-deprecating humor — шутки над собой."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "The ___ of the joke was so bad that everyone groaned.",
          answers: ["punchline", "punch line"],
          hint: "соль шутки, развязка",
          explanation: "Punchline — финальная фраза, ради которой рассказывают анекдот."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «С прискорбием сообщаю, что печенье закончилось».",
          answer: "I regret to inform you that the cookies are gone.",
          distractors: ["informing", "has"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Каламбур был настолько плох, что даже хорош».",
          answer: "That pun was so bad it was good.",
          distractors: ["very", "too"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь каламбур с двумя значениями ключевого слова.",
          pairs: [
            ["The electrician's talk was full of current affairs.", "ток / текущий"],
            ["The tailor said the deal was all sewn up.", "зашит / улажен"],
            ["The baker's new shop is on a roll.", "булочка / полоса успеха"],
            ["The dentist's jokes really got on my nerves.", "нерв зуба / нервы"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Well, that went brilliantly. We only lost three clients, two laptops and the will to live.",
          prompt: "What is the speaker's real opinion of the day?",
          options: ["It went very well", "The speaker is proud of the team", "It was a disaster", "The speaker wants to buy new laptops"],
          answer: 2
        },
        {
          id: "e11",
          type: "dictation",
          audio: "His remark was clearly meant as a joke."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "I regret to inform you that the coffee machine has died.",
          translation: "С прискорбием сообщаю, что кофемашина скончалась."
        },
        {
          id: "e13",
          type: "speak",
          phrase: "That joke was so bad I almost laughed.",
          translation: "Шутка была настолько плохой, что я чуть не засмеялся."
        },
        {
          id: "e14",
          type: "reading",
          title: "Taking jokes seriously",
          passage: "Learners of English often say that the hardest thing to understand is not grammar or vocabulary but humor. They can follow a conversation perfectly well until someone makes a remark that everyone else finds hilarious, and they are left wondering what they missed.\n\nPart of the problem is wordplay. Puns depend on a word having two meanings at once, and a learner who knows only one of them will simply hear a strange sentence. But a bigger obstacle is register. Much everyday humor in English comes from deliberately using the wrong style for the situation: describing a burnt dinner in the language of a news bulletin, or announcing an office birthday cake with the solemnity of a royal wedding.\n\nTo enjoy this kind of joke, you need to recognize that the style is wrong, and to do that, you need to know what the right style would have been. In other words, humor is a test of register awareness, not of vocabulary.\n\nThere is also the question of delivery. Many speakers tell jokes with a perfectly straight face, and a learner may take a tongue-in-cheek remark at face value. The safest strategy is to watch the other listeners. If they smile, it was probably a joke. If they groan, it was almost certainly a pun.",
          questions: [
            {
              prompt: "According to the author, what is the biggest obstacle to understanding English humor?",
              options: ["Not knowing enough grammar", "Not recognizing deliberate shifts in register", "Speaking too slowly", "Not knowing the names of comedians"],
              answer: 1
            },
            {
              prompt: "Which example of register-based humor is mentioned?",
              options: ["Telling a joke in a foreign accent", "Using a rhetorical question", "Describing a burnt dinner like a news report", "Repeating a word three times"],
              answer: 2
            },
            {
              prompt: "What does the author suggest if you are unsure whether something was a joke?",
              options: ["Watch how the other listeners react", "Ask the speaker to explain it", "Always assume it was serious", "Laugh just in case"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Pun — игра на двух значениях слова; нормальная реакция на каламбур — groan.",
        "Нарочитая смена регистра смешит: торжественный стиль о пустяке или сленг в официальной ситуации.",
        "Tongue-in-cheek и dry humor — шутка с серьёзным лицом: не принимай её за чистую монету.",
        "Сленг в официальном тексте уместен только как явная шутка."
      ]
    }
  ]
};

export default unit;
