import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a2-u7",
  title: "Health. Здоровье",
  description: "Даём советы с should, говорим об обязанностях с have to и учимся объясняться у врача.",
  lessons: [
    {
      id: "a2-u7-l1",
      title: "You should rest",
      topic: "should / shouldn't",
      grammarRef: "modal-verbs",
      theory: "Чтобы дать совет, по-английски говорят **should** (стоит, следует, лучше бы) и **shouldn't** (не стоит).\n\n**Форма** одна для всех лиц: I / you / he / she / we / they **should** + глагол без to.\n- You should drink more water. — Тебе стоит пить больше воды.\n- He shouldn't work so much. — Ему не стоит столько работать.\n- Should I call a doctor? — Мне вызвать врача?\n\n**Как спросить совета:** What should I do? — Что мне делать? Should I stay at home? — Мне остаться дома?\n\nСовет часто смягчают: I think you should… — Думаю, тебе стоит… А несогласие обычно выражают через I don't think you should… — По-моему, тебе не стоит…\n\nПо-русски мы скажем «ложись пораньше» — и это звучит заботливо. В английском повелительное Go to bed! звучит резче, а **You should go to bed early** — дружеский совет.\n\n**Типичные ошибки:**\n- «You should to rest» — после should **нет to**: You should rest.\n- «She shoulds», «She should goes» — у should нет -s, и глагол после него тоже без -s.\n- «Do I should…?» — вопрос строится без do: **Should I…?**",
      examples: [
        ["You should stay in bed today.", "Тебе сегодня лучше полежать."],
        ["You shouldn't go to work with a fever.", "С температурой не стоит идти на работу."],
        ["What should I take for a headache?", "Что мне выпить от головной боли?"],
        ["I think you should see a doctor.", "Думаю, тебе стоит сходить к врачу."],
        ["He should drink some hot tea with honey.", "Ему стоит выпить горячего чаю с мёдом."],
        ["I don't think you should go running today.", "По-моему, тебе сегодня не стоит бегать."]
      ],
      vocab: [
        { word: "headache", ipa: "/ˈhedeɪk/", translation: "головная боль", example: "I have a terrible headache." },
        { word: "cold", ipa: "/koʊld/", translation: "простуда", example: "My son has a cold." },
        { word: "cough", ipa: "/kɑːf/", translation: "кашель; кашлять", example: "This cough medicine tastes awful." },
        { word: "sore throat", ipa: "/sɔːr θroʊt/", translation: "боль в горле", example: "I can't sing today, I have a sore throat." },
        { word: "fever", ipa: "/ˈfiːvər/", translation: "температура, жар", example: "She has a high fever." },
        { word: "stomachache", ipa: "/ˈstʌməkeɪk/", translation: "боль в животе", example: "Too much ice cream gave me a stomachache." },
        { word: "runny nose", ipa: "/ˈrʌni noʊz/", translation: "насморк", example: "I have a runny nose and a cough." },
        { word: "feel sick", ipa: "/fiːl sɪk/", translation: "плохо себя чувствовать; подташнивать", example: "I feel sick after the boat trip." },
        { word: "rest", ipa: "/rest/", translation: "отдыхать; отдых", example: "You should rest for a few days." },
        { word: "medicine", ipa: "/ˈmedəsən/", translation: "лекарство", example: "Take this medicine after meals." },
        { word: "pharmacy", ipa: "/ˈfɑːrməsi/", translation: "аптека", example: "Is there a pharmacy near here?" },
        { word: "advice", ipa: "/ədˈvaɪs/", translation: "совет, советы", example: "Thanks for the advice!" },
        { word: "get better", ipa: "/ɡet ˈbetər/", translation: "поправляться, выздоравливать", example: "Get better soon!" }
      ],
      dialogue: {
        title: "You sound terrible",
        context: "Аня звонит другу Лукасу и слышит, что он заболел.",
        lines: [
          { speaker: "Anya", text: "Hi, Lucas. You sound terrible. Are you OK?", translation: "Привет, Лукас. Голос у тебя ужасный. Ты как?" },
          { speaker: "Lucas", text: "Not really. I have a bad cold and a sore throat.", translation: "Не очень. Сильная простуда, и горло болит." },
          { speaker: "Anya", text: "Do you have a fever?", translation: "Температура есть?" },
          { speaker: "Lucas", text: "A little. What should I do? I have an important meeting tomorrow.", translation: "Небольшая. Что мне делать? Завтра важная встреча." },
          { speaker: "Anya", text: "I think you should stay at home and rest. You shouldn't go to work like this.", translation: "Думаю, тебе стоит остаться дома и отдохнуть. В таком состоянии на работу не надо." },
          { speaker: "Lucas", text: "Maybe you're right. Should I take some medicine?", translation: "Может, ты и права. Мне выпить какое-нибудь лекарство?" },
          { speaker: "Anya", text: "Ask at the pharmacy. And you should drink a lot of warm tea with lemon.", translation: "Спроси в аптеке. И пей побольше тёплого чая с лимоном." },
          { speaker: "Lucas", text: "OK, thanks for the advice.", translation: "Ладно, спасибо за совет." },
          { speaker: "Anya", text: "Get better soon!", translation: "Выздоравливай скорее!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "You look tired. You ___ go to bed early.", options: ["should to", "shoulds", "should"], answer: 2, explanation: "should одинаково для всех лиц, после него глагол без to." },
        { id: "e2", type: "choice", prompt: "You have a fever. You ___ go to the gym today.", options: ["should", "shouldn't", "don't should"], answer: 1, explanation: "С температурой в спортзал не стоит: shouldn't. Форма «don't should» не существует." },
        { id: "e3", type: "choice", prompt: "I have a terrible headache. ___ I take a pill?", options: ["Do", "Should", "Am"], answer: 1, explanation: "Спрашиваем совета: Should I…? — без do." },
        { id: "e4", type: "gap", prompt: "She has a sore throat. She ___ eat ice cream.", answers: ["shouldn't", "should not"], hint: "«не стоит»", explanation: "Совет «не делай» — shouldn't." },
        { id: "e5", type: "gap", prompt: "You should ___ more water.", answers: ["drink"], hint: "drink", explanation: "После should — глагол в начальной форме без to." },
        { id: "e6", type: "gap", prompt: "What ___ I do? I can't sleep at night.", answers: ["should", "can", "shall"], hint: "просим совета: «Что мне делать?»", explanation: "What should I do? — главный вопрос, когда просим совета." },
        { id: "e7", type: "order", prompt: "Собери совет.", answer: "I think you should see a doctor.", distractors: ["to"] },
        { id: "e8", type: "order", prompt: "Собери совет.", answer: "You shouldn't go to work with a fever.", distractors: ["don't"] },
        { id: "e9", type: "match", prompt: "Сопоставь слова и перевод.", pairs: [["headache", "головная боль"], ["cough", "кашель"], ["sore throat", "боль в горле"], ["fever", "температура"], ["runny nose", "насморк"], ["pharmacy", "аптека"]] },
        { id: "e10", type: "listen", audio: "Hello, doctor. I have a stomachache and I feel sick. — I see. You shouldn't eat anything heavy today. Drink water and have some plain rice in the evening. If you don't feel better tomorrow, come back.", prompt: "What does the doctor tell the patient to do?", options: ["Eat a big dinner", "Drink water and eat plain rice", "Take a hot bath"], answer: 1 },
        { id: "e11", type: "dictation", audio: "You should stay in bed and rest." },
        { id: "e12", type: "speak", phrase: "What should I take for a sore throat?", translation: "Что мне принять от боли в горле?" },
        {
          id: "e13",
          type: "reading",
          title: "Ask Dr. Molly",
          passage: "Dear Dr. Molly, I'm a student, and I often get headaches in the evening. I study at my computer for eight hours a day, and I drink four cups of coffee. What should I do? Mark\n\nDear Mark, first, you shouldn't sit at the computer for so long without a break. Every hour you should stand up and walk for five minutes. Look out of the window, because your eyes need a rest too. Second, four cups of coffee is too much. Try water or green tea instead. And you should go to bed before midnight. If the headaches don't stop in two weeks, you should see a doctor. Dr. Molly",
          questions: [
            { prompt: "When does Mark usually get headaches?", options: ["In the morning", "In the evening", "After midnight"], answer: 1 },
            { prompt: "What does Dr. Molly say about coffee?", options: ["Mark drinks too much of it", "Mark should drink more of it", "It helps with headaches"], answer: 0 },
            { prompt: "What should Mark do every hour?", options: ["Drink a cup of tea", "Call a doctor", "Stand up and walk"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Совет: should + глагол без to; запрет-совет: shouldn't.",
        "У should нет -s и нет do: She should rest. Should I go?",
        "Просим совета: What should I do? Смягчаем: I think you should… / I don't think you should…"
      ]
    },
    {
      id: "a2-u7-l2",
      title: "Do I have to?",
      topic: "have to / don't have to",
      grammarRef: "have-to",
      theory: "**have to** — «надо, приходится, нужно» (обязанность из-за правил или обстоятельств). С he / she / it — **has to**.\n- I have to take this medicine twice a day. — Мне надо принимать это лекарство два раза в день.\n- My dad has to get up at five. — Папе приходится вставать в пять.\n\nВопрос и отрицание — как у обычного глагола, с **do / does**:\n- Do I have to make an appointment? — Мне нужно записываться?\n- Does she have to stay in the hospital? — Ей нужно лежать в больнице?\n\nПрошедшее время — **had to**: Yesterday I had to wait for two hours. — Вчера мне пришлось ждать два часа.\n\n**don't have to** = «не нужно, не обязательно» (можно, но не обязательно):\n- You don't have to come early. — Можно не приходить рано.\n- He doesn't have to pay. — Ему не надо платить.\n\n**Главная ловушка для русскоговорящих.** «Ты не должен» по-русски может значить и «не обязан», и «нельзя». А don't have to — **только «не обязательно»**. You don't have to eat this — это не «тебе нельзя это есть», а «можешь не есть, если не хочешь». Для запрета есть другие слова, о них поговорим позже.\n\n**Другие ошибки:** «She have to» (нужно has to), «Does she has to» (после does — have), «I have go» (после have нужно to: I have to go).",
      examples: [
        ["I have to take these pills after meals.", "Эти таблетки мне надо пить после еды."],
        ["Does he have to stay in bed?", "Ему нужно соблюдать постельный режим?"],
        ["You don't have to make an appointment. Just come in the morning.", "Записываться не нужно. Просто приходите утром."],
        ["My mom has to check her blood pressure every day.", "Маме приходится каждый день измерять давление."],
        ["We had to wait for an hour at the clinic.", "В поликлинике нам пришлось ждать час."],
        ["You don't have to go to the gym to stay healthy.", "Чтобы быть здоровым, не обязательно ходить в спортзал."]
      ],
      vocab: [
        { word: "healthy", ipa: "/ˈhelθi/", translation: "здоровый, полезный", example: "Fish is very healthy." },
        { word: "work out", ipa: "/wɜːrk aʊt/", translation: "тренироваться, заниматься спортом", example: "I work out three times a week." },
        { word: "gym", ipa: "/dʒɪm/", translation: "спортзал", example: "The gym is open until eleven." },
        { word: "diet", ipa: "/ˈdaɪət/", translation: "рацион, питание; диета", example: "A good diet has a lot of vegetables." },
        { word: "junk food", ipa: "/dʒʌŋk fuːd/", translation: "вредная еда, фастфуд", example: "I try not to eat junk food." },
        { word: "sugar", ipa: "/ˈʃʊɡər/", translation: "сахар", example: "The doctor says I have to eat less sugar." },
        { word: "check-up", ipa: "/ˈtʃekʌp/", translation: "медосмотр, обследование", example: "I have a check-up once a year." },
        { word: "blood test", ipa: "/blʌd test/", translation: "анализ крови", example: "You have to do a blood test." },
        { word: "blood pressure", ipa: "/blʌd ˈpreʃər/", translation: "давление (кровяное)", example: "The nurse checked my blood pressure." },
        { word: "pill", ipa: "/pɪl/", translation: "таблетка", example: "Take one pill in the morning." },
        { word: "on an empty stomach", ipa: "/ɑːn ən ˈempti ˈstʌmək/", translation: "натощак", example: "Take this medicine on an empty stomach." },
        { word: "clinic", ipa: "/ˈklɪnɪk/", translation: "поликлиника, клиника", example: "The clinic opens at eight." },
        { word: "allergic", ipa: "/əˈlɜːrdʒɪk/", translation: "с аллергией (be allergic to — аллергия на)", example: "I'm allergic to cats." }
      ],
      dialogue: {
        title: "A call to the clinic",
        context: "Олег звонит в клинику, чтобы узнать, как сдать анализ крови.",
        lines: [
          { speaker: "Receptionist", text: "Green Hill Clinic, good morning. How can I help you?", translation: "Клиника «Грин-Хилл», доброе утро. Чем могу помочь?" },
          { speaker: "Oleg", text: "Hello. My doctor says I have to do a blood test. Do I have to make an appointment?", translation: "Здравствуйте. Врач сказал, что мне надо сдать анализ крови. Нужно записываться?" },
          { speaker: "Receptionist", text: "No, you don't have to. Just come between eight and ten.", translation: "Нет, не нужно. Просто приходите с восьми до десяти." },
          { speaker: "Oleg", text: "Do I have to come on an empty stomach?", translation: "Приходить надо натощак?" },
          { speaker: "Receptionist", text: "Yes, you do. You can drink water, but don't eat anything or drink coffee.", translation: "Да. Воду пить можно, а есть и пить кофе — нет." },
          { speaker: "Oleg", text: "OK. Do I have to bring anything?", translation: "Понятно. Нужно что-нибудь взять с собой?" },
          { speaker: "Receptionist", text: "Just your passport and the form from your doctor.", translation: "Только паспорт и направление от врача." },
          { speaker: "Oleg", text: "Great. And when can I get the results?", translation: "Отлично. А когда будут результаты?" },
          { speaker: "Receptionist", text: "You don't have to come back for them. We'll send them by email.", translation: "За ними не нужно приходить. Мы пришлём их на почту." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "My sister is a nurse. She ___ work at night sometimes.", options: ["have to", "has to", "has"], answer: 1, explanation: "She → has to." },
        { id: "e2", type: "choice", prompt: "It's Sunday! We ___ get up early.", options: ["don't have to", "doesn't have to", "haven't to"], answer: 0, explanation: "В воскресенье вставать рано не обязательно: we → don't have to." },
        { id: "e3", type: "choice", prompt: "You don't have to pay. Что это значит?", options: ["Платить нельзя.", "Платить не обязательно.", "Надо заплатить."], answer: 1, explanation: "don't have to — «не обязательно», а не запрет." },
        { id: "e4", type: "gap", prompt: "___ I have to bring my passport?", answers: ["Do"], hint: "do / does", explanation: "Вопрос с have to строится через do: Do I have to…?" },
        { id: "e5", type: "gap", prompt: "Yesterday I ___ to stay at home because I was ill.", answers: ["had"], hint: "have to в прошедшем", explanation: "Прошедшее от have to — had to." },
        { id: "e6", type: "gap", prompt: "Tim is allergic to nuts, so he ___ to read the labels on food.", answers: ["has"], hint: "have to", explanation: "He → has to." },
        { id: "e7", type: "gap", prompt: "You ___ come to the clinic for the results. We'll email them.", answers: ["don't have to", "do not have to"], hint: "«не обязательно»", explanation: "Приходить не нужно — don't have to." },
        { id: "e8", type: "order", prompt: "Собери вопрос.", answer: "Do you have to take these pills every day?", distractors: ["has"] },
        { id: "e9", type: "order", prompt: "Собери предложение.", answer: "She doesn't have to work on Fridays.", distractors: ["don't"] },
        { id: "e10", type: "match", prompt: "Сопоставь слова и перевод.", pairs: [["healthy", "здоровый"], ["junk food", "вредная еда"], ["work out", "тренироваться"], ["blood test", "анализ крови"], ["pill", "таблетка"], ["check-up", "медосмотр"]] },
        { id: "e11", type: "listen", audio: "Good news, Mr. Brown. Your blood test is fine. You don't have to take the pills anymore. But you have to eat less sugar and walk every day.", prompt: "What does Mr. Brown have to do now?", options: ["Take pills every day", "Eat less sugar and walk", "Do another blood test"], answer: 1 },
        { id: "e12", type: "dictation", audio: "Do I have to come on an empty stomach?" },
        { id: "e13", type: "speak", phrase: "You don't have to make an appointment.", translation: "Записываться не нужно." },
        {
          id: "e14",
          type: "reading",
          title: "A nurse's life",
          passage: "Hi, I'm Dina, and I'm a nurse at a children's hospital. My job isn't easy. I have to start work at seven, so I have to get up at half past five. Every morning I have to check the children's temperature and give them their medicine. Some weeks I have to work at night. But there are good things too. I don't have to wear a suit, just my blue uniform. And on my days off, I don't have to set an alarm! Last week I had to stay at work for fourteen hours because a lot of children were ill. I was very tired, but the kids gave me a drawing, and I smiled all the way home.",
          questions: [
            { prompt: "What time does Dina get up?", options: ["At seven", "At half past five", "At five"], answer: 1 },
            { prompt: "What does Dina have to do every morning?", options: ["Wear a suit", "Set two alarms", "Check the children's temperature"], answer: 2 },
            { prompt: "Why did she have to work for fourteen hours last week?", options: ["A lot of children were ill", "She wanted more money", "Another nurse was on vacation"], answer: 0 }
          ]
        }
      ],
      summary: [
        "have to / has to — «надо, приходится»; в прошлом — had to.",
        "Вопросы и отрицания — с do / does: Do I have to…? She doesn't have to…",
        "don't have to — «не обязательно», а не «нельзя»."
      ]
    },
    {
      id: "a2-u7-l3",
      title: "At the doctor's",
      topic: "Тело и у врача",
      grammarRef: "modal-verbs",
      theory: "Как рассказать врачу, что болит? По-русски мы говорим «болит спина», «болит нога» — без «моя». В английском почти всегда нужно **притяжательное слово**: **My back hurts.** My knee hurts. Не «Back hurts» и не «Hurts leg».\n\n**Основные фразы пациента:**\n- My back hurts. / My shoulder hurts. — Болит спина / плечо.\n- I have a pain in my chest. — У меня боль в груди.\n- I hurt my wrist. — Я повредил запястье. (hurt — hurt — hurt)\n- I twisted my ankle. — Я подвернул ногу (лодыжку).\n- My knee is swollen. — Колено распухло.\n\n**Вопросы врача:** What's the matter? — На что жалуетесь? Where does it hurt? — Где болит? When did it start? — Когда началось? Are you allergic to anything? — У вас есть аллергия?\n\n**Советы и предписания** — это грамматика юнита: You should put some ice on it. — Приложите лёд. You have to take this twice a day. — Принимать два раза в день. You don't have to stay in bed. — Лежать не обязательно.\n\n**Типичные ошибки:** забытое my («I hurt leg» вместо I hurt my leg) и забытое -s: My head hurts (он болит — hurts, как works). Говоря о боли, обычно используют a pain in my…: I have a pain in my side.",
      examples: [
        ["My back hurts when I sit for a long time.", "У меня болит спина, когда я долго сижу."],
        ["I twisted my ankle on the stairs.", "Я подвернул ногу на лестнице."],
        ["Where does it hurt? — Here, in my shoulder.", "Где болит? — Вот здесь, в плече."],
        ["Your knee is swollen. You should put some ice on it.", "Колено распухло. Приложите к нему лёд."],
        ["I need a prescription for these pills.", "Мне нужен рецепт на эти таблетки."],
        ["The doctor sent me for an X-ray.", "Врач отправил меня на рентген."]
      ],
      vocab: [
        { word: "back", ipa: "/bæk/", translation: "спина", example: "I have a pain in my back." },
        { word: "shoulder", ipa: "/ˈʃoʊldər/", translation: "плечо", example: "My shoulder hurts after the gym." },
        { word: "knee", ipa: "/niː/", translation: "колено", example: "He fell and hurt his knee." },
        { word: "ankle", ipa: "/ˈæŋkəl/", translation: "лодыжка", example: "I twisted my ankle while running." },
        { word: "wrist", ipa: "/rɪst/", translation: "запястье", example: "She wears a watch on her left wrist." },
        { word: "chest", ipa: "/tʃest/", translation: "грудь, грудная клетка", example: "I have a pain in my chest." },
        { word: "hurt", ipa: "/hɜːrt/", translation: "болеть; ушибить, повредить", example: "My feet hurt after the long walk." },
        { word: "pain", ipa: "/peɪn/", translation: "боль", example: "The pain is worse at night." },
        { word: "swollen", ipa: "/ˈswoʊlən/", translation: "опухший, распухший", example: "His ankle is very swollen." },
        { word: "twist", ipa: "/twɪst/", translation: "подвернуть, вывихнуть", example: "Be careful, don't twist your ankle!" },
        { word: "painkiller", ipa: "/ˈpeɪnkɪlər/", translation: "обезболивающее", example: "Take a painkiller before bed." },
        { word: "prescription", ipa: "/prɪˈskrɪpʃən/", translation: "рецепт (врача)", example: "You need a prescription for this medicine." },
        { word: "X-ray", ipa: "/ˈeksreɪ/", translation: "рентген, рентгеновский снимок", example: "The X-ray shows no problems." },
        { word: "symptom", ipa: "/ˈsɪmptəm/", translation: "симптом", example: "What are your symptoms?" }
      ],
      dialogue: {
        title: "A volleyball injury",
        context: "Ханна подвернула ногу на волейболе и пришла к врачу.",
        lines: [
          { speaker: "Doctor", text: "Good afternoon. What's the matter?", translation: "Добрый день. На что жалуетесь?" },
          { speaker: "Hannah", text: "I twisted my ankle at volleyball yesterday.", translation: "Вчера на волейболе подвернула ногу." },
          { speaker: "Doctor", text: "Let me see. Where does it hurt?", translation: "Давайте посмотрим. Где болит?" },
          { speaker: "Hannah", text: "Here, on the side. And it hurts when I walk.", translation: "Вот здесь, сбоку. И больно, когда хожу." },
          { speaker: "Doctor", text: "Yes, it's swollen. I don't think it's broken, but you should have an X-ray.", translation: "Да, есть отёк. Не думаю, что перелом, но рентген лучше сделать." },
          { speaker: "Hannah", text: "OK. Do I have to stay at home?", translation: "Хорошо. Мне нужно сидеть дома?" },
          { speaker: "Doctor", text: "No, you don't have to stay at home, but you shouldn't play sports for two weeks.", translation: "Нет, сидеть дома не обязательно, но две недели никакого спорта." },
          { speaker: "Hannah", text: "And what about the pain?", translation: "А что делать с болью?" },
          { speaker: "Doctor", text: "Here's a prescription for a painkiller. You should also put ice on it three times a day.", translation: "Вот рецепт на обезболивающее. И прикладывайте лёд три раза в день." },
          { speaker: "Hannah", text: "Thank you, doctor.", translation: "Спасибо, доктор." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "I can't play tennis today. My wrist ___.", options: ["hurt", "hurts", "hurting"], answer: 1, explanation: "My wrist = it, поэтому hurts." },
        { id: "e2", type: "choice", prompt: "Выбери правильную жалобу.", options: ["I have a pain in my chest.", "I have a pain in chest.", "Chest hurts me."], answer: 0, explanation: "С частями тела нужно my: a pain in my chest." },
        { id: "e3", type: "choice", prompt: "I fell down the stairs and ___ my ankle.", options: ["swollen", "twisted", "hurts"], answer: 1, explanation: "Подвернул (в прошлом) — twisted." },
        { id: "e4", type: "gap", prompt: "Where does it ___? — Here, in my knee.", answers: ["hurt"], hint: "«болеть»", explanation: "После does — глагол без -s: Where does it hurt?" },
        { id: "e5", type: "gap", prompt: "The doctor gave me a ___ for some medicine.", answers: ["prescription"], hint: "рецепт", explanation: "Рецепт врача — prescription (recipe — это рецепт блюда)." },
        { id: "e6", type: "gap", prompt: "I sit at a computer all day, and now my ___ hurts.", answers: ["back"], hint: "спина", explanation: "Спина — back." },
        { id: "e7", type: "order", prompt: "Собери совет врача.", answer: "You should put some ice on your knee.", distractors: ["to"] },
        { id: "e8", type: "order", prompt: "Собери жалобу.", answer: "My shoulder hurts when I lift my arm.", distractors: ["hurt"] },
        { id: "e9", type: "match", prompt: "Сопоставь части тела и перевод.", pairs: [["knee", "колено"], ["ankle", "лодыжка"], ["wrist", "запястье"], ["shoulder", "плечо"], ["chest", "грудь"], ["back", "спина"]] },
        { id: "e10", type: "listen", audio: "Good morning, doctor. My back hurts. It started on Sunday after I worked in the garden all day. It hurts a lot when I bend down.", prompt: "When did the problem start?", options: ["This morning", "On Sunday", "On Monday"], answer: 1 },
        { id: "e11", type: "dictation", audio: "My knee is swollen and it hurts." },
        { id: "e12", type: "speak", phrase: "I twisted my ankle, and now it hurts.", translation: "Я подвернул ногу, и теперь она болит." },
        {
          id: "e13",
          type: "reading",
          title: "Clean windows",
          passage: "Last Saturday Pavel decided to clean the windows in his apartment. He stood on a chair, but the chair moved and he fell. At first he felt fine, but in the evening his wrist was swollen and he couldn't hold a cup. On Sunday his wife took him to the hospital. The doctor looked at his wrist and sent him for an X-ray. 'Good news,' she said. 'It isn't broken. You twisted it badly.' She gave Pavel a prescription for a painkiller. 'You should put ice on your wrist. You don't have to wear a cast, but you shouldn't lift anything heavy for two weeks.' Now Pavel says his wife has to clean the windows next time!",
          questions: [
            { prompt: "How did Pavel hurt his wrist?", options: ["He fell from a chair", "He played tennis", "He lifted something heavy"], answer: 0 },
            { prompt: "What did the X-ray show?", options: ["The wrist was broken", "The wrist wasn't broken", "Nothing, Pavel didn't have an X-ray"], answer: 1 },
            { prompt: "What doesn't Pavel have to do?", options: ["Put ice on his wrist", "Take a painkiller", "Wear a cast"], answer: 2 }
          ]
        }
      ],
      summary: [
        "С частями тела нужно my: My back hurts. I hurt my knee.",
        "Жалобы: I have a pain in my… / I twisted my ankle. / My knee is swollen.",
        "Врач спрашивает: What's the matter? Where does it hurt? — и советует с should и have to."
      ]
    }
  ]
};

export default unit;
