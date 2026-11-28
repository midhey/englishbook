import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a2-u5",
  title: "The future. Будущее",
  description: "Учимся говорить о планах, договорённостях и прогнозах, а ещё приглашать и вежливо отказываться.",
  lessons: [
    {
      id: "a2-u5-l1",
      title: "Going to or will?",
      topic: "be going to vs will",
      grammarRef: "future-forms",
      theory: "Будущее по-английски можно выразить по-разному. В этом уроке — две главные формы.\n\n**be going to + глагол** — план или намерение, которое ты принял **заранее**: I'm going to learn Spanish next year. — Я собираюсь учить испанский в следующем году. Ещё going to — прогноз, когда **есть видимые признаки**: Look at those clouds! It's going to rain.\n\n**will + глагол** — решение, которое рождается **прямо сейчас**, в момент разговора, а также обещание, предложение помощи и прогноз-мнение (часто после I think, probably, maybe):\n\n- The phone is ringing. — I'll answer it! (решил только что)\n- I'll call you tonight, I promise.\n- I think she'll like the present.\n\nОтрицания: I'm not going to… / I won't (= will not)…\n\nПо-русски и «я сделаю», и «я собираюсь сделать» часто звучат почти одинаково, поэтому спрашивай себя: **решение уже было или появилось сейчас?** Был план — going to; решил на ходу — will.\n\n**Типичные ошибки:** «I will to go», «I'm going to went». После will и going to глагол всегда в начальной форме: I will go, I'm going to go. И не теряй am / is / are: не «I going to», а **I'm going to**.",
      examples: [
        ["I'm going to start running in the mornings.", "Я собираюсь начать бегать по утрам."],
        ["Look at the sky! It's going to snow.", "Посмотри на небо! Сейчас пойдёт снег."],
        ["Your bag looks heavy. I'll help you.", "У тебя тяжёлая сумка. Давай помогу."],
        ["We're going to paint the kitchen this weekend.", "В эти выходные мы собираемся покрасить кухню."],
        ["I think Leo will be a great teacher.", "Думаю, из Лео выйдет отличный учитель."],
        ["I won't tell anyone, I promise.", "Я никому не скажу, обещаю."]
      ],
      vocab: [
        { word: "plan", ipa: "/plæn/", translation: "план; планировать", example: "What are your plans for the summer?" },
        { word: "decide", ipa: "/dɪˈsaɪd/", translation: "решать, решить", example: "I decided to learn Italian." },
        { word: "promise", ipa: "/ˈprɑːmɪs/", translation: "обещать; обещание", example: "I promise I'll be on time." },
        { word: "probably", ipa: "/ˈprɑːbəbli/", translation: "наверное, скорее всего", example: "It will probably be cold tomorrow." },
        { word: "future", ipa: "/ˈfjuːtʃər/", translation: "будущее", example: "Nobody knows the future." },
        { word: "next year", ipa: "/nekst jɪr/", translation: "в следующем году", example: "We're going to buy a car next year." },
        { word: "soon", ipa: "/suːn/", translation: "скоро", example: "Dinner will be ready soon." },
        { word: "save money", ipa: "/seɪv ˈmʌni/", translation: "копить деньги", example: "I'm going to save money for a new laptop." },
        { word: "learn to drive", ipa: "/lɜːrn tə draɪv/", translation: "научиться водить машину", example: "Mark is going to learn to drive this summer." },
        { word: "get a job", ipa: "/ɡet ə dʒɑːb/", translation: "устроиться на работу", example: "She's going to get a job at a bank." },
        { word: "New Year's resolution", ipa: "/nuː jɪrz ˌrezəˈluːʃən/", translation: "обещание себе на Новый год", example: "My New Year's resolution is to read more." },
        { word: "forecast", ipa: "/ˈfɔːrkæst/", translation: "прогноз", example: "The forecast says it's going to be sunny." }
      ],
      dialogue: {
        title: "Plans for next year",
        context: "Новогодняя вечеринка. Друзья Эмили и Рафаэль говорят о планах на год.",
        lines: [
          { speaker: "Emily", text: "So, Rafael, do you have any plans for next year?", translation: "Ну что, Рафаэль, есть планы на следующий год?" },
          { speaker: "Rafael", text: "Yes! I'm going to learn to drive. I'm tired of buses.", translation: "Да! Собираюсь научиться водить. Надоели автобусы." },
          { speaker: "Emily", text: "Great idea. And I'm going to save money for a trip to Japan.", translation: "Отличная идея. А я собираюсь копить на поездку в Японию." },
          { speaker: "Rafael", text: "Japan? Wow! Are you going to go alone?", translation: "В Японию? Ого! Поедешь одна?" },
          { speaker: "Emily", text: "Probably. Or maybe my sister will come with me.", translation: "Наверное. А может, со мной поедет сестра." },
          { speaker: "Rafael", text: "Oh, look, our glasses are empty. I'll get us some juice.", translation: "Ой, у нас пустые стаканы. Сейчас принесу нам сока." },
          { speaker: "Emily", text: "Thanks! And what's your New Year's resolution?", translation: "Спасибо! А какое у тебя обещание себе на Новый год?" },
          { speaker: "Rafael", text: "No more sweets. Well… I'll start on January the second!", translation: "Больше никакого сладкого. Ну… начну второго января!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "That bag looks heavy. ___ carry it for you.", options: ["I", "I'll", "I'm going"], answer: 1, explanation: "Предложение помощи, решение принято прямо сейчас — will (I'll)." },
        { id: "e2", type: "choice", prompt: "Look at those dark clouds! It ___ rain.", options: ["is going to", "going to", "will to"], answer: 0, explanation: "Прогноз по видимым признакам — is going to. Без is нельзя, а после will не бывает to." },
        { id: "e3", type: "gap", prompt: "Max ___ going to visit his grandparents in May.", answers: ["is"], hint: "глагол to be", explanation: "Max = he, поэтому is going to." },
        { id: "e4", type: "gap", prompt: "It's cold in here. — Wait, I ___ close the window.", answers: ["will", "'ll"], hint: "решение в момент речи", explanation: "Решил только что — will." },
        { id: "e5", type: "gap", prompt: "Don't worry, I ___ tell anyone. I promise.", answers: ["won't", "will not"], hint: "will + not", explanation: "Обещание — will; отрицание won't = will not." },
        { id: "e6", type: "order", prompt: "Собери вопрос.", answer: "Are you going to learn to drive?", distractors: ["will"] },
        { id: "e7", type: "order", prompt: "Собери предложение.", answer: "I will help you with your bags.", distractors: ["to"] },
        { id: "e8", type: "match", prompt: "Сопоставь слова и перевод.", pairs: [["promise", "обещать"], ["probably", "скорее всего"], ["soon", "скоро"], ["save money", "копить деньги"], ["forecast", "прогноз"]] },
        { id: "e9", type: "listen", audio: "Hi, Dad. It's Nina. Good news! I'm going to get a job at the bookshop on Park Street. I start next month, so I'll have money for my trip.", prompt: "What is Nina going to do?", options: ["Buy a car", "Work at a bookshop", "Move to Park Street", "Go on a trip next month"], answer: 1 },
        { id: "e10", type: "dictation", audio: "I think it will snow tonight." },
        { id: "e11", type: "speak", phrase: "I'm going to learn to drive next year.", translation: "В следующем году я собираюсь научиться водить." },
        { id: "e12", type: "choice", prompt: "I think Brazil ___ the game tonight.", options: ["wins", "will win", "is win"], answer: 1, explanation: "Прогноз-мнение после I think — will." },
        {
          id: "e13",
          type: "reading",
          title: "Summer plans",
          passage: "Lena, 24: This summer I'm going to finish my course and look for a job. I'm not going to travel because I want to save money. Maybe I'll visit my parents for a weekend.\n\nOmar, 31: My wife and I are going to paint our house. We bought everything last week. It's going to be hard work, but I think it will look great.\n\nDasha, 17: I'm going to learn to swim! My friends laugh at me because I can't swim. My cousin is a swimming coach, and she says she will help me. I think I'll be ready for the sea in August.",
          questions: [
            { prompt: "Why isn't Lena going to travel?", options: ["She doesn't like trips", "She wants to save money", "She is going to paint the house"], answer: 1 },
            { prompt: "What did Omar and his wife do last week?", options: ["They bought everything for the work", "They painted the house", "They went to the sea"], answer: 0 },
            { prompt: "Who is going to help Dasha?", options: ["Her friends", "Her coach at school", "Her cousin"], answer: 2 }
          ]
        }
      ],
      summary: [
        "be going to — план, принятый заранее, или прогноз по признакам: It's going to rain.",
        "will — решение в момент речи, обещание, предложение помощи, мнение: I'll help you. I think she'll win.",
        "После will и going to — глагол в начальной форме: will go, going to go.",
        "Не теряй am / is / are: I'm going to, she's going to."
      ]
    },
    {
      id: "a2-u5-l2",
      title: "I'm meeting Sofia at six",
      topic: "Present Continuous для договорённостей",
      grammarRef: "future-forms",
      theory: "Ты уже знаешь Present Continuous (am / is / are + -ing) для того, что происходит сейчас. Но та же форма говорит и о **будущем** — о том, что уже **договорено**: есть время, место, другие люди, билет или запись в календаре.\n\n- I'm meeting Sofia at six. — Я встречаюсь с Софией в шесть.\n- We're flying to Kazan on Friday. — В пятницу мы летим в Казань.\n- What are you doing tonight? — Что ты делаешь сегодня вечером?\n\nЗдесь русский помогает: мы тоже говорим «завтра я иду к врачу» в настоящем времени. В английском так же, только время — Continuous, и обычно нужно **слово о будущем** (tomorrow, on Monday, at six, next week), иначе фразу поймут как «прямо сейчас».\n\n**Чем отличается от going to?** going to — намерение, «собираюсь»: I'm going to call the dentist (ещё не звонил). Present Continuous — уже договорился: I'm seeing the dentist on Tuesday (запись есть). Часто подходят обе формы, но для встреч из календаря носители чаще выбирают Continuous.\n\n**Типичная ошибка:** «I meet Sofia tomorrow». Present Simple для личных планов не подходит — он для расписаний: The train leaves at 7:15. The film starts at eight. И не забывай am / is / are: не «I meeting», а **I'm meeting**.",
      examples: [
        ["I'm having lunch with my boss tomorrow.", "Завтра я обедаю с начальником."],
        ["Are you doing anything on Saturday?", "У тебя есть планы на субботу?"],
        ["My parents are coming to visit next weekend.", "В следующие выходные ко мне приезжают родители."],
        ["We aren't going out tonight — we're staying at home.", "Сегодня вечером мы никуда не идём, остаёмся дома."],
        ["Kevin is seeing the doctor at four.", "У Кевина в четыре приём у врача."],
        ["The concert starts at eight.", "Концерт начинается в восемь."]
      ],
      vocab: [
        { word: "appointment", ipa: "/əˈpɔɪntmənt/", translation: "запись, приём (у врача, мастера)", example: "I have a dentist appointment on Monday." },
        { word: "meeting", ipa: "/ˈmiːtɪŋ/", translation: "встреча, совещание", example: "We're having a team meeting at ten." },
        { word: "tonight", ipa: "/təˈnaɪt/", translation: "сегодня вечером", example: "What are you doing tonight?" },
        { word: "this weekend", ipa: "/ðɪs ˈwiːkend/", translation: "в эти выходные", example: "I'm visiting my aunt this weekend." },
        { word: "the day after tomorrow", ipa: "/ðə deɪ ˈæftər təˈmɑːroʊ/", translation: "послезавтра", example: "We're leaving the day after tomorrow." },
        { word: "calendar", ipa: "/ˈkæləndər/", translation: "календарь, ежедневник", example: "Let me check my calendar." },
        { word: "free", ipa: "/friː/", translation: "свободный", example: "Are you free on Thursday?" },
        { word: "pick up", ipa: "/pɪk ʌp/", translation: "забрать, заехать за кем-то", example: "I'm picking up my son from school at four." },
        { word: "get together", ipa: "/ɡet təˈɡeðər/", translation: "встретиться, собраться", example: "Let's get together next week." },
        { word: "cancel", ipa: "/ˈkænsəl/", translation: "отменить", example: "Sorry, I have to cancel our meeting." },
        { word: "go out", ipa: "/ɡoʊ aʊt/", translation: "сходить куда-нибудь (погулять, в кафе)", example: "We're going out for pizza tonight." },
        { word: "dentist", ipa: "/ˈdentɪst/", translation: "стоматолог", example: "I'm seeing the dentist tomorrow morning." }
      ],
      dialogue: {
        title: "When are you free?",
        context: "Коллеги Джейк и Мэй пытаются найти время, чтобы выпить кофе.",
        lines: [
          { speaker: "Jake", text: "Mei, are you free tomorrow afternoon? Let's get coffee.", translation: "Мэй, ты завтра днём свободна? Давай выпьем кофе." },
          { speaker: "Mei", text: "Sorry, I'm seeing the dentist at three.", translation: "Прости, у меня в три стоматолог." },
          { speaker: "Jake", text: "What about Thursday?", translation: "А в четверг?" },
          { speaker: "Mei", text: "On Thursday I'm having meetings with the designers all day.", translation: "В четверг у меня весь день встречи с дизайнерами." },
          { speaker: "Jake", text: "Wow, you're busy! And the day after tomorrow?", translation: "Ого, ты занята! А послезавтра?" },
          { speaker: "Mei", text: "Wednesday… I'm picking up my son from school at four, but I'm free in the morning.", translation: "Среда… В четыре забираю сына из школы, но утром я свободна." },
          { speaker: "Jake", text: "Great. Coffee at ten on Wednesday?", translation: "Отлично. Кофе в среду в десять?" },
          { speaker: "Mei", text: "Perfect. I'm putting it in my calendar right now.", translation: "Идеально. Прямо сейчас записываю в календарь." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "I can't come on Friday. I ___ dinner with my grandparents.", options: ["have", "having", "am having"], answer: 2, explanation: "Договорённость на конкретный день — Present Continuous: am having." },
        { id: "e2", type: "choice", prompt: "Which sentence is about the future?", options: ["I'm watching a film right now.", "I'm watching a film with Tom tonight.", "I watch a film every Friday."], answer: 1, explanation: "Слово tonight показывает, что речь о договорённости на вечер." },
        { id: "e3", type: "gap", prompt: "What ___ you doing on Saturday evening?", answers: ["are"], hint: "am / is / are", explanation: "you → are: What are you doing…?" },
        { id: "e4", type: "gap", prompt: "Kate ___ to Madrid on Monday morning.", answers: ["is flying"], hint: "fly, Present Continuous", explanation: "Билет уже есть — договорённость: is flying." },
        { id: "e5", type: "gap", prompt: "We ___ out tonight. We're too tired.", answers: ["aren't going", "are not going"], hint: "not go, Present Continuous", explanation: "Отрицание: are not (aren't) + going." },
        { id: "e6", type: "gap", prompt: "The film ___ at seven, so let's meet at half past six.", answers: ["starts"], hint: "start, Present Simple (расписание)", explanation: "Расписание кино — Present Simple: starts." },
        { id: "e7", type: "order", prompt: "Собери вопрос.", answer: "Are you doing anything this weekend?", distractors: ["do"] },
        { id: "e8", type: "order", prompt: "Собери предложение.", answer: "My cousin is coming to stay with us.", distractors: ["come"] },
        { id: "e9", type: "match", prompt: "Сопоставь слова и перевод.", pairs: [["appointment", "запись к врачу"], ["the day after tomorrow", "послезавтра"], ["cancel", "отменить"], ["tonight", "сегодня вечером"], ["pick up", "забрать кого-то"], ["get together", "собраться вместе"]] },
        { id: "e10", type: "listen", audio: "Hi, Ben, it's Carla. I'm calling about Saturday. Sorry, I can't play tennis in the morning. I'm taking my mom to the airport. But I'm free after lunch. Call me back!", prompt: "Why can't Carla play tennis on Saturday morning?", options: ["She is working", "She is having lunch with Ben", "She is taking her mother to the airport", "She is playing with her mother"], answer: 2 },
        { id: "e11", type: "dictation", audio: "We're having a party on Saturday." },
        { id: "e12", type: "speak", phrase: "Are you free on Thursday evening?", translation: "Ты свободен в четверг вечером?" },
        {
          id: "e13",
          type: "reading",
          title: "A busy week",
          passage: "Hi Rosa! You asked about next week. It's a crazy week. On Monday I'm starting my new job at the library, so I'm going to bed early on Sunday. On Tuesday evening my brother is coming from Minsk, and we're having dinner with our parents. On Wednesday I'm seeing the dentist at nine. Not my favorite morning! Friday is Anton's birthday, and we're going to a karaoke bar after work. But Thursday is free. Are you free after six? We can go to that new pizza place near the park. Let me know! Sam",
          questions: [
            { prompt: "What is Sam doing on Monday?", options: ["Seeing the dentist", "Starting a new job", "Having dinner with his parents"], answer: 1 },
            { prompt: "Who is coming on Tuesday?", options: ["Anton", "Rosa", "Sam's brother"], answer: 2 },
            { prompt: "When does Sam want to meet Rosa?", options: ["On Thursday after six", "On Friday after work", "On Wednesday morning"], answer: 0 }
          ]
        }
      ],
      summary: [
        "Present Continuous + слово о будущем — договорённость: I'm meeting Sofia at six.",
        "going to — намерение, Present Continuous — уже договорились (время, место, люди).",
        "Present Simple — для расписаний: The train leaves at seven. Для личных планов он не подходит.",
        "Вопрос о планах: What are you doing tonight?"
      ]
    },
    {
      id: "a2-u5-l3",
      title: "Would you like to come?",
      topic: "Приглашения: принять и отказаться",
      grammarRef: "future-forms",
      theory: "Пригласить, согласиться, вежливо отказаться — без этого не обходится ни одна дружба. Вот главные фразы.\n\n**Пригласить:**\n- Would you like to come to my party on Saturday? — Хочешь прийти…? (вежливо)\n- Do you want to go to the cinema tonight? — (проще, между друзьями)\n- Are you free on Friday? — Ты свободен в пятницу?\n- How about a picnic on Sunday? / Let's go bowling!\n\n**Согласиться:** I'd love to! / Sounds great! / Sure, why not? / What time?\n\n**Отказаться** — по-английски почти всегда так: извинение + причина + альтернатива. I'm sorry, I can't. I'm working on Saturday. Maybe another time? — Прости, не могу. В субботу я работаю. Может, в другой раз?\n\nЗаметь: причина отказа — обычно **договорённость**, поэтому Present Continuous: I'm visiting my aunt, I'm meeting a client. А согласившись, часто предлагают помощь с **will**: Great, I'll bring a cake!\n\n**Типичные ошибки:** после Would you like нужен **to**: Would you like to come? (не «Would you like come»). Ответ I'd love to заканчивается на to — без глагола: «I'd love to!», а не «I'd love». Короткое «No» или «I don't want» звучит по-английски грубо, даже если по-русски «не, не хочу» между друзьями нормально.",
      examples: [
        ["Would you like to come to our barbecue on Sunday?", "Не хочешь прийти к нам на барбекю в воскресенье?"],
        ["I'd love to! What can I bring?", "С удовольствием! Что принести?"],
        ["Sorry, I can't. I'm visiting my aunt this weekend.", "Прости, не получится. В эти выходные я еду к тёте."],
        ["How about Friday instead?", "Может, тогда в пятницу?"],
        ["Sounds great. I'll be there at seven.", "Отлично. Буду в семь."],
        ["Thanks for inviting me. Maybe another time.", "Спасибо за приглашение. Может, в другой раз."]
      ],
      vocab: [
        { word: "invite", ipa: "/ɪnˈvaɪt/", translation: "приглашать", example: "Lucy invited me to her wedding." },
        { word: "invitation", ipa: "/ˌɪnvɪˈteɪʃən/", translation: "приглашение", example: "Thanks for the invitation!" },
        { word: "accept", ipa: "/əkˈsept/", translation: "принять (приглашение, предложение)", example: "I'm happy to accept your invitation." },
        { word: "refuse", ipa: "/rɪˈfjuːz/", translation: "отказаться", example: "It's hard to refuse a free dinner." },
        { word: "I'd love to", ipa: "/aɪd ˈlʌv tuː/", translation: "с удовольствием", example: "Dinner on Friday? I'd love to!" },
        { word: "sounds great", ipa: "/saʊndz ɡreɪt/", translation: "звучит отлично, здорово", example: "A picnic by the river? Sounds great!" },
        { word: "maybe another time", ipa: "/ˈmeɪbi əˈnʌðər taɪm/", translation: "может, в другой раз", example: "I can't today. Maybe another time?" },
        { word: "unfortunately", ipa: "/ʌnˈfɔːrtʃənətli/", translation: "к сожалению", example: "Unfortunately, I'm working on Sunday." },
        { word: "housewarming party", ipa: "/ˈhaʊswɔːrmɪŋ ˈpɑːrti/", translation: "новоселье", example: "We're having a housewarming party next week." },
        { word: "barbecue", ipa: "/ˈbɑːrbɪkjuː/", translation: "барбекю, шашлыки", example: "Let's have a barbecue in the garden." },
        { word: "instead", ipa: "/ɪnˈsted/", translation: "вместо этого", example: "I can't come on Monday. How about Tuesday instead?" },
        { word: "bring", ipa: "/brɪŋ/", translation: "приносить, брать с собой", example: "Can I bring my friend?" },
        { word: "guest", ipa: "/ɡest/", translation: "гость", example: "We're expecting twenty guests." }
      ],
      dialogue: {
        title: "A housewarming party",
        context: "Оливия переехала в новую квартиру и звонит другу Тому.",
        lines: [
          { speaker: "Olivia", text: "Hi, Tom! I'm having a housewarming party on Saturday. Would you like to come?", translation: "Привет, Том! В субботу у меня новоселье. Придёшь?" },
          { speaker: "Tom", text: "Oh, thanks for inviting me! What time?", translation: "Ой, спасибо за приглашение! Во сколько?" },
          { speaker: "Olivia", text: "At seven. My new place is on Green Street.", translation: "В семь. Моя новая квартира на Грин-стрит." },
          { speaker: "Tom", text: "Hmm, unfortunately I'm working until eight on Saturday.", translation: "Хм, к сожалению, в субботу я работаю до восьми." },
          { speaker: "Olivia", text: "No problem, come after work. The party won't finish early!", translation: "Не страшно, приходи после работы. Рано мы точно не закончим!" },
          { speaker: "Tom", text: "Then I'd love to! Can I bring anything?", translation: "Тогда с удовольствием! Что-нибудь принести?" },
          { speaker: "Olivia", text: "Maybe some juice? We're going to have a lot of guests.", translation: "Может, сок? Гостей будет много." },
          { speaker: "Tom", text: "Sounds great. I'll bring juice and a cake. See you on Saturday!", translation: "Отлично. Принесу сок и торт. До субботы!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "Would you like ___ to the cinema with us?", options: ["come", "to come", "coming"], answer: 1, explanation: "После would like нужен to + глагол: would like to come." },
        { id: "e2", type: "choice", prompt: "Which reply is a polite way to say no?", options: ["No. I don't want.", "I'm sorry, I can't. I'm meeting a client. Maybe another time?", "Sounds great!"], answer: 1, explanation: "Вежливый отказ: извинение + причина + другой вариант." },
        { id: "e3", type: "match", prompt: "Сопоставь фразы и перевод.", pairs: [["I'd love to!", "С удовольствием!"], ["Maybe another time.", "Может, в другой раз."], ["How about Sunday?", "Как насчёт воскресенья?"], ["Are you free tonight?", "Ты свободен сегодня вечером?"], ["Thanks for inviting me.", "Спасибо, что пригласил."]] },
        { id: "e4", type: "gap", prompt: "I'd love ___! What time does it start?", answers: ["to"], explanation: "Ответ I'd love to заканчивается частицей to." },
        { id: "e5", type: "gap", prompt: "Sorry, I can't come. I ___ my grandparents this weekend.", answers: ["am visiting"], hint: "visit, Present Continuous", explanation: "Причина отказа — договорённость: am visiting." },
        { id: "e6", type: "gap", prompt: "___ about a picnic on Sunday?", answers: ["How", "What"], hint: "вопросительное слово: «Как насчёт…?»", explanation: "How about…? / What about…? — «как насчёт…?»" },
        { id: "e7", type: "order", prompt: "Собери приглашение.", answer: "Would you like to come to my birthday party?", distractors: ["coming"] },
        { id: "e8", type: "order", prompt: "Собери вежливый отказ.", answer: "Thanks for the invitation, but I can't come.", distractors: ["don't"] },
        { id: "e9", type: "listen", audio: "Hi, Greg! We're going bowling on Friday night. Do you want to come? — Friday? Sorry, I'm working late on Friday. How about Saturday? — Saturday is perfect!", prompt: "When are they going to go bowling together?", options: ["On Friday", "On Saturday", "On Sunday"], answer: 1 },
        { id: "e10", type: "dictation", audio: "Thanks for inviting me, I'd love to come." },
        { id: "e11", type: "speak", phrase: "I'm sorry, I can't. Maybe another time?", translation: "Прости, не могу. Может, в другой раз?" },
        { id: "e12", type: "choice", prompt: "A barbecue? Great, ___ some drinks!", options: ["I'll bring", "I bring", "I'm bring"], answer: 0, explanation: "Предлагаешь помощь прямо сейчас — will: I'll bring." },
        {
          id: "e13",
          type: "reading",
          title: "Birthday barbecue",
          passage: "Hi everyone! Next Saturday is my thirtieth birthday, and I'm having a barbecue in my garden. Would you like to come? The party starts at four. My brother is cooking, so the food will be great! Please don't bring presents, just bring a good mood. In bad weather we're going to move the party to the café on the corner of my street. Please reply by Wednesday, because I need to buy food for everyone. I hope you can come! Nadia\n\nReply from Paul: Thanks for the invitation, Nadia! Unfortunately, I'm flying to Riga on Saturday morning for a work trip. Happy birthday, and let's have lunch when I come back!",
          questions: [
            { prompt: "Who is cooking at the party?", options: ["Nadia", "Nadia's brother", "Paul"], answer: 1 },
            { prompt: "Where is the party going to be in bad weather?", options: ["In Nadia's garden", "At a café", "At Paul's house"], answer: 1 },
            { prompt: "Why can't Paul come?", options: ["He is going on a work trip", "He doesn't like barbecues", "He is ill"], answer: 0 },
            { prompt: "What does Nadia ask her guests to do?", options: ["Bring presents", "Come at six", "Reply by Wednesday"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Пригласить: Would you like to come…? / Do you want to…? / How about…?",
        "Согласиться: I'd love to! / Sounds great! Отказаться: I'm sorry, I can't + причина + Maybe another time?",
        "Причину отказа обычно называем в Present Continuous: I'm working on Saturday.",
        "После would like — to + глагол; I'd love to — без глагола в конце."
      ]
    }
  ]
};

export default unit;
