import type { GrammarArticle } from '../schema';

const article: GrammarArticle = {
  slug: "prepositions-of-movement",
  title: "Предлоги движения в английском: to, into, across, through, along, past",
  description: "Предлоги движения: to, into, out of, across, through, along, past, over, up, down. Get on и get in, arrive in и arrive at, go home. Примеры и тест.",
  level: "A2",
  intro: "Предлоги движения показывают, куда и как что-то перемещается: в здание, через мост, вдоль реки, мимо магазина. Они нужны, когда объясняешь дорогу, рассказываешь о поездке или о том, как добрался до работы. В отличие от предлогов места (in, on, at), они отвечают на вопрос «куда?» и «каким путём?».",
  sections: [
    {
      heading: "To, from, into, out of: куда и откуда",
      text: "- **to** — направление к цели: go to the station, fly to Rome;\n- **from** — откуда: a letter from Anna, from Moscow to Sochi;\n- **into** — внутрь чего-то: walk into the room, jump into the water;\n- **out of** — изнутри наружу: run out of the house;\n- **onto / off** — на поверхность и с неё: climb onto the roof, fall off the bike.\n\nСравни с предлогами места: He is **in** the kitchen (где?) — He went **into** the kitchen (куда?).",
      formula: ["to / into / onto — куда", "from / out of / off — откуда"],
      examples: [
        ["We drove from Kazan to Samara in one day.", "Мы доехали из Казани в Самару за один день."],
        ["The cat jumped onto the table.", "Кот запрыгнул на стол."],
        ["She took her keys out of her bag.", "Она достала ключи из сумки."],
        ["A boy fell off his scooter.", "Мальчик упал с самоката."],
      ],
    },
    {
      heading: "Across, through, along, past: каким путём",
      text: "- **across** — поперёк, с одной стороны на другую (по поверхности): walk across the street, swim across the lake;\n- **through** — сквозь, через что-то объёмное: go through the forest, through the tunnel, through the door;\n- **along** — вдоль: walk along the beach;\n- **past** — мимо: drive past the bank;\n- **around** — вокруг или по разным местам: run around the park, travel around Italy;\n- **towards** — по направлению к (не обязательно до конца): walk towards the exit.\n\nПодсказка: across — по плоскости (улица, поле, мост), through — внутри чего-то со «стенами» (лес, толпа, тоннель).",
      examples: [
        ["Go across the bridge and turn left.", "Перейди через мост и поверни налево."],
        ["The train goes through a long tunnel.", "Поезд проезжает через длинный тоннель."],
        ["We walked along the river until sunset.", "Мы гуляли вдоль реки до заката."],
        ["You'll go past a pharmacy on your right.", "Справа ты пройдёшь мимо аптеки."],
      ],
    },
    {
      heading: "Up, down, over, under: вверх, вниз, над и под",
      text: "- **up / down** — вверх и вниз: climb up the hill, run down the stairs. Up / down the street часто значит просто «по улице, дальше»;\n- **over** — над чем-то или через препятствие сверху: jump over the fence, fly over the mountains;\n- **under** — под чем-то: swim under the bridge.",
      examples: [
        ["We walked up the hill to see the view.", "Мы поднялись на холм, чтобы посмотреть на вид."],
        ["The dog jumped over the fence.", "Собака перепрыгнула через забор."],
        ["A small boat went under the bridge.", "Под мостом прошла маленькая лодка."],
      ],
    },
    {
      heading: "Транспорт: get on, get in, arrive",
      text: "**Get on / get off** — в большой транспорт, где можно стоять и ходить: bus, train, plane, ship, а также bike.\n\n**Get in / get out of** — в маленький транспорт, куда садишься: car, taxi.\n\nСпособ передвижения — **by**: by bus, by train, by car. Но пешком — **on foot**.\n\n**Arrive** не используется с to: arrive **in** + город или страна (arrive in London), arrive **at** + здание, конкретное место (arrive at the airport, at the hotel).\n\n**Home** не требует предлога: go home, get home, come home.",
      formula: ["get on / off + bus, train, plane", "get in / out of + car, taxi", "arrive in + city, arrive at + place"],
      examples: [
        ["Get off the bus at the next stop.", "Выходи из автобуса на следующей остановке."],
        ["He got into the taxi and closed the door.", "Он сел в такси и закрыл дверь."],
        ["We arrived at the hotel late at night.", "Мы приехали в гостиницу поздно ночью."],
        ["What time did you get home?", "Во сколько ты добрался домой?"],
      ],
    },
  ],
  mistakes: [
    {
      wrong: "We arrived to Paris on Monday.",
      right: "We arrived in Paris on Monday.",
      note: "После arrive не ставится to: arrive in + город или страна, arrive at + конкретное место.",
    },
    {
      wrong: "I went to home after work.",
      right: "I went home after work.",
      note: "Home после глаголов движения употребляется без предлога.",
    },
    {
      wrong: "She got in the bus.",
      right: "She got on the bus.",
      note: "В автобус, поезд, самолёт — get on. Get in — для машины и такси.",
    },
    {
      wrong: "He came in the room.",
      right: "He came into the room.",
      note: "Движение внутрь — into. In обычно отвечает на вопрос «где?».",
    },
    {
      wrong: "I go to work by foot.",
      right: "I go to work on foot.",
      note: "С транспортом — by, а пешком — on foot.",
    },
  ],
  quiz: [
    {
      prompt: "The children ran ___ the classroom when the bell rang.",
      options: ["out of", "off", "from of", "out"],
      answer: 0,
      explanation: "Изнутри помещения наружу: out of the classroom.",
    },
    {
      prompt: "Look both ways before you walk ___ the road.",
      options: ["through", "across", "along", "over of"],
      answer: 1,
      explanation: "Перейти дорогу с одной стороны на другую по поверхности: across.",
    },
    {
      prompt: "We took a long path ___ the dark forest.",
      options: ["across", "through", "onto", "off"],
      answer: 1,
      explanation: "Лес — пространство со всех сторон, сквозь него идут through.",
    },
    {
      prompt: "Hurry up and get ___ the car, we're late!",
      options: ["on", "into", "onto", "at"],
      answer: 1,
      explanation: "В машину садятся: get in / get into the car. Get on — для автобуса и поезда.",
    },
    {
      prompt: "Our plane arrived ___ Istanbul two hours late.",
      options: ["to", "at", "in", "into"],
      answer: 2,
      explanation: "Arrive in + город. Arrive to — ошибка.",
    },
    {
      prompt: "Walk ___ the supermarket, and the bank is on your left.",
      options: ["past", "passed", "into of", "off"],
      answer: 0,
      explanation: "«Мимо» — предлог past. Passed — это форма глагола pass.",
    },
    {
      prompt: "Every morning she jogs ___ the beach for half an hour.",
      options: ["along", "into", "off", "out of"],
      answer: 0,
      explanation: "Бегать вдоль пляжа — along the beach.",
    },
  ],
  related: ["prepositions-of-place", "prepositions-of-time", "imperatives", "articles"],
};

export default article;
