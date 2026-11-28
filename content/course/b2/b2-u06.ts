import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u6",
  title: "Deduction about the past. Догадки о прошлом",
  description: "Модальные глаголы с have + V3: делаем выводы о прошлом, оцениваем свои ошибки и упущенные шансы, раскрываем загадки.",
  lessons: [
    {
      id: "b2-u6-l1",
      title: "It must have rained: must have, might have, can't have",
      topic: "Modal perfects: deduction",
      grammarRef: "modal-perfects",
      theory: "Когда мы не видели, что произошло, но делаем вывод по фактам, нужен **модальный глагол + have + V3**.\n\n- **must have + V3** — почти уверен, что так было: «наверняка», «должно быть». The streets are wet. It must have rained at night.\n- **might have / may have / could have + V3** — возможно, так было (уверенности нет). She might have missed the bus.\n- **can't have / couldn't have + V3** — точно не было, это невозможно. He can't have seen me — I was hiding.\n\nШкала уверенности: must have (≈ 90 %) → might / may / could have (≈ 50 %) → can't / couldn't have (≈ 0 %).\n\n**Типичная ошибка:** отрицание к must have. Чтобы сказать «не может быть, чтобы…», не используй ~~mustn't have~~ — нужно can't have: «Он не мог этого сказать» → He can't have said that. Вторая частая ошибка — забыть have: ~~She must left~~ → She must have left.\n\nНе путай вывод с обязанностью. «Я должен был работать допоздна» (так было нужно) — это **had to**: I had to work late. А I must have worked late — «наверное, я работал допоздна».\n\nВ речи have звучит слабо, как /əv/: must've, might've, could've. Поэтому даже носители иногда пишут «must of» — это ошибка, так писать нельзя.",
      examples: [
        ["The lights are off. They must have gone to bed.", "Свет выключен. Они, наверное, уже легли спать."],
        ["I can't find my keys. I might have left them at work.", "Не могу найти ключи. Может быть, я оставил их на работе."],
        ["He can't have finished the report already — he only started an hour ago.", "Не может быть, чтобы он уже закончил отчёт: он начал всего час назад."],
        ["She looks exhausted. She must have worked all night.", "Она выглядит измотанной. Видимо, работала всю ночь."],
        ["The package hasn't arrived. It may have gotten lost in the mail.", "Посылка не пришла. Возможно, она потерялась на почте."],
        ["You couldn't have seen Max yesterday — he was in Berlin.", "Ты не мог видеть Макса вчера: он был в Берлине."]
      ],
      vocab: [
        { word: "evidence", ipa: "/ˈevɪdəns/", translation: "доказательства, улики", example: "There was no evidence that anyone had been in the room." },
        { word: "assume", ipa: "/əˈsuːm/", translation: "предполагать, считать само собой разумеющимся", example: "I assumed you had already left." },
        { word: "conclusion", ipa: "/kənˈkluːʒən/", translation: "вывод", example: "Don't jump to conclusions." },
        { word: "obviously", ipa: "/ˈɑːbviəsli/", translation: "очевидно", example: "Obviously, someone must have taken it by mistake." },
        { word: "footprint", ipa: "/ˈfʊtprɪnt/", translation: "след (ноги)", example: "There were muddy footprints all over the floor." },
        { word: "disappear", ipa: "/ˌdɪsəˈpɪr/", translation: "исчезнуть", example: "My sunglasses have disappeared again." },
        { word: "explanation", ipa: "/ˌekspləˈneɪʃən/", translation: "объяснение", example: "There must be a simple explanation." },
        { word: "probably", ipa: "/ˈprɑːbəbli/", translation: "вероятно, скорее всего", example: "He probably forgot about it." },
        { word: "mess", ipa: "/mes/", translation: "беспорядок", example: "The kids must have made this mess." },
        { word: "notice", ipa: "/ˈnoʊtɪs/", translation: "заметить", example: "I didn't notice that the door was open." }
      ],
      dialogue: {
        title: "The case of the missing cake",
        context: "Амира не может найти торт, который оставила в холодильнике, и допрашивает соседа Йонаса.",
        lines: [
          { speaker: "Amira", text: "Jonas, where's the cake? I left it in the fridge last night.", translation: "Йонас, где торт? Я оставила его в холодильнике вчера вечером." },
          { speaker: "Jonas", text: "Don't look at me! I can't have eaten it — I was at the gym until eleven.", translation: "Не смотри на меня! Я не мог его съесть: я был в зале до одиннадцати." },
          { speaker: "Amira", text: "Then someone else must have taken it. Look, there are crumbs on the table.", translation: "Тогда его наверняка взял кто-то другой. Смотри, на столе крошки." },
          { speaker: "Jonas", text: "Your brother might have come by. He has a key, doesn't he?", translation: "Может, заходил твой брат. У него же есть ключ?" },
          { speaker: "Amira", text: "He does, but he can't have come in — he's in Prague this week.", translation: "Есть, но он не мог зайти: он на этой неделе в Праге." },
          { speaker: "Jonas", text: "Hmm. And the window's open. A neighbor's cat could have climbed in.", translation: "Хм. А окно открыто. Может, залезла соседская кошка." },
          { speaker: "Amira", text: "A cat that can open the fridge? It must have been a very clever cat.", translation: "Кошка, которая умеет открывать холодильник? Значит, очень умная кошка." },
          { speaker: "Jonas", text: "Okay, okay… I might have had a small piece. Or three.", translation: "Ладно, ладно… Возможно, я съел маленький кусочек. Или три." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "The ground is wet. It ___ during the night.", options: ["must have rained", "can't have rained", "must rain", "should rain"], answer: 0, explanation: "Мокрая земля — почти точное доказательство: must have + V3." },
        { id: "e2", type: "choice", prompt: "Mark ___ my email — he hasn't opened his laptop all week.", options: ["must have read", "can't have read", "might have read", "must read"], answer: 1, explanation: "Ноутбук не открывал — значит, прочитать не мог: can't have + V3." },
        { id: "e3", type: "gap", prompt: "I'm not sure why Olga is late. She ___ missed her train, but I really don't know.", hint: "возможно", answers: ["might have", "may have", "could have"], explanation: "Неуверенное предположение о прошлом: might / may / could have + V3." },
        { id: "e4", type: "gap", prompt: "You drove for ten hours yesterday! You ___ been exhausted.", hint: "наверняка", answers: ["must have"], explanation: "Уверенный вывод о прошлом: must have + V3." },
        { id: "e5", type: "gap", prompt: "That ___ been Kate you saw at the concert. She was at home with the flu.", hint: "не может быть", answers: ["can't have", "couldn't have"], explanation: "Невозможно — она болела дома: can't / couldn't have + V3." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Кто-то, должно быть, оставил дверь открытой».", answer: "Someone must have left the door open.", distractors: ["has", "to"] },
        { id: "e7", type: "match", prompt: "Сопоставь предложения и их смысл.", pairs: [["She must have known.", "Наверняка она знала."], ["She might have known.", "Возможно, она знала."], ["She can't have known.", "Не может быть, чтобы она знала."], ["She had to know.", "Ей нужно было знать."]] },
        { id: "e8", type: "listen", audio: "There's mud all over the carpet. The kids must have come in without taking off their boots.", prompt: "Что, по мнению говорящего, произошло?", options: ["Дети ещё не вернулись домой", "Дети зашли в грязной обуви", "Кто-то помыл ковёр", "Дети сняли ботинки у двери"], answer: 1 },
        { id: "e9", type: "dictation", audio: "He can't have forgotten about our meeting." },
        { id: "e10", type: "speak", phrase: "They must have gone home early.", translation: "Они, должно быть, ушли домой пораньше." },
        {
          id: "e11", type: "reading", title: "Monday Morning",
          passage: "When Irene arrived at the office on Monday, she knew immediately that something was wrong. The lights were on, although she was always the first to come in. There were two coffee cups on the meeting room table, both still slightly warm, and the whiteboard was covered with numbers.\n\n'Someone must have been here very early,' she thought. It can't have been the cleaner, because the cleaner only came on Friday evenings, and anyway, cleaners don't usually do math on whiteboards. Her boss, Mr. Haldane, was on vacation in Greece, so it couldn't have been him either.\n\nThen she noticed a scarf on the back of a chair — a bright yellow one. Only one person in the company wore yellow: Tobias from accounting. He might have come in to finish the quarterly report, she thought. But who had the second cup been for?\n\nAt nine o'clock the mystery was solved. Tobias walked in with Mr. Haldane, who looked tanned and slightly embarrassed. 'I came back two days early,' he explained. 'There was a problem with the budget, and Tobias kindly agreed to meet me here at six.'",
          questions: [
            { prompt: "Why did Irene think someone had been in the office?", options: ["The door was broken.", "The lights were on and the cups were warm.", "The cleaner told her.", "Her boss called her."], answer: 1 },
            { prompt: "Why did Irene think it couldn't have been Mr. Haldane?", options: ["He never drinks coffee.", "She thought he was on vacation.", "He hates math.", "He doesn't have a key."], answer: 1 },
            { prompt: "Who was actually in the office early?", options: ["Only Tobias", "The cleaner and Tobias", "Tobias and Mr. Haldane", "Irene's friend from Greece"], answer: 2 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Which sentence is correct?", options: ["She must have forgot her phone.", "She must forgotten her phone.", "She must have forgotten her phone.", "She must of forgotten her phone."], answer: 2, explanation: "must + have + V3 (forgotten). «must of» — ошибка на письме." },
        { id: "e13", type: "choice", prompt: "Как сказать «Не может быть, чтобы он это сделал»?", options: ["He mustn't have done it.", "He can't have done it.", "He doesn't have to do it.", "He might have done it."], answer: 1, explanation: "Отрицательный вывод о прошлом — can't have + V3, а не mustn't have." }
      ],
      summary: [
        "must have + V3 — почти уверен, что было; might / may / could have + V3 — возможно, было.",
        "can't / couldn't have + V3 — точно не было. Не mustn't have!",
        "«Должен был (пришлось)» — это had to, а не must have.",
        "Не забывай have: She must have left."
      ]
    },
    {
      id: "b2-u6-l2",
      title: "I should have known: should have, needn't have, could have",
      topic: "should have / needn't have / could have",
      grammarRef: "modal-perfects",
      theory: "Эти конструкции не про догадки, а про **оценку прошлого**: что было правильно, что было лишним, а что было возможно.\n\n- **should have + V3** — следовало сделать, но не сделали (упрёк или сожаление). I should have checked the address. — Надо было проверить адрес. **shouldn't have + V3** — не следовало, но сделали: You shouldn't have said that.\n- **could have + V3** — была возможность, но ею не воспользовались: We could have taken a taxi (а пошли пешком). Ещё значение — «могло случиться»: You could have been hurt! — Ты мог пострадать!\n- **needn't have + V3** — действие совершили, но оно было не нужно, усилия зря. I needn't have cooked so much — half the guests didn't come.\n\nСравни с **didn't need to + глагол**: обычно значит, что делать было не нужно, — и, скорее всего, этого не делали: I didn't need to cook, so I ordered pizza. В американской разговорной речи needn't звучит немного книжно, но его стоит знать для чтения и экзаменов.\n\n**Типичная ошибка:** переводить «надо было» как ~~I must have checked~~. Must have — это вывод («наверное, проверил»), а упрёк — should have. И после модального глагола всегда have, не had: ~~You should had told me~~ → You should have told me.\n\nПолезная фраза: **You shouldn't have!** — «Ну зачем ты, не стоило!» — так благодарят за подарок.",
      examples: [
        ["I should have brought an umbrella.", "Надо было взять зонт."],
        ["You shouldn't have told him the ending of the movie!", "Не надо было рассказывать ему, чем кончается фильм!"],
        ["He could have called — why didn't he?", "Он мог бы позвонить — почему не позвонил?"],
        ["You needn't have bought flowers — but thank you, they're lovely.", "Не стоило покупать цветы, но спасибо, они чудесные."],
        ["Be careful! You could have fallen off the ladder.", "Осторожнее! Ты мог упасть с лестницы."],
        ["She should have been here an hour ago.", "Она должна была прийти ещё час назад."]
      ],
      vocab: [
        { word: "blame", ipa: "/bleɪm/", translation: "винить", example: "Don't blame yourself — it wasn't your fault." },
        { word: "apologize", ipa: "/əˈpɑːlədʒaɪz/", translation: "извиняться", example: "You should have apologized right away." },
        { word: "deadline", ipa: "/ˈdedlaɪn/", translation: "крайний срок, дедлайн", example: "We missed the deadline by one day." },
        { word: "unnecessary", ipa: "/ʌnˈnesəseri/", translation: "ненужный, лишний", example: "All that stress was completely unnecessary." },
        { word: "warn", ipa: "/wɔːrn/", translation: "предупреждать", example: "You could have warned me about the traffic!" },
        { word: "reservation", ipa: "/ˌrezərˈveɪʃən/", translation: "бронь, бронирование", example: "Do we need a reservation for dinner?" },
        { word: "double-check", ipa: "/ˌdʌbəl ˈtʃek/", translation: "перепроверить", example: "Always double-check the date on your ticket." },
        { word: "in hindsight", ipa: "/ɪn ˈhaɪndsaɪt/", translation: "задним числом, оглядываясь назад", example: "In hindsight, we should have left earlier." },
        { word: "waste", ipa: "/weɪst/", translation: "тратить впустую; трата", example: "I needn't have waited — it was a waste of time." },
        { word: "careless", ipa: "/ˈkerləs/", translation: "небрежный, невнимательный", example: "It was a careless mistake." }
      ],
      dialogue: {
        title: "No table for two",
        context: "Бен и София пришли в ресторан, а свободных столиков нет.",
        lines: [
          { speaker: "Sofia", text: "I can't believe it's fully booked. We should have made a reservation.", translation: "Не могу поверить, что мест нет. Надо было забронировать столик." },
          { speaker: "Ben", text: "I know, I know. I should have called yesterday.", translation: "Знаю, знаю. Надо было позвонить вчера." },
          { speaker: "Sofia", text: "You said you would! You could have done it online in two minutes.", translation: "Ты же говорил, что позвонишь! Мог бы сделать это онлайн за две минуты." },
          { speaker: "Ben", text: "Okay, it's my fault. But you could have reminded me.", translation: "Ладно, моя вина. Но ты могла бы мне напомнить." },
          { speaker: "Sofia", text: "Fine, let's not blame each other. But I needn't have worn these heels — now we'll be walking for ages.", translation: "Ладно, не будем винить друг друга. Но зря я надела эти каблуки: теперь будем долго ходить." },
          { speaker: "Ben", text: "In hindsight, we should have just stayed home and ordered pizza.", translation: "Задним числом понимаю: надо было просто остаться дома и заказать пиццу." },
          { speaker: "Sofia", text: "There's a pizza place around the corner.", translation: "За углом есть пиццерия." },
          { speaker: "Ben", text: "Perfect. And this time, I'll double-check that it's open.", translation: "Отлично. И на этот раз я перепроверю, что она открыта." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "I failed the test. I ___ more.", options: ["should have studied", "must have studied", "needn't have studied", "can't have studied"], answer: 0, explanation: "Сожаление о несделанном: should have + V3." },
        { id: "e2", type: "choice", prompt: "We ___ so much food — only four people came to the party.", options: ["should have cooked", "needn't have cooked", "must have cooked", "could have cooked"], answer: 1, explanation: "Еду приготовили, но столько было не нужно: needn't have + V3." },
        { id: "e3", type: "gap", prompt: "You ___ driven so fast. You could have had an accident!", hint: "не следовало", answers: ["should not have"], explanation: "Упрёк за сделанное: shouldn't have + V3." },
        { id: "e4", type: "gap", prompt: "Why did you walk home in the rain? You ___ called me — I would have picked you up.", hint: "мог бы / надо было", answers: ["could have", "should have"], explanation: "Упущенная возможность (could have) или упрёк (should have) — здесь подходит и то и другое." },
        { id: "e5", type: "gap", prompt: "I ___ worried about the exam — it was really easy.", hint: "need", answers: ["need not have"], explanation: "Волновался, но зря: needn't have + V3." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Тебе следовало сказать мне правду».", answer: "You should have told me the truth.", distractors: ["must", "had"] },
        { id: "e7", type: "match", prompt: "Сопоставь предложения и переводы.", pairs: [["I should have left earlier.", "Надо было выйти раньше."], ["I needn't have left so early.", "Зря я вышел так рано."], ["I could have left earlier.", "Я мог бы выйти раньше."], ["I must have left too early.", "Наверное, я вышел слишком рано."]] },
        { id: "e8", type: "listen", audio: "I needn't have taken a taxi. The station was only five minutes away.", prompt: "Что говорящий думает о такси?", options: ["Такси было необходимо", "Такси было лишним", "Он не нашёл такси", "Такси опоздало"], answer: 1 },
        { id: "e9", type: "dictation", audio: "We should have checked the weather first." },
        { id: "e10", type: "speak", phrase: "You shouldn't have said that to her.", translation: "Не стоило тебе говорить ей это." },
        {
          id: "e11", type: "reading", title: "The Camping Weekend",
          passage: "Last summer, Rosa and her friends decided to go camping in the mountains. In hindsight, they should have planned it more carefully.\n\nThe first problem was the tent. Rosa had borrowed it from her cousin, but she hadn't opened the bag before they left. When they arrived, they discovered that half the poles were missing. 'I should have double-checked,' she admits. 'It would have taken five minutes.'\n\nThen there was the food. Kai, who was in charge of supplies, had packed enough pasta for an army. 'He needn't have brought so much,' Rosa laughs. 'We carried four kilos of pasta up the mountain and came home with three of them.' At the same time, nobody had remembered to bring a lighter, so they couldn't cook anything at all on the first night.\n\nThe weather didn't help either. The forecast had warned about storms, but they ignored it. 'We could have postponed the trip by a week,' says Rosa. 'Everyone was free.'\n\nStill, she doesn't regret going. A family camping nearby lent them a lighter and some rope, and the group spent the second evening singing around a fire. 'We made every mistake possible,' she says, 'and it was still one of the best weekends of my life.'",
          questions: [
            { prompt: "What was wrong with the tent?", options: ["It was too small.", "Some poles were missing.", "It was the wrong color.", "It got wet inside."], answer: 1 },
            { prompt: "Why does Rosa say Kai needn't have brought so much?", options: ["They ran out of pasta.", "Most of the pasta wasn't eaten.", "Pasta was not allowed.", "Kai forgot the pasta."], answer: 1 },
            { prompt: "What could the group have done about the weather?", options: ["Bought a better tent", "Moved the trip to another week", "Stayed in a hotel", "Asked the neighbors for help"], answer: 1 },
            { prompt: "How does Rosa feel about the trip now?", options: ["She regrets it.", "She remembers it fondly.", "She is still angry with Kai.", "She never wants to camp again."], answer: 1 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Друг подарил тебе дорогой подарок. Как вежливо отреагировать?", options: ["Oh, you shouldn't have!", "Oh, you can't have!", "Oh, you must have!", "Oh, you needn't!"], answer: 0, explanation: "You shouldn't have! — «Ну зачем ты, не стоило!» — вежливая благодарность за подарок." },
        { id: "e13", type: "choice", prompt: "Which sentence clearly means that the action happened but wasn't necessary?", options: ["I didn't have to wash the car.", "I needn't have washed the car.", "I couldn't wash the car.", "I shouldn't wash the car."], answer: 1, explanation: "needn't have + V3 — сделал, но зря. didn't have to не говорит, было ли действие." }
      ],
      summary: [
        "should have + V3 — надо было (но не сделали); shouldn't have + V3 — не надо было (но сделали).",
        "could have + V3 — была возможность, но не воспользовались; или «могло случиться».",
        "needn't have + V3 — сделали, но зря.",
        "Упрёк — should have, а не must have: must have — это вывод."
      ]
    },
    {
      id: "b2-u6-l3",
      title: "Whodunit: mysteries and detectives",
      topic: "Modal perfects в расследовании",
      grammarRef: "modal-perfects",
      theory: "В детективах и загадках все модальные глаголы с have + V3 работают вместе: сыщик отбрасывает невозможное (**can't have**), отмечает самое вероятное (**must have**) и держит в голове варианты (**might / could have**).\n\nДве полезные формы продвинутого уровня:\n\n- **Пассив:** modal + have been + V3. The window must have been opened from the inside. — Окно, должно быть, открыли изнутри. Неважно, кто это сделал, важно, что произошло с окном.\n- **Длительная форма:** modal + have been + -ing. He must have been waiting for hours. — Он, видимо, прождал несколько часов. Так подчёркивают процесс.\n\nЦепочка рассуждений звучит так: The thief can't have used the door, because it was locked. So he must have come through the window. He might have had a helper.\n\nПолезные связки: **judging by…** — судя по…; **that means…** — это значит…; **unless…** — если только не…\n\n**Типичная ошибка:** забыть been в пассиве. ~~The car must have stolen~~ значит «машина, должно быть, что-то украла». Правильно: The car must have been stolen. Русское «машину, должно быть, угнали» — безличное предложение, а в английском здесь нужен пассив.",
      examples: [
        ["The safe must have been opened by someone who knew the code.", "Сейф, должно быть, открыл тот, кто знал код."],
        ["Judging by the footprints, the burglar must have been wearing boots.", "Судя по следам, грабитель был в ботинках."],
        ["The butler can't have done it — he was at the station all evening.", "Дворецкий не мог этого сделать: он весь вечер был на вокзале."],
        ["The letter might have been written by a woman.", "Возможно, письмо написала женщина."],
        ["She must have been lying about where she was.", "Похоже, она лгала о том, где была."],
        ["Someone could have been watching the house for days.", "Кто-то мог следить за домом несколько дней."]
      ],
      vocab: [
        { word: "suspect", ipa: "/ˈsʌspekt/", translation: "подозреваемый", example: "The police have three suspects." },
        { word: "alibi", ipa: "/ˈæləbaɪ/", translation: "алиби", example: "His alibi turned out to be false." },
        { word: "witness", ipa: "/ˈwɪtnəs/", translation: "свидетель", example: "A witness saw a man running from the shop." },
        { word: "clue", ipa: "/kluː/", translation: "улика, зацепка, подсказка", example: "The detective found an important clue under the sofa." },
        { word: "burglar", ipa: "/ˈbɜːrɡlər/", translation: "взломщик, квартирный вор", example: "The burglar must have climbed over the fence." },
        { word: "break in", ipa: "/breɪk ˈɪn/", translation: "вломиться, проникнуть со взломом", example: "Someone broke in while we were on vacation." },
        { word: "motive", ipa: "/ˈmoʊtɪv/", translation: "мотив", example: "Nobody could find a motive for the crime." },
        { word: "investigate", ipa: "/ɪnˈvestɪɡeɪt/", translation: "расследовать", example: "The police are investigating the robbery." },
        { word: "crime scene", ipa: "/ˈkraɪm siːn/", translation: "место преступления", example: "Nobody is allowed near the crime scene." },
        { word: "fingerprints", ipa: "/ˈfɪŋɡərprɪnts/", translation: "отпечатки пальцев", example: "There were no fingerprints on the glass." },
        { word: "detective", ipa: "/dɪˈtektɪv/", translation: "детектив, сыщик", example: "The detective asked everyone to stay in the room." }
      ],
      dialogue: {
        title: "The empty frame",
        context: "Из музея пропала картина. Детектив Окафор и сержант Лин осматривают место преступления.",
        lines: [
          { speaker: "Lin", text: "The painting was here at midnight, according to the guard. By six it was gone.", translation: "По словам охранника, в полночь картина была на месте. К шести её уже не было." },
          { speaker: "Okafor", text: "There are no signs of a break-in. The thief must have had a key.", translation: "Следов взлома нет. У вора, должно быть, был ключ." },
          { speaker: "Lin", text: "Only three people have keys: the guard, the director and the cleaner.", translation: "Ключи есть только у троих: охранника, директора и уборщицы." },
          { speaker: "Okafor", text: "The director can't have taken it. She was on a plane to Tokyo last night.", translation: "Директор не могла её взять: вчера ночью она летела в Токио." },
          { speaker: "Lin", text: "And the cleaner?", translation: "А уборщица?" },
          { speaker: "Okafor", text: "She might have done it, but she has no motive. She's worked here for twenty years.", translation: "Могла бы, но у неё нет мотива. Она работает здесь двадцать лет." },
          { speaker: "Lin", text: "So it must have been the guard.", translation: "Значит, это наверняка охранник." },
          { speaker: "Okafor", text: "Not so fast. Look at the dust on the wall. The painting must have been moved long before midnight.", translation: "Не торопись. Посмотри на пыль на стене. Картину, должно быть, сняли задолго до полуночи." },
          { speaker: "Lin", text: "Then the guard might have been lying about the time.", translation: "Тогда охранник, возможно, соврал насчёт времени." },
          { speaker: "Okafor", text: "Exactly. Let's check his alibi.", translation: "Именно. Проверим его алиби." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "The door wasn't damaged, so the burglar ___ a key.", options: ["must have used", "can't have used", "must use", "should have used"], answer: 0, explanation: "Дверь цела — логичный вывод: вор воспользовался ключом. must have + V3." },
        { id: "e2", type: "choice", prompt: "The jewelry ___ while the family was on vacation.", options: ["must have stolen", "must have been stolen", "must been stolen", "must be stealing"], answer: 1, explanation: "Украшения украли (их не сами украли): пассив must have been + V3." },
        { id: "e3", type: "gap", prompt: "His clothes were soaking wet. He ___ standing in the rain for a long time.", hint: "наверняка, длительная форма", answers: ["must have been"], explanation: "Уверенный вывод о длительном процессе: must have been + -ing." },
        { id: "e4", type: "gap", prompt: "The suspect ___ been at the crime scene — three witnesses saw him at a wedding that night.", hint: "не может быть", answers: ["can't have", "couldn't have"], explanation: "У подозреваемого есть свидетели — значит, быть там он не мог: can't / couldn't have." },
        { id: "e5", type: "gap", prompt: "Nobody knows who wrote the note. It ___ been written by anyone in the office.", hint: "могло", answers: ["could have", "might have", "may have"], explanation: "Возможность без уверенности: could / might / may have been + V3." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Окно, должно быть, разбили снаружи».", answer: "The window must have been broken from outside.", distractors: ["has", "being"] },
        { id: "e7", type: "match", prompt: "Match the words with their definitions.", pairs: [["alibi", "proof that you were somewhere else when a crime happened"], ["witness", "a person who saw what happened"], ["motive", "a reason for doing something, especially a crime"], ["clue", "a piece of information that helps solve a mystery"], ["suspect", "a person the police think may be guilty"]] },
        { id: "e8", type: "listen", audio: "The thief can't have climbed through the window. It's far too small, even for a child.", prompt: "Почему вор не мог залезть через окно?", options: ["Окно было закрыто", "Окно слишком маленькое", "Под окном стояла охрана", "Окно на высоком этаже"], answer: 1 },
        { id: "e9", type: "dictation", audio: "The money must have been taken last night." },
        { id: "e10", type: "speak", phrase: "She can't have been at home that evening.", translation: "Не может быть, чтобы она была дома в тот вечер." },
        {
          id: "e11", type: "reading", title: "The Missing Ring",
          passage: "On the morning of her sixtieth birthday party, Mrs. Ellwood discovered that her diamond ring had disappeared from her bedroom. She had taken it off the night before and left it on the dressing table, next to an open window.\n\nThe local detective, Ines Barros, arrived within an hour. Four people had stayed in the house that night: Mrs. Ellwood's son Peter, his wife Grace, the cook, and a young gardener who slept in a room above the garage.\n\nBarros noticed several things. The bedroom door had been locked from the inside all night, so nobody could have used it. There were no footprints in the soft earth under the window, which meant the thief couldn't have used a ladder. Peter had a strong motive — he owed a lot of money — but he had spent the night in the hospital with a broken arm.\n\nThen Barros saw a large black-and-white bird sitting on the garage roof with something shiny in its beak. 'Your thief must have come through the window,' she said with a smile, 'but he didn't need a ladder. He has wings.'\n\nThe gardener climbed onto the roof and found the bird's nest. Inside were a teaspoon, three buttons, some foil — and a diamond ring.",
          questions: [
            { prompt: "Why couldn't the thief have used the door?", options: ["It was guarded.", "It was locked from the inside.", "It was too noisy.", "It had just been painted."], answer: 1 },
            { prompt: "Why wasn't Peter the thief?", options: ["He had no motive.", "He spent the night in the hospital.", "He was abroad.", "He was asleep in the garage."], answer: 1 },
            { prompt: "Who took the ring?", options: ["The gardener", "The cook", "A bird", "Grace"], answer: 2 }
          ]
        },
        { id: "e12", type: "choice", prompt: "The neighbor's dog didn't bark during the robbery, although it barks at every stranger. What is the most logical conclusion?", options: ["The thief must have been someone the dog knew.", "The thief can't have been inside the house.", "The dog must have been barking all night.", "The thief should have been a stranger."], answer: 0, explanation: "Собака лает на чужих, а тут молчала — значит, вора она знала: must have been." },
        { id: "e13", type: "listen", audio: "Judging by the half-eaten dinner on the table, they must have left in a hurry.", prompt: "What does the speaker think?", options: ["They weren't hungry.", "They left very quickly.", "They are still eating.", "The dinner was terrible."], answer: 1 }
      ],
      summary: [
        "В рассуждениях: can't have — отбросить, must have — уверенный вывод, might / could have — вариант.",
        "Пассив: must have been + V3 (The car must have been stolen).",
        "Процесс: must have been + -ing (He must have been waiting).",
        "Judging by… — судя по…; удобное начало для вывода."
      ]
    }
  ]
};

export default unit;
