import type { Unit } from '../../schema';

const unit: Unit = {
  id: "a2-u8",
  title: "Travel. Путешествия",
  description: "Называем страны, моря и горы с правильными артиклями, объясняем дорогу и уверенно проходим аэропорт и гостиницу.",
  lessons: [
    {
      id: "a2-u8-l1",
      title: "The Alps or Mount Elbrus?",
      topic: "Артикли с географическими названиями",
      grammarRef: "articles",
      theory: "В русском артиклей нет, поэтому с географией легко ошибиться. Запомни простую систему.\n\n**Без артикля:**\n- большинство стран и городов: Russia, France, Japan, Moscow, Paris;\n- континенты: Europe, Asia, Africa;\n- отдельные озёра и горы: Lake Baikal, Mount Elbrus;\n- улицы и площади: Nevsky Avenue, Times Square.\n\n**С the:**\n- страны со словами republic, kingdom, states, а также названия во множественном числе: the USA, the UK, the Czech Republic, the Netherlands, the Philippines;\n- океаны, моря, реки: the Pacific Ocean, the Black Sea, the Volga, the Thames;\n- горные цепи и группы островов: the Alps, the Urals, the Canary Islands;\n- пустыни: the Sahara.\n\nЛайфхак: **одна гора или одно озеро — без the; много гор или много островов — с the.** Mount Everest, но the Himalayas.\n\n**Типичные ошибки:** «the Russia», «the Moscow» — лишний артикль; «Volga is long», «I swam in Black Sea» — потерянный the. С рекой the нужен, даже если слово river опущено: the Volga, the Amazon.\n\nСтороны света: in the north of Italy — с the (это часть страны), а вот South Africa или North America — это названия, и они без the.",
      examples: [
        ["Lake Baikal is in Russia.", "Байкал находится в России."],
        ["My cousin lives in the Netherlands.", "Мой двоюродный брат живёт в Нидерландах."],
        ["Have you ever been to the USA?", "Ты когда-нибудь был в США?"],
        ["The Volga flows into the Caspian Sea.", "Волга впадает в Каспийское море."],
        ["They went skiing in the Alps.", "Они катались на лыжах в Альпах."],
        ["Mount Fuji is the highest mountain in Japan.", "Фудзи — самая высокая гора Японии."]
      ],
      vocab: [
        { word: "country", ipa: "/ˈkʌntri/", translation: "страна", example: "Which country is the biggest in Europe?" },
        { word: "continent", ipa: "/ˈkɑːntɪnənt/", translation: "континент, материк", example: "Africa is a huge continent." },
        { word: "capital", ipa: "/ˈkæpɪtəl/", translation: "столица", example: "Ottawa is the capital of Canada." },
        { word: "river", ipa: "/ˈrɪvər/", translation: "река", example: "The Neva is a short but wide river." },
        { word: "lake", ipa: "/leɪk/", translation: "озеро", example: "Lake Baikal is very deep." },
        { word: "sea", ipa: "/siː/", translation: "море", example: "We swam in the Black Sea every day." },
        { word: "ocean", ipa: "/ˈoʊʃən/", translation: "океан", example: "The Pacific is the largest ocean." },
        { word: "island", ipa: "/ˈaɪlənd/", translation: "остров", example: "Sakhalin is a big island." },
        { word: "mountains", ipa: "/ˈmaʊntənz/", translation: "горы", example: "We spent a week in the mountains." },
        { word: "desert", ipa: "/ˈdezərt/", translation: "пустыня", example: "It almost never rains in the desert." },
        { word: "coast", ipa: "/koʊst/", translation: "побережье", example: "They have a small house on the coast." },
        { word: "border", ipa: "/ˈbɔːrdər/", translation: "граница", example: "The town is near the border with Finland." },
        { word: "north", ipa: "/nɔːrθ/", translation: "север", example: "It's colder in the north of the country." }
      ],
      dialogue: {
        title: "Where shall we go?",
        context: "Хлоя и Руслан выбирают, куда поехать летом.",
        lines: [
          { speaker: "Chloe", text: "Let's plan our summer trip. How about the Canary Islands?", translation: "Давай спланируем летнюю поездку. Как насчёт Канарских островов?" },
          { speaker: "Ruslan", text: "Hmm, I want mountains, not beaches. What about the Alps?", translation: "Хм, я хочу в горы, а не на пляж. Может, Альпы?" },
          { speaker: "Chloe", text: "The Alps are expensive. What about Georgia? It has mountains and the Black Sea.", translation: "Альпы дорогие. А Грузия? Там и горы, и Чёрное море." },
          { speaker: "Ruslan", text: "Good idea! Is Mount Kazbek in Georgia?", translation: "Хорошая идея! Казбек ведь в Грузии?" },
          { speaker: "Chloe", text: "Yes, it's in the north of the country, near the border with Russia.", translation: "Да, на севере страны, у границы с Россией." },
          { speaker: "Ruslan", text: "And can we swim in the sea there?", translation: "А в море там можно купаться?" },
          { speaker: "Chloe", text: "Sure, Batumi is on the coast. And the capital, Tbilisi, is on the Kura River.", translation: "Конечно, Батуми на побережье. А столица, Тбилиси, стоит на реке Куре." },
          { speaker: "Ruslan", text: "Perfect. Mountains, the sea and a capital city. Let's do it!", translation: "Идеально. Горы, море и столица. Решено!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "My aunt lives in ___ Netherlands.", options: ["the", "a", "— (без артикля)"], answer: 0, explanation: "Название во множественном числе — с the: the Netherlands." },
        { id: "e2", type: "choice", prompt: "We spent a week at ___ Lake Baikal.", options: ["the", "— (без артикля)", "a"], answer: 1, explanation: "Отдельное озеро со словом Lake — без артикля." },
        { id: "e3", type: "choice", prompt: "Which sentence is correct?", options: ["The Volga is the longest river in Europe.", "Volga is the longest river in the Europe.", "The Volga is the longest river in the Europe."], answer: 0, explanation: "Река — с the, континент — без артикля." },
        { id: "e4", type: "gap", prompt: "Have you ever swum in ___ Pacific Ocean?", answers: ["the"], hint: "артикль", explanation: "Океаны — с the." },
        { id: "e5", type: "gap", prompt: "They went hiking in ___ Urals last summer.", answers: ["the"], hint: "артикль", explanation: "Горная цепь — с the: the Urals." },
        { id: "e6", type: "gap", prompt: "The Nile is the longest river in ___.", answers: ["Africa"], hint: "Африка", explanation: "Континенты — без артикля: in Africa." },
        { id: "e7", type: "gap", prompt: "My dream is to see the Grand Canyon in ___ USA.", answers: ["the"], hint: "артикль", explanation: "the USA = the United States: в названии есть states." },
        { id: "e8", type: "order", prompt: "Собери предложение.", answer: "We sailed to the Canary Islands.", distractors: ["a"] },
        { id: "e9", type: "order", prompt: "Собери предложение.", answer: "My brother lives in the north of Italy.", distractors: ["a"] },
        { id: "e10", type: "match", prompt: "Сопоставь названия и перевод.", pairs: [["the Alps", "Альпы"], ["the Black Sea", "Чёрное море"], ["Lake Baikal", "озеро Байкал"], ["the Sahara", "пустыня Сахара"], ["the Philippines", "Филиппины"], ["the Thames", "Темза"]] },
        { id: "e11", type: "listen", audio: "Last year we traveled around Italy. We started in Rome, and then we went north to Lake Garda. After that we spent four days in the Alps. We finished our trip in Venice, on the coast.", prompt: "Where did they finish their trip?", options: ["In Rome", "In the Alps", "In Venice", "At Lake Garda"], answer: 2 },
        { id: "e12", type: "dictation", audio: "The Volga is a very long river." },
        { id: "e13", type: "speak", phrase: "I'd love to go to the Canary Islands.", translation: "Я бы очень хотел поехать на Канарские острова." },
        { id: "e14", type: "choice", prompt: "We swam in ___ Lake Geneva and then flew to ___ UK.", options: ["— / the", "the / —", "the / the"], answer: 0, explanation: "Отдельное озеро — без артикля; the UK = the United Kingdom — с the." },
        {
          id: "e15",
          type: "reading",
          title: "A long, narrow country",
          passage: "Chile is a country in South America. It is very long and narrow: it is more than four thousand kilometers long, but in most places it is less than two hundred kilometers wide. On one side are the Andes, a huge chain of mountains. On the other side is the Pacific Ocean. In the north of Chile there is the Atacama, one of the driest deserts in the world. The south is cold and green, with forests, lakes and ice. The capital, Santiago, is in the middle of the country. Chile also has some islands far away in the ocean. The most famous one is Easter Island, with its big stone heads.",
          questions: [
            { prompt: "Which ocean is next to Chile?", options: ["The Atlantic Ocean", "The Pacific Ocean", "The Indian Ocean"], answer: 1 },
            { prompt: "Where is the Atacama Desert?", options: ["In the north of Chile", "In the south of Chile", "On Easter Island"], answer: 0 },
            { prompt: "What is Santiago?", options: ["A mountain", "An island", "The capital"], answer: 2 }
          ]
        }
      ],
      summary: [
        "Без артикля: страны и города, континенты, отдельные горы и озёра (Russia, Europe, Mount Elbrus, Lake Baikal).",
        "С the: океаны, моря, реки, горные цепи, группы островов, пустыни (the Volga, the Alps, the Sahara).",
        "С the и страны с republic, kingdom, states или во множественном числе: the USA, the UK, the Netherlands."
      ]
    },
    {
      id: "a2-u8-l2",
      title: "Across, through, along",
      topic: "Предлоги движения",
      grammarRef: "prepositions-of-movement",
      theory: "Предлоги движения отвечают на вопросы **куда? откуда? каким путём?** Они стоят после глаголов движения: go, walk, run, drive, swim, climb, jump, fly.\n\n- **into / out of** — в (внутрь) / из (наружу): Go into the house. Get out of the car.\n- **up / down** — вверх / вниз: walk up the hill, run down the stairs.\n- **across** — через, на другую сторону (по поверхности): walk across the bridge, swim across the river.\n- **through** — через, сквозь (внутри чего-то): drive through the tunnel, walk through the forest.\n- **along** — вдоль, по: walk along the river.\n- **over / under** — через верх / под: jump over the fence, go under the bridge.\n- **past** — мимо: walk past the church.\n- **around** — вокруг: run around the lake.\n- **toward** — по направлению к (в британском варианте towards): walk toward the station.\n\nУ русского «через» несколько английских переводов. Пересекаешь **поверхность** (улицу, мост, поле, реку) — **across**. Идёшь **внутри** чего-то объёмного (лес, туннель, толпа) — **through**. Перелезаешь **сверху** (забор, стена) — **over**.\n\n**Типичные ошибки:** «go through the street» вместо go **across** the street; «get out from the car» вместо get **out of** the car; «go in the room» там, где важно само движение внутрь, — лучше go **into** the room.",
      examples: [
        ["Walk across the bridge and turn left.", "Перейди через мост и поверни налево."],
        ["The train went through a long tunnel.", "Поезд проехал через длинный туннель."],
        ["We walked along the river to the old town.", "Мы шли вдоль реки до старого города."],
        ["The cat jumped over the fence.", "Кошка перепрыгнула через забор."],
        ["She ran out of the house into the rain.", "Она выбежала из дома под дождь."],
        ["Go past the café, and the museum is on your right.", "Пройди мимо кафе, и музей будет справа."],
        ["We walked up the hill to watch the sunset.", "Мы поднялись на холм посмотреть на закат."]
      ],
      vocab: [
        { word: "path", ipa: "/pæθ/", translation: "тропинка, дорожка", example: "Follow this path to the lake." },
        { word: "bridge", ipa: "/brɪdʒ/", translation: "мост", example: "There's an old stone bridge over the river." },
        { word: "hill", ipa: "/hɪl/", translation: "холм", example: "Our house is at the top of the hill." },
        { word: "tunnel", ipa: "/ˈtʌnəl/", translation: "туннель", example: "The road goes through a tunnel." },
        { word: "fence", ipa: "/fens/", translation: "забор", example: "The ball flew over the fence." },
        { word: "field", ipa: "/fiːld/", translation: "поле", example: "Cows were walking across the field." },
        { word: "forest", ipa: "/ˈfɔːrɪst/", translation: "лес", example: "We got lost in the forest." },
        { word: "stairs", ipa: "/sterz/", translation: "лестница (ступеньки)", example: "Take the stairs to the second floor." },
        { word: "cross", ipa: "/krɑːs/", translation: "переходить, пересекать", example: "Be careful when you cross the road." },
        { word: "climb", ipa: "/klaɪm/", translation: "подниматься, взбираться", example: "We climbed to the top of the tower." },
        { word: "hike", ipa: "/haɪk/", translation: "пеший поход; ходить в поход", example: "Let's go on a hike this weekend." },
        { word: "sign", ipa: "/saɪn/", translation: "указатель, знак", example: "Follow the signs to the beach." },
        { word: "across", ipa: "/əˈkrɑːs/", translation: "через, на другую сторону", example: "We swam across the lake." },
        { word: "through", ipa: "/θruː/", translation: "через, сквозь", example: "The path goes through the forest." }
      ],
      dialogue: {
        title: "How do I get to the lake?",
        context: "Турист Феликс спрашивает дорогу у местной жительницы Норы.",
        lines: [
          { speaker: "Felix", text: "Excuse me, how do I get to the lake from here?", translation: "Простите, как отсюда пройти к озеру?" },
          { speaker: "Nora", text: "It's easy. Go along this path and past the farm.", translation: "Это просто. Идите по этой тропинке мимо фермы." },
          { speaker: "Felix", text: "Along the path, past the farm. OK.", translation: "По тропинке, мимо фермы. Понял." },
          { speaker: "Nora", text: "Then go across the field. You'll see a small bridge.", translation: "Потом через поле. Увидите небольшой мост." },
          { speaker: "Felix", text: "Do I go over the bridge?", translation: "Мне переходить через мост?" },
          { speaker: "Nora", text: "No, don't cross the river. Walk under the bridge and then up the hill.", translation: "Нет, реку не переходите. Пройдите под мостом, а потом поднимитесь на холм." },
          { speaker: "Felix", text: "And then?", translation: "А потом?" },
          { speaker: "Nora", text: "Then go through the forest. The lake is just behind it. You can't miss it!", translation: "Потом через лес. Озеро сразу за ним. Не промахнётесь!" },
          { speaker: "Felix", text: "Thanks a lot!", translation: "Большое спасибо!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "The train goes ___ a long tunnel under the mountains.", options: ["through", "across", "along"], answer: 0, explanation: "Внутри туннеля — through." },
        { id: "e2", type: "choice", prompt: "Be careful when you walk ___ the street. The cars are fast.", options: ["through", "across", "into"], answer: 1, explanation: "Переходим улицу (поверхность) — across." },
        { id: "e3", type: "choice", prompt: "The dog jumped ___ the fence and ran away.", options: ["along", "into", "over"], answer: 2, explanation: "Через верх забора — over." },
        { id: "e4", type: "gap", prompt: "We're here! Please get ___ of the car.", answers: ["out"], hint: "из (наружу)", explanation: "Выйти из машины — get out of the car." },
        { id: "e5", type: "gap", prompt: "The path goes ___ the river for two kilometers.", answers: ["along"], hint: "вдоль", explanation: "Вдоль — along." },
        { id: "e6", type: "gap", prompt: "Walk ___ the church and turn right.", answers: ["past"], hint: "мимо", explanation: "Мимо — past." },
        { id: "e7", type: "gap", prompt: "The children ran ___ the stairs to the kitchen.", answers: ["down"], hint: "вниз", explanation: "Вниз по лестнице — down the stairs." },
        { id: "e8", type: "order", prompt: "Собери предложение.", answer: "Go across the bridge and turn left.", distractors: ["through"] },
        { id: "e9", type: "order", prompt: "Собери предложение.", answer: "We walked through the forest to the lake.", distractors: ["across"] },
        { id: "e10", type: "match", prompt: "Сопоставь предлоги и перевод.", pairs: [["into", "внутрь"], ["out of", "из, наружу"], ["across", "на другую сторону"], ["through", "сквозь"], ["along", "вдоль"], ["past", "мимо"]] },
        { id: "e11", type: "listen", audio: "To get to the beach, leave the hotel and turn left. Walk along the main road and go past the supermarket. Then cross the road and go down the steps. The beach is right there.", prompt: "What is right before the beach?", options: ["A supermarket", "Some steps", "A bridge", "A tunnel"], answer: 1 },
        { id: "e12", type: "dictation", audio: "Walk along the river and cross the bridge." },
        { id: "e13", type: "speak", phrase: "Go through the park and past the museum.", translation: "Пройди через парк и мимо музея." },
        {
          id: "e14",
          type: "reading",
          title: "A Sunday hike",
          passage: "On Sunday morning Zara and her dad went on a hike. They left the car near the village and walked along a narrow path. After twenty minutes they came to a river. There was no bridge, so they took off their shoes and walked across the river. The water was very cold! Then they climbed up a steep hill. From the top they could see the whole valley. They had lunch there and watched the birds. On the way back they went through a dark forest and got lost for a while. Finally they saw a sign to the village, walked past an old farm and found their car. They were tired but happy.",
          questions: [
            { prompt: "How did they cross the river?", options: ["They walked across it without shoes", "They used a bridge", "They swam"], answer: 0 },
            { prompt: "Where did they have lunch?", options: ["In the forest", "At the top of the hill", "At the farm"], answer: 1 },
            { prompt: "What helped them find the way back?", options: ["A map", "A man from the farm", "A sign"], answer: 2 }
          ]
        }
      ],
      summary: [
        "across — через поверхность (улица, мост, поле); through — сквозь что-то объёмное (лес, туннель); over — через верх.",
        "into / out of — внутрь / наружу: get out of the car.",
        "along — вдоль, past — мимо, up / down — вверх / вниз, around — вокруг."
      ]
    },
    {
      id: "a2-u8-l3",
      title: "At the airport and the hotel",
      topic: "Аэропорт и гостиница",
      grammarRef: "prepositions-of-movement",
      theory: "В поездке нужны два набора фраз — для аэропорта и для гостиницы — и предлоги движения из прошлого урока.\n\n**В аэропорту:**\n- check in — зарегистрироваться на рейс\n- drop off your bags — сдать багаж\n- go through security / passport control — пройти досмотр / паспортный контроль\n- go to the gate — пройти к выходу на посадку\n- get on / get off the plane — сесть в самолёт / выйти из самолёта\n\n**В гостинице:**\n- I have a reservation under the name Petrova. — У меня бронь на фамилию Петрова.\n- check in / check out — заселиться / выехать\n- What time is checkout? — До скольких нужно выехать?\n\n**Ловушка с get.** По-русски «сесть в самолёт, в автобус, в такси» — везде «в». В английском в **большой транспорт, по которому можно ходить** (plane, train, bus, ship) — **get on / get off**. В **маленький** (car, taxi) — **get into / get out of**.\n\n**Ещё одна частая ошибка — «arrive to».** После arrive нужен **in** (город, страна) или **at** (аэропорт, гостиница, вокзал): We arrived in Rome. We arrived at the hotel. А после go, fly, get — **to**: How do I get to the airport?",
      examples: [
        ["Where do I check in for the flight to Istanbul?", "Где регистрация на рейс в Стамбул?"],
        ["Please go through security now.", "Пожалуйста, пройдите досмотр."],
        ["Our flight is delayed by an hour.", "Наш рейс задерживается на час."],
        ["We got off the plane and got into a taxi.", "Мы вышли из самолёта и сели в такси."],
        ["I have a reservation under the name Ivanov.", "У меня бронь на фамилию Иванов."],
        ["We arrived at the hotel late at night.", "Мы приехали в гостиницу поздно ночью."]
      ],
      vocab: [
        { word: "flight", ipa: "/flaɪt/", translation: "рейс, перелёт", example: "Our flight leaves at nine." },
        { word: "check in", ipa: "/tʃek ɪn/", translation: "зарегистрироваться; заселиться", example: "You can check in online." },
        { word: "boarding pass", ipa: "/ˈbɔːrdɪŋ pæs/", translation: "посадочный талон", example: "Have your boarding pass ready." },
        { word: "passport", ipa: "/ˈpæspɔːrt/", translation: "паспорт", example: "Don't forget your passport!" },
        { word: "luggage", ipa: "/ˈlʌɡɪdʒ/", translation: "багаж", example: "How much luggage do you have?" },
        { word: "carry-on", ipa: "/ˈkæri ɑːn/", translation: "ручная кладь", example: "I only have a small carry-on." },
        { word: "security", ipa: "/sɪˈkjʊrəti/", translation: "досмотр, служба безопасности", example: "There was a long line at security." },
        { word: "gate", ipa: "/ɡeɪt/", translation: "выход на посадку", example: "Our flight leaves from gate twelve." },
        { word: "delayed", ipa: "/dɪˈleɪd/", translation: "задержанный (о рейсе, поезде)", example: "The train is delayed again." },
        { word: "departures", ipa: "/dɪˈpɑːrtʃərz/", translation: "вылет (зона, табло)", example: "Look at the departures board." },
        { word: "reservation", ipa: "/ˌrezərˈveɪʃən/", translation: "бронь, бронирование", example: "I'd like to make a reservation for two nights." },
        { word: "reception", ipa: "/rɪˈsepʃən/", translation: "стойка администратора, ресепшен", example: "Leave your key at reception." },
        { word: "key card", ipa: "/ˈkiː kɑːrd/", translation: "ключ-карта", example: "My key card doesn't work." },
        { word: "check out", ipa: "/tʃek aʊt/", translation: "выехать из гостиницы", example: "We have to check out by eleven." }
      ],
      dialogue: {
        title: "At the reception",
        context: "Ирина приехала в гостиницу поздно вечером после долгого перелёта.",
        lines: [
          { speaker: "Receptionist", text: "Good evening, welcome to the Harbor Hotel.", translation: "Добрый вечер, добро пожаловать в отель «Харбор»." },
          { speaker: "Irina", text: "Hi. I have a reservation under the name Volkova.", translation: "Здравствуйте. У меня бронь на фамилию Волкова." },
          { speaker: "Receptionist", text: "Let me check… Yes, a single room for three nights. Can I see your passport, please?", translation: "Сейчас проверю… Да, одноместный номер на три ночи. Можно ваш паспорт?" },
          { speaker: "Irina", text: "Here you are. Sorry I'm so late. My flight was delayed.", translation: "Вот, пожалуйста. Извините, что так поздно. Мой рейс задержали." },
          { speaker: "Receptionist", text: "No problem. Here's your key card. Your room is on the fifth floor.", translation: "Ничего страшного. Вот ваша ключ-карта. Номер на пятом этаже." },
          { speaker: "Irina", text: "Thank you. What time is breakfast?", translation: "Спасибо. Во сколько завтрак?" },
          { speaker: "Receptionist", text: "From seven to ten, in the restaurant. Go past the elevators and through the glass door.", translation: "С семи до десяти, в ресторане. Пройдите мимо лифтов и через стеклянную дверь." },
          { speaker: "Irina", text: "And what time is checkout?", translation: "А до скольких нужно выехать?" },
          { speaker: "Receptionist", text: "At twelve. Enjoy your stay!", translation: "До двенадцати. Хорошего отдыха!" }
        ]
      },
      exercises: [
        { id: "e1", type: "choice", prompt: "We ___ the plane and found our seats.", options: ["got on", "got out of", "arrived"], answer: 0, explanation: "В самолёт (большой транспорт) — get on." },
        { id: "e2", type: "choice", prompt: "We arrived ___ the airport two hours before the flight.", options: ["to", "at", "in"], answer: 1, explanation: "arrive at — аэропорт, гостиница, вокзал; arrive to не бывает." },
        { id: "e3", type: "choice", prompt: "This bag is too big to take on the plane as your ___. You have to check it.", options: ["boarding pass", "reception", "carry-on"], answer: 2, explanation: "carry-on — ручная кладь." },
        { id: "e4", type: "gap", prompt: "Can I see your passport and boarding ___, please?", answers: ["pass"], hint: "посадочный талон", explanation: "Посадочный талон — boarding pass." },
        { id: "e5", type: "gap", prompt: "I have a ___ under the name Morozov.", answers: ["reservation", "booking"], hint: "бронь", explanation: "Бронь — reservation (или booking)." },
        { id: "e6", type: "gap", prompt: "The taxi stopped, and we got ___ of it.", answers: ["out"], hint: "из машины", explanation: "Из такси или машины — get out of." },
        { id: "e7", type: "gap", prompt: "Our flight is ___. It will leave an hour later.", answers: ["delayed"], hint: "задерживается", explanation: "Рейс задерживается — the flight is delayed." },
        { id: "e8", type: "order", prompt: "Собери вопрос.", answer: "Where is the gate for the Madrid flight?", distractors: ["at"] },
        { id: "e9", type: "order", prompt: "Собери предложение.", answer: "We have to go through security now.", distractors: ["across"] },
        { id: "e10", type: "match", prompt: "Сопоставь слова и перевод.", pairs: [["boarding pass", "посадочный талон"], ["luggage", "багаж"], ["gate", "выход на посадку"], ["reception", "стойка администратора"], ["key card", "ключ-карта"], ["check out", "выехать из гостиницы"]] },
        { id: "e11", type: "listen", audio: "Attention, please. The flight to Paris is now boarding at gate twelve. Passengers, please have your passport and boarding pass ready.", prompt: "Which gate is the Paris flight at?", options: ["Gate two", "Gate twelve", "Gate twenty"], answer: 1 },
        { id: "e12", type: "dictation", audio: "Please have your boarding pass ready." },
        { id: "e13", type: "speak", phrase: "I have a reservation under the name Orlova.", translation: "У меня бронь на фамилию Орлова." },
        {
          id: "e14",
          type: "reading",
          title: "How to get to the hotel",
          passage: "Dear Mr. Novak, thank you for your reservation at the Lakeside Hotel. Here is how to get to us from the airport. After you go through passport control, collect your luggage and walk out of the arrivals hall. The bus stop is across the road. Take the number seven bus and get off at Central Square. The trip takes about forty minutes. Then walk along the river for two minutes and go across the small bridge. The hotel is the blue building on your left. Check-in is from two o'clock, but if you arrive earlier, you can leave your bags at reception. Checkout is at eleven. If your flight is delayed, please let us know. See you soon! The Lakeside Hotel team",
          questions: [
            { prompt: "Where is the bus stop?", options: ["Inside the arrivals hall", "Across the road from the arrivals hall", "Next to the hotel"], answer: 1 },
            { prompt: "What should Mr. Novak do after he gets off the bus?", options: ["Take a taxi", "Go through a tunnel", "Walk along the river and cross a bridge"], answer: 2 },
            { prompt: "What can he do if he arrives before two o'clock?", options: ["Check in early", "Leave his bags at reception", "Wait at the bus stop"], answer: 1 }
          ]
        }
      ],
      summary: [
        "Аэропорт: check in, go through security, go to the gate, get on / get off the plane.",
        "Гостиница: I have a reservation under the name… / check in / check out / key card.",
        "get on — в самолёт, поезд, автобус; get into — в машину, такси. arrive in (город) / at (аэропорт, гостиница), не arrive to."
      ]
    }
  ]
};

export default unit;
