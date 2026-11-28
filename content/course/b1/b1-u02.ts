import type { Unit } from '../../schema';

const unit: Unit = {
  id: "b1-u2",
  title: "Stories. Истории",
  description: "Учимся рассказывать истории: Past Continuous для фона, when и while для двух действий и связки first, then, eventually.",
  lessons: [
    {
      id: "b1-u2-l1",
      title: "What were you doing? Past Continuous",
      topic: "Past Continuous",
      grammarRef: "past-continuous",
      theory: "**Past Continuous** — was/were + глагол с -ing. Он показывает действие в процессе в какой-то момент прошлого.\n\n- At eight o'clock yesterday I **was having** dinner.\n- What **were** you **doing** at this time last week?\n- It **wasn't raining** when we left.\n\nЗачем он нужен:\n\n- действие шло в конкретный момент: at midnight, at 5 p.m. yesterday, at that moment;\n- фон и обстановка в рассказе: The sun **was shining**, people **were sitting** in cafes...;\n- два длительных действия одновременно: Mom **was cooking**, and Dad **was reading**.\n\n**Типичная ошибка русскоговорящих** — ставить Past Continuous на любой глагол несовершенного вида. Русское «читал», «играл» — не всегда Past Continuous:\n\n- «В детстве я играл в футбол каждые выходные» — привычка, а не процесс в момент: **I played** football every weekend.\n- «Вчера я читал два часа» — законченный отрезок: **I read** for two hours.\n\nPast Continuous нужен, когда можно сказать «в тот момент как раз шло...».\n\nГлаголы состояния (know, want, like, believe, understand) в Continuous не ставим: At that moment I **knew** the answer.\n\nНе забывай про was / were: I, he, she, it — **was**; you, we, they — **were**.",
      examples: [
        ["At eight o'clock last night we were having dinner.", "Вчера в восемь вечера мы ужинали."],
        ["What were you doing at midnight?", "Что ты делал в полночь?"],
        ["The sun was shining and the birds were singing.", "Светило солнце, пели птицы."],
        ["It wasn't raining when we left the house.", "Когда мы выходили из дома, дождя не было."],
        ["Mom was cooking, and Dad was reading the news.", "Мама готовила, а папа читал новости."],
        ["When I was a child, I played football every weekend.", "В детстве я каждые выходные играл в футбол."]
      ],
      vocab: [
        { word: "crowded", ipa: "/ˈkraʊdɪd/", translation: "переполненный, людный", example: "The metro was crowded this morning." },
        { word: "shine", ipa: "/ʃaɪn/", translation: "светить, сиять", example: "The sun was shining all day." },
        { word: "whisper", ipa: "/ˈwɪspər/", translation: "шептать", example: "Two girls were whispering at the back of the class." },
        { word: "stare", ipa: "/ster/", translation: "пристально смотреть, пялиться", example: "Why are you staring at me?" },
        { word: "wander", ipa: "/ˈwɑːndər/", translation: "бродить", example: "We were wandering around the old town." },
        { word: "chat", ipa: "/tʃæt/", translation: "болтать", example: "They were chatting over coffee." },
        { word: "pour", ipa: "/pɔːr/", translation: "лить (о дожде); наливать", example: "It was pouring, so we stayed inside." },
        { word: "nervous", ipa: "/ˈnɜːrvəs/", translation: "взволнованный, нервничающий", example: "I always get nervous before exams." },
        { word: "gather", ipa: "/ˈɡæðər/", translation: "собирать(ся)", example: "People were gathering in the square." },
        { word: "blow", ipa: "/bloʊ/", translation: "дуть (о ветре)", example: "A cold wind was blowing from the north." },
        { word: "platform", ipa: "/ˈplætfɔːrm/", translation: "платформа, перрон", example: "Our train leaves from platform six." }
      ],
      dialogue: {
        title: "Who ate the cake?",
        context: "После вечеринки Зоя обнаружила, что кто-то съел половину праздничного торта, и устраивает Бену допрос.",
        lines: [
          { speaker: "Zoe", text: "Someone ate half of the birthday cake! Ben, what were you doing at nine o'clock?", translation: "Кто-то съел половину торта! Бен, что ты делал в девять часов?" },
          { speaker: "Ben", text: "I was washing the dishes in the kitchen. Lucy was helping me.", translation: "Мыл посуду на кухне. Люси мне помогала." },
          { speaker: "Zoe", text: "And what was Tim doing?", translation: "А что делал Тим?" },
          { speaker: "Ben", text: "He was sitting on the balcony. He was talking on the phone, I think.", translation: "Сидел на балконе. Кажется, говорил по телефону." },
          { speaker: "Zoe", text: "Was the cake on the table then?", translation: "А торт тогда стоял на столе?" },
          { speaker: "Ben", text: "Yes, it was. Everyone was looking at it all evening!", translation: "Да. Все весь вечер на него смотрели!" },
          { speaker: "Zoe", text: "And what were you doing at half past nine?", translation: "А что ты делал в половине десятого?" },
          { speaker: "Ben", text: "Me? I was reading a book in the bedroom.", translation: "Я? Я читал книгу в спальне." },
          { speaker: "Zoe", text: "Really? Then why is there cream on your shirt?", translation: "Правда? Тогда почему у тебя на рубашке крем?" },
          { speaker: "Ben", text: "Okay, okay. I wasn't reading. I'm sorry!", translation: "Ладно, ладно. Я не читал. Прости!" }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "At eight o'clock last night, we ___ dinner.",
          options: ["were having", "are having", "was having"],
          answer: 0,
          explanation: "Действие шло в конкретный момент прошлого, we — were: were having."
        },
        {
          id: "e2", type: "choice",
          prompt: "When I was a child, I ___ football every weekend.",
          options: ["played", "was playing", "am playing"],
          answer: 0,
          explanation: "Привычка в прошлом (every weekend) — Past Simple, а не Past Continuous."
        },
        {
          id: "e3", type: "gap",
          prompt: "What ___ you doing at this time yesterday?",
          answers: ["were"],
          hint: "was или were?",
          explanation: "С you всегда were."
        },
        {
          id: "e4", type: "gap",
          prompt: "The sun ___ shining, and the birds were singing.",
          answers: ["was"],
          hint: "was или were?",
          explanation: "The sun — это it, поэтому was."
        },
        {
          id: "e5", type: "gap",
          prompt: "It ___ when we left the house, so we didn't take an umbrella.",
          answers: ["wasn't raining"],
          hint: "rain, Past Continuous, отрицание",
          explanation: "Отрицание в Past Continuous: wasn't + V-ing."
        },
        {
          id: "e6", type: "choice",
          prompt: "I ___ the answer at that moment, but I was too shy to say it.",
          options: ["knew", "was knowing", "were knowing"],
          answer: 0,
          explanation: "Know — глагол состояния, в Continuous не ставится."
        },
        {
          id: "e7", type: "choice",
          prompt: "Sorry, I didn't hear you. I ___ to music.",
          options: ["was listening", "am listening", "were listening"],
          answer: 0,
          explanation: "Действие шло в тот момент, когда ко мне обратились; I — was."
        },
        {
          id: "e8", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["whisper", "шептать"],
            ["wander", "бродить"],
            ["stare", "пристально смотреть"],
            ["crowded", "переполненный"],
            ["gather", "собираться"]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери вопрос.",
          answer: "What were you doing at midnight?",
          distractors: ["did"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери предложение.",
          answer: "A cold wind was blowing from the sea.",
          distractors: ["were"]
        },
        {
          id: "e11", type: "listen",
          audio: "At seven o'clock this morning the station was very crowded. People were running for their trains, a man was selling coffee near the entrance, and a little girl was crying on the platform.",
          prompt: "What was the man doing?",
          options: ["Running for a train", "Selling coffee", "Crying on the platform"],
          answer: 1
        },
        {
          id: "e12", type: "dictation",
          audio: "Everyone was whispering in the dark room."
        },
        {
          id: "e13", type: "speak",
          phrase: "It was pouring, and nobody was smiling.",
          translation: "Лил дождь, и никто не улыбался."
        },
        {
          id: "e14", type: "reading",
          title: "The night train",
          passage: "It was almost midnight, and the station in Novosibirsk was still crowded. Snow was falling softly outside, and a cold wind was blowing through the open doors. Families were saying goodbye on the platform, and a tired woman was selling hot tea from a small cart. Arkady was sitting on a bench with his old suitcase. He wasn't reading or looking at his phone. He was watching the people around him. Two students were arguing about a football match, and a little boy was staring at the huge clock on the wall. Arkady was nervous. He was going home for the first time in ten years, and he didn't know what to expect. His sister was waiting for him in a small town three days away. At five past twelve, a voice announced his train. People gathered their bags and started to move. Arkady stood up, took a deep breath and walked to the platform.",
          questions: [
            { prompt: "What was the weather like?", options: ["It was snowing", "It was raining", "It was warm and sunny"], answer: 0 },
            { prompt: "What was Arkady doing on the bench?", options: ["Reading a book", "Watching people", "Talking on the phone"], answer: 1 },
            { prompt: "Why was Arkady nervous?", options: ["He was late for his train", "He was going home after a long time", "He lost his suitcase"], answer: 1 }
          ]
        }
      ],
      summary: [
        "Past Continuous: was/were + V-ing — действие в процессе в момент прошлого.",
        "Он рисует фон истории: погода, люди, обстановка.",
        "Привычки и законченные отрезки (every weekend, for two hours) — Past Simple.",
        "Know, want, like, believe в Continuous не ставим."
      ]
    },
    {
      id: "b1-u2-l2",
      title: "When the phone rang... when и while",
      topic: "Past Continuous + Past Simple: when / while",
      grammarRef: "past-continuous",
      theory: "В рассказе часто встречаются два действия: длинное (фон) и короткое, которое его прерывает. Длинное — **Past Continuous**, короткое — **Past Simple**.\n\n- I **was cooking** dinner **when** the phone **rang**.\n- **While** I **was cooking** dinner, the phone **rang**.\n\n**While** («пока, в то время как») обычно стоит перед длинным действием, **when** («когда») — перед коротким. Если придаточное идёт первым, ставим запятую.\n\nДва длинных действия одновременно — оба в Past Continuous: While I **was cooking**, my husband **was setting** the table.\n\nДва коротких действия одно за другим — оба в Past Simple: When the phone **rang**, I **answered** it (сначала зазвонил, потом ответил).\n\nСравни, как меняется смысл:\n\n- When Max arrived, we **were having** dinner. — Мы уже ужинали, когда он пришёл.\n- When Max arrived, we **had** dinner. — Он пришёл, и потом мы поужинали.\n\n**Типичные ошибки:**\n\n- оба глагола в Continuous, хотя одно действие короткое: While I was walking, I was seeing an accident — неверно, нужно **I saw**;\n- while перед коротким действием: while the phone rang — так обычно не говорят, нужно **when the phone rang**.\n\nСпроси себя: что было фоном, а что — событием? Фон получает -ing.",
      examples: [
        ["I was cooking dinner when the phone rang.", "Я готовил ужин, когда зазвонил телефон."],
        ["While we were walking in the park, it started to snow.", "Пока мы гуляли в парке, пошёл снег."],
        ["She slipped while she was getting off the bus.", "Она поскользнулась, когда выходила из автобуса."],
        ["While I was cooking, my husband was setting the table.", "Пока я готовила, муж накрывал на стол."],
        ["When the alarm went off, I jumped out of bed.", "Когда зазвонил будильник, я вскочил с кровати."],
        ["What were you doing when the lights went out?", "Что ты делал, когда погас свет?"]
      ],
      vocab: [
        { word: "accident", ipa: "/ˈæksɪdənt/", translation: "авария, несчастный случай", example: "Nobody was hurt in the accident." },
        { word: "slip", ipa: "/slɪp/", translation: "поскользнуться", example: "I slipped on the wet floor." },
        { word: "drop", ipa: "/drɑːp/", translation: "уронить", example: "He dropped his phone in the river." },
        { word: "trip over", ipa: "/ˌtrɪp ˈoʊvər/", translation: "споткнуться о", example: "She tripped over a bag in the hall." },
        { word: "spill", ipa: "/spɪl/", translation: "пролить", example: "I spilled coffee on my laptop." },
        { word: "interrupt", ipa: "/ˌɪntəˈrʌpt/", translation: "перебивать, прерывать", example: "Sorry to interrupt, but your taxi is here." },
        { word: "notice", ipa: "/ˈnoʊtɪs/", translation: "заметить", example: "Did you notice anything strange?" },
        { word: "break down", ipa: "/ˌbreɪk ˈdaʊn/", translation: "сломаться (о машине, технике)", example: "Our car broke down on the highway." },
        { word: "run into", ipa: "/ˌrʌn ˈɪntuː/", translation: "случайно встретить", example: "I ran into my old teacher at the mall." },
        { word: "fall asleep", ipa: "/ˌfɔːl əˈsliːp/", translation: "заснуть", example: "He fell asleep in front of the TV." },
        { word: "turn around", ipa: "/ˌtɜːrn əˈraʊnd/", translation: "обернуться, развернуться", example: "When I turned around, the dog was gone." }
      ],
      dialogue: {
        title: "What happened to your hand?",
        context: "Нина замечает у коллеги Сэма перевязанную руку.",
        lines: [
          { speaker: "Nina", text: "What happened to your hand, Sam?", translation: "Сэм, что у тебя с рукой?" },
          { speaker: "Sam", text: "Oh, it's a silly story. I was carrying a box of plates down the stairs when I tripped over the cat.", translation: "Да глупая история. Я нёс по лестнице коробку с тарелками и споткнулся о кота." },
          { speaker: "Nina", text: "Oh no! Did you drop the box?", translation: "Ой! И уронил коробку?" },
          { speaker: "Sam", text: "Yes, and while I was picking up the pieces, I cut my finger.", translation: "Да, а пока собирал осколки, порезал палец." },
          { speaker: "Nina", text: "Ouch. Where was your wife?", translation: "Ай. А где была жена?" },
          { speaker: "Sam", text: "She was talking to her mom on the phone. When she heard the noise, she ran out of the room.", translation: "Разговаривала с мамой по телефону. Когда услышала грохот, выбежала из комнаты." },
          { speaker: "Nina", text: "And the cat?", translation: "А кот?" },
          { speaker: "Sam", text: "When my wife came in, the cat was sleeping on the sofa. Like nothing happened!", translation: "Когда жена вошла, кот спал на диване. Как будто ничего не случилось!" }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "I was cooking dinner when the phone ___.",
          options: ["rang", "was ringing", "rings"],
          answer: 0,
          explanation: "Короткое действие, которое прервало длинное, — Past Simple."
        },
        {
          id: "e2", type: "choice",
          prompt: "___ we were walking in the park, it started to snow.",
          options: ["While", "During", "For"],
          answer: 0,
          explanation: "While + подлежащее + Past Continuous. During ставится перед существительным: during the walk."
        },
        {
          id: "e3", type: "gap",
          prompt: "She slipped on the ice while she ___ to work.",
          answers: ["was walking"],
          hint: "walk, Past Continuous",
          explanation: "Длинное действие-фон: was walking."
        },
        {
          id: "e4", type: "gap",
          prompt: "When the alarm went off, I ___ out of bed and ran to the window.",
          answers: ["jumped"],
          hint: "jump",
          explanation: "Короткие действия одно за другим — все в Past Simple."
        },
        {
          id: "e5", type: "choice",
          prompt: "When Max arrived, we ___ dinner. We were already on dessert.",
          options: ["were having", "had", "will have"],
          answer: 0,
          explanation: "Ужин уже шёл, когда Макс пришёл, — Past Continuous."
        },
        {
          id: "e6", type: "choice",
          prompt: "While I was reading, my brother ___ video games.",
          options: ["was playing", "is playing", "were playing"],
          answer: 0,
          explanation: "Два длинных действия одновременно; brother — he, поэтому was playing."
        },
        {
          id: "e7", type: "gap",
          prompt: "I ___ my old teacher while I was shopping yesterday.",
          answers: ["ran into"],
          hint: "run into — случайно встретить",
          explanation: "Короткое событие на фоне шопинга — Past Simple: ran into."
        },
        {
          id: "e8", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["slip", "поскользнуться"],
            ["spill", "пролить"],
            ["drop", "уронить"],
            ["trip over", "споткнуться о"],
            ["break down", "сломаться"],
            ["run into", "случайно встретить"]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери предложение.",
          answer: "Someone stole my bike while I was sleeping.",
          distractors: ["during"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери вопрос.",
          answer: "What were you doing when the lights went out?",
          distractors: ["did"]
        },
        {
          id: "e11", type: "listen",
          audio: "I was driving to the airport when my car broke down. While I was waiting for help, it started to rain. Luckily, a kind taxi driver stopped and took me there.",
          prompt: "What happened while the speaker was waiting for help?",
          options: ["The car broke down", "It started to rain", "A taxi driver stopped"],
          answer: 1
        },
        {
          id: "e12", type: "dictation",
          audio: "While we were talking, the baby fell asleep."
        },
        {
          id: "e13", type: "speak",
          phrase: "I was crossing the street when I saw her.",
          translation: "Я переходил улицу, когда увидел её."
        },
        {
          id: "e14", type: "reading",
          title: "A hero at the museum",
          passage: "Last Saturday, Diego had a strange afternoon at the city museum. He was looking at an old map of the city when a woman next to him suddenly screamed. A little bird was flying around the hall! It probably came in while the workers were opening the big windows in the morning. While the guards were trying to catch it with a jacket, visitors were taking photos and laughing. A school group was sitting on the floor, and the children were shouting advice to the guards. Diego noticed that the bird was flying toward a large painting, so he ran to the nearest window and opened it wider. At that moment, the bird turned around and flew straight outside. Everyone clapped. One of the guards shook Diego's hand and gave him a free ticket for his next visit. \"I came to see old maps,\" Diego told his friends later, \"and I left as a hero.\"",
          questions: [
            { prompt: "What was Diego doing when the woman screamed?", options: ["Taking photos", "Looking at a map", "Opening a window"], answer: 1 },
            { prompt: "What were the children doing?", options: ["Shouting advice to the guards", "Trying to catch the bird", "Drawing a painting"], answer: 0 },
            { prompt: "What did the guard give Diego?", options: ["A jacket", "A free ticket", "An old map"], answer: 1 }
          ]
        }
      ],
      summary: [
        "Длинное действие-фон — Past Continuous, короткое событие — Past Simple.",
        "While — перед длинным действием, when — перед коротким.",
        "Два длинных действия одновременно — оба в Continuous; короткие подряд — оба в Past Simple.",
        "When he arrived, we were having dinner ≠ When he arrived, we had dinner."
      ]
    },
    {
      id: "b1-u2-l3",
      title: "First, then, eventually: рассказываем историю",
      topic: "Слова-связки в рассказе",
      grammarRef: "linking-words",
      theory: "Хорошую историю легко слушать, если события связаны словами-связками. Они показывают порядок и отношение рассказчика.\n\n**Порядок событий:**\n\n- **first** — сначала, первым делом: First, we packed the car.\n- **then / after that** — потом, после этого. Одно **after** без продолжения в конце фразы звучит неправильно: говори **after that** или **after lunch**.\n- **meanwhile** — тем временем (что-то происходило параллельно).\n- **eventually** — в конце концов, после долгих усилий или ожидания.\n- **finally** — наконец (долгожданное), а ещё «и последнее» в списке.\n- **in the end** — в итоге, чем всё закончилось.\n\n**Отношение к событию:** suddenly (вдруг), luckily (к счастью), unfortunately (к сожалению).\n\n**Ловушки для русскоговорящих:**\n\n- **eventually** — ложный друг. Это не «возможно, эвентуально», а «в конце концов»: Eventually, he found a job.\n- **at first** ≠ **first**. At first — «поначалу», и дальше обычно идёт контраст: At first I hated the city, but now I love it. First — «первым делом» в списке действий.\n- **in the end** ≠ **at the end**. In the end — «в итоге». At the end **of** + существительное — «в конце чего-то»: at the end of the film.\n\nВ истории связки обычно стоят в начале предложения, после них — запятая. А грамматика та же: фон — Past Continuous, события — Past Simple.",
      examples: [
        ["At first, I didn't like my new job, but now I love it.", "Поначалу мне не нравилась новая работа, а теперь я её обожаю."],
        ["First, we packed the car. Then we drove to the lake.", "Сначала мы собрали машину. Потом поехали на озеро."],
        ["We waited for an hour. In the end, we took a taxi.", "Мы прождали час. В итоге взяли такси."],
        ["After three tries, he eventually passed the exam.", "С третьей попытки он в конце концов сдал экзамен."],
        ["I was cooking. Meanwhile, the kids were decorating the tree.", "Я готовила. Тем временем дети наряжали ёлку."],
        ["Unfortunately, the museum was closed.", "К сожалению, музей был закрыт."],
        ["Everyone cried at the end of the film.", "В конце фильма все плакали."]
      ],
      vocab: [
        { word: "at first", ipa: "/ət ˈfɜːrst/", translation: "поначалу, сначала", example: "At first, the city seemed huge and noisy." },
        { word: "eventually", ipa: "/ɪˈventʃuəli/", translation: "в конце концов", example: "We eventually found the right street." },
        { word: "in the end", ipa: "/ɪn ði ˈend/", translation: "в итоге", example: "In the end, we stayed at home." },
        { word: "afterwards", ipa: "/ˈæftərwərdz/", translation: "потом, впоследствии", example: "We went for a swim and had lunch afterwards." },
        { word: "meanwhile", ipa: "/ˈmiːnwaɪl/", translation: "тем временем", example: "Meanwhile, Dad was looking for the keys." },
        { word: "suddenly", ipa: "/ˈsʌdənli/", translation: "вдруг, внезапно", example: "Suddenly, all the lights went out." },
        { word: "luckily", ipa: "/ˈlʌkɪli/", translation: "к счастью", example: "Luckily, nobody was hurt." },
        { word: "unfortunately", ipa: "/ʌnˈfɔːrtʃənətli/", translation: "к сожалению", example: "Unfortunately, the tickets were sold out." },
        { word: "plot", ipa: "/plɑːt/", translation: "сюжет", example: "The plot of the book is quite simple." },
        { word: "ending", ipa: "/ˈendɪŋ/", translation: "концовка", example: "I didn't expect such a sad ending." },
        { word: "character", ipa: "/ˈkærəktər/", translation: "персонаж", example: "My favorite character is the old captain." },
        { word: "twist", ipa: "/twɪst/", translation: "неожиданный поворот (сюжета)", example: "The story has a great twist at the end." }
      ],
      dialogue: {
        title: "An adventure in the mountains",
        context: "Илья вернулся из похода и рассказывает подруге Кейт, как всё было.",
        lines: [
          { speaker: "Kate", text: "How was your trip to the mountains?", translation: "Как съездил в горы?" },
          { speaker: "Ilya", text: "It was an adventure! At first, everything went well. We reached the lake by noon.", translation: "Это было приключение! Поначалу всё шло хорошо. К полудню мы дошли до озера." },
          { speaker: "Kate", text: "And then?", translation: "А потом?" },
          { speaker: "Ilya", text: "Then the weather changed. Suddenly it got very cold, and it started snowing.", translation: "Потом погода переменилась. Вдруг стало очень холодно и пошёл снег." },
          { speaker: "Kate", text: "Oh no! What did you do?", translation: "Ой! И что вы сделали?" },
          { speaker: "Ilya", text: "First, we put on all our clothes. After that, we tried to find the trail, but we couldn't see anything.", translation: "Первым делом надели всю одежду. Потом пытались найти тропу, но ничего не было видно." },
          { speaker: "Kate", text: "That sounds scary.", translation: "Звучит страшно." },
          { speaker: "Ilya", text: "It was. Luckily, we met some hikers with a GPS, and eventually we got back to the camp.", translation: "Так и было. К счастью, мы встретили туристов с навигатором и в конце концов вернулись в лагерь." },
          { speaker: "Kate", text: "So in the end it was a happy story.", translation: "Значит, в итоге всё закончилось хорошо." },
          { speaker: "Ilya", text: "Yes, but next time I'll check the forecast!", translation: "Да, но в следующий раз я проверю прогноз!" }
        ]
      },
      exercises: [
        {
          id: "e1", type: "choice",
          prompt: "___ I didn't like my new job, but now I love it.",
          options: ["At first", "First", "At the end"],
          answer: 0,
          explanation: "At first — «поначалу», дальше контраст с тем, что сейчас."
        },
        {
          id: "e2", type: "choice",
          prompt: "We waited for the bus for an hour. ___, we took a taxi.",
          options: ["In the end", "At the end", "At first"],
          answer: 0,
          explanation: "In the end — «в итоге». At the end требует of + существительное."
        },
        {
          id: "e3", type: "choice",
          prompt: "After three failed tests, he ___ passed his driving exam.",
          options: ["eventually", "at first", "meanwhile"],
          answer: 0,
          explanation: "Eventually — «в конце концов», после долгих усилий. Это не «возможно»!"
        },
        {
          id: "e4", type: "gap",
          prompt: "We had lunch at a small cafe. After ___, we went to the museum.",
          answers: ["that", "this", "lunch"],
          hint: "после этого",
          explanation: "After не стоит в одиночку: after that — «после этого»."
        },
        {
          id: "e5", type: "gap",
          prompt: "I was cooking dinner. ___, my husband was putting the kids to bed.",
          answers: ["Meanwhile"],
          hint: "тем временем",
          explanation: "Meanwhile — параллельное действие в другом месте."
        },
        {
          id: "e6", type: "gap",
          prompt: "We got lost in the forest. ___, a farmer showed us the way back.",
          answers: ["Luckily", "Fortunately"],
          hint: "к счастью",
          explanation: "Luckily / Fortunately — «к счастью»."
        },
        {
          id: "e7", type: "choice",
          prompt: "We read this book at school. The main ___ is a girl who lives in a lighthouse.",
          options: ["character", "plot", "twist"],
          answer: 0,
          explanation: "Character — персонаж. Plot — сюжет, twist — поворот сюжета."
        },
        {
          id: "e8", type: "match",
          prompt: "Подбери перевод.",
          pairs: [
            ["at first", "поначалу"],
            ["eventually", "в конце концов"],
            ["meanwhile", "тем временем"],
            ["suddenly", "вдруг"],
            ["unfortunately", "к сожалению"]
          ]
        },
        {
          id: "e9", type: "order",
          prompt: "Собери предложение.",
          answer: "At first, nobody believed his story.",
          distractors: ["end"]
        },
        {
          id: "e10", type: "order",
          prompt: "Собери предложение.",
          answer: "In the end, we missed the last train.",
          distractors: ["at"]
        },
        {
          id: "e11", type: "listen",
          audio: "First, we packed the car. Then we drove for six hours. Unfortunately, the hotel lost our booking, so in the end we slept in a small guesthouse by the lake.",
          prompt: "Where did they sleep?",
          options: ["In the car", "In the hotel", "In a guesthouse"],
          answer: 2
        },
        {
          id: "e12", type: "dictation",
          audio: "Eventually, the rain stopped and we went outside."
        },
        {
          id: "e13", type: "speak",
          phrase: "At first I was nervous, but then I relaxed.",
          translation: "Поначалу я нервничал, но потом расслабился."
        },
        {
          id: "e14", type: "reading",
          title: "The lost ring",
          passage: "Last summer, my grandparents celebrated fifty years of marriage, and the whole family went to the lake for a picnic. At first, everything was perfect. The sun was shining, the kids were swimming, and Grandpa was telling his old jokes. Then, while we were packing the food, Grandma suddenly went pale. Her wedding ring was gone! First, we searched the grass around the blanket. After that, we checked every bag and every car. Meanwhile, my little cousin Liza was walking along the beach with a bucket. Unfortunately, it was getting dark, and we had to stop. Grandma tried to smile, but she was very upset. Eventually, everyone started walking to the cars. Suddenly, Liza ran up to us. She was holding a tiny sandcastle, and on top of it there was a shiny ring. Earlier that afternoon she found it on the blanket and used it as a crown for her castle. In the end, it was the best family story of the year.",
          questions: [
            { prompt: "What were the kids doing at first?", options: ["Swimming", "Packing the food", "Searching the grass"], answer: 0 },
            { prompt: "What was Liza doing while the family was searching?", options: ["Sleeping in the car", "Walking along the beach", "Telling jokes"], answer: 1 },
            { prompt: "Where was the ring in the end?", options: ["In a bag", "On a sandcastle", "In the lake"], answer: 1 }
          ]
        }
      ],
      summary: [
        "Порядок событий: first → then / after that → eventually / finally → in the end.",
        "Eventually — «в конце концов», а не «возможно».",
        "At first (поначалу) ≠ first (первым делом); in the end (в итоге) ≠ at the end of (в конце чего-то).",
        "Фон — Past Continuous, события — Past Simple, связки — в начале предложения с запятой."
      ]
    }
  ]
};
export default unit;
