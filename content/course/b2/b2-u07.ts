import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u7",
  title: "Passive and causative. Пассив и каузатив",
  description: "Безличный пассив (It is said that…, He is believed to…), конструкция have / get something done и язык услуг и науки.",
  lessons: [
    {
      id: "b2-u7-l1",
      title: "It is said that…: impersonal passive",
      topic: "Impersonal passive",
      grammarRef: "passive-voice",
      theory: "Когда мы передаём мнение многих людей, слухи или данные без ссылки на конкретного человека, в английском используют **безличный пассив**. Особенно часто он встречается в новостях и научных текстах. Типичные глаголы: say, believe, think, know, expect, report, consider, claim.\n\nДве схемы:\n\n- **It is + V3 + that + предложение:** It is said that the castle is haunted. — Говорят, что в замке водятся привидения.\n- **Подлежащее + is + V3 + to + глагол:** The castle is said to be haunted. — то же самое, но короче.\n\nВо второй схеме важно, к какому времени относится действие:\n\n- одновременно с «говорят» — **to + глагол**: He is said to live alone.\n- раньше, в прошлом — **to have + V3**: The fire is believed to have started in the kitchen. — Считается, что пожар начался на кухне.\n- происходит прямо сейчас — **to be + -ing**: He is thought to be hiding in the mountains.\n\n«Говорят» может стоять и в прошедшем: It was thought that the Earth was flat. / The Earth was thought to be flat.\n\n**Типичная ошибка русскоговорящих:** калька с «Говорят, что…» — ~~Is said that…~~ без it или ~~They say him to be…~~. В разговоре можно People say / They say that…, но в новостях и официальной речи — It is said that… или He is said to…. И не теряй to: ~~He is believed be rich~~ → He is believed to be rich.",
      examples: [
        ["It is said that the old bridge was built in a single night.", "Говорят, что старый мост построили за одну ночь."],
        ["The singer is believed to be working on a new album.", "Считается, что певец работает над новым альбомом."],
        ["Ten people are reported to have been injured in the storm.", "По сообщениям, во время шторма пострадали десять человек."],
        ["It is expected that prices will rise next year.", "Ожидается, что в следующем году цены вырастут."],
        ["The painting is thought to have been stolen in the nineties.", "Считается, что картину украли в девяностые."],
        ["Green tea is considered to be good for the heart.", "Считается, что зелёный чай полезен для сердца."]
      ],
      vocab: [
        { word: "rumor", ipa: "/ˈruːmər/", translation: "слух", example: "There's a rumor that the company is moving to Texas." },
        { word: "according to", ipa: "/əˈkɔːrdɪŋ tuː/", translation: "по словам, согласно", example: "According to the police, nobody was hurt." },
        { word: "allegedly", ipa: "/əˈledʒɪdli/", translation: "якобы, предположительно", example: "The man allegedly stole three cars." },
        { word: "haunted", ipa: "/ˈhɔːntɪd/", translation: "населённый привидениями", example: "The hotel is said to be haunted." },
        { word: "legend", ipa: "/ˈledʒənd/", translation: "легенда", example: "According to legend, a dragon lived in these hills." },
        { word: "spokesperson", ipa: "/ˈspoʊkspɜːrsən/", translation: "официальный представитель", example: "A spokesperson for the company refused to comment." },
        { word: "estimate", ipa: "/ˈestɪmeɪt/", translation: "оценивать (примерно)", example: "Experts estimate that the house is three hundred years old." },
        { word: "widely", ipa: "/ˈwaɪdli/", translation: "широко, повсеместно", example: "He is widely considered the best chef in the city." },
        { word: "claim", ipa: "/kleɪm/", translation: "утверждать, заявлять", example: "She claims to have seen a ghost." },
        { word: "source", ipa: "/sɔːrs/", translation: "источник", example: "The news came from a reliable source." }
      ],
      dialogue: {
        title: "The lake monster",
        context: "Хьюго рассказывает подруге Майе о легенде озера возле деревни его бабушки и дедушки.",
        lines: [
          { speaker: "Hugo", text: "Have you heard about the lake near my grandparents' village?", translation: "Ты слышала про озеро возле деревни моих бабушки и дедушки?" },
          { speaker: "Maya", text: "No. What about it?", translation: "Нет. А что с ним?" },
          { speaker: "Hugo", text: "It's said to be the deepest lake in the region. And there's a legend about it.", translation: "Говорят, это самое глубокое озеро в округе. И про него есть легенда." },
          { speaker: "Maya", text: "Let me guess. A monster is believed to live at the bottom?", translation: "Дай угадаю. Считается, что на дне живёт чудовище?" },
          { speaker: "Hugo", text: "Exactly! It is said that a fisherman saw it back in the fifties.", translation: "Именно! Говорят, его видел один рыбак ещё в пятидесятых." },
          { speaker: "Maya", text: "And has anyone seen it since then?", translation: "И с тех пор его кто-нибудь видел?" },
          { speaker: "Hugo", text: "Two tourists are reported to have filmed something strange last summer.", translation: "По сообщениям, прошлым летом двое туристов сняли на видео что-то странное." },
          { speaker: "Maya", text: "Allegedly. The video was probably fake.", translation: "Якобы. Видео, скорее всего, было фальшивым." },
          { speaker: "Hugo", text: "Maybe. But the local café is known to sell a lot of monster T-shirts.", translation: "Может быть. Но местное кафе, как известно, продаёт кучу футболок с чудовищем." },
          { speaker: "Maya", text: "Ah, so the monster is good for business!", translation: "А, так чудовище полезно для бизнеса!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "The castle is said ___ over eight hundred years old.", options: ["to be", "being", "be", "that is"], answer: 0, explanation: "Схема «подлежащее + is said + to + глагол»: is said to be." },
        { id: "e2", type: "choice", prompt: "The fire is believed ___ in the kitchen last night.", options: ["to start", "to have started", "starting", "to be started"], answer: 1, explanation: "Пожар начался раньше, чем «считают»: нужен перфектный инфинитив to have + V3." },
        { id: "e3", type: "gap", prompt: "It ___ that the new airport will open next spring.", hint: "expect", answers: ["is expected"], explanation: "It is + V3 + that…: It is expected that…" },
        { id: "e4", type: "gap", prompt: "The thief is thought ___ the country yesterday.", hint: "leave", answers: ["to have left"], explanation: "Действие в прошлом (yesterday): to have + V3." },
        { id: "e5", type: "gap", prompt: "Today the actor ___ to be one of the shyest people in Hollywood.", hint: "say", answers: ["is said"], explanation: "«Говорят» сейчас (today): is said to be." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Считается, что корабль затонул во время шторма».", answer: "The ship is believed to have sunk in a storm.", distractors: ["was", "that"] },
        { id: "e7", type: "match", prompt: "Сопоставь предложения с одинаковым смыслом.", pairs: [["People say that he is rich.", "He is said to be rich."], ["People think that he was rich.", "He is thought to have been rich."], ["People believe that he is working abroad.", "He is believed to be working abroad."], ["People know that he lived here.", "He is known to have lived here."]] },
        { id: "e8", type: "listen", audio: "The museum's most famous painting is believed to have been painted by a student, not by the master himself.", prompt: "Что считают о знаменитой картине?", options: ["Её написал сам мастер", "Её написал ученик мастера", "Её недавно украли", "Её купил студент"], answer: 1 },
        { id: "e9", type: "dictation", audio: "It is said that the house is haunted." },
        { id: "e10", type: "speak", phrase: "The company is expected to announce the results soon.", translation: "Ожидается, что компания скоро объявит результаты." },
        {
          id: "e11", type: "reading", title: "Treasure under the Vineyard",
          passage: "A farmer in southern France is reported to have found a box of gold coins while repairing a wall in his vineyard. The coins are believed to date from the fourteenth century, and experts estimate that they could be worth more than two million euros.\n\nAccording to local legend, a wealthy merchant hid his fortune somewhere in the valley during a war. It is said that he planned to return for it but died before he could. For centuries, treasure hunters searched the hills without success, and many people came to believe that the story was just a fairy tale.\n\nThe farmer, who is said to be in his seventies, has asked journalists not to publish his name. A spokesperson for the regional museum said that the coins were now being cleaned and studied. 'It is too early to say whether this is the merchant's gold,' she said. 'But the dates match, and that is very exciting.'\n\nUnder French law, the treasure is expected to be shared between the farmer and the state. The farmer, meanwhile, is said to be more worried about his wall. 'I still have to fix it,' he allegedly told a neighbor.",
          questions: [
            { prompt: "What was the farmer doing when he found the coins?", options: ["Picking grapes", "Repairing a wall", "Digging a well", "Looking for treasure"], answer: 1 },
            { prompt: "What does the legend say?", options: ["A king buried the gold in the vineyard.", "A merchant hid his fortune and never came back for it.", "Treasure hunters stole the gold.", "The farmer's family hid the coins."], answer: 1 },
            { prompt: "What is expected to happen to the treasure?", options: ["It will go to the merchant's family.", "It will be shared between the farmer and the state.", "It will be sold abroad.", "It will be buried again."], answer: 1 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Which sentence is correct?", options: ["The president is said that he is ill.", "It is said the president to be ill.", "The president is said to be ill.", "The president says to be ill."], answer: 2, explanation: "Либо It is said that the president is ill, либо The president is said to be ill." }
      ],
      summary: [
        "It is said / believed / expected that… — безличный пассив для слухов, мнений и новостей.",
        "Короче: He is said to be… (сейчас), to have + V3 (раньше), to be + -ing (прямо сейчас).",
        "Не теряй to и it: He is believed to be…, It is said that…",
        "В разговоре проще: People say / They say that…"
      ]
    },
    {
      id: "b2-u7-l2",
      title: "I had my hair cut: have / get something done",
      topic: "have / get something done",
      grammarRef: "causative",
      theory: "По-русски мы говорим «Я подстригся», «Мы поменяли окна», хотя на самом деле стриг парикмахер, а окна ставили рабочие. Английский тут точнее: если работу за тебя сделал кто-то другой (обычно за деньги), нужна **каузативная конструкция**.\n\n**Форма:** have + предмет + V3. I had my hair cut. — Я подстригся (меня подстригли). We are having the kitchen painted. — Нам красят кухню. Время показывает have: has had, will have, is having и т. д.\n\n**get + предмет + V3** — то же самое, но разговорнее: I need to get my phone fixed.\n\n**Порядок слов решает всё:** сначала предмет, потом V3. I had cut my hair — это Past Perfect: «я (сам) подстриг волосы». I had my hair cut — меня подстригли.\n\nЕщё одно значение — **неприятность**, которая с тобой случилась: She had her bag stolen on the train. — У неё в поезде украли сумку.\n\nВопросы и отрицания строятся через do / does / did, ведь have здесь обычный смысловой глагол: Where did you have your suit made? I didn't get the car washed.\n\n**Типичная ошибка русскоговорящих:** ~~I cut my hair yesterday~~, если стриг парикмахер, — носитель решит, что ты стригся сам перед зеркалом. Говори I had / got my hair cut.",
      examples: [
        ["I had my hair cut yesterday.", "Я вчера подстригся."],
        ["We're having our apartment renovated.", "У нас в квартире делают ремонт."],
        ["You should get your eyes tested.", "Тебе стоит проверить зрение."],
        ["Where did you have your jacket made?", "Где тебе сшили этот пиджак?"],
        ["He had his wallet stolen at the concert.", "У него на концерте украли кошелёк."],
        ["I'm going to get my car serviced next week.", "На следующей неделе отдам машину на техобслуживание."]
      ],
      vocab: [
        { word: "hairdresser", ipa: "/ˈherdresər/", translation: "парикмахер", example: "My hairdresser always knows the latest news." },
        { word: "tailor", ipa: "/ˈteɪlər/", translation: "портной", example: "I had my suit shortened by a tailor." },
        { word: "dry cleaner", ipa: "/ˌdraɪ ˈkliːnər/", translation: "химчистка", example: "Can you pick up my coat from the dry cleaner?" },
        { word: "plumber", ipa: "/ˈplʌmər/", translation: "сантехник", example: "We had to call a plumber on Sunday." },
        { word: "renovate", ipa: "/ˈrenəveɪt/", translation: "ремонтировать, делать ремонт", example: "They're having the whole house renovated." },
        { word: "service", ipa: "/ˈsɜːrvɪs/", translation: "проводить техобслуживание (машины, техники)", example: "You should get your car serviced every year." },
        { word: "deliver", ipa: "/dɪˈlɪvər/", translation: "доставлять", example: "We had the furniture delivered on Monday." },
        { word: "repair shop", ipa: "/rɪˈper ʃɑːp/", translation: "мастерская, сервис", example: "I took my laptop to a repair shop." },
        { word: "appointment", ipa: "/əˈpɔɪntmənt/", translation: "запись (к врачу, мастеру), встреча", example: "I have an appointment at the hairdresser's at five." },
        { word: "install", ipa: "/ɪnˈstɔːl/", translation: "устанавливать", example: "We're getting a new air conditioner installed." },
        { word: "alter", ipa: "/ˈɔːltər/", translation: "перешивать, переделывать (одежду)", example: "The dress was too long, so I had it altered." }
      ],
      dialogue: {
        title: "A terrible weekend",
        context: "Понедельник, офис. Коллеги Маркус и Грета обсуждают выходные.",
        lines: [
          { speaker: "Marcus", text: "Nice haircut, Greta! Where did you have it done?", translation: "Классная стрижка, Грета! Где тебя так подстригли?" },
          { speaker: "Greta", text: "Thanks! I got it cut at a new place near the station.", translation: "Спасибо! В новом месте возле вокзала." },
          { speaker: "Marcus", text: "I need to find a good hairdresser. I've been cutting my own hair since spring.", translation: "Мне нужен хороший парикмахер. С весны стригусь сам." },
          { speaker: "Greta", text: "I can tell. Sorry!", translation: "Заметно. Прости!" },
          { speaker: "Marcus", text: "Ha! Anyway, my weekend was a disaster. I had my bike stolen outside the gym.", translation: "Ха! В общем, выходные — катастрофа. У меня украли велосипед возле спортзала." },
          { speaker: "Greta", text: "Oh no! Did you report it?", translation: "О нет! Ты заявил в полицию?" },
          { speaker: "Marcus", text: "Yes, but I don't expect to see it again. And on Sunday I had to have the sink repaired — the kitchen was flooded.", translation: "Да, но вряд ли я его снова увижу. А в воскресенье пришлось вызывать мастера чинить раковину: кухню затопило." },
          { speaker: "Greta", text: "What a weekend. Maybe you should get your luck checked too!", translation: "Ну и выходные. Может, тебе и удачу пора отдать на проверку!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "I don't repair my car myself. I ___ at a garage.", options: ["have repaired it", "have it repaired", "repair it", "had repaired it"], answer: 1, explanation: "Чинит кто-то другой: have + предмет + V3." },
        { id: "e2", type: "choice", prompt: "Emma had her phone ___ on the subway last week.", options: ["steal", "stealing", "stolen", "stole"], answer: 2, explanation: "Неприятность, которая случилась с Эммой: had + предмет + V3 (stolen)." },
        { id: "e3", type: "gap", prompt: "We're ___ a new kitchen installed next month.", hint: "have", answers: ["having", "getting"], explanation: "Каузатив в Present Continuous о плане: are having (или are getting) + предмет + V3." },
        { id: "e4", type: "gap", prompt: "You look different! Have you had your hair ___?", hint: "dye", answers: ["dyed"], explanation: "have + предмет + V3: had your hair dyed — покрасилась (у мастера)." },
        { id: "e5", type: "gap", prompt: "My suit is too big. I need to get it ___ by a tailor.", hint: "alter", answers: ["altered"], explanation: "get + предмет + V3: get it altered." },
        { id: "e6", type: "order", prompt: "Собери вопрос: «Где ты обычно стрижёшься?»", answer: "Where do you usually get your hair cut?", distractors: ["cutting", "has"] },
        { id: "e7", type: "match", prompt: "Кто это сделает? Сопоставь услугу и специалиста.", pairs: [["have your teeth checked", "dentist"], ["have your hair cut", "hairdresser"], ["have your pants shortened", "tailor"], ["have your pipes fixed", "plumber"], ["have your coat cleaned", "dry cleaner"]] },
        { id: "e8", type: "listen", audio: "I didn't paint the living room myself. We had it done by a professional last spring.", prompt: "Кто покрасил гостиную?", options: ["Сам говорящий", "Профессиональный маляр", "Друзья говорящего", "Её ещё не покрасили"], answer: 1 },
        { id: "e9", type: "dictation", audio: "I need to get my glasses repaired." },
        { id: "e10", type: "speak", phrase: "We're having our apartment painted next week.", translation: "На следующей неделе нам будут красить квартиру." },
        {
          id: "e11", type: "reading", title: "The Outsourced Life",
          passage: "When Nina moved to Chicago for a demanding job in finance, she quickly discovered that she had no time for anything except work. So she started paying people to do things for her.\n\nShe has her groceries delivered twice a week and gets her shirts cleaned and ironed at the dry cleaner downstairs. Once a month she has her apartment cleaned from top to bottom. Last year she even had a fitness plan designed by a personal trainer, although she admits she hasn't followed it very closely.\n\n'At first I felt guilty,' Nina says. 'My mother did everything herself. She would never have had her windows washed by someone else.' But Nina calculated that every hour she saved was worth more than the money she spent.\n\nNot everyone agrees with her approach. Her friend Leon, a carpenter, believes that people who have everything done for them lose useful skills. 'If your shelf falls down, you should be able to fix it,' he says. 'Paying someone to put up a shelf is like paying someone to tie your shoes.'\n\nNina just laughs. 'Leon, I had my shelves put up by a professional precisely because I know my limits. The last time I tried, I broke a window.'",
          questions: [
            { prompt: "Why did Nina start paying for services?", options: ["She doesn't like housework.", "She had no time because of her job.", "Her mother told her to.", "She won some money."], answer: 1 },
            { prompt: "What does Nina have done once a month?", options: ["Her groceries delivered", "Her apartment cleaned", "Her car washed", "Her shirts ironed"], answer: 1 },
            { prompt: "What is Leon's opinion?", options: ["People should pay for everything.", "People who outsource everything lose useful skills.", "Shelves are dangerous.", "Nina should become a carpenter."], answer: 1 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Что значит «She had cut her hair before the party»?", options: ["Её подстригли перед вечеринкой.", "Она сама подстригла волосы перед вечеринкой.", "Она собиралась подстричься.", "Ей не понравилась стрижка."], answer: 1, explanation: "had + V3 + предмет — это Past Perfect: она сделала это сама. «Её подстригли» — had her hair cut." },
        { id: "e13", type: "gap", prompt: "Did you ___ the package delivered to your office?", hint: "get / have", answers: ["get", "have"], explanation: "Вопрос с did: did you get / have + предмет + V3." }
      ],
      summary: [
        "have / get + предмет + V3 — работу сделал кто-то другой: I had my hair cut.",
        "Порядок: сначала предмет, потом V3. I had cut my hair — я сам.",
        "Та же конструкция — о неприятностях: I had my bike stolen.",
        "Вопросы и отрицания — через do / does / did: Where did you have it done?"
      ]
    },
    {
      id: "b2-u7-l3",
      title: "Services and science: who does the work",
      topic: "Каузатив и пассив в услугах и науке",
      grammarRef: "causative",
      theory: "Пассив и каузатив особенно часто встречаются в двух сферах: в услугах и в науке.\n\n**Услуги.** Кроме have / get something done полезно знать активный вариант — когда важно, **кто** выполнит работу:\n\n- **have + человек + глагол без to:** I'll have my assistant send you the documents. — Я попрошу ассистента отправить вам документы. Так говорят те, кто вправе поручить работу.\n- **get + человек + to + глагол:** I finally got the landlord to fix the heating. — Я наконец добился, чтобы арендодатель починил отопление. В get слышны уговоры и усилия.\n\nМедицинские процедуры — тоже каузатив: I had my blood tested. — Я сдал кровь на анализ. (Анализ делаешь не ты сам.)\n\n**Наука.** В научных текстах действующее лицо почти всегда опускают: важен процесс и результат.\n\n- The samples were analyzed in a laboratory. — Образцы проанализировали в лаборатории.\n- It has been shown that sleep improves memory. — Доказано, что сон улучшает память.\n- The results are expected to be published next year.\n\n**Типичная ошибка:** ~~I got the plumber fix the tap~~ — после get + человек нужно to: I got the plumber to fix the tap. А после have + человек to не ставится: I had the plumber fix it.",
      examples: [
        ["I had my blood pressure checked at the pharmacy.", "Я измерил давление в аптеке."],
        ["We'll have the technician call you tomorrow.", "Мы попросим техника позвонить вам завтра."],
        ["She finally got her brother to help with the move.", "Она наконец уговорила брата помочь с переездом."],
        ["The experiment was repeated three times to check the results.", "Эксперимент повторили три раза, чтобы проверить результаты."],
        ["It has been proven that regular exercise reduces stress.", "Доказано, что регулярные упражнения снижают стресс."],
        ["Thousands of samples are tested in this lab every day.", "В этой лаборатории каждый день проверяют тысячи образцов."]
      ],
      vocab: [
        { word: "laboratory", ipa: "/ˈlæbrətɔːri/", translation: "лаборатория", example: "The samples were sent to a laboratory in Boston." },
        { word: "sample", ipa: "/ˈsæmpəl/", translation: "образец, проба", example: "The nurse took a blood sample." },
        { word: "experiment", ipa: "/ɪkˈsperɪmənt/", translation: "эксперимент, опыт", example: "The experiment was repeated twice." },
        { word: "research", ipa: "/ˈriːsɜːrtʃ/", translation: "исследование, исследования", example: "More research is needed." },
        { word: "analyze", ipa: "/ˈænəlaɪz/", translation: "анализировать", example: "The data was analyzed by a computer." },
        { word: "blood test", ipa: "/ˈblʌd test/", translation: "анализ крови", example: "I need to have a blood test on Monday." },
        { word: "scan", ipa: "/skæn/", translation: "снимок, обследование (МРТ, КТ и т. п.)", example: "The doctor wants me to have a scan." },
        { word: "result", ipa: "/rɪˈzʌlt/", translation: "результат", example: "When will the results be ready?" },
        { word: "landlord", ipa: "/ˈlændlɔːrd/", translation: "арендодатель, хозяин квартиры", example: "I got my landlord to replace the old fridge." },
        { word: "technician", ipa: "/tekˈnɪʃən/", translation: "техник, мастер", example: "A technician will come to install the internet." },
        { word: "prescription", ipa: "/prɪˈskrɪpʃən/", translation: "рецепт (на лекарство)", example: "You can't buy this medicine without a prescription." }
      ],
      dialogue: {
        title: "At the clinic",
        context: "Айви пришла в клинику сдать анализы и разговаривает с администратором.",
        lines: [
          { speaker: "Receptionist", text: "Good morning. How can I help you?", translation: "Доброе утро. Чем могу помочь?" },
          { speaker: "Ivy", text: "Hi. My doctor told me to have some blood tests done.", translation: "Здравствуйте. Врач сказал мне сдать анализы крови." },
          { speaker: "Receptionist", text: "Do you have the form from your doctor?", translation: "У вас есть направление от врача?" },
          { speaker: "Ivy", text: "Yes, here it is. How long does it take to get the results?", translation: "Да, вот. Сколько ждать результатов?" },
          { speaker: "Receptionist", text: "The samples are sent to our laboratory this afternoon, and the results are usually ready in two days.", translation: "Образцы сегодня днём отправят в нашу лабораторию, результаты обычно готовы через два дня." },
          { speaker: "Ivy", text: "Great. Will they be sent to my doctor?", translation: "Отлично. Их отправят моему врачу?" },
          { speaker: "Receptionist", text: "Yes, and I'll have the nurse email you a copy as well.", translation: "Да, а ещё я попрошу медсестру прислать вам копию по почте." },
          { speaker: "Ivy", text: "Thank you. Oh, and can I get my blood pressure checked while I'm here?", translation: "Спасибо. И ещё: можно у вас заодно измерить давление?" },
          { speaker: "Receptionist", text: "Of course. Take a seat, and someone will call your name.", translation: "Конечно. Присаживайтесь, вас вызовут по имени." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "I finally got my neighbor ___ his music down.", options: ["turn", "to turn", "turned", "turning"], answer: 1, explanation: "get + человек + to + глагол: got my neighbor to turn." },
        { id: "e2", type: "choice", prompt: "I'll have my assistant ___ you the contract.", options: ["to send", "send", "sent", "sending"], answer: 1, explanation: "have + человек + глагол без to: have my assistant send." },
        { id: "e3", type: "gap", prompt: "The samples ___ in a lab in Boston last week.", hint: "analyze, пассив", answers: ["were analyzed", "were analysed"], explanation: "Пассив в Past Simple: were + V3." },
        { id: "e4", type: "gap", prompt: "It ___ that the new drug reduces pain by half.", hint: "show, пассив в Present Perfect", answers: ["has been shown"], explanation: "Научное «доказано»: It has been shown that…" },
        { id: "e5", type: "gap", prompt: "You're always squinting. You should get your eyes ___.", hint: "test", answers: ["tested"], explanation: "get + предмет + V3: get your eyes tested — проверить зрение." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Я сдал кровь на анализ в клинике».", answer: "I had my blood tested at the clinic.", distractors: ["did", "testing"] },
        { id: "e7", type: "match", prompt: "Сопоставь слова и переводы.", pairs: [["sample", "образец"], ["prescription", "рецепт на лекарство"], ["landlord", "арендодатель"], ["technician", "техник"], ["research", "исследование"]] },
        { id: "e8", type: "listen", audio: "Your scan results have been sent to your doctor. Please call her office to make an appointment.", prompt: "Куда отправили результаты обследования?", options: ["Пациенту домой", "Врачу", "В лабораторию", "В аптеку"], answer: 1 },
        { id: "e9", type: "dictation", audio: "The results will be ready on Friday." },
        { id: "e10", type: "speak", phrase: "I need to have my blood pressure checked.", translation: "Мне нужно измерить давление." },
        {
          id: "e11", type: "reading", title: "Can Plants Hear Music?",
          passage: "Last spring, a group of high school students in Oregon decided to test a popular claim: that plants grow faster if music is played to them.\n\nSixty bean plants were divided into three groups. The first group was kept in a quiet room. The second was exposed to classical music for three hours a day, and the third was placed next to a speaker playing loud rock music. All the plants were given the same amount of water and light, and they were measured every morning for six weeks.\n\nAt first, the results looked exciting: the 'classical' beans seemed slightly taller. But when the data was analyzed more carefully with the help of a biology teacher, the difference turned out to be too small to mean anything. The students also realized that the music room was a little warmer than the others, which could have affected the results.\n\n'We learned more from our mistakes than from the music,' admitted Leila, one of the students. The experiment is now being repeated with better temperature control, and the class has had the speakers moved to identical rooms.\n\nWhether plants enjoy Mozart is still unknown. But it has been shown, at least, that teenagers can enjoy science.",
          questions: [
            { prompt: "How many groups of plants were there?", options: ["Two", "Three", "Six", "Sixty"], answer: 1 },
            { prompt: "Why might the results be unreliable?", options: ["The plants got different amounts of water.", "One room was warmer than the others.", "The students forgot to measure them.", "The rock music was too quiet."], answer: 1 },
            { prompt: "What is happening now?", options: ["The project has been canceled.", "The experiment is being repeated with better control.", "The students are writing a book.", "The plants have been sold."], answer: 1 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Which sentence is correct?", options: ["I got the mechanic check the brakes.", "I got the mechanic to check the brakes.", "I had the mechanic to check the brakes.", "I had checked the mechanic the brakes."], answer: 1, explanation: "get + человек + to + глагол. После have + человек to не ставится." }
      ],
      summary: [
        "have + человек + глагол без to: I'll have my assistant call you.",
        "get + человек + to + глагол (уговорить, добиться): I got him to help.",
        "Анализы и процедуры — каузатив: I had my blood tested.",
        "Наука любит пассив: The samples were analyzed. It has been shown that…"
      ]
    }
  ]
};

export default unit;
