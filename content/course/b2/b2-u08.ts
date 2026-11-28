import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u8",
  title: "Verb patterns. Модели управления глаголов",
  description: "Глаголы, которые меняют смысл с -ing и с to, конструкции want someone to, make и let, а также коллокации и фразовые глаголы.",
  lessons: [
    {
      id: "b2-u8-l1",
      title: "Remember to or remember -ing? Verbs that change meaning",
      topic: "remember / stop / try + -ing или to",
      grammarRef: "gerund-infinitive",
      theory: "Некоторые глаголы сочетаются и с **-ing**, и с **to + глагол**, но смысл при этом меняется.\n\n- **remember / forget + -ing** — помнить / забыть то, что уже было: I remember meeting her in Rome. — Я помню, как познакомился с ней в Риме. **remember / forget + to** — не забыть / забыть сделать то, что нужно: Remember to lock the door. — Не забудь запереть дверь.\n- **stop + -ing** — прекратить занятие: He stopped smoking. — Он бросил курить. **stop + to** — остановиться, чтобы сделать что-то другое: He stopped to smoke. — Он остановился покурить.\n- **try + -ing** — попробовать в качестве эксперимента (вдруг поможет): Try restarting the computer. **try + to** — пытаться, прилагать усилия, часто безуспешно: I tried to open the window, but it was stuck.\n- **go on + -ing** — продолжать то же самое; **go on + to** — перейти к следующему: After college she went on to study law.\n\nПодсказка: -ing обычно смотрит назад (это уже было или уже идёт), а to — вперёд (цель, то, что предстоит).\n\n**Типичная ошибка:** «Я остановился, чтобы купить кофе» — ~~I stopped buying coffee~~. Это значит «я перестал покупать кофе»! Правильно: I stopped to buy coffee. И наоборот: «Не забудь позвонить» — Don't forget to call, а не ~~Don't forget calling~~.",
      examples: [
        ["I'll never forget seeing the ocean for the first time.", "Никогда не забуду, как впервые увидел океан."],
        ["Did you remember to buy milk?", "Ты не забыл купить молоко?"],
        ["We stopped to look at the map.", "Мы остановились посмотреть на карту."],
        ["My dad stopped drinking coffee last year.", "Папа в прошлом году перестал пить кофе."],
        ["If you can't sleep, try reading a boring book.", "Если не можешь уснуть, попробуй почитать скучную книгу."],
        ["I tried to call you, but your phone was off.", "Я пытался тебе дозвониться, но телефон был выключен."],
        ["She started as a waitress and went on to become a famous chef.", "Она начинала официанткой, а потом стала знаменитым шеф-поваром."]
      ],
      vocab: [
        { word: "lock", ipa: "/lɑːk/", translation: "запирать (на ключ)", example: "Did you remember to lock the back door?" },
        { word: "switch off", ipa: "/swɪtʃ ˈɔːf/", translation: "выключить", example: "Remember to switch off the lights when you leave." },
        { word: "pull over", ipa: "/pʊl ˈoʊvər/", translation: "съехать к обочине и остановиться", example: "We pulled over to check the map." },
        { word: "stuck", ipa: "/stʌk/", translation: "застрявший, заклинивший", example: "The window is stuck — I can't open it." },
        { word: "restart", ipa: "/riːˈstɑːrt/", translation: "перезапустить", example: "Try restarting your phone." },
        { word: "unplug", ipa: "/ʌnˈplʌɡ/", translation: "выключить из розетки", example: "Have you tried unplugging the router?" },
        { word: "get rid of", ipa: "/ɡet ˈrɪd əv/", translation: "избавиться от", example: "I'm trying to get rid of my old furniture." },
        { word: "quit", ipa: "/kwɪt/", translation: "бросить (привычку, работу)", example: "She quit smoking ten years ago." },
        { word: "childhood", ipa: "/ˈtʃaɪldhʊd/", translation: "детство", example: "I remember my childhood as a happy time." },
        { word: "vivid", ipa: "/ˈvɪvɪd/", translation: "яркий, живой (о воспоминании, образе)", example: "I have a vivid memory of my first day at school." }
      ],
      dialogue: {
        title: "Did you lock the door?",
        context: "Ханна и Матео едут в отпуск на машине. Ханну беспокоит входная дверь.",
        lines: [
          { speaker: "Hannah", text: "Mateo, did you remember to lock the front door?", translation: "Матео, ты не забыл запереть входную дверь?" },
          { speaker: "Mateo", text: "I remember locking it… I think.", translation: "Помню, что запирал… вроде бы." },
          { speaker: "Hannah", text: "You think? Let's stop to call your sister — she has a key.", translation: "Вроде бы? Давай остановимся и позвоним твоей сестре: у неё есть ключ." },
          { speaker: "Mateo", text: "Okay, I'll pull over at the next gas station.", translation: "Хорошо, остановлюсь у ближайшей заправки." },
          { speaker: "Hannah", text: "And can you please stop checking your phone while you're driving?", translation: "И перестань, пожалуйста, смотреть в телефон за рулём." },
          { speaker: "Mateo", text: "Sorry. I was trying to find the route. The GPS keeps freezing.", translation: "Прости. Я пытался найти маршрут. Навигатор всё время зависает." },
          { speaker: "Hannah", text: "Try restarting it. That usually works.", translation: "Попробуй его перезапустить. Обычно помогает." },
          { speaker: "Mateo", text: "Good idea. And next time, remind me to check the door twice.", translation: "Хорошая мысль. И в следующий раз напомни мне проверить дверь дважды." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "I'm sure I locked the car. I remember ___ the button.", options: ["pressing", "to press", "press", "pressed"], answer: 0, explanation: "Помню то, что уже сделал: remember + -ing." },
        { id: "e2", type: "choice", prompt: "We were tired, so we stopped ___ a coffee at a roadside café.", options: ["having", "to have", "have", "had"], answer: 1, explanation: "Остановились, чтобы выпить кофе: stop + to." },
        { id: "e3", type: "gap", prompt: "Don't forget ___ your grandmother on her birthday.", hint: "call", answers: ["to call"], explanation: "Не забыть сделать то, что нужно: forget + to." },
        { id: "e4", type: "gap", prompt: "He stopped ___ when he was thirty and feels much healthier now.", hint: "smoke", answers: ["smoking"], explanation: "Прекратил занятие: stop + -ing." },
        { id: "e5", type: "gap", prompt: "I'll never forget ___ my first salary. I spent it all in one day!", hint: "get", answers: ["getting"], explanation: "Не забуду то, что было: forget + -ing." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Не забудь выключить свет».", answer: "Remember to switch off the lights.", distractors: ["switching"] },
        { id: "e7", type: "match", prompt: "Сопоставь предложения и переводы.", pairs: [["I stopped to talk to her.", "Я остановился, чтобы поговорить с ней."], ["I stopped talking to her.", "Я перестал с ней разговаривать."], ["I remember telling her.", "Я помню, что говорил ей."], ["Remember to tell her.", "Не забудь ей сказать."]] },
        { id: "e8", type: "listen", audio: "On the way home, Carla stopped to buy some flowers for her mother.", prompt: "Что сделала Карла?", options: ["Перестала покупать цветы", "Остановилась, чтобы купить цветы", "Забыла купить цветы", "Купила цветы себе"], answer: 1 },
        { id: "e9", type: "dictation", audio: "Did you remember to feed the cat?" },
        { id: "e10", type: "speak", phrase: "I'll never forget meeting you for the first time.", translation: "Никогда не забуду нашу первую встречу." },
        {
          id: "e11", type: "reading", title: "Back to Maple Street",
          passage: "Last month, after twenty-five years abroad, Daniel returned to the small town where he grew up. He had always remembered his childhood street as wide and full of trees, so he was surprised to find it narrow and quiet.\n\nHe stopped to look at the house where his family used to live. Someone had painted it blue, but he clearly remembered sitting on the front steps with his brother, eating ice cream and counting cars. He looked for the old apple tree in the garden, but it had been cut down.\n\nThen he walked to his old school. A woman was locking the gate, and Daniel stopped her to ask about Mrs. Novak, his favorite teacher. 'She retired years ago,' the woman said, 'but she still lives on the corner. Try knocking on her door — she loves visitors.'\n\nDaniel almost didn't go. He was afraid Mrs. Novak wouldn't remember teaching him. But when she opened the door, she looked at him for a moment and smiled. 'Danny,' she said. 'You never remembered to bring your homework.'",
          questions: [
            { prompt: "What did Daniel remember about the house?", options: ["Painting it blue", "Sitting on the steps with his brother", "Planting an apple tree", "Selling ice cream"], answer: 1 },
            { prompt: "Why did the woman suggest knocking on Mrs. Novak's door?", options: ["Mrs. Novak loves visitors.", "Mrs. Novak was ill.", "The school was closed.", "Daniel had left his bag there."], answer: 0 },
            { prompt: "What does Mrs. Novak's last sentence show?", options: ["She had forgotten Daniel.", "She remembered Daniel well.", "She was angry with Daniel.", "She wanted him to do some homework."], answer: 1 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Which sentence describes an effort that failed?", options: ["I tried to move the sofa, but it was too heavy.", "I tried moving the sofa to the other wall, and the room looked bigger."], answer: 0, explanation: "try to — пытаться, прилагать усилия (не вышло). try -ing — попробовать как эксперимент (сделал и посмотрел, что получится)." },
        { id: "e13", type: "choice", prompt: "She started as a nurse and went on ___ a successful company.", options: ["to start", "starting", "start"], answer: 0, explanation: "go on + to — перейти к чему-то новому, следующему этапу." }
      ],
      summary: [
        "remember / forget + -ing — о том, что было; + to — о том, что нужно сделать.",
        "stop + -ing — перестать; stop + to — остановиться, чтобы…",
        "try + -ing — попробовать как способ; try + to — пытаться изо всех сил.",
        "-ing смотрит назад, to — вперёд."
      ]
    },
    {
      id: "b2-u8-l2",
      title: "She made me laugh: want someone to, make, let",
      topic: "want / ask / tell someone to, make, let",
      grammarRef: "gerund-infinitive",
      theory: "Когда мы хотим, чтобы **кто-то другой** что-то сделал, по-русски говорим «Я хочу, чтобы ты пришёл». В английском никакого «чтобы» нет: **want + человек + to + глагол**. I want you to come.\n\nТак же работают would like, ask, tell, expect, allow, advise, remind, encourage, persuade:\n\n- My parents want me to become a doctor. — Родители хотят, чтобы я стал врачом.\n- She asked us to wait outside. — Она попросила нас подождать снаружи.\n\n**make и let** — особые: после них глагол **без to**.\n\n- **make + человек + глагол** — заставлять или вызывать чувство: The teacher made us rewrite the essay. That movie made me cry.\n- **let + человек + глагол** — разрешать, позволять: My parents let me stay up late on Fridays.\n\nВ пассиве make снова получает to: We were made to wait for an hour. — Нас заставили ждать час. У let пассива нет — вместо него **be allowed to**: I wasn't allowed to go out. — Меня не отпускали гулять.\n\n**Типичная ошибка русскоговорящих:** ~~I want that you come~~ или ~~I want you come~~. Правильно: I want you to come. Ещё одна: ~~She made me to cry~~ — после make в активе to не ставится. И помни: allow требует to (allow me to go), а let — нет (let me go).",
      examples: [
        ["I want you to be honest with me.", "Я хочу, чтобы ты был со мной честен."],
        ["My boss asked me to stay late on Friday.", "Начальник попросил меня задержаться в пятницу."],
        ["Our coach makes us run five kilometers before every practice.", "Тренер заставляет нас пробегать пять километров перед каждой тренировкой."],
        ["Will your parents let you go to the festival?", "Родители отпустят тебя на фестиваль?"],
        ["That joke always makes me laugh.", "Эта шутка всегда меня смешит."],
        ["We were made to wear uniforms at school.", "В школе нас заставляли носить форму."],
        ["The doctor advised him to get more sleep.", "Врач посоветовал ему больше спать."]
      ],
      vocab: [
        { word: "allow", ipa: "/əˈlaʊ/", translation: "разрешать, позволять", example: "Dogs aren't allowed in the store." },
        { word: "encourage", ipa: "/ɪnˈkɜːrɪdʒ/", translation: "поощрять, поддерживать, вдохновлять", example: "My teacher encouraged me to enter the competition." },
        { word: "persuade", ipa: "/pərˈsweɪd/", translation: "убедить, уговорить", example: "I persuaded my brother to come with us." },
        { word: "force", ipa: "/fɔːrs/", translation: "заставлять, вынуждать", example: "The storm forced us to cancel the trip." },
        { word: "permission", ipa: "/pərˈmɪʃən/", translation: "разрешение", example: "You need your parents' permission to join the club." },
        { word: "strict", ipa: "/strɪkt/", translation: "строгий", example: "My grandmother was very strict about table manners." },
        { word: "curfew", ipa: "/ˈkɜːrfjuː/", translation: "время, к которому нужно быть дома; комендантский час", example: "My curfew on weekends is eleven." },
        { word: "chores", ipa: "/tʃɔːrz/", translation: "домашние обязанности, дела по дому", example: "The kids have to do their chores before dinner." },
        { word: "stay out", ipa: "/steɪ ˈaʊt/", translation: "гулять допоздна, не приходить домой", example: "My parents never let me stay out after ten." },
        { word: "expect", ipa: "/ɪkˈspekt/", translation: "ожидать, рассчитывать", example: "I expect you to be on time." }
      ],
      dialogue: {
        title: "Can I go to the party?",
        context: "Зои отпрашивается у мамы на вечеринку к подруге.",
        lines: [
          { speaker: "Zoe", text: "Mom, will you let me go to Lily's party on Saturday?", translation: "Мам, ты отпустишь меня на вечеринку к Лили в субботу?" },
          { speaker: "Mom", text: "That depends. I want you to finish your chores first.", translation: "Посмотрим. Сначала я хочу, чтобы ты сделала дела по дому." },
          { speaker: "Zoe", text: "I'll do them on Friday, I promise. Lily's parents asked everyone to arrive at seven.", translation: "Сделаю в пятницу, обещаю. Родители Лили попросили всех прийти к семи." },
          { speaker: "Mom", text: "And what time does it end?", translation: "А во сколько всё заканчивается?" },
          { speaker: "Zoe", text: "Around eleven. Can I stay until the end?", translation: "Около одиннадцати. Можно мне остаться до конца?" },
          { speaker: "Mom", text: "Your curfew is ten, remember? Dad will never let you stay out that late.", translation: "Тебе нужно быть дома к десяти, помнишь? Папа ни за что не разрешит тебе так задерживаться." },
          { speaker: "Zoe", text: "Please! You always make me leave before the fun part.", translation: "Ну пожалуйста! Вы всегда заставляете меня уходить до самого интересного." },
          { speaker: "Mom", text: "Okay, I'll try to persuade your father. But I expect you to text me when you get there.", translation: "Ладно, попробую уговорить папу. Но жду, что ты напишешь мне, когда доберёшься." },
          { speaker: "Zoe", text: "Deal! You're the best.", translation: "Договорились! Ты лучшая." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "My parents want me ___ medicine.", options: ["study", "to study", "studying", "that I study"], answer: 1, explanation: "want + человек + to + глагол." },
        { id: "e2", type: "choice", prompt: "The sad ending made everyone ___.", options: ["cry", "to cry", "crying", "cried"], answer: 0, explanation: "После make + человек глагол без to." },
        { id: "e3", type: "gap", prompt: "Our landlord doesn't ___ us keep pets in the apartment.", hint: "разрешать (после глагола нет to)", answers: ["let"], explanation: "let + человек + глагол без to. С allow было бы allow us to keep." },
        { id: "e4", type: "gap", prompt: "The teacher told the students ___ their phones away.", hint: "put", answers: ["to put"], explanation: "tell + человек + to + глагол." },
        { id: "e5", type: "gap", prompt: "When I was a child, I ___ to wear a uniform at school.", hint: "make, пассив, прошедшее время", answers: ["was made"], explanation: "Пассив от make: was made to + глагол." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Я хочу, чтобы ты позвонил мне сегодня вечером».", answer: "I want you to call me tonight.", distractors: ["that", "calling"] },
        { id: "e7", type: "match", prompt: "Сопоставь предложения и переводы.", pairs: [["Let me help you.", "Давай я тебе помогу."], ["Don't make me wait.", "Не заставляй меня ждать."], ["I'd like you to meet my sister.", "Познакомься, пожалуйста, с моей сестрой."], ["He persuaded me to apply.", "Он уговорил меня подать заявку."], ["She reminded me to bring my passport.", "Она напомнила мне взять паспорт."]] },
        { id: "e8", type: "listen", audio: "My manager wouldn't let me take the day off, so I asked my sister to pick up the kids.", prompt: "Кто заберёт детей?", options: ["Сам говорящий", "Его начальник", "Сестра говорящего", "Дети вернутся сами"], answer: 2 },
        { id: "e9", type: "dictation", audio: "She asked me to wait for her outside." },
        { id: "e10", type: "speak", phrase: "My parents never let me stay up late.", translation: "Родители никогда не разрешали мне ложиться поздно." },
        {
          id: "e11", type: "reading", title: "Two Kinds of Parents",
          passage: "Ayesha and Brendan both have fifteen-year-old children, but their rules could hardly be more different.\n\nAyesha describes herself as strict. Her son has a curfew of nine o'clock on school nights, and she makes him do his chores before he is allowed to play video games. 'I want him to understand that freedom comes with responsibility,' she explains. 'When he shows me that he can be trusted, I let him do more.' Last month, for example, she let him take the train to the city alone for the first time.\n\nBrendan prefers a relaxed approach. He lets his daughter decide when to go to bed and how to spend her pocket money. 'My parents made me ask permission for everything, and I just learned to lie to them,' he says. 'I'd like my daughter to make her own mistakes while I'm still around to help.'\n\nInterestingly, both teenagers seem fairly happy. Ayesha's son admits that the rules annoy him, but he says they have made him more organized. Brendan's daughter says she sometimes wishes her dad would tell her what to do. 'Having no rules is harder than it sounds,' she says. 'You have to persuade yourself to do your homework.'",
          questions: [
            { prompt: "What must Ayesha's son do before playing video games?", options: ["Finish his homework", "Do his chores", "Go to bed", "Call his father"], answer: 1 },
            { prompt: "Why does Brendan give his daughter so much freedom?", options: ["He is too busy to make rules.", "His own strict parents made him lie to them.", "His daughter asked for it.", "He wants her to leave home early."], answer: 1 },
            { prompt: "What does Brendan's daughter sometimes wish?", options: ["That she had a curfew", "That her dad would tell her what to do", "That she had more pocket money", "That she lived with Ayesha"], answer: 1 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Which sentence is correct?", options: ["I want that you help me.", "I want you help me.", "I want you to help me.", "I want to you help me."], answer: 2, explanation: "want + человек + to + глагол: I want you to help me." },
        { id: "e13", type: "gap", prompt: "I'm not ___ to use my phone at work.", hint: "allow", answers: ["allowed"], explanation: "be allowed to — «мне разрешено». У let пассива нет." }
      ],
      summary: [
        "want / ask / tell / expect + человек + to + глагол: I want you to come. Никакого that!",
        "make и let + человек + глагол без to: She made me laugh. Let me go.",
        "Пассив: was made to do; вместо пассива от let — be allowed to.",
        "allow требует to (allow me to go), let — нет (let me go)."
      ]
    },
    {
      id: "b2-u8-l3",
      title: "Make or do? Collocations and phrasal verbs",
      topic: "Коллокации и фразовые глаголы",
      grammarRef: "phrasal-verbs",
      theory: "**Коллокации** — слова, которые «дружат» друг с другом. Перевод слово в слово тут часто подводит: по-русски «принимать решение», а по-английски make a decision; «делать ошибку» — make a mistake, но «делать домашку» — do homework.\n\nОбщая логика такая:\n\n- **make** — создаём что-то, получаем результат: make a plan, make money, make progress, make an effort, make a phone call;\n- **do** — выполняем работу, задание, действие: do the dishes, do research, do someone a favor, do your best;\n- другие частые пары: **take** a break / a photo / responsibility; **pay** attention / a visit / a compliment; **have** a chat / fun / a look.\n\n**Фразовые глаголы** (глагол + частица) часто значат не то, что их части по отдельности: give up — бросить, сдаться; come up with — придумать; put off — откладывать; run out of — израсходовать.\n\n**Порядок слов:** если фразовый глагол разделяемый, местоимение ставится **между** глаголом и частицей: turn it down, а не ~~turn down it~~. С существительным можно и так, и так: turn down the offer / turn the offer down.\n\n**Типичная ошибка:** ~~I'm looking forward to see you~~. В look forward to частица to — это предлог, поэтому после неё нужен -ing: I'm looking forward to seeing you.",
      examples: [
        ["We need to make a decision by Friday.", "Нам нужно принять решение до пятницы."],
        ["Could you do me a favor?", "Можешь оказать мне услугу?"],
        ["Let's take a break and grab some coffee.", "Давай сделаем перерыв и выпьем кофе."],
        ["She came up with a brilliant idea for the project.", "Она придумала блестящую идею для проекта."],
        ["Stop putting it off and just call him.", "Хватит откладывать, просто позвони ему."],
        ["I'm really looking forward to meeting your family.", "Очень жду знакомства с твоей семьёй."],
        ["We've run out of milk again.", "У нас опять закончилось молоко."]
      ],
      vocab: [
        { word: "make progress", ipa: "/meɪk ˈprɑːɡres/", translation: "делать успехи, продвигаться", example: "You're making great progress with your English." },
        { word: "make an effort", ipa: "/meɪk ən ˈefərt/", translation: "постараться, приложить усилия", example: "He made an effort to be polite." },
        { word: "do someone a favor", ipa: "/duː ˈsʌmwʌn ə ˈfeɪvər/", translation: "сделать кому-то одолжение", example: "Could you do me a favor and feed my cat?" },
        { word: "take responsibility", ipa: "/teɪk rɪˌspɑːnsəˈbɪləti/", translation: "взять на себя ответственность", example: "The manager took responsibility for the mistake." },
        { word: "pay attention", ipa: "/peɪ əˈtenʃən/", translation: "обращать внимание", example: "Pay attention to the road!" },
        { word: "come up with", ipa: "/kʌm ˈʌp wɪð/", translation: "придумать", example: "We need to come up with a name for the band." },
        { word: "put off", ipa: "/pʊt ˈɔːf/", translation: "откладывать (на потом)", example: "Don't put off going to the dentist." },
        { word: "give up", ipa: "/ɡɪv ˈʌp/", translation: "сдаться, бросить", example: "Never give up on your dreams." },
        { word: "look forward to", ipa: "/lʊk ˈfɔːrwərd tuː/", translation: "ждать с нетерпением", example: "I'm looking forward to the holidays." },
        { word: "run out of", ipa: "/rʌn ˈaʊt əv/", translation: "израсходовать, остаться без", example: "We ran out of gas on the highway." },
        { word: "figure out", ipa: "/ˌfɪɡjər ˈaʊt/", translation: "разобраться, понять", example: "I can't figure out how this app works." },
        { word: "set up", ipa: "/set ˈʌp/", translation: "основать, организовать, наладить", example: "They set up their own company last year." }
      ],
      dialogue: {
        title: "Time to decide",
        context: "Друзья Рина и Кемаль давно мечтают запустить своё приложение.",
        lines: [
          { speaker: "Rina", text: "We've been talking about this app for months. It's time to make a decision.", translation: "Мы обсуждаем это приложение уже несколько месяцев. Пора принять решение." },
          { speaker: "Kemal", text: "I know. I keep putting it off because I'm scared.", translation: "Знаю. Я всё откладываю, потому что мне страшно." },
          { speaker: "Rina", text: "Me too. But we've already done a lot of research, and people seem to like the idea.", translation: "Мне тоже. Но мы уже много всего изучили, и людям идея вроде бы нравится." },
          { speaker: "Kemal", text: "True. Okay, let's set up the company. I'll take responsibility for the design.", translation: "Это правда. Ладно, давай откроем компанию. Я возьму на себя дизайн." },
          { speaker: "Rina", text: "Great. I'll figure out the finances. We can't afford to run out of money in the first year.", translation: "Отлично. Я разберусь с финансами. Нам нельзя остаться без денег в первый же год." },
          { speaker: "Kemal", text: "And we need a name. Can you come up with something catchy?", translation: "И нужно название. Придумаешь что-нибудь запоминающееся?" },
          { speaker: "Rina", text: "I'll try. Do me a favor, though: don't give up on me if the first ten are terrible.", translation: "Попробую. Только сделай одолжение: не ставь на мне крест, если первые десять будут ужасными." },
          { speaker: "Kemal", text: "Deal. You know, I'm actually looking forward to this.", translation: "Договорились. Знаешь, я даже жду этого с нетерпением." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "I always ___ the same mistake with articles.", options: ["do", "make", "take", "have"], answer: 1, explanation: "Коллокация: make a mistake." },
        { id: "e2", type: "choice", prompt: "Could you ___ me a favor and water my plants?", options: ["make", "do", "give", "take"], answer: 1, explanation: "Коллокация: do someone a favor." },
        { id: "e3", type: "gap", prompt: "Please ___ attention — this part will be on the test.", hint: "обрати внимание", answers: ["pay"], explanation: "Коллокация: pay attention." },
        { id: "e4", type: "gap", prompt: "We've run ___ of coffee. Can you buy some on your way home?", hint: "закончился", answers: ["out"], explanation: "run out of — израсходовать, остаться без." },
        { id: "e5", type: "gap", prompt: "I'm looking forward to ___ you next week.", hint: "see", answers: ["seeing"], explanation: "В look forward to частица to — предлог, после неё -ing." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Она придумала отличную идею».", answer: "She came up with a great idea.", distractors: ["on", "made"] },
        { id: "e7", type: "match", prompt: "Match the phrasal verbs with their meanings.", pairs: [["put off", "postpone"], ["give up", "stop trying"], ["come up with", "think of an idea"], ["figure out", "understand or solve"], ["set up", "start a business or organization"]] },
        { id: "e8", type: "listen", audio: "Sorry, I can't come tonight. I've put off my essay for too long, and it's due tomorrow.", prompt: "Почему говорящий не придёт?", options: ["Он заболел", "Ему нужно дописать эссе", "Он уже сдал эссе", "У него день рождения"], answer: 1 },
        { id: "e9", type: "dictation", audio: "Don't give up. You're making real progress." },
        { id: "e10", type: "speak", phrase: "I'm really looking forward to the weekend.", translation: "Очень жду выходных." },
        {
          id: "e11", type: "reading", title: "How I Finally Learned Spanish",
          passage: "For years, I kept putting off learning Spanish. I made plenty of plans and bought three textbooks, but I always gave up after a couple of weeks. Then, two years ago, I came up with a simple rule: ten minutes every day, no excuses.\n\nThe first thing I figured out was that I needed to pay attention to whole phrases, not single words. Instead of memorizing 'decision', I learned 'make a decision' — or rather 'tomar una decisión', because Spanish doesn't use 'make' here at all. That was a big lesson: collocations are different in every language, so you can't just translate them word for word.\n\nI also stopped being afraid of mistakes. I made hundreds of them, and my teacher, Carmen, was always kind. 'Mistakes mean you are making progress,' she told me. I set up a small group with two colleagues, and we started having lunch in Spanish every Thursday.\n\nDid I ever run out of motivation? Of course. Some weeks I did nothing more than listen to a podcast on the bus. But ten minutes is too short to feel like work, and that is exactly why it worked.\n\nThis summer I'm going to Mexico, and for the first time I'm not nervous. I'm really looking forward to it.",
          questions: [
            { prompt: "What was the writer's simple rule?", options: ["Study for two hours on weekends", "Study for ten minutes every day", "Buy a new textbook every month", "Learn only single words"], answer: 1 },
            { prompt: "What did the writer learn about collocations?", options: ["They are the same in every language.", "They can't simply be translated word for word.", "They are not important.", "Spanish has no collocations."], answer: 1 },
            { prompt: "How did the writer practice with colleagues?", options: ["They watched films together.", "They had lunch in Spanish.", "They went to Mexico together.", "They wrote letters to each other."], answer: 1 }
          ]
        },
        { id: "e12", type: "choice", prompt: "The salary was too low. Which sentence is correct?", options: ["So I turned down it.", "So I turned it down.", "So I down turned it.", "So I turned it off."], answer: 1, explanation: "Местоимение ставится между глаголом и частицей: turned it down. Turn off — выключить, здесь не подходит по смыслу." },
        { id: "e13", type: "gap", prompt: "Let's ___ a break — we've been working for three hours.", hint: "сделать перерыв", answers: ["take", "have"], explanation: "take a break (или have a break) — сделать перерыв." }
      ],
      summary: [
        "make — результат (make a decision, make progress); do — работа и задание (do homework, do a favor).",
        "Запоминай целые сочетания: pay attention, take a break, take responsibility.",
        "Местоимение — между глаголом и частицей: turn it down, put it off.",
        "look forward to + -ing: I'm looking forward to seeing you."
      ]
    }
  ]
};

export default unit;
