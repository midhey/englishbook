import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b2-u5",
  title: "Regrets. Сожаления",
  description: "Третий тип условных, wish и if only: учимся говорить о том, что могло сложиться иначе, и о главных решениях в жизни.",
  lessons: [
    {
      id: "b2-u5-l1",
      title: "If I had known: third conditional",
      topic: "Third conditional",
      grammarRef: "conditionals",
      theory: "**Third conditional** — условие, которое уже не может выполниться: речь о прошлом, которое сложилось иначе. По-русски это «если бы… то бы…» о прошлом: «Если бы я вышел раньше, я бы успел на поезд» (но я не вышел и не успел).\n\n**Форма:** If + had + V3, … would have + V3.\n\n- If I had left earlier, I would have caught the train.\n- Части можно поменять местами, тогда запятая не нужна: I would have caught the train if I had left earlier.\n\nВместо would have можно сказать **could have** (смог бы) или **might have** (возможно, …): If she had asked, I could have helped.\n\nВ разговоре и had, и would сокращаются до **'d**: If I'd known, I'd have called. Первое 'd — это had, второе — would (оно всегда стоит перед have).\n\n**Типичная ошибка русскоговорящих:** ставить would в часть с if, ведь по-русски «бы» есть в обеих частях. Неверно: ~~If I would have known~~. Верно: If I had known. В части с if — только had + V3.\n\nСравни со вторым типом: If I had money, I would buy it — сейчас, нереально. If I had had money, I would have bought it — тогда, и уже ничего не изменить. Да, had had — это нормально: первое had — вспомогательный глагол, второе — V3 от have.",
      examples: [
        ["If we had booked the tickets in advance, we would have saved a lot of money.", "Если бы мы забронировали билеты заранее, то сильно бы сэкономили."],
        ["If you hadn't reminded me, I would have forgotten about the meeting.", "Если бы ты мне не напомнил, я бы забыл о встрече."],
        ["She wouldn't have passed the interview if she hadn't prepared so carefully.", "Она бы не прошла собеседование, если бы так тщательно не готовилась."],
        ["If it hadn't rained, we could have had the picnic outside.", "Если бы не дождь, мы могли бы устроить пикник на улице."],
        ["What would you have done if you had missed the last bus?", "Что бы ты сделал, если бы опоздал на последний автобус?"],
        ["If I'd known you were in town, I'd have called you.", "Если бы я знал, что ты в городе, я бы тебе позвонил."]
      ],
      vocab: [
        { word: "regret", ipa: "/rɪˈɡret/", translation: "сожалеть; сожаление", example: "I don't regret a single day of that trip." },
        { word: "in advance", ipa: "/ɪn ədˈvæns/", translation: "заранее", example: "If we had paid in advance, we would have gotten a discount." },
        { word: "opportunity", ipa: "/ˌɑːpərˈtuːnəti/", translation: "возможность, шанс", example: "It was a great opportunity, and I missed it." },
        { word: "consequence", ipa: "/ˈkɑːnsəkwens/", translation: "последствие", example: "Nobody thought about the consequences." },
        { word: "take a risk", ipa: "/teɪk ə ˈrɪsk/", translation: "рискнуть", example: "If she hadn't taken a risk, she would never have started her business." },
        { word: "hesitate", ipa: "/ˈhezɪteɪt/", translation: "колебаться, медлить", example: "He hesitated for a second and lost his chance." },
        { word: "look back", ipa: "/lʊk ˈbæk/", translation: "оглядываться назад, вспоминать", example: "When I look back, I can see where I went wrong." },
        { word: "avoid", ipa: "/əˈvɔɪd/", translation: "избегать, избежать", example: "We could have avoided the traffic if we had left at six." },
        { word: "miss out on", ipa: "/mɪs ˈaʊt ɑːn/", translation: "упустить, пропустить (что-то хорошее)", example: "I missed out on the concert because I was sick." },
        { word: "by chance", ipa: "/baɪ ˈtʃæns/", translation: "случайно", example: "We met by chance at a friend's wedding." },
        { word: "turn down", ipa: "/tɜːrn ˈdaʊn/", translation: "отклонить, отказаться (от предложения)", example: "If I hadn't turned down that job, I would be living in Dubai now." }
      ],
      dialogue: {
        title: "The missed flight",
        context: "Лео опоздал на самолёт и обсуждает это с подругой Прией.",
        lines: [
          { speaker: "Leo", text: "I can't believe it. If I had left home ten minutes earlier, I would have caught my flight.", translation: "Не могу поверить. Если бы я вышел из дома на десять минут раньше, я бы успел на рейс." },
          { speaker: "Priya", text: "Why didn't you?", translation: "А почему не вышел?" },
          { speaker: "Leo", text: "My alarm didn't go off. If I hadn't stayed up so late, I wouldn't have needed it at all.", translation: "Будильник не сработал. Если бы я не засиделся допоздна, он бы мне вообще не понадобился." },
          { speaker: "Priya", text: "Well, if you had booked a later flight, you wouldn't have been in such a rush.", translation: "Ну, если бы ты взял билет на рейс попозже, тебе бы не пришлось так спешить." },
          { speaker: "Leo", text: "True, but the later one cost twice as much.", translation: "Это правда, но поздний стоил вдвое дороже." },
          { speaker: "Priya", text: "And now you've paid for two tickets.", translation: "А теперь ты заплатил за два билета." },
          { speaker: "Leo", text: "Don't remind me. If I'd known this would happen, I'd have taken the train.", translation: "Не напоминай. Если бы я знал, что так выйдет, поехал бы поездом." },
          { speaker: "Priya", text: "Look on the bright side: you've learned something. Next time, set two alarms.", translation: "Смотри на это с хорошей стороны: ты кое-чему научился. В следующий раз ставь два будильника." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "If Tom ___ the instructions, he wouldn't have broken the printer.", options: ["had read", "would read", "has read", "reads"], answer: 0, explanation: "В части с if в третьем типе — had + V3: had read." },
        { id: "e2", type: "choice", prompt: "If you had told me about last night's party, I ___.", options: ["would come", "would have come", "had come", "will come"], answer: 1, explanation: "Вечеринка уже прошла, результат тоже в прошлом: would have + V3." },
        { id: "e3", type: "gap", prompt: "If the driver had been more careful, the accident ___ happened.", hint: "would + not", answers: ["would not have"], explanation: "Нереальный результат в прошлом: wouldn't have + V3." },
        { id: "e4", type: "gap", prompt: "We ___ the match if our best player hadn't been injured.", hint: "win, would", answers: ["would have won"], explanation: "Результатная часть третьего типа: would have + V3 (won)." },
        { id: "e5", type: "gap", prompt: "If she ___ her passport, she could have flown to Rome with us.", hint: "not / lose", answers: ["had not lost"], explanation: "Условие в прошлом, которое не выполнилось: hadn't + V3." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Она бы тебе позвонила, если бы у неё был твой номер».", answer: "She would have called you if she had had your number.", distractors: ["will", "has"] },
        { id: "e7", type: "match", prompt: "Сопоставь слова и переводы.", pairs: [["regret", "сожаление"], ["opportunity", "возможность"], ["consequence", "последствие"], ["in advance", "заранее"], ["hesitate", "колебаться"]] },
        { id: "e8", type: "listen", audio: "If Anna had checked the weather forecast, she would have taken an umbrella.", prompt: "Взяла ли Анна зонт?", options: ["Да, взяла", "Нет, не взяла", "Об этом ничего не сказано"], answer: 1 },
        { id: "e9", type: "dictation", audio: "If I had known, I would have called you." },
        { id: "e10", type: "speak", phrase: "If we had taken a taxi, we wouldn't have been late.", translation: "Если бы мы взяли такси, мы бы не опоздали." },
        {
          id: "e11", type: "reading", title: "A Lucky Mistake",
          passage: "Three years ago, Marta was on her way to a job interview at a large bank when she got on the wrong train. By the time she noticed, she was forty minutes away from the city center. She called the bank, but the manager said they could not wait.\n\nUpset, Marta got off at a small station and went into the only café nearby. The owner, an elderly man named Felix, saw that she was close to tears and brought her a cup of tea. They started talking, and it turned out that Felix was looking for someone to help him run the café and its tiny bakery. Marta had always loved baking, but she had never thought of it as a real job.\n\nToday Marta runs the café herself, and Felix comes in every morning for his coffee. 'If I hadn't taken the wrong train, I would never have met Felix,' she says. 'And if he hadn't brought me that tea, I would probably have gone straight home and cried.' She admits that the bank job would have paid more. 'But I wouldn't have been half as happy. Sometimes a mistake is the best plan you never made.'",
          questions: [
            { prompt: "Why did Marta miss her interview?", options: ["She overslept.", "She took the wrong train.", "The bank canceled it.", "She got lost in the city."], answer: 1 },
            { prompt: "What did Felix need?", options: ["A new bank account", "Someone to help him run the café", "A ride home", "A cake for a wedding"], answer: 1 },
            { prompt: "How does Marta feel about the bank job now?", options: ["She regrets missing it.", "She thinks it would have made her happier.", "She is glad things turned out differently.", "She still applies there every year."], answer: 2 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Which sentence is correct?", options: ["If I would have seen the sign, I would have stopped.", "If I had seen the sign, I would have stopped.", "If I had seen the sign, I will stop.", "If I saw the sign, I would have stopped."], answer: 1, explanation: "В части с if — had + V3, в другой части — would have + V3. Would в части с if не ставится." },
        { id: "e13", type: "gap", prompt: "If you had asked me, I ___ have lent you my car.", hint: "смог бы", answers: ["could"], explanation: "could have + V3 — «смог бы» в прошлом." }
      ],
      summary: [
        "Third conditional — о прошлом, которое уже не изменить: If + had + V3, would have + V3.",
        "В части с if никогда не ставь would: If I had known, а не If I would have known.",
        "Вместо would have можно could have (смог бы) или might have (возможно).",
        "В речи: If I'd known, I'd have… — первое 'd = had, второе 'd = would."
      ]
    },
    {
      id: "b2-u5-l2",
      title: "I wish I had…: wish and if only",
      topic: "wish / if only",
      grammarRef: "wishes",
      theory: "**wish** и **if only** помогают говорить о том, что нас не устраивает и что хотелось бы изменить. If only — то же самое, но эмоциональнее: «Ах, если бы…».\n\nТри схемы:\n\n- **Сожаление о настоящем:** wish + Past Simple. I wish I knew the answer. — Жаль, что я не знаю ответа. С be в аккуратной речи часто were для всех лиц: I wish I were taller; в разговоре можно was.\n- **Сожаление о прошлом:** wish + Past Perfect. I wish I had listened to you. — Жаль, что я тебя не послушал.\n- **Недовольство чужим поведением, желание перемен:** wish + would. I wish you would stop interrupting me. — Хоть бы ты перестал меня перебивать. Про себя так не говорят: не ~~I wish I would~~.\n\nО способности — **could**: I wish I could swim. — Жаль, что я не умею плавать.\n\nЛогика простая: время «сдвигается назад». Реальность в настоящем → Past Simple после wish; реальность в прошлом → Past Perfect.\n\n**Типичная ошибка:** переводить «жаль, что я не…» дословно. По-русски есть отрицание, а по-английски его часто нет: «Жаль, что я не богат» → I wish I were rich. И ещё: после wish не ставят will: не ~~I wish it will stop raining~~, а I wish it would stop raining. А если ты просто надеешься на что-то реальное, нужен **hope**: I hope you feel better soon.",
      examples: [
        ["I wish I lived closer to the sea.", "Жаль, что я не живу ближе к морю."],
        ["If only I had saved the file before my laptop crashed!", "Ах, если бы я сохранил файл, пока ноутбук не завис!"],
        ["She wishes she could speak Spanish.", "Ей жаль, что она не говорит по-испански."],
        ["I wish my neighbors would turn the music down.", "Хоть бы соседи сделали музыку потише."],
        ["Do you ever wish you had studied medicine?", "Ты никогда не жалеешь, что не пошёл учиться на врача?"],
        ["I wish it weren't so cold today.", "Жаль, что сегодня так холодно."]
      ],
      vocab: [
        { word: "if only", ipa: "/ɪf ˈoʊnli/", translation: "если бы только, ах, если бы", example: "If only I had more time!" },
        { word: "afford", ipa: "/əˈfɔːrd/", translation: "позволить себе (по деньгам)", example: "I wish we could afford a bigger apartment." },
        { word: "complain", ipa: "/kəmˈpleɪn/", translation: "жаловаться", example: "I wish you wouldn't complain about everything." },
        { word: "envy", ipa: "/ˈenvi/", translation: "завидовать; зависть", example: "I envy people who can sleep anywhere." },
        { word: "patient", ipa: "/ˈpeɪʃənt/", translation: "терпеливый", example: "I wish I were more patient with my kids." },
        { word: "stubborn", ipa: "/ˈstʌbərn/", translation: "упрямый", example: "He's too stubborn to admit he was wrong." },
        { word: "interrupt", ipa: "/ˌɪntəˈrʌpt/", translation: "перебивать", example: "Sorry to interrupt, but your taxi is here." },
        { word: "tidy up", ipa: "/ˌtaɪdi ˈʌp/", translation: "прибраться, навести порядок", example: "Let's tidy up before the guests arrive." },
        { word: "homesick", ipa: "/ˈhoʊmsɪk/", translation: "скучающий по дому", example: "During her first month abroad she was terribly homesick." },
        { word: "fluent", ipa: "/ˈfluːənt/", translation: "свободно владеющий (языком), беглый", example: "I wish I were fluent in French." }
      ],
      dialogue: {
        title: "Kitchen wars",
        context: "Соседи по квартире Надя и Сэм выясняют, кто должен мыть посуду.",
        lines: [
          { speaker: "Nadia", text: "I wish you would tidy up the kitchen after dinner.", translation: "Хоть бы ты убирал на кухне после ужина." },
          { speaker: "Sam", text: "Sorry. I wish I had more time in the evenings.", translation: "Прости. Жаль, что у меня так мало времени по вечерам." },
          { speaker: "Nadia", text: "You always say that. If only you were a bit more organized!", translation: "Ты всегда так говоришь. Если бы ты был хоть чуть-чуть организованнее!" },
          { speaker: "Sam", text: "Fair enough. Honestly, I wish we could afford a dishwasher.", translation: "Справедливо. Честно, жаль, что мы не можем позволить себе посудомойку." },
          { speaker: "Nadia", text: "Me too. I wish we hadn't spent so much on that sofa.", translation: "Мне тоже. Зря мы столько потратили на тот диван." },
          { speaker: "Sam", text: "But you love that sofa!", translation: "Но ты же обожаешь этот диван!" },
          { speaker: "Nadia", text: "I do. I just wish it could wash the dishes.", translation: "Обожаю. Жаль только, что он не умеет мыть посуду." },
          { speaker: "Sam", text: "Okay, okay. I'll do them tonight, I promise.", translation: "Ладно, ладно. Сегодня помою, обещаю." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "I'm so tired. I wish I ___ to bed earlier last night.", options: ["went", "had gone", "would go", "have gone"], answer: 1, explanation: "Сожаление о прошлом (last night): wish + Past Perfect." },
        { id: "e2", type: "choice", prompt: "Your neighbor is drilling the wall right now, and it's driving you crazy. What do you say?", options: ["I wish he will stop.", "I wish he stops.", "I wish he would stop.", "I wish he has stopped."], answer: 2, explanation: "Раздражение из-за чужого поведения и желание, чтобы оно изменилось: wish + would." },
        { id: "e3", type: "gap", prompt: "I don't speak Italian, and I really wish I ___ Italian.", hint: "speak", answers: ["spoke", "could speak"], explanation: "Сожаление о настоящем: wish + Past Simple (spoke) или could + глагол." },
        { id: "e4", type: "gap", prompt: "We missed the sunset. If only we ___ earlier!", hint: "leave", answers: ["had left"], explanation: "Сожаление о прошлом: if only + Past Perfect." },
        { id: "e5", type: "gap", prompt: "It's freezing in here. I wish it ___ so cold.", hint: "not / be", answers: ["were not", "was not"], explanation: "Сожаление о настоящем: wish + Past Simple. С be подходят и were, и was." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Жаль, что я не согласился на ту работу».", answer: "I wish I had taken that job.", distractors: ["would", "have"] },
        { id: "e7", type: "match", prompt: "Сопоставь ситуацию и сожаление.", pairs: [["I can't drive.", "I wish I could drive."], ["I didn't call her.", "I wish I had called her."], ["He keeps shouting.", "I wish he would stop shouting."], ["I'm not very tall.", "I wish I were taller."]] },
        { id: "e8", type: "listen", audio: "I wish I hadn't eaten that third piece of cake.", prompt: "Что чувствует говорящий?", options: ["Он хочет ещё торта", "Он жалеет, что съел третий кусок", "Он не пробовал торт", "Он просит никого не есть торт"], answer: 1 },
        { id: "e9", type: "dictation", audio: "If only we had more free time." },
        { id: "e10", type: "speak", phrase: "I wish I had listened to your advice.", translation: "Жаль, что я не послушал твоего совета." },
        {
          id: "e11", type: "reading", title: "Dear Clara",
          passage: "Dear Clara,\nWhen I was a kid, my parents sent me to piano lessons, and I hated every minute. At thirteen I begged them to let me quit, and they finally agreed. Now I'm thirty-four, and I wish I hadn't given up. Every time I hear someone play, I feel a little jealous. I wish I could sit down at a piano and just play something beautiful. My wife says I should start again, but I'm afraid I'm too old. If only my parents had been stricter! — Josh\n\nDear Josh,\nThank you for your honest letter. Many readers feel the same way: they wish they had stuck with something they dropped as teenagers. But blaming your parents won't help, and neither will wishing you were thirteen again. The good news is that adults often learn faster than children because they actually want to learn. Find a patient teacher, practice for twenty minutes a day, and don't expect miracles in the first month. In a year, you might be playing the songs you love. And one day you might hear yourself say, 'I'm so glad I didn't listen to my fears.' — Clara",
          questions: [
            { prompt: "Why did Josh stop playing the piano?", options: ["He moved to another city.", "He asked his parents to let him quit.", "His teacher left.", "He broke his hand."], answer: 1 },
            { prompt: "What does Josh wish now?", options: ["That he could play the piano", "That he had a different job", "That he were a music teacher", "That his parents had sold the piano"], answer: 0 },
            { prompt: "What is Clara's main advice?", options: ["Talk to your parents about the past.", "Wait until you retire.", "Start again and practice regularly.", "Buy a more expensive piano."], answer: 2 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Choose the correct sentence.", options: ["I wish it will be sunny tomorrow.", "I hope it will be sunny tomorrow.", "I wish it is sunny tomorrow.", "I hope it would be sunny tomorrow."], answer: 1, explanation: "О реальной надежде на будущее — hope. После wish не ставят will." },
        { id: "e13", type: "gap", prompt: "I wish you ___ leaving your socks on the floor!", hint: "stop", answers: ["would stop"], explanation: "Раздражение из-за привычки другого человека: wish + would." }
      ],
      summary: [
        "О настоящем: wish + Past Simple (I wish I knew); об умении — wish + could.",
        "О прошлом: wish + Past Perfect (I wish I had listened).",
        "О раздражающем поведении других: wish + would (I wish you would stop).",
        "If only — то же, что wish, но эмоциональнее. О реальной надежде — hope, а не wish."
      ]
    },
    {
      id: "b2-u5-l3",
      title: "Crossroads: life choices",
      topic: "Жизненный выбор: wish, regret, third conditional",
      grammarRef: "wishes",
      theory: "Когда люди рассказывают о важных решениях, они редко ограничиваются одной конструкцией. Вот набор, который поможет звучать естественно:\n\n- **I regret + -ing** — жалею о том, что сделал: I regret quitting my job. **I regret not + -ing** — жалею, что не сделал: I regret not traveling more when I was younger.\n- **I wish I had / hadn't + V3** — то же сожаление, но эмоциональнее.\n- **I'm glad I + Past Simple** — радость о сделанном выборе: I'm glad I moved here.\n- **If I hadn't…, I wouldn't have…** — третий тип: как решение повлияло на жизнь.\n- **Looking back, …** — оглядываясь назад; **It was the right / wrong decision.**\n\nО решениях: в американском английском **make a decision** (take a decision чаще встречается в британском). Не говори ~~do a decision~~ — это калька с «сделать выбор».\n\n**Типичная ошибка:** путать regret + -ing и regret + to. **Regret to** — официальное «с сожалением сообщаем»: We regret to inform you that the course is full. О своём прошлом говорят только regret + -ing.\n\nИ ещё одна ловушка: «Я не жалею, что уехал» — I don't regret leaving (а не ~~I don't regret to leave~~).",
      examples: [
        ["I regret not learning a second language as a child.", "Жалею, что в детстве не выучил второй язык."],
        ["I'm glad I took a gap year before college.", "Я рад, что взял год перерыва перед колледжем."],
        ["Looking back, moving abroad was the best decision I've ever made.", "Оглядываясь назад, переезд за границу — лучшее решение в моей жизни."],
        ["If I hadn't changed careers, I would never have found work I love.", "Если бы я не сменил профессию, я бы так и не нашёл дело по душе."],
        ["She wishes she hadn't dropped out of college.", "Она жалеет, что бросила колледж."],
        ["He had second thoughts but signed the contract anyway.", "Он засомневался, но всё равно подписал контракт."]
      ],
      vocab: [
        { word: "make up your mind", ipa: "/meɪk ˈʌp jʊr ˈmaɪnd/", translation: "решиться, определиться", example: "I can't make up my mind about the job offer." },
        { word: "have second thoughts", ipa: "/hæv ˈsekənd ˈθɔːts/", translation: "засомневаться, задуматься, не передумать ли", example: "I had second thoughts the night before the wedding." },
        { word: "drop out", ipa: "/drɑːp ˈaʊt/", translation: "бросить (учёбу, курс)", example: "He dropped out of college to start a band." },
        { word: "gap year", ipa: "/ˈɡæp jɪr/", translation: "год перерыва (обычно между школой и вузом)", example: "She spent her gap year volunteering in Peru." },
        { word: "settle down", ipa: "/ˌsetl ˈdaʊn/", translation: "остепениться, осесть", example: "They traveled for years before they settled down in Vermont." },
        { word: "move abroad", ipa: "/muːv əˈbrɔːd/", translation: "переехать за границу", example: "Do you ever regret moving abroad?" },
        { word: "career path", ipa: "/kəˈrɪr pæθ/", translation: "карьерный путь", example: "Her career path has been anything but ordinary." },
        { word: "fulfilling", ipa: "/fʊlˈfɪlɪŋ/", translation: "приносящий удовлетворение", example: "Teaching turned out to be more fulfilling than banking." },
        { word: "crossroads", ipa: "/ˈkrɔːsroʊdz/", translation: "распутье, перекрёсток", example: "At thirty, I found myself at a crossroads." },
        { word: "follow your heart", ipa: "/ˈfɑːloʊ jʊr ˈhɑːrt/", translation: "слушать своё сердце", example: "Everyone told me to be practical, but I followed my heart." },
        { word: "pros and cons", ipa: "/ˈproʊz ən ˈkɑːnz/", translation: "плюсы и минусы, «за» и «против»", example: "Let's write down the pros and cons before we decide." }
      ],
      dialogue: {
        title: "Grandpa's big decision",
        context: "Элла расспрашивает дедушку Виктора о его переезде в молодости.",
        lines: [
          { speaker: "Ella", text: "Grandpa, have you ever regretted moving to Canada?", translation: "Дедушка, ты когда-нибудь жалел, что переехал в Канаду?" },
          { speaker: "Victor", text: "Not for a second. Well, I had second thoughts on the plane, of course.", translation: "Ни секунды. Ну, в самолёте я, конечно, засомневался." },
          { speaker: "Ella", text: "What made you go in the first place?", translation: "А почему ты вообще решился?" },
          { speaker: "Victor", text: "I was at a crossroads. I had dropped out of engineering school and had no idea what to do.", translation: "Я был на распутье. Я бросил инженерный институт и не знал, что делать." },
          { speaker: "Ella", text: "Do you wish you had finished your degree?", translation: "Тебе жаль, что ты не доучился?" },
          { speaker: "Victor", text: "Sometimes. But if I hadn't left, I would never have met your grandmother.", translation: "Иногда. Но если бы я не уехал, я бы никогда не встретил твою бабушку." },
          { speaker: "Ella", text: "So you followed your heart.", translation: "Значит, ты послушал своё сердце." },
          { speaker: "Victor", text: "I followed a job ad, actually. My heart came later.", translation: "Вообще-то я последовал за объявлением о работе. Сердце подключилось потом." },
          { speaker: "Ella", text: "Ha! Any advice for me? I can't make up my mind about my gap year.", translation: "Ха! Посоветуешь что-нибудь? Я никак не решусь насчёт года перерыва." },
          { speaker: "Victor", text: "Write down the pros and cons, then do what scares you a little.", translation: "Выпиши все «за» и «против», а потом сделай то, что тебя немного пугает." }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "I regret ___ my old guitar. I really miss it now.", options: ["selling", "to sell", "sell", "sold"], answer: 0, explanation: "Жалеем о том, что уже сделали: regret + -ing." },
        { id: "e2", type: "choice", prompt: "Which phrase means «засомневаться»?", options: ["make up your mind", "have second thoughts", "settle down", "drop out"], answer: 1, explanation: "have second thoughts — засомневаться в уже принятом решении." },
        { id: "e3", type: "gap", prompt: "Looking back, I'm glad I ___ to Lisbon. It changed my life.", hint: "move", answers: ["moved"], explanation: "I'm glad I + Past Simple — радость о сделанном выборе." },
        { id: "e4", type: "gap", prompt: "Jake regrets not ___ harder at school.", hint: "study", answers: ["studying"], explanation: "regret not + -ing — жалеть, что не сделал." },
        { id: "e5", type: "gap", prompt: "If Lena ___ a gap year, she wouldn't have discovered her love of photography.", hint: "not / take", answers: ["had not taken"], explanation: "Третий тип условных: if + hadn't + V3." },
        { id: "e6", type: "order", prompt: "Собери предложение: «Переезд за границу был лучшим решением в моей жизни».", answer: "Moving abroad was the best decision I ever made.", distractors: ["did", "have"] },
        { id: "e7", type: "match", prompt: "Match the words with their definitions.", pairs: [["drop out", "to leave school or college before finishing"], ["settle down", "to start a calm life in one place"], ["gap year", "a year off between school and university"], ["crossroads", "a moment when you must make an important choice"], ["pros and cons", "the advantages and disadvantages"]] },
        { id: "e8", type: "listen", audio: "I nearly said no to the job in Seoul. I'm so glad I accepted it in the end.", prompt: "Что сделал говорящий?", options: ["Отказался от работы в Сеуле", "Принял предложение о работе в Сеуле", "Ещё не решил", "Уволился из компании в Сеуле"], answer: 1 },
        { id: "e9", type: "dictation", audio: "I wish I had followed my heart." },
        { id: "e10", type: "speak", phrase: "Looking back, it was the right decision.", translation: "Оглядываясь назад, это было правильное решение." },
        {
          id: "e11", type: "reading", title: "Three Turning Points",
          passage: "Omar was in his third year of law school when he realized he spent more time cooking for his classmates than studying for exams. He dropped out, worked in a restaurant kitchen for five years and now runs a small food truck. 'My parents were horrified,' he says. 'But if I had stayed, I would have been a very unhappy lawyer.'\n\nHana, on the other hand, had the chance to move abroad after college but decided to stay in her hometown and look after her grandmother. 'People ask whether I wish I had gone,' she says. 'Sometimes I do. But I'm glad I spent those years with her. You can always travel later; you can't get time back.'\n\nDiego's story is different. At twenty-five he accepted a well-paid job at a bank, even though he had always wanted to teach. He settled down, bought an apartment and stayed at the bank for twelve years. 'I don't regret the money,' he admits, 'but I regret not trying teaching sooner.' Last year he finally retrained, and now he teaches math at a high school.\n\nNone of them chose the easy path, and none of them claims to have made perfect choices. What they share is the ability to look back honestly and keep moving forward.",
          questions: [
            { prompt: "Why did Omar leave law school?", options: ["He failed his exams.", "He preferred cooking.", "His parents asked him to.", "He moved abroad."], answer: 1 },
            { prompt: "Why did Hana stay in her hometown?", options: ["She couldn't find a job abroad.", "She wanted to look after her grandmother.", "She was afraid of flying.", "She got married."], answer: 1 },
            { prompt: "What does Diego regret?", options: ["Earning a lot of money", "Not starting to teach earlier", "Leaving the bank", "Buying an apartment"], answer: 1 },
            { prompt: "What do the three people have in common?", options: ["They all live abroad.", "They regret all their choices.", "They can look back honestly and move on.", "They all work in education."], answer: 2 }
          ]
        },
        { id: "e12", type: "choice", prompt: "Choose the sentence from an official letter.", options: ["We regret to inform you that the course is full.", "We regret informing you that the course is full.", "We regret inform you that the course is full."], answer: 0, explanation: "regret to inform — официальное «с сожалением сообщаем». regret informing значило бы «жалеем, что сообщили»." }
      ],
      summary: [
        "regret + -ing — жалею о сделанном; regret not + -ing — жалею, что не сделал.",
        "regret to inform — только официальное «с сожалением сообщаем».",
        "I'm glad I + Past Simple — радость о выборе; Looking back… — оглядываясь назад.",
        "Решение принимают: make a decision, make up your mind."
      ]
    }
  ]
};

export default unit;
