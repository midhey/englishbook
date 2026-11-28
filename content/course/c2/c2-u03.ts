import type { Unit } from '../../schema';

const unit: Unit = {
  id: "c2-u3",
  title: "Idiomatic English. Живой идиоматичный английский",
  description: "Учимся уместно пользоваться идиомами, различать тонкие значения фразовых глаголов и устойчивые пары вроде by and large.",
  lessons: [
    {
      id: "c2-u3-l1",
      title: "Idioms in context",
      topic: "Idioms",
      grammarRef: "idioms",
      theory: "**Идиома** — устойчивое выражение, смысл которого не складывается из значений слов: to let the cat out of the bag — не «выпустить кошку из мешка», а «проболтаться». На C2 важно не только понимать идиомы, но и чувствовать, когда они уместны.\n\n**Как устроены идиомы:**\n- **Слова фиксированы.** Нельзя сказать ~~the elephant in the kitchen~~ или ~~hit the nail on the finger~~. Заменишь слово — получится не находка, а ошибка или невольная шутка.\n- **Глагол изменяется:** She cut corners / has been cutting corners. Местоимения тоже подстраиваются: bite off more than you / they can chew.\n- **У многих идиом есть русские аналоги, но с другими образами:** a piece of cake — «проще простого»; when pigs fly — «когда рак на горе свистнет». Дословный перевод русской поговорки обычно не работает.\n\n**Когда уместно:**\n- В разговоре, неформальной переписке, публицистике — да.\n- В академическом тексте, официальном письме — скорее нет.\n- Не перегружай речь: одна точная идиома лучше пяти подряд, иначе звучит как пародия на учебник.\n\n**Типичная ошибка русскоговорящих** — учить устаревшие выражения из старых пособий (it's raining cats and dogs всерьёз почти не говорят) и вставлять их где попало. Учи идиомы, которые реально слышишь в фильмах, подкастах и новостях, вместе с ситуацией, в которой они звучат.",
      examples: [
        ["Let's not ignore the elephant in the room: we're over budget.", "Не будем делать вид, что не замечаем главного: мы вышли за бюджет."],
        ["Losing that job turned out to be a blessing in disguise.", "Потеря той работы оказалась к лучшему."],
        ["I think I've bitten off more than I can chew this semester.", "Кажется, в этом семестре я взвалил на себя слишком много."],
        ["You've hit the nail on the head.", "Ты попал в точку."],
        ["These complaints are just the tip of the iceberg.", "Эти жалобы — лишь верхушка айсберга."],
        ["The final version was a far cry from the original idea.", "Окончательный вариант был совсем не похож на исходную идею."]
      ],
      vocab: [
        { word: "the elephant in the room", ipa: "/ði ˈelɪfənt ɪn ðə ˈruːm/", translation: "очевидная проблема, о которой все молчат", example: "Nobody mentioned the layoffs, the elephant in the room." },
        { word: "to cut corners", ipa: "/tə ˌkʌt ˈkɔːrnərz/", translation: "халтурить, экономить на качестве", example: "The builders cut corners, and now the roof leaks." },
        { word: "a blessing in disguise", ipa: "/ə ˈblesɪŋ ɪn dɪsˈɡaɪz/", translation: "не было бы счастья, да несчастье помогло", example: "Missing the train was a blessing in disguise: I met my future business partner at the station." },
        { word: "to bite off more than you can chew", ipa: "/tə ˌbaɪt ˈɔːf ˈmɔːr ðən ju kən ˈtʃuː/", translation: "взвалить на себя слишком много", example: "With three jobs and a newborn, he'd bitten off more than he could chew." },
        { word: "to get the ball rolling", ipa: "/tə ˌɡet ðə ˈbɔːl ˈroʊlɪŋ/", translation: "дать старт, сдвинуть дело с места", example: "Let me get the ball rolling with a quick update." },
        { word: "to be on thin ice", ipa: "/tə bi ɑːn ˌθɪn ˈaɪs/", translation: "ходить по тонкому льду", example: "After two warnings, he's on thin ice with his boss." },
        { word: "back to the drawing board", ipa: "/ˌbæk tə ðə ˈdrɔːɪŋ ˌbɔːrd/", translation: "начинать всё заново", example: "The client hated the design, so it's back to the drawing board." },
        { word: "to hit the nail on the head", ipa: "/tə ˌhɪt ðə ˈneɪl ɑːn ðə ˈhed/", translation: "попасть в точку", example: "Your comment about the deadline hit the nail on the head." },
        { word: "the tip of the iceberg", ipa: "/ðə ˈtɪp əv ði ˈaɪsbɜːrɡ/", translation: "верхушка айсберга", example: "The reported cases are only the tip of the iceberg." },
        { word: "to let the cat out of the bag", ipa: "/tə ˌlet ðə ˈkæt aʊt əv ðə ˈbæɡ/", translation: "проболтаться, выдать секрет", example: "Who let the cat out of the bag about the surprise party?" },
        { word: "a far cry from", ipa: "/ə ˌfɑːr ˈkraɪ frəm/", translation: "совсем не то, что; далеко от", example: "The hotel was a far cry from the photos online." },
        { word: "to call it a day", ipa: "/tə ˌkɔːl ɪt ə ˈdeɪ/", translation: "закончить на сегодня", example: "We've done enough; let's call it a day." },
        { word: "when pigs fly", ipa: "/wen ˈpɪɡz ˈflaɪ/", translation: "когда рак на горе свистнет", example: "He'll apologize when pigs fly." }
      ],
      dialogue: {
        title: "Back to the drawing board",
        context: "Сооснователи стартапа Зои и Ибрагим обсуждают, что делать с приложением.",
        lines: [
          { speaker: "Zoe", text: "OK, let's get the ball rolling. Where are we with the app?", translation: "Ладно, давай начнём. Что у нас с приложением?" },
          { speaker: "Ibrahim", text: "Honestly? Behind schedule. And there's the elephant in the room we need to talk about.", translation: "Честно? Отстаём от графика. И есть проблема, которую все обходят молчанием, а обсудить её надо." },
          { speaker: "Zoe", text: "The budget.", translation: "Бюджет." },
          { speaker: "Ibrahim", text: "The budget. The overspending you saw last month was just the tip of the iceberg.", translation: "Бюджет. Перерасход, который ты видела в прошлом месяце, — лишь верхушка айсберга." },
          { speaker: "Zoe", text: "Can we cut a few corners on testing?", translation: "Может, немного сэкономим на тестировании?" },
          { speaker: "Ibrahim", text: "That's how we ended up here. We cut corners, the bugs piled up, and the investors noticed.", translation: "Так мы сюда и попали. Халтурили, баги накопились, и инвесторы это заметили." },
          { speaker: "Zoe", text: "So we're on thin ice with them.", translation: "Значит, с ними мы ходим по тонкому льду." },
          { speaker: "Ibrahim", text: "Very. I think we bit off more than we could chew with three platforms at once.", translation: "Ещё как. По-моему, мы замахнулись на слишком многое, взявшись сразу за три платформы." },
          { speaker: "Zoe", text: "Then it's back to the drawing board. One platform, done properly.", translation: "Тогда начинаем заново. Одна платформа, но сделанная как следует." },
          { speaker: "Ibrahim", text: "You've hit the nail on the head. Dropping the other two might even be a blessing in disguise.", translation: "В точку. Отказ от двух других, может, даже окажется к лучшему." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "My flight was canceled, but I met my future wife at the airport hotel. It was ___.",
          options: ["a blessing in disguise", "the tip of the iceberg", "the elephant in the room", "back to the drawing board"],
          answer: 0,
          explanation: "Неприятность, которая обернулась удачей, — a blessing in disguise."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which idiom is used correctly?",
          options: ["She hit the nail on the finger.", "He let the dog out of the bag.", "We called it a day at six.", "They cut angles to save money."],
          answer: 2,
          explanation: "В идиомах слова фиксированы: hit the nail on the head, let the cat out of the bag, cut corners."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Where would «You've hit the nail on the head» sound most natural?",
          options: ["In a conversation with a friend", "In a scientific article", "In a legal contract", "In an official government report"],
          answer: 0,
          explanation: "Идиомы — черта разговорного и публицистического стиля, а не официального."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "It's after nine and we're all exhausted. Let's call it a ___.",
          answers: ["day", "night"],
          explanation: "Call it a day (или вечером — call it a night) = закончить на сегодня."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "He promised to keep it secret, but he let the cat out of the ___.",
          answers: ["bag"],
          explanation: "Let the cat out of the bag = проболтаться."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "If you keep missing deadlines, you'll be on thin ___ with the boss.",
          answers: ["ice"],
          explanation: "Be on thin ice = ходить по тонкому льду."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Придётся начинать всё заново».",
          answer: "We have to go back to the drawing board.",
          distractors: ["table"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери: «Эти проблемы — лишь верхушка айсберга».",
          answer: "These problems are just the tip of the iceberg.",
          distractors: ["top"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь идиому со значением.",
          pairs: [
            ["cut corners", "халтурить ради экономии"],
            ["get the ball rolling", "сдвинуть дело с места"],
            ["a far cry from", "совсем не похоже на"],
            ["let the cat out of the bag", "проболтаться"],
            ["the elephant in the room", "проблема, которую все обходят молчанием"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "I took on two extra projects, signed up for a marathon and started learning the cello. All in the same month. I think I've bitten off more than I can chew.",
          prompt: "What is the speaker's problem?",
          options: ["Too many commitments at once", "Having nothing to do", "Losing a job", "A sports injury"],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "Let's not cut corners on something this important."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "We need to talk about the elephant in the room.",
          translation: "Нам нужно обсудить проблему, о которой все молчат."
        },
        {
          id: "e13",
          type: "reading",
          title: "The idiom trap",
          passage: "Every language learner eventually discovers idioms and falls in love with them. They seem like a shortcut to sounding native: learn \"a piece of cake\" and \"break a leg\", sprinkle them through your speech, and the job is done. Unfortunately, reality is a far cry from that.\n\nThe first problem is accuracy. Idioms are fixed, and a single wrong word ruins them. An engineer I once worked with told a meeting that our missed deadline was \"just the tip of the ice cube.\" Everyone understood him, and everyone remembered it, for the wrong reasons.\n\nThe second problem is frequency. Many idioms that textbooks love are rarely used by real speakers. Hardly anyone says it is raining cats and dogs unless they are joking. Meanwhile, the expressions people actually use every day, such as \"call it a day\", \"get the ball rolling\" or \"on the same page\", are so ordinary that learners hardly notice them.\n\nThe third problem is register. An idiom that sounds warm in a café sounds odd in a report. Telling a client that their complaint \"hit the nail on the head\" may be meant as praise, but it can come across as overly familiar.\n\nNone of this means you should avoid idioms. It means you should collect them the way native speakers do: from real conversations, with the situation attached. One idiom used naturally will impress far more than ten used by force.",
          questions: [
            {
              prompt: "What mistake did the engineer make?",
              options: ["He changed one word of a fixed idiom", "He used an idiom in the wrong language", "He used too many idioms", "He refused to use idioms"],
              answer: 0
            },
            {
              prompt: "According to the author, why don't learners notice the most common idioms?",
              options: ["They are too difficult", "They are so ordinary that they don't stand out", "They are used only by older people", "Textbooks explain them too often"],
              answer: 1
            },
            {
              prompt: "What does the author recommend?",
              options: ["Avoiding idioms completely", "Learning idioms together with their real context", "Memorizing long lists from textbooks", "Using idioms mainly in reports"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Слова в идиоме фиксированы: the elephant in the room, а не in the kitchen; меняется только форма глагола.",
        "Русские поговорки дословно не переводятся: «когда рак на горе свистнет» = when pigs fly.",
        "Идиомы уместны в разговоре и публицистике, но не в официальных и академических текстах.",
        "Учи живые, частые идиомы вместе с ситуацией и не перегружай ими речь."
      ]
    },
    {
      id: "c2-u3-l2",
      title: "Phrasal verbs: subtle meanings",
      topic: "Phrasal verbs",
      grammarRef: "phrasal-verbs",
      theory: "Фразовые глаголы вроде give up или look after ты знаешь давно. На C2 сложность в другом: у одного глагола бывает три-пять значений, и нужное определяется контекстом, а иногда и структурой.\n\n**Один глагол — несколько смыслов:**\n- **come across:** наткнуться (I came across an old photo) / производить впечатление (He comes across as shy).\n- **put off:** откладывать (put off a decision) / отталкивать, отбивать желание (The smell put me off).\n- **make out:** разобрать, различить (I couldn't make out the sign) / утверждать, изображать (He made out that he was ill).\n- **pick up:** забрать / нахвататься, выучить без усилий (I picked up some Spanish) / оживиться (Sales picked up in May).\n- **take in:** осознать (It was a lot to take in) / обмануть (Don't be taken in by the ads).\n- **turn out:** оказаться (It turned out that…) / прийти, собраться (Thousands turned out to vote).\n\n**Частицы несут смысл:** up — завершение (use up, eat up), out — до конца или наружу (sort out, wear out), off — прекращение, удаление (wear off, call off), down — уменьшение (play down, calm down).\n\n**Тонкие пары и значения:** play down (преуменьшать) — play up (раздувать); gloss over (обойти вниманием, замять); fall through (сорваться — о планах); come around (передумать, согласиться).\n\n**Порядок слов:** у разделяемых глаголов местоимение ставится внутрь: put it off, а не ~~put off it~~. Неразделяемые (come across, look after) так не делятся: I came across it.\n\n**Типичная ошибка** — помнить только первое значение. Если перевод звучит странно, скорее всего, тебе нужно другое значение того же глагола.",
      examples: [
        ["I came across your article while looking for something else.", "Я наткнулся на твою статью, когда искал совсем другое."],
        ["She comes across as cold, but she's actually very shy.", "Она кажется холодной, но на самом деле очень застенчива."],
        ["The long line put me off.", "Длинная очередь отбила у меня всё желание."],
        ["I could barely make out the words on the old sign.", "Я с трудом разобрал слова на старой вывеске."],
        ["The minister tried to play down the scandal.", "Министр пытался преуменьшить масштаб скандала."],
        ["Our plans for the trip fell through at the last minute.", "Наши планы на поездку сорвались в последний момент."],
        ["It turned out that the letter had never been sent.", "Оказалось, что письмо так и не отправили."]
      ],
      vocab: [
        { word: "to come across", ipa: "/tə ˌkʌm əˈkrɔːs/", translation: "наткнуться; производить впечатление", example: "He comes across as confident, but he's quite nervous." },
        { word: "to put off", ipa: "/tə ˌpʊt ˈɔːf/", translation: "откладывать; отталкивать, отбивать желание", example: "Don't let the price put you off." },
        { word: "to make out", ipa: "/tə ˌmeɪk ˈaʊt/", translation: "разобрать, различить; изображать, утверждать", example: "He made out that he'd never heard of us." },
        { word: "to take in", ipa: "/tə ˌteɪk ˈɪn/", translation: "осознать, усвоить; обмануть", example: "Thousands of people were taken in by the fake website." },
        { word: "to turn out", ipa: "/tə ˌtɜːrn ˈaʊt/", translation: "оказаться; прийти, собраться (о людях)", example: "Hardly anyone turned out for the meeting." },
        { word: "to play down", ipa: "/tə ˌpleɪ ˈdaʊn/", translation: "преуменьшать значение", example: "The company played down the risks." },
        { word: "to gloss over", ipa: "/tə ˌɡlɔːs ˈoʊvər/", translation: "обойти вниманием, замять", example: "The report glosses over the most serious problems." },
        { word: "to fall through", ipa: "/tə ˌfɔːl ˈθruː/", translation: "сорваться (о планах, сделке)", example: "The sale fell through when the buyer lost his job." },
        { word: "to come around", ipa: "/tə ˌkʌm əˈraʊnd/", translation: "передумать, согласиться в итоге", example: "Dad hated the idea at first, but he came around." },
        { word: "to pick up", ipa: "/tə ˌpɪk ˈʌp/", translation: "нахвататься, выучить без усилий; оживиться", example: "She picked up Italian while working in Rome." },
        { word: "to sort out", ipa: "/tə ˌsɔːrt ˈaʊt/", translation: "уладить, разобраться", example: "We need to sort out this misunderstanding." },
        { word: "to wear off", ipa: "/tə ˌwer ˈɔːf/", translation: "пройти, ослабнуть (об эффекте, чувстве)", example: "The novelty soon wore off." },
        { word: "to talk someone into", ipa: "/tə ˌtɔːk ˌsʌmwʌn ˈɪntuː/", translation: "уговорить кого-то", example: "My sister talked me into running a half marathon." }
      ],
      dialogue: {
        title: "The house with the damp basement",
        context: "Прия расспрашивает друга Джоэла о доме, который он смотрел с женой.",
        lines: [
          { speaker: "Priya", text: "So how did the house viewing go?", translation: "Ну как прошёл просмотр дома?" },
          { speaker: "Joel", text: "Not great. The agent kept playing down the damp in the basement.", translation: "Не очень. Агент всё время преуменьшал сырость в подвале." },
          { speaker: "Priya", text: "Typical. Did you take in the rest of the place, at least?", translation: "Классика. А остальной дом ты хоть успел рассмотреть?" },
          { speaker: "Joel", text: "Hard to. The smell put me off as soon as we walked in.", translation: "Трудно было. Запах отбил всё желание, едва мы вошли." },
          { speaker: "Priya", text: "So the deal's fallen through?", translation: "Значит, сделка сорвалась?" },
          { speaker: "Joel", text: "Not yet. Anya loves the garden, and she's trying to talk me into it.", translation: "Пока нет. Ане очень нравится сад, и она пытается меня уговорить." },
          { speaker: "Priya", text: "Will you come around, do you think?", translation: "Как думаешь, согласишься в итоге?" },
          { speaker: "Joel", text: "Maybe, if they sort out the basement first.", translation: "Может быть, если они сначала разберутся с подвалом." },
          { speaker: "Priya", text: "Just don't be taken in by a fresh coat of paint.", translation: "Только не дай себя обмануть свежей покраской." },
          { speaker: "Joel", text: "Don't worry. The excitement of house hunting wore off weeks ago.", translation: "Не волнуйся. Азарт поиска жилья у меня прошёл ещё несколько недель назад." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "He makes ___ that he's an expert, but he actually knows very little.",
          options: ["out", "up", "off", "over"],
          answer: 0,
          explanation: "Make out that… = изображать, утверждать (обычно неправду)."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "In which sentence does «turn out» mean «прийти, собраться»?",
          options: ["It turned out that she was right.", "Over ten thousand people turned out for the march.", "The cake turned out perfectly.", "It turned out to be a mistake."],
          answer: 1,
          explanation: "Turn out for an event = прийти на мероприятие; в остальных — «оказаться, получиться»."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: ["I'll put off it until Monday.", "I'll put it off until Monday.", "I'll off put it until Monday."],
          answer: 1,
          explanation: "Put off — разделяемый глагол: местоимение ставится между глаголом и частицей."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "The painkillers are starting to wear ___, so my back hurts again.",
          answers: ["off"],
          explanation: "Wear off = перестать действовать."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "Our plans to open a second café fell ___ when the bank refused the loan.",
          answers: ["through"],
          explanation: "Fall through = сорваться (о планах)."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "At first she hated the idea, but eventually she came ___.",
          answers: ["around", "round"],
          hint: "«согласилась в итоге»",
          explanation: "Come around (брит. come round) = изменить мнение, согласиться."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Она производит впечатление довольно застенчивой».",
          answer: "She comes across as quite shy.",
          distractors: ["over"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери: «Не дай рекламе себя обмануть».",
          answer: "Don't be taken in by the ads.",
          distractors: ["on"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь фразовый глагол в контексте с его значением.",
          pairs: [
            ["I came across an old diary.", "случайно нашёл"],
            ["The smell put me off.", "отбил желание"],
            ["I couldn't make out his handwriting.", "разобрать"],
            ["He tried to gloss over the mistake.", "замять"],
            ["Sales picked up in spring.", "пошли в гору"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "We were supposed to sign the contract on Friday, but the buyer pulled out at the last minute, so the whole deal fell through.",
          prompt: "What happened to the deal?",
          options: ["It didn't happen", "It was signed on Friday", "It was postponed until next week", "It was renegotiated"],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "It was a lot of information to take in."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "Don't let one bad review put you off.",
          translation: "Не позволяй одному плохому отзыву тебя отпугнуть."
        },
        {
          id: "e13",
          type: "reading",
          title: "Turning out to be what?",
          passage: "Tomasz had been in Toronto for six months when two phrasal verbs nearly ruined an evening for him. His colleague Bea had invited the whole team to a barbecue, and halfway through she raised a glass: \"Thank you all for turning out tonight!\"\n\nTomasz, who had picked up most of his English from technical manuals, knew only one meaning of \"turn out\": to prove to be. Turning out to be what, he wondered. Later, a neighbor of Bea's described him as someone who \"comes across as a bit serious,\" and Tomasz decided that the whole party had been quietly judging him.\n\nIt took a lunch with Bea the following week to sort things out. She explained that \"turn out\" can simply mean \"come to an event,\" and that \"comes across as\" describes a first impression, not a verdict on someone's character. Tomasz was relieved, but also slightly embarrassed that he had blown the whole thing out of proportion.\n\nThe experience changed the way he studies. Now, whenever a phrasal verb seems to make no sense, he assumes it has a second or third meaning he has not met yet. Usually, it turns out he is right.",
          questions: [
            {
              prompt: "What did Bea mean by \"Thank you all for turning out\"?",
              options: ["Thank you for coming", "Thank you for proving yourselves", "Thank you for leaving early", "Thank you for cooking"],
              answer: 0
            },
            {
              prompt: "Where had Tomasz learned most of his English?",
              options: ["From movies", "From technical manuals", "From his colleagues", "At a language school"],
              answer: 1
            },
            {
              prompt: "What did Tomasz decide after the neighbor's comment?",
              options: ["That people at the party were judging him", "That he should leave Toronto", "That the neighbor wanted to be friends", "That Bea had organized the party for him"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "У фразового глагола часто несколько значений: come across = наткнуться / производить впечатление.",
        "Put off = откладывать / отталкивать; make out = разобрать / изображать; take in = осознать / обмануть.",
        "Частицы подсказывают смысл: off — прекращение, down — уменьшение; а fall through («сорваться») просто запомни целиком.",
        "Местоимение — внутрь разделяемого глагола: put it off, sort it out."
      ]
    },
    {
      id: "c2-u3-l3",
      title: "Binomials and fixed expressions",
      topic: "Binomials and fixed expressions",
      grammarRef: "collocations",
      theory: "**Биномы (binomials)** — устойчивые пары слов, обычно соединённые and или or: by and large, sick and tired, pros and cons. Главная их особенность — **фиксированный порядок**. Носитель скажет salt and pepper, black and white, ladies and gentlemen, а перестановка (~~pepper and salt~~) сразу режет слух, хотя смысл понятен.\n\n**Типы:**\n- **Синонимы для усиления:** sick and tired (сыт по горло), peace and quiet (тишина и покой), safe and sound (цел и невредим), first and foremost (прежде всего).\n- **Противоположности:** ups and downs (взлёты и падения), pros and cons (за и против), give and take (взаимные уступки), sooner or later (рано или поздно), more or less (более-менее).\n- **Повтор:** step by step, again and again, little by little.\n- **Рифма и созвучие:** wear and tear (износ), odds and ends (всякая всячина), part and parcel (неотъемлемая часть), few and far between (большая редкость).\n- **Непрозрачные:** by and large (в целом), touch and go (на волоске), cut and dried (решённый, однозначный).\n\n**Почему порядок именно такой?** Часто короткое слово идёт первым (salt and pepper, odds and ends) или более «близкое и важное» (here and there, now and then). Но надёжного правила нет — пары учат целиком, как одно слово.\n\n**Типичная ошибка русскоговорящих** — переводить русские пары дословно: «туда-сюда» — это back and forth, а не ~~there and here~~; «рано или поздно» — sooner or later, а не ~~early or late~~; «так или иначе» — one way or another.",
      examples: [
        ["By and large, the trip was a success.", "В целом поездка удалась."],
        ["I'm sick and tired of excuses.", "Я сыт по горло отговорками."],
        ["Let's weigh the pros and cons before we decide.", "Давай взвесим все за и против, прежде чем решать."],
        ["Every marriage needs a bit of give and take.", "В любом браке нужны взаимные уступки."],
        ["Good plumbers are few and far between around here.", "Хорошие сантехники у нас большая редкость."],
        ["It was touch and go whether we'd catch the last train.", "Успеем ли мы на последний поезд, висело на волоске."],
        ["The children came home safe and sound.", "Дети вернулись домой целыми и невредимыми."]
      ],
      vocab: [
        { word: "by and large", ipa: "/ˌbaɪ ən ˈlɑːrdʒ/", translation: "в целом, в общем и целом", example: "By and large, the reviews have been positive." },
        { word: "sick and tired", ipa: "/ˌsɪk ən ˈtaɪərd/", translation: "сыт по горло", example: "She's sick and tired of working weekends." },
        { word: "pros and cons", ipa: "/ˌproʊz ən ˈkɑːnz/", translation: "за и против", example: "We discussed the pros and cons of moving abroad." },
        { word: "trial and error", ipa: "/ˌtraɪəl ən ˈerər/", translation: "метод проб и ошибок", example: "I learned to bake bread by trial and error." },
        { word: "peace and quiet", ipa: "/ˌpiːs ən ˈkwaɪət/", translation: "тишина и покой", example: "I go to the library for some peace and quiet." },
        { word: "safe and sound", ipa: "/ˌseɪf ən ˈsaʊnd/", translation: "цел и невредим", example: "The missing hikers were found safe and sound." },
        { word: "odds and ends", ipa: "/ˌɑːdz ən ˈendz/", translation: "всякая всячина, мелочи", example: "The drawer was full of odds and ends." },
        { word: "wear and tear", ipa: "/ˌwer ən ˈter/", translation: "износ (естественный)", example: "The warranty doesn't cover normal wear and tear." },
        { word: "part and parcel", ipa: "/ˌpɑːrt ən ˈpɑːrsəl/", translation: "неотъемлемая часть", example: "Stress is part and parcel of the job." },
        { word: "few and far between", ipa: "/ˌfjuː ən ˌfɑːr bɪˈtwiːn/", translation: "большая редкость, наперечёт", example: "Quiet days in this office are few and far between." },
        { word: "touch and go", ipa: "/ˌtʌtʃ ən ˈɡoʊ/", translation: "на волоске, под большим вопросом", example: "It was touch and go, but the patient survived." },
        { word: "back and forth", ipa: "/ˌbæk ən ˈfɔːrθ/", translation: "туда-сюда, взад-вперёд", example: "He paced back and forth outside the room." },
        { word: "first and foremost", ipa: "/ˌfɜːrst ən ˈfɔːrmoʊst/", translation: "прежде всего", example: "First and foremost, thank you all for coming." }
      ],
      dialogue: {
        title: "Moving out",
        context: "Роза и Бен съезжают со съёмной квартиры и обсуждают осмотр хозяином.",
        lines: [
          { speaker: "Rosa", text: "So, how did the inspection go?", translation: "Ну, как прошёл осмотр?" },
          { speaker: "Ben", text: "By and large, fine. The landlord was happy with most of the apartment.", translation: "В целом нормально. Хозяин остался доволен почти всей квартирой." },
          { speaker: "Rosa", text: "Most of it?", translation: "Почти всей?" },
          { speaker: "Ben", text: "He mentioned the scratches on the kitchen floor. I told him that's normal wear and tear.", translation: "Он упомянул царапины на кухонном полу. Я сказал, что это обычный износ." },
          { speaker: "Rosa", text: "It is! We lived there for five years. That's part and parcel of renting.", translation: "Так и есть! Мы прожили там пять лет. Это неотъемлемая часть аренды." },
          { speaker: "Ben", text: "Eventually he agreed, but it was touch and go for a while. I thought we'd lose half the deposit.", translation: "В итоге он согласился, но какое-то время всё висело на волоске. Я думал, мы потеряем половину залога." },
          { speaker: "Rosa", text: "Honestly, I'm sick and tired of landlords. Next time, let's buy.", translation: "Честно, я сыта по горло арендодателями. В следующий раз давай купим." },
          { speaker: "Ben", text: "We'll weigh the pros and cons once we've unpacked. First and foremost, I need some peace and quiet.", translation: "Взвесим за и против, когда распакуемся. А прежде всего мне нужны тишина и покой." },
          { speaker: "Rosa", text: "Fair enough. What's in this last box, by the way?", translation: "Справедливо. Кстати, что в этой последней коробке?" },
          { speaker: "Ben", text: "Odds and ends. Cables, keys, a single sock.", translation: "Всякая всячина. Провода, ключи, один носок." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Which pair is in the correct order?",
          options: ["pepper and salt", "tear and wear", "ends and odds", "pros and cons"],
          answer: 3,
          explanation: "Порядок в биномах фиксирован: salt and pepper, wear and tear, odds and ends, pros and cons."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "«Рано или поздно» in English is…",
          options: ["early or late", "sooner or later", "later or sooner", "soon or late"],
          answer: 1,
          explanation: "Устойчивая пара — sooner or later; дословный перевод не работает."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "The operation was ___ for a while, but she's recovering well now.",
          options: ["touch and go", "cut and dried", "odds and ends", "give and take"],
          answer: 0,
          explanation: "Touch and go = исход был под большим вопросом."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "I'm sick and ___ of hearing the same excuses.",
          answers: ["tired"],
          explanation: "Sick and tired of… = сыт по горло."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "We found the right recipe by trial and ___.",
          answers: ["error"],
          explanation: "Trial and error = метод проб и ошибок."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "Reliable, affordable builders are few and far ___.",
          answers: ["between"],
          explanation: "Few and far between = большая редкость."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери: «Я сыт по горло ожиданием».",
          answer: "I'm sick and tired of waiting.",
          distractors: ["tiring"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери: «Нам нужно взвесить все за и против».",
          answer: "We need to weigh the pros and cons.",
          distractors: ["against"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь пары с переводом.",
          pairs: [
            ["safe and sound", "цел и невредим"],
            ["peace and quiet", "тишина и покой"],
            ["odds and ends", "всякая всячина"],
            ["wear and tear", "износ"],
            ["back and forth", "туда-сюда"],
            ["part and parcel", "неотъемлемая часть"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "The new office is a bit far from the station, and the coffee machine is terrible. But by and large, I'm happy with the move.",
          prompt: "How does the speaker feel about the move overall?",
          options: ["Generally positive", "Very negative", "Undecided", "Regretful"],
          answer: 0
        },
        {
          id: "e11",
          type: "dictation",
          audio: "The children came home safe and sound."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "First and foremost, we need some peace and quiet.",
          translation: "Прежде всего нам нужны тишина и покой."
        },
        {
          id: "e13",
          type: "reading",
          title: "Why salt comes before pepper",
          passage: "Ask an English speaker to say \"pepper and salt\" and they will probably hesitate, as if they had been asked to put their shoes on before their socks. Binomials, fixed pairs like salt and pepper, odds and ends or rock and roll, are among the most stable features of the language. Some have kept the same order for centuries.\n\nLinguists have tried to explain why. One tendency is that the shorter word comes first: salt has one syllable, pepper has two. Another concerns sound: in pairs that differ only in the vowel, the lighter \"i\" sound usually comes before the heavier \"a\" or \"o\", which is why we say ping-pong and tick-tock, never pong-ping.\n\nA third tendency reflects how speakers see the world: the nearer, more familiar or more important element is mentioned first. Hence here and there, now and then, and, rather tellingly, the traditional order of husband and wife.\n\nNone of these tendencies is a strict rule, and there are plenty of exceptions. By and large, learners cannot work out the correct order by logic. The pairs have to be learned whole, like single words.\n\nThe reward is worth the effort. Because binomials are so predictable, a native listener processes them almost instantly. Get one slightly wrong, such as \"tired and sick\" or \"cons and pros\", and the listener notices immediately, even if the meaning is perfectly clear.",
          questions: [
            {
              prompt: "Which tendency explains the order of \"salt and pepper\"?",
              options: ["The shorter word comes first", "The more important word comes first", "The word with an \"o\" sound comes first", "Alphabetical order"],
              answer: 0
            },
            {
              prompt: "What does the author say about the explanations for word order?",
              options: ["They are strict rules with no exceptions", "They are general tendencies, not strict rules", "They were invented by teachers", "They apply only to American English"],
              answer: 1
            },
            {
              prompt: "What happens if a speaker reverses a binomial?",
              options: ["The listener cannot understand it at all", "The listener notices, even though the meaning is clear", "Nobody notices", "It sounds more formal"],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Биномы — устойчивые пары с фиксированным порядком: salt and pepper, pros and cons, wear and tear.",
        "Многие пары непрозрачны: by and large = в целом, touch and go = на волоске.",
        "Русские пары не переводятся дословно: «рано или поздно» = sooner or later, «туда-сюда» = back and forth.",
        "Учи пару целиком, как одно слово: перестановка сразу режет слух."
      ]
    }
  ]
};

export default unit;
