import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u3",
  title: "Reporting. Пересказываем чужие слова",
  description: "Глаголы передачи речи, косвенные вопросы и просьбы, язык новостей и интервью — чтобы пересказывать точно и не только через said.",
  lessons: [
    {
      id: "b2-u3-l1",
      title: "Not just «said»: reporting verbs",
      topic: "Глаголы передачи речи",
      grammarRef: "reported-speech",
      theory: "Said и told передают только факт речи. Глаголы вроде **advise, deny, suggest** сразу показывают, **что человек сделал** своими словами: посоветовал, отрицал, предложил. Сложность в том, что после каждого глагола своя конструкция, и её нужно запоминать вместе с глаголом.\n\n- **глагол + to-инфинитив:** agree, refuse, promise, offer, threaten — He refused **to sign** the contract.\n- **глагол + кто-то + to-инфинитив:** advise, remind, warn, persuade, encourage — She reminded me **to call** Grandma. The guide warned us **not to swim** there.\n- **глагол + -ing:** deny, admit, suggest, recommend — He denied **taking** the money.\n- **глагол + предлог + -ing:** apologize **for**, insist **on**, accuse someone **of**, blame someone **for** — She apologized **for being** late.\n\nОтдельно про **suggest**: после него нельзя поставить человека + to. Правильно: He suggested **going** to the cinema или He suggested **that we go** to the cinema. Фраза He suggested me to go — самая частая ошибка русскоговорящих, потому что по-русски «он предложил мне пойти».\n\nТа же ловушка с deny и admit: по-русски «отрицал, что взял», и хочется сказать denied to take. Правильно — denied **taking** или denied **that he had taken**.\n\nСовет: учи такие глаголы сразу фразой — advise someone to do, deny doing, insist on doing.",
      examples: [
        ["The doctor advised me to rest for a few days.", "Врач посоветовал мне несколько дней отдохнуть."],
        ["He denied breaking the window.", "Он отрицал, что разбил окно."],
        ["She suggested meeting at the café.", "Она предложила встретиться в кафе."],
        ["They refused to pay for the damage.", "Они отказались платить за ущерб."],
        ["My boss accused me of hiding the mistake.", "Начальник обвинил меня в том, что я скрыл ошибку."],
        ["Grandpa insisted on paying for everyone.", "Дедушка настоял на том, чтобы заплатить за всех."],
        ["I apologized for forgetting her birthday.", "Я извинился за то, что забыл про её день рождения."]
      ],
      vocab: [
        { word: "advise", ipa: "/ədˈvaɪz/", translation: "советовать", example: "She advised me to apply for the job." },
        { word: "deny", ipa: "/dɪˈnaɪ/", translation: "отрицать", example: "He denied eating the last cookie." },
        { word: "suggest", ipa: "/səɡˈdʒest/", translation: "предлагать (идею)", example: "I suggest leaving early to avoid traffic." },
        { word: "admit", ipa: "/ədˈmɪt/", translation: "признавать (вину, факт)", example: "She admitted making a mistake." },
        { word: "refuse", ipa: "/rɪˈfjuːz/", translation: "отказываться", example: "The kids refused to go to bed." },
        { word: "warn", ipa: "/wɔːrn/", translation: "предупреждать", example: "They warned us not to drive at night." },
        { word: "remind", ipa: "/rɪˈmaɪnd/", translation: "напоминать", example: "Remind me to buy milk." },
        { word: "accuse", ipa: "/əˈkjuːz/", translation: "обвинять", example: "She accused him of lying." },
        { word: "insist", ipa: "/ɪnˈsɪst/", translation: "настаивать", example: "He insisted on driving me home." },
        { word: "persuade", ipa: "/pərˈsweɪd/", translation: "уговорить, убедить", example: "We persuaded Dad to take a vacation." },
        { word: "threaten", ipa: "/ˈθretən/", translation: "угрожать", example: "The neighbor threatened to call the police." },
        { word: "apologize", ipa: "/əˈpɑːlədʒaɪz/", translation: "извиняться", example: "He apologized for the noise." }
      ],
      dialogue: {
        title: "After the meeting",
        context: "Нина спрашивает коллегу Феликса, как прошло напряжённое совещание с начальником.",
        lines: [
          { speaker: "Nina", text: "How did the meeting with Victor go?", translation: "Как прошло совещание с Виктором?" },
          { speaker: "Felix", text: "Tense. He accused Josh of missing the deadline on purpose.", translation: "Напряжённо. Он обвинил Джоша в том, что тот сорвал срок нарочно." },
          { speaker: "Nina", text: "Seriously? What did Josh say?", translation: "Серьёзно? А что сказал Джош?" },
          { speaker: "Felix", text: "He denied doing anything wrong, but he admitted forgetting to send one file.", translation: "Он отрицал, что сделал что-то не так, но признал, что забыл отправить один файл." },
          { speaker: "Nina", text: "And how did it end?", translation: "И чем всё закончилось?" },
          { speaker: "Felix", text: "I suggested splitting the project into smaller parts.", translation: "Я предложил разбить проект на части поменьше." },
          { speaker: "Nina", text: "Good idea. Did Victor agree?", translation: "Хорошая идея. Виктор согласился?" },
          { speaker: "Felix", text: "Eventually. But he insisted on checking every stage himself.", translation: "В итоге да. Но настоял на том, что будет сам проверять каждый этап." },
          { speaker: "Nina", text: "Typical. Did anyone apologize?", translation: "Как обычно. Кто-нибудь извинился?" },
          { speaker: "Felix", text: "Josh apologized for the delay, and Victor promised to be more patient.", translation: "Джош извинился за задержку, а Виктор пообещал быть терпеливее." },
          { speaker: "Nina", text: "Well, remind me to bring cookies to the next meeting.", translation: "Что ж, напомни мне принести печенье на следующее совещание." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "The doctor advised me ___ more water.",
          options: ["drinking", "to drink", "drink", "that drink"],
          answer: 1,
          explanation: "Advise someone to do something: advised me to drink."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "Which sentence is correct?",
          options: [
            "She suggested me to take a taxi.",
            "She suggested to take a taxi.",
            "She suggested taking a taxi.",
            "She suggested take a taxi."
          ],
          answer: 2,
          explanation: "После suggest — -ing или that-придаточное: suggested taking / suggested that I take."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "Max denied ___ the vase.",
          options: ["breaking", "to break", "break", "for breaking"],
          answer: 0,
          explanation: "Deny + -ing: denied breaking."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Mia apologized ___ being late again.",
          answers: ["for"],
          hint: "предлог",
          explanation: "Apologize for + -ing."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "The manager accused Tom ___ lying to the clients.",
          answers: ["of"],
          hint: "предлог",
          explanation: "Accuse someone of + -ing."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "My sister refused ___ me her car.",
          answers: ["to lend"],
          hint: "lend",
          explanation: "Refuse + to-инфинитив: refused to lend."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "Mom said, \"Don't forget to call Grandma.\" → Mom reminded me ___ Grandma.",
          answers: ["to call"],
          hint: "call",
          explanation: "Remind someone to do something: reminded me to call."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "Leo insisted on ___ for everyone's dinner.",
          answers: ["paying"],
          hint: "pay",
          explanation: "После предлога on — форма на -ing: insisted on paying."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Гид предупредил нас не купаться там».",
          answer: "The guide warned us not to swim there.",
          distractors: ["don't", "swimming"]
        },
        {
          id: "e10",
          type: "order",
          prompt: "Собери предложение: «Она призналась, что съела последний кусок торта».",
          answer: "She admitted eating the last piece of cake.",
          distractors: ["to", "ate"]
        },
        {
          id: "e11",
          type: "match",
          prompt: "Какой глагол передаёт смысл каждой фразы?",
          pairs: [
            ["\"I'll definitely help you.\"", "promise"],
            ["\"I didn't take your phone!\"", "deny"],
            ["\"Why don't we order pizza?\"", "suggest"],
            ["\"You should see a doctor.\"", "advise"],
            ["\"No, I won't sign it.\"", "refuse"]
          ]
        },
        {
          id: "e12",
          type: "listen",
          audio: "Jake, I'm really sorry I shouted at you yesterday. It won't happen again.",
          prompt: "Which sentence reports this best?",
          options: [
            "She accused Jake of shouting.",
            "She apologized for shouting at Jake.",
            "She refused to talk to Jake.",
            "She denied shouting at Jake."
          ],
          answer: 1
        },
        {
          id: "e13",
          type: "dictation",
          audio: "He refused to answer any of my questions."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "She persuaded me to join the team.",
          translation: "Она уговорила меня присоединиться к команде."
        },
        {
          id: "e15",
          type: "reading",
          title: "The broken vase",
          passage: "When Clara came home on Sunday evening, her favorite blue vase was lying on the floor in pieces. Her three roommates were in the kitchen, all looking very innocent. Clara asked what had happened. Ben immediately denied touching the vase; he said he had been at the gym all afternoon. Sophie admitted being in the living room, but she insisted that the vase had already been broken when she came in. Then Clara looked at Max, who was suspiciously quiet. At first he refused to say anything. Finally, he admitted that he had been doing yoga in the living room and had lost his balance. He apologized for breaking the vase and offered to buy a new one. Clara was still annoyed. She reminded him that she had asked everyone not to exercise near the shelves. Sophie suggested making a new rule: no sport in the living room, ever. Everyone agreed. The next weekend, Max kept his promise and brought home a new vase. It wasn't blue — it was bright orange and, honestly, very ugly. Clara thanked him politely and then warned him never to choose presents for her again.",
          questions: [
            {
              prompt: "What did Ben say?",
              options: ["He hadn't touched the vase.", "Sophie had broken the vase.", "He had broken the vase.", "He had bought a new vase."],
              answer: 0
            },
            {
              prompt: "How did the vase get broken?",
              options: ["Sophie dropped it.", "It fell off the shelf by itself.", "Max lost his balance while doing yoga.", "Ben hit it with a ball."],
              answer: 2
            },
            {
              prompt: "What did Sophie suggest?",
              options: ["Buying a blue vase", "A rule against sport in the living room", "Calling Max's parents", "Moving the shelves"],
              answer: 1
            },
            {
              prompt: "What did Clara think of the new vase?",
              options: ["She loved the color.", "She didn't like it.", "She thought it was too expensive.", "She wanted a bigger one."],
              answer: 1
            }
          ]
        }
      ],
      summary: [
        "Глаголы передачи речи показывают, что человек сделал словами: advise, deny, suggest, admit, refuse, warn.",
        "Конструкция зависит от глагола: refuse to do, advise someone to do, deny doing, apologize for doing.",
        "Suggest + -ing или suggest that…, но никогда suggest someone to do.",
        "После предлога (for, on, of) всегда -ing: insisted on paying."
      ]
    },
    {
      id: "b2-u3-l2",
      title: "She asked me if…: reported questions and requests",
      topic: "Косвенные вопросы и просьбы",
      grammarRef: "reported-speech",
      theory: "Когда мы пересказываем **вопрос**, он перестаёт быть вопросом и становится обычным утверждением.\n\n**Вопросы с вопросительным словом** (where, why, how, what time…): asked / wanted to know + вопросительное слово + **подлежащее + сказуемое**. Вспомогательные do, does, did исчезают.\n\n- \"Where do you live?\" → She asked me where **I lived**.\n- \"Why did you quit?\" → He asked me why **I had quit**.\n\n**Вопросы да/нет:** if или whether (по-русски это «ли»).\n\n- \"Are you free on Friday?\" → She asked **if I was** free on Friday.\n\nВремена сдвигаются в прошлое так же, как в обычной косвенной речи (is → was, did → had done, will → would), если глагол вводит речь в прошедшем времени.\n\n**Просьбы и команды:** ask / tell + человек + (not) to + глагол.\n\n- \"Please wait here.\" → She asked me **to wait** there.\n- \"Don't touch it!\" → He told us **not to touch** it.\n\n**Типичные ошибки русскоговорящих:**\n\n- сохранить порядок слов вопроса: She asked me where do I live. Правильно: where I lived;\n- перенести «ли» буквально: She asked me am I tired. Правильно: She asked me if I was tired;\n- tell без человека: после tell всегда стоит, кому сказали — told **me** to wait, а не told to wait me.",
      examples: [
        ["She asked me where I had bought my jacket.", "Она спросила, где я купил куртку."],
        ["He wanted to know if the room was available.", "Он хотел узнать, свободен ли номер."],
        ["I wondered whether they had received my email.", "Мне было интересно, получили ли они моё письмо."],
        ["The landlord asked us to clear the space around the boiler.", "Хозяйка квартиры попросила нас освободить место вокруг котла."],
        ["The nurse told me not to eat before the test.", "Медсестра сказала мне не есть перед анализом."],
        ["They asked what time the store closed.", "Они спросили, во сколько закрывается магазин."]
      ],
      vocab: [
        { word: "inquire", ipa: "/ɪnˈkwaɪər/", translation: "осведомляться, наводить справки", example: "I'm calling to inquire about the apartment." },
        { word: "whether", ipa: "/ˈweðər/", translation: "ли (в косвенном вопросе)", example: "She asked whether I needed help." },
        { word: "request", ipa: "/rɪˈkwest/", translation: "просьба; просить (официально)", example: "We received your request yesterday." },
        { word: "complaint", ipa: "/kəmˈpleɪnt/", translation: "жалоба", example: "I'd like to make a complaint." },
        { word: "refund", ipa: "/ˈriːfʌnd/", translation: "возврат денег", example: "They promised me a full refund." },
        { word: "receipt", ipa: "/rɪˈsiːt/", translation: "чек, квитанция", example: "Please keep the receipt." },
        { word: "landlord", ipa: "/ˈlændlɔːrd/", translation: "арендодатель, хозяин жилья", example: "Our landlord lives on the first floor." },
        { word: "repair", ipa: "/rɪˈper/", translation: "ремонт; чинить", example: "The repair will take two days." },
        { word: "appointment", ipa: "/əˈpɔɪntmənt/", translation: "запись (к врачу), встреча", example: "I have a dentist appointment at nine." },
        { word: "available", ipa: "/əˈveɪləbəl/", translation: "свободный, доступный", example: "Is this table available?" },
        { word: "wonder", ipa: "/ˈwʌndər/", translation: "интересоваться, задаваться вопросом", example: "I wonder if the shop is still open." },
        { word: "on hold", ipa: "/ɑːn ˈhoʊld/", translation: "на линии (в ожидании ответа)", example: "I was on hold for half an hour." }
      ],
      dialogue: {
        title: "The heating is broken",
        context: "Лиам рассказывает жене Дане, как позвонил хозяйке квартиры по поводу отопления.",
        lines: [
          { speaker: "Dana", text: "Did you call the landlord about the heating?", translation: "Ты позвонил хозяйке насчёт отопления?" },
          { speaker: "Liam", text: "Yes. She asked me when the problem had started.", translation: "Да. Она спросила, когда началась проблема." },
          { speaker: "Dana", text: "And did you tell her it's been broken for a week?", translation: "А ты сказал, что оно уже неделю не работает?" },
          { speaker: "Liam", text: "I did. Then she wanted to know whether we had tried to fix it ourselves.", translation: "Сказал. Потом она хотела узнать, пытались ли мы починить его сами." },
          { speaker: "Dana", text: "Of course we haven't! What else did she ask?", translation: "Конечно, нет! Что ещё она спросила?" },
          { speaker: "Liam", text: "She asked if someone would be at home on Thursday morning.", translation: "Спросила, будет ли кто-нибудь дома в четверг утром." },
          { speaker: "Dana", text: "I'll be at work. Can you stay home?", translation: "Я буду на работе. Ты сможешь остаться дома?" },
          { speaker: "Liam", text: "I told her I would. She asked me to clear the space around the boiler.", translation: "Я сказал, что останусь. Она попросила освободить место вокруг котла." },
          { speaker: "Dana", text: "Did you ask about paying less this month?", translation: "А ты спросил, можно ли заплатить в этом месяце меньше?" },
          { speaker: "Liam", text: "I asked her if we could get a partial refund. She said she'd think about it.", translation: "Я спросил, можем ли мы получить частичный возврат. Она сказала, что подумает." },
          { speaker: "Dana", text: "So that's a no, then.", translation: "То есть это «нет»." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "She asked me where ___.",
          options: ["did I live", "do I live", "I lived", "I did live"],
          answer: 2,
          explanation: "В косвенном вопросе прямой порядок слов и нет did: where I lived."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "He wanted to know ___ I had a car.",
          options: ["that", "if", "what", "do"],
          answer: 1,
          explanation: "Вопрос да/нет передаём через if или whether («ли»)."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "The officer told us ___ the building immediately.",
          options: ["to leave", "leave", "leaving", "that we leave"],
          answer: 0,
          explanation: "Команда: tell someone to do something."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "\"Can you open the window, please?\" → She asked me ___ open the window.",
          answers: ["to"],
          hint: "одно слово",
          explanation: "Просьба: ask someone to do something."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "\"Have you stayed with us before?\" → The receptionist asked us ___ we had stayed there before.",
          answers: ["if", "whether"],
          hint: "«ли»",
          explanation: "Вопрос да/нет: if или whether."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "\"Why did you quit your job?\" → He asked me why I ___ my job.",
          answers: ["had quit", "quit"],
          hint: "quit",
          explanation: "Past Simple в косвенной речи обычно сдвигается в Past Perfect: had quit (в разговоре допустимо и quit). Did исчезает."
        },
        {
          id: "e7",
          type: "gap",
          prompt: "\"Please send me the receipt.\" → The customer asked the store ___ her the receipt.",
          answers: ["to send", "to email"],
          hint: "send",
          explanation: "Ask someone to do something: asked the store to send."
        },
        {
          id: "e8",
          type: "gap",
          prompt: "\"Don't park here.\" → The guard told me ___ to park there.",
          answers: ["not"],
          hint: "одно слово",
          explanation: "Отрицательная команда: told me not to park."
        },
        {
          id: "e9",
          type: "order",
          prompt: "Собери предложение: «Она спросила, где я купил туфли».",
          answer: "She asked me where I had bought my shoes.",
          distractors: ["did", "do"]
        },
        {
          id: "e10",
          type: "order",
          prompt: "Собери предложение: «Он хотел узнать, свободен ли номер».",
          answer: "He wanted to know whether the room was available.",
          distractors: ["is", "that"]
        },
        {
          id: "e11",
          type: "match",
          prompt: "Сопоставь прямую речь и пересказ.",
          pairs: [
            ["\"Are you tired?\"", "She asked if I was tired."],
            ["\"Where are you going?\"", "She asked where I was going."],
            ["\"Please wait here.\"", "She asked me to wait there."],
            ["\"Don't be late.\"", "She told me not to be late."],
            ["\"Can you help me?\"", "She asked if I could help her."]
          ]
        },
        {
          id: "e12",
          type: "listen",
          audio: "Excuse me, could you tell me whether this train stops at Riverside?",
          prompt: "What does the passenger want to know?",
          options: ["When the train leaves", "If the train stops at Riverside", "How much the ticket costs", "Where Riverside is"],
          answer: 1
        },
        {
          id: "e13",
          type: "dictation",
          audio: "She asked me if I was free on Friday."
        },
        {
          id: "e14",
          type: "speak",
          phrase: "He asked me whether I had booked a table.",
          translation: "Он спросил, забронировал ли я столик."
        },
        {
          id: "e15",
          type: "reading",
          title: "A complaint",
          passage: "Dear Customer Service,\n\nI am writing to complain about the way my request for a refund has been handled. Last month, I bought a coffee machine from your online store. It stopped working after two days, so I called your support line. The first agent asked me whether I had read the instructions. I told him that I had and that the machine simply didn't turn on. He then asked if I still had the receipt and told me to send a photo of it by email, which I did the same day. A week later, I had heard nothing, so I called again. This time, a different agent wanted to know why I hadn't contacted the store directly. When I explained that I had already sent everything, she asked me to stay on the line while she checked. After twenty minutes on hold, the call was cut off. I would like to know when I can expect my refund and whether I need to return the machine at my own cost. I would also ask you to confirm by email that you have received this complaint.\n\nSincerely,\nPetra Lindqvist",
          questions: [
            {
              prompt: "What did the first agent ask Petra?",
              options: ["Why she hadn't called the store", "If she had read the instructions", "When she had bought the machine", "Whether she wanted a new machine"],
              answer: 1
            },
            {
              prompt: "What happened during the second call?",
              options: ["Petra got her refund.", "The agent sent her a new receipt.", "The call ended unexpectedly.", "Petra decided to keep the machine."],
              answer: 2
            },
            {
              prompt: "What does Petra ask the company to do?",
              options: ["Confirm by email that they received her complaint", "Repair the machine for free", "Call her back immediately", "Send her a different model"],
              answer: 0
            }
          ]
        }
      ],
      summary: [
        "Косвенный вопрос — это утверждение: прямой порядок слов, без do / does / did.",
        "Вопрос да/нет — через if или whether: She asked if I was free.",
        "Просьбы и команды: ask / tell someone (not) to do something.",
        "После tell всегда стоит человек: told me to wait."
      ]
    },
    {
      id: "b2-u3-l3",
      title: "In the news: interviews and reports",
      topic: "Язык новостей и интервью",
      grammarRef: "reported-speech",
      theory: "Новости почти целиком состоят из пересказа: кто что сказал, подтвердил, опроверг. Поэтому журналисты подбирают глаголы очень точно, и **выбор глагола показывает отношение** к словам.\n\n- **say, state** — нейтрально;\n- **announce** — официально сообщить новость;\n- **confirm** — подтвердить то, что уже обсуждали;\n- **reveal** — раскрыть то, что было скрыто;\n- **claim** — утверждать (журналист **не уверен**, что это правда). По-русски «утверждает» звучит нейтрально, а claim часто намекает на сомнение;\n- **deny** — опровергнуть, **admit** — признать (неприятное).\n\n**According to** = «по словам, по данным»: According to the police, nobody was hurt. Не говори according to me — для своего мнения есть in my opinion.\n\n**Заголовки** пишутся по своим правилам:\n\n- Present Simple о прошедшем событии: Mayor **opens** new bridge (= открыл);\n- to + глагол о будущем: President **to visit** Japan (= посетит);\n- артикли и be часто опускаются: Three hurt in crash (= три человека пострадали).\n\nКогда пересказываешь интервью, используй всё из этого юнита: косвенные вопросы (The reporter asked her **why she had left**) и глаголы передачи речи (She **refused to comment**).",
      examples: [
        ["According to the report, the factory will close in May.", "Согласно отчёту, фабрика закроется в мае."],
        ["The company confirmed that the CEO was leaving.", "Компания подтвердила, что генеральный директор уходит."],
        ["The actor revealed that he had been ill for months.", "Актёр рассказал, что несколько месяцев болел."],
        ["He claims that he has never met the minister.", "Он утверждает, что никогда не встречался с министром."],
        ["The spokesperson refused to comment on the rumors.", "Представитель отказался комментировать слухи."],
        ["The reporter asked the mayor whether he would resign.", "Журналист спросил мэра, уйдёт ли он в отставку."]
      ],
      vocab: [
        { word: "claim", ipa: "/kleɪm/", translation: "утверждать (не факт, что правда)", example: "He claims he was at home all night." },
        { word: "according to", ipa: "/əˈkɔːrdɪŋ tə/", translation: "по словам, согласно", example: "According to the forecast, it will snow." },
        { word: "spokesperson", ipa: "/ˈspoʊkspɜːrsən/", translation: "официальный представитель", example: "A police spokesperson confirmed the news." },
        { word: "announce", ipa: "/əˈnaʊns/", translation: "объявлять", example: "The band announced a world tour." },
        { word: "reveal", ipa: "/rɪˈviːl/", translation: "раскрыть, рассказать (тайное)", example: "She revealed the name of her new film." },
        { word: "quote", ipa: "/kwoʊt/", translation: "цитата; цитировать", example: "The article quotes several local residents." },
        { word: "headline", ipa: "/ˈhedlaɪn/", translation: "заголовок", example: "The story made the headlines." },
        { word: "statement", ipa: "/ˈsteɪtmənt/", translation: "заявление", example: "The company released a short statement." },
        { word: "reporter", ipa: "/rɪˈpɔːrtər/", translation: "репортёр, журналист", example: "A reporter asked about the accident." },
        { word: "rumor", ipa: "/ˈruːmər/", translation: "слух", example: "There's a rumor that the shop is closing." },
        { word: "confirm", ipa: "/kənˈfɜːrm/", translation: "подтвердить", example: "The club confirmed the new coach." },
        { word: "eyewitness", ipa: "/ˈaɪwɪtnəs/", translation: "очевидец", example: "An eyewitness described the driver." }
      ],
      dialogue: {
        title: "The tram is coming back",
        context: "Вечерние новости: ведущий в студии и репортёр на месте событий.",
        lines: [
          { speaker: "Anchor", text: "Good evening. The city council has announced that the old tram line will reopen next spring. Our reporter Jade Kim is at the depot. Jade?", translation: "Добрый вечер. Городской совет объявил, что старая трамвайная линия снова откроется следующей весной. Наш корреспондент Джейд Ким — в депо. Джейд?" },
          { speaker: "Reporter", text: "Thanks, Ken. A council spokesperson confirmed the news this morning in a short statement.", translation: "Спасибо, Кен. Представитель совета подтвердил новость сегодня утром в коротком заявлении." },
          { speaker: "Anchor", text: "What exactly did they say?", translation: "Что именно там говорится?" },
          { speaker: "Reporter", text: "According to the statement, the repairs will cost less than expected. The spokesperson refused to give an exact figure, though.", translation: "Согласно заявлению, ремонт обойдётся дешевле, чем ожидалось. Правда, точную сумму представитель назвать отказался." },
          { speaker: "Anchor", text: "There were rumors that the project might be canceled. Is that over now?", translation: "Ходили слухи, что проект могут отменить. Теперь с этим покончено?" },
          { speaker: "Reporter", text: "It seems so. The mayor denied ever planning to cancel it, but some journalists claim the decision was very close.", translation: "Похоже на то. Мэр отрицал, что вообще собирался его отменять, но некоторые журналисты утверждают, что до этого было недалеко." },
          { speaker: "Anchor", text: "And how do local people feel?", translation: "А как к этому относятся местные жители?" },
          { speaker: "Reporter", text: "I spoke to a man who used to ride the tram as a child. He told me he couldn't wait to take his grandchildren.", translation: "Я поговорила с мужчиной, который ездил на этом трамвае в детстве. Он сказал, что не может дождаться, когда прокатит внуков." },
          { speaker: "Anchor", text: "A happy ending, then. Thank you, Jade.", translation: "Значит, счастливый конец. Спасибо, Джейд." }
        ]
      },
      exercises: [
        {
          id: "e1",
          type: "choice",
          prompt: "Which verb shows that the reporter is not sure the statement is true?",
          options: ["confirm", "claim", "reveal", "announce"],
          answer: 1,
          explanation: "Claim — «утверждает», часто с оттенком сомнения."
        },
        {
          id: "e2",
          type: "choice",
          prompt: "What does the headline «Mayor to visit flooded villages» mean?",
          options: [
            "The mayor visited the villages yesterday.",
            "The mayor is going to visit the villages.",
            "The mayor refuses to visit the villages.",
            "The mayor visits the villages every year."
          ],
          answer: 1,
          explanation: "В заголовках to + глагол означает будущее действие."
        },
        {
          id: "e3",
          type: "choice",
          prompt: "___ the police, the fire started in the kitchen.",
          options: ["According", "Accordingly to", "According to", "As according"],
          answer: 2,
          explanation: "According to — «по словам, по данным»."
        },
        {
          id: "e4",
          type: "gap",
          prompt: "Yesterday the company officially ___ that it will close two stores next year.",
          answers: ["announced"],
          hint: "объявила",
          explanation: "Announce — официально объявить новость."
        },
        {
          id: "e5",
          type: "gap",
          prompt: "In the interview, the singer ___ that she had secretly gotten married.",
          answers: ["revealed"],
          hint: "раскрыла (то, что было тайной)",
          explanation: "Reveal — раскрыть то, что было скрыто."
        },
        {
          id: "e6",
          type: "gap",
          prompt: "The reporter asked the minister ___ he was going to resign.",
          answers: ["if", "whether"],
          hint: "«ли»",
          explanation: "Косвенный вопрос да/нет: if или whether."
        },
        {
          id: "e7",
          type: "order",
          prompt: "Собери предложение: «Согласно отчёту, цены снова вырастут».",
          answer: "According to the report, prices will rise again.",
          distractors: ["by", "raise"]
        },
        {
          id: "e8",
          type: "order",
          prompt: "Собери предложение: «Представитель отказался отвечать на вопросы».",
          answer: "The spokesperson refused to answer any questions.",
          distractors: ["answering", "denied"]
        },
        {
          id: "e9",
          type: "match",
          prompt: "Сопоставь слово и определение.",
          pairs: [
            ["headline", "the title of a news story"],
            ["spokesperson", "a person who speaks officially for a group"],
            ["eyewitness", "a person who saw an event happen"],
            ["rumor", "a story that may or may not be true"],
            ["quote", "someone's exact words repeated in a text"]
          ]
        },
        {
          id: "e10",
          type: "listen",
          audio: "Officials have confirmed that the bridge will stay closed until Friday. According to a spokesperson, the repairs are taking longer than expected.",
          prompt: "Why will the bridge stay closed?",
          options: ["There was an accident.", "The weather is bad.", "The repairs are taking longer than planned.", "The workers are on strike."],
          answer: 2
        },
        {
          id: "e11",
          type: "dictation",
          audio: "According to witnesses, the fire started at night."
        },
        {
          id: "e12",
          type: "speak",
          phrase: "The spokesperson refused to confirm the rumors.",
          translation: "Представитель отказался подтвердить слухи."
        },
        {
          id: "e13",
          type: "reading",
          title: "From the kitchen floor to the top",
          passage: "When I met chef Luis Ortega at his small restaurant in Portland, he insisted on making me lunch before the interview. Ortega, whose restaurant has just received its first major award, admitted that he still couldn't believe the news. I asked him how he had started. He told me that he had arrived in the country at nineteen without a word of English and had found a job as a night cleaner in a hotel kitchen. One evening, the head chef had noticed him watching the cooks and had offered to teach him. When I asked whether he had ever thought of giving up, he laughed and admitted that he had wanted to quit almost every week for the first two years. It was his mother, he explained, who had persuaded him to stay. Ortega refused to reveal the secret of his famous chili sauce, but he did confirm rumors that he is planning to open a cooking school for young people from immigrant families. According to his business partner, the school could open as early as next fall. As I was leaving, he reminded me to come back for dinner and warned me not to leave without trying the sauce.",
          questions: [
            {
              prompt: "What was Ortega's first job in the country?",
              options: ["A cook", "A waiter", "A night cleaner", "A driver"],
              answer: 2
            },
            {
              prompt: "Who persuaded him not to give up?",
              options: ["His mother", "The head chef", "His business partner", "The journalist"],
              answer: 0
            },
            {
              prompt: "What did Ortega refuse to do?",
              options: ["Talk about his past", "Reveal his sauce recipe", "Make lunch for the journalist", "Talk about his award"],
              answer: 1
            },
            {
              prompt: "What is Ortega planning?",
              options: ["To sell his restaurant", "To move back home", "To open a cooking school", "To write a cookbook"],
              answer: 2
            }
          ]
        }
      ],
      summary: [
        "Глагол передачи показывает отношение: say — нейтрально, confirm — подтвердить, reveal — раскрыть, claim — «утверждает» (с сомнением).",
        "According to = «по словам, согласно»; для своего мнения — in my opinion.",
        "В заголовках Present Simple = прошлое событие, to + глагол = будущее.",
        "Пересказывая интервью, сочетай косвенные вопросы и глаголы передачи речи."
      ]
    }
  ]
};
export default unit;
